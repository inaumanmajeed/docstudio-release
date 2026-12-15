import { createDiagnostic, isRdt, marginsByKind, } from '../core/index.js';
import { validatePdfRequest } from '../pdf/index.js';
import { render } from '../render/index.js';
import { prepareAssets } from './assets.js';
import { buildFurnitureDocument, furnitureMeasureScript, parseFurnitureMeasurements, } from './furniture.js';
import { createNodeNetwork } from './node-network.js';
import { loadPdfLib, overlayFurniture } from './pdf-lib.js';
import { countPages, isPdf } from './pdf-info.js';
import { regionDiagnostics, regionMeasureScript } from './regions.js';
export const DEFAULT_SERVICE_LIMITS = Object.freeze({
    concurrency: 2,
    queueSize: 16,
    jobTimeoutMs: 60_000,
    maxRequestChars: 20 * 1024 * 1024,
    maxPdfBytes: 200 * 1024 * 1024,
    recycleAfterJobs: 200,
    maxRemoteImageBytes: 5 * 1024 * 1024,
});
const DOCUMENT_ORIGIN = 'https://render.docstudio.invalid';
const DOCUMENT_URL = `${DOCUMENT_ORIGIN}/document.html`;
const FURNITURE_URL = `${DOCUMENT_ORIGIN}/furniture.html`;
export const DOCUMENT_CSP = "default-src 'none'; img-src data:; font-src data:; style-src 'unsafe-inline'; script-src 'none'; base-uri 'none'; form-action 'none'";
const EMPTY_TEMPLATE = '<span></span>';
function failure(status, code, message) {
    return { ok: false, status, diagnostics: [createDiagnostic(code, 'error', message, '')] };
}
class JobTimeout extends Error {
}
class FurnitureUnavailable extends Error {
}
class FurnitureMismatch extends Error {
    bodyPages;
    furniturePages;
    constructor(bodyPages, furniturePages) {
        super('furniture page count mismatch');
        this.bodyPages = bodyPages;
        this.furniturePages = furniturePages;
    }
}
export function createPdfService(options) {
    const limits = { ...DEFAULT_SERVICE_LIMITS, ...options.limits };
    const network = options.network ?? createNodeNetwork();
    let browser;
    let launching;
    let running = 0;
    let launches = 0;
    let completed = 0;
    let jobsSinceLaunch = 0;
    let nextId = 1;
    const flags = { closed: false, recycle: false };
    const isClosed = () => flags.closed;
    const waiting = [];
    let idle;
    const ensureBrowser = async () => {
        if (browser !== undefined && browser.isConnected())
            return browser;
        if (launching !== undefined)
            return launching;
        launching = (async () => {
            if (browser !== undefined) {
                await browser.close().catch(() => undefined);
                browser = undefined;
            }
            const launched = await options.launchBrowser();
            launches += 1;
            jobsSinceLaunch = 0;
            browser = launched;
            return launched;
        })();
        try {
            return await launching;
        }
        finally {
            launching = undefined;
        }
    };
    const retire = async () => {
        const old = browser;
        browser = undefined;
        flags.recycle = false;
        if (old !== undefined)
            await old.close().catch(() => undefined);
    };
    const acquire = async () => {
        if (running < limits.concurrency) {
            running += 1;
            return true;
        }
        if (waiting.length >= limits.queueSize)
            return false;
        return new Promise((resolve) => {
            waiting.push({
                resume: () => {
                    running += 1;
                    resolve(true);
                },
                reject: () => {
                    resolve(false);
                },
            });
        });
    };
    const release = () => {
        running -= 1;
        const next = waiting.shift();
        if (next !== undefined) {
            next.resume();
            return;
        }
        if (running === 0) {
            if (flags.recycle || jobsSinceLaunch >= limits.recycleAfterJobs)
                void retire();
            idle?.();
        }
    };
    const runInBrowser = async (rdt, jobOptions, timeoutMs, requestAssets) => {
        const assets = await prepareAssets(rdt, requestAssets ?? options.assets, network, limits.maxRemoteImageBytes);
        const regionMargins = isRdt(rdt) ? marginsByKind(rdt, new Map()) : undefined;
        const rendered = render(rdt, {
            target: 'pdf',
            ...(jobOptions.title === undefined ? {} : { title: jobOptions.title }),
            ...(jobOptions.lang === undefined ? {} : { lang: jobOptions.lang }),
            ...(assets === undefined ? {} : { assets }),
            ...(options.fonts === undefined ? {} : { fonts: options.fonts }),
            ...(options.icons === undefined ? {} : { icons: options.icons }),
            ...(regionMargins === undefined ? {} : { regionMargins }),
        });
        if (rendered.pdf === undefined || rendered.diagnostics.some((d) => d.severity === 'error')) {
            return { ok: false, status: 400, diagnostics: rendered.diagnostics };
        }
        const layout = rendered.pdf;
        const launched = await ensureBrowser();
        const context = await launched.newContext({
            acceptDownloads: false,
            serviceWorkers: 'block',
            viewport: { width: 1024, height: 768 },
        });
        try {
            let documentBody = rendered.html;
            let furnitureBody = '';
            await context.route('**/*', (route) => route.abort());
            await context.route(DOCUMENT_URL, (route) => route.fulfill({
                status: 200,
                contentType: 'text/html; charset=utf-8',
                headers: { 'content-security-policy': DOCUMENT_CSP, 'cache-control': 'no-store' },
                body: documentBody,
            }));
            await context.route(FURNITURE_URL, (route) => route.fulfill({
                status: 200,
                contentType: 'text/html; charset=utf-8',
                headers: { 'content-security-policy': DOCUMENT_CSP, 'cache-control': 'no-store' },
                body: furnitureBody,
            }));
            const page = await context.newPage();
            const crash2 = { crashed: false };
            const crash = new Promise((_resolve, reject) => {
                page.on('crash', () => {
                    crash2.crashed = true;
                    reject(new Error('page crashed'));
                });
            });
            const warnings = [];
            const renderBody = async () => {
                await page.goto(DOCUMENT_URL, { waitUntil: 'load', timeout: timeoutMs });
                await page.evaluate('document.fonts.ready.then(() => true)');
            };
            const work = (async () => {
                await renderBody();
                if (layout.furniture === undefined) {
                    const hasTemplates = layout.headerTemplate !== undefined || layout.footerTemplate !== undefined;
                    const script = regionMeasureScript(layout);
                    if (script !== undefined)
                        warnings.push(...regionDiagnostics(layout, await page.evaluate(script)));
                    return page.pdf({
                        preferCSSPageSize: true,
                        printBackground: true,
                        displayHeaderFooter: hasTemplates,
                        tagged: options.features?.tagged ?? true,
                        headerTemplate: layout.headerTemplate ?? EMPTY_TEMPLATE,
                        footerTemplate: layout.footerTemplate ?? EMPTY_TEMPLATE,
                    });
                }
                const pdfLib = await loadPdfLib();
                if (pdfLib === undefined)
                    throw new FurnitureUnavailable();
                if (!isRdt(rdt))
                    throw new Error('unreachable: furniture requires a valid rdt');
                const tree = rdt;
                let finalLayout = layout;
                let measuredMap = new Map();
                const contentWidth = layout.width - layout.margins.left - layout.margins.right;
                const measureScript = furnitureMeasureScript(layout.furniture, contentWidth);
                if (measureScript !== undefined) {
                    measuredMap = parseFurnitureMeasurements(await page.evaluate(measureScript));
                    const remeasuredMargins = marginsByKind(tree, measuredMap);
                    const rerendered = render(tree, {
                        target: 'pdf',
                        ...(jobOptions.title === undefined ? {} : { title: jobOptions.title }),
                        ...(jobOptions.lang === undefined ? {} : { lang: jobOptions.lang }),
                        ...(assets === undefined ? {} : { assets }),
                        ...(options.fonts === undefined ? {} : { fonts: options.fonts }),
                        ...(options.icons === undefined ? {} : { icons: options.icons }),
                        regionMargins: remeasuredMargins,
                        measuredRegionHeights: measuredMap,
                    });
                    if (rerendered.pdf !== undefined &&
                        !rerendered.diagnostics.some((d) => d.severity === 'error')) {
                        documentBody = rerendered.html;
                        finalLayout = rerendered.pdf;
                        await renderBody();
                    }
                }
                const bodyPdf = await page.pdf({
                    preferCSSPageSize: true,
                    printBackground: true,
                    displayHeaderFooter: false,
                    tagged: options.features?.tagged ?? true,
                    headerTemplate: EMPTY_TEMPLATE,
                    footerTemplate: EMPTY_TEMPLATE,
                });
                if (!isPdf(bodyPdf))
                    throw new Error('the browser did not produce a body PDF for the overlay');
                const bodyPages = countPages(bodyPdf);
                if (finalLayout.furniture === undefined)
                    throw new Error('unreachable: furniture layout lost');
                furnitureBody = buildFurnitureDocument(tree, finalLayout.furniture, bodyPages, measuredMap);
                await page.goto(FURNITURE_URL, { waitUntil: 'load', timeout: timeoutMs });
                await page.evaluate('document.fonts.ready.then(() => true)');
                const furniturePdf = await page.pdf({
                    preferCSSPageSize: true,
                    printBackground: true,
                    displayHeaderFooter: false,
                    tagged: false,
                    headerTemplate: EMPTY_TEMPLATE,
                    footerTemplate: EMPTY_TEMPLATE,
                });
                if (!isPdf(furniturePdf))
                    throw new Error('the browser did not produce a furniture PDF for the overlay');
                const furniturePages = countPages(furniturePdf);
                if (furniturePages !== bodyPages)
                    throw new FurnitureMismatch(bodyPages, furniturePages);
                return overlayFurniture(pdfLib, bodyPdf, furniturePdf);
            })();
            let timer;
            const timeout = new Promise((_resolve, reject) => {
                timer = setTimeout(() => {
                    reject(new JobTimeout('timeout'));
                }, timeoutMs);
            });
            try {
                const pdf = await Promise.race([work, crash, timeout]);
                if (!isPdf(pdf))
                    return failure(500, 'PDF_RENDER_FAILED', 'the browser did not produce a PDF');
                if (pdf.length > limits.maxPdfBytes)
                    return failure(413, 'PDF_TOO_LARGE', `the PDF is larger than ${String(limits.maxPdfBytes)} bytes`);
                return { ok: true, pdf, pages: countPages(pdf), diagnostics: warnings };
            }
            catch (error) {
                work.catch(() => undefined);
                if (error instanceof JobTimeout) {
                    flags.recycle = true;
                    return failure(504, 'PDF_TIMEOUT', 'the job took longer than the allowed time');
                }
                if (error instanceof FurnitureUnavailable) {
                    return failure(500, 'PDF_FURNITURE_UNAVAILABLE', 'this document needs the page region overlay, which needs the optional @cantoo/pdf-lib peer, which is not installed');
                }
                if (error instanceof FurnitureMismatch) {
                    return failure(500, 'PDF_FURNITURE_MISMATCH', `the furniture document has ${String(error.furniturePages)} pages but the body document has ${String(error.bodyPages)} pages`);
                }
                if (crash2.crashed || !launched.isConnected())
                    flags.recycle = true;
                return failure(500, 'PDF_RENDER_FAILED', 'the document could not be rendered');
            }
            finally {
                if (timer !== undefined)
                    clearTimeout(timer);
            }
        }
        finally {
            await context.close().catch(() => undefined);
        }
    };
    return {
        async render(input, requestAssets) {
            const started = performance.now();
            const id = nextId;
            nextId += 1;
            const finish = (result) => {
                options.log?.({
                    id,
                    status: result.ok ? 200 : result.status,
                    ms: Math.round(performance.now() - started),
                    bytes: result.ok ? result.pdf.length : 0,
                    pages: result.ok ? result.pages : 0,
                });
                return result;
            };
            if (flags.closed)
                return finish(failure(503, 'PDF_UNAVAILABLE', 'the service is shutting down'));
            const validation = validatePdfRequest(input);
            if (validation.request === undefined)
                return finish({ ok: false, status: 400, diagnostics: validation.diagnostics });
            let serialized;
            try {
                serialized = JSON.stringify(validation.request);
            }
            catch {
                return finish(failure(400, 'INVALID_PDF_REQUEST', 'the request cannot be serialized'));
            }
            if (serialized.length > limits.maxRequestChars)
                return finish(failure(413, 'PDF_TOO_LARGE', 'the request is too large'));
            if (!(await acquire())) {
                return finish(isClosed()
                    ? failure(503, 'PDF_UNAVAILABLE', 'the service is shutting down')
                    : failure(429, 'PDF_QUEUE_FULL', 'too many jobs are waiting'));
            }
            try {
                if (isClosed())
                    return finish(failure(503, 'PDF_UNAVAILABLE', 'the service is shutting down'));
                const jobOptions = validation.request.options ?? {};
                const timeoutMs = Math.min(jobOptions.timeoutMs ?? limits.jobTimeoutMs, limits.jobTimeoutMs);
                const result = await runInBrowser(validation.request.rdt, jobOptions, timeoutMs, requestAssets).catch(() => failure(500, 'PDF_RENDER_FAILED', 'the document could not be rendered'));
                jobsSinceLaunch += 1;
                completed += 1;
                return finish(result);
            }
            finally {
                release();
            }
        },
        stats() {
            return { running, queued: waiting.length, launches, completed };
        },
        async close() {
            flags.closed = true;
            for (const entry of waiting.splice(0))
                entry.reject();
            if (running > 0) {
                await new Promise((resolve) => {
                    idle = resolve;
                });
            }
            await retire();
        },
    };
}
