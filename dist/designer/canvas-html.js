import { withHostFonts } from './host-fonts.js';
import { compile, TEMPLATE_SCHEMA_VERSION, } from '../core/index.js';
import { render } from '../render/index.js';
const EMPTY_PAGE = '<!doctype html><html><head><meta charset="utf-8"><title></title></head><body></body></html>';
export const PREVIEW_INSTANCE = 'preview';
export const PREVIEW_NAME = 'previewComponent';
export const PREVIEW_VERSION = '1.0.0';
const PREVIEW_REF = `${PREVIEW_NAME}@${PREVIEW_VERSION}`;
function previewHost(sampleProps, footerHeight) {
    const props = {};
    if (typeof sampleProps === 'object' && sampleProps !== null && !Array.isArray(sampleProps)) {
        for (const [key, value] of Object.entries(sampleProps)) {
            if (value === null || ['string', 'number', 'boolean'].includes(typeof value))
                props[key] = value;
        }
    }
    const instance = { id: PREVIEW_INSTANCE, type: 'component', ref: PREVIEW_REF, props };
    return {
        schemaVersion: TEMPLATE_SCHEMA_VERSION,
        imports: [{ alias: PREVIEW_INSTANCE, ref: PREVIEW_REF }],
        ...(footerHeight === undefined
            ? { body: [instance] }
            : { body: [], page: { footer: { height: footerHeight, children: [instance] } } }),
    };
}
function previewStore(document, inner) {
    return {
        get(name, version) {
            if (name === PREVIEW_NAME && version === PREVIEW_VERSION)
                return { template: document };
            return inner?.get(name, version);
        },
    };
}
const CANVAS_CHROME = '<style data-designer-canvas>html{background:none!important;overflow:hidden!important}body{padding:0!important}.ds-sheet{box-shadow:none!important}.ds-sheet{overflow-x:clip}</style>';
function withCanvasChrome(html) {
    const at = html.indexOf('</head>');
    return at < 0 ? html : `${html.slice(0, at)}${CANVAS_CHROME}${html.slice(at)}`;
}
function runPipeline(input) {
    const compiled = compile({
        template: input.template,
        data: input.data,
        ...(input.config === undefined ? {} : { config: input.config }),
        ...(input.registry === undefined ? {} : { registry: input.registry }),
        ...(input.formatters === undefined ? {} : { formatters: input.formatters }),
        ...(input.limits === undefined ? {} : { limits: input.limits }),
        ...(input.components === undefined ? {} : { components: input.components }),
        ...(input.migrations === undefined ? {} : { migrations: input.migrations }),
    });
    if (compiled.tree === undefined) {
        return { html: undefined, compiledOk: false, diagnostics: compiled.diagnostics };
    }
    const rendered = render(compiled.tree, {
        target: input.target,
        ...(input.lang === undefined ? {} : { lang: input.lang }),
        ...(input.assetResolver === undefined ? {} : { assets: input.assetResolver }),
    });
    return {
        html: rendered.html,
        compiledOk: compiled.ok,
        diagnostics: [...compiled.diagnostics, ...rendered.diagnostics],
    };
}
export function buildCanvasHtml(input) {
    if (input.template === undefined)
        return { html: EMPTY_PAGE, ok: false, diagnostics: [] };
    const componentDocument = input.componentDocument;
    const result = runPipeline({
        template: componentDocument === undefined
            ? input.template
            : previewHost(input.sampleProps, input.previewFooterHeight),
        data: input.data ?? {},
        target: input.target,
        ...(input.registry === undefined ? {} : { registry: input.registry }),
        ...(input.formatters === undefined ? {} : { formatters: input.formatters }),
        ...(input.limits === undefined ? {} : { limits: input.limits }),
        ...(componentDocument === undefined
            ? input.components === undefined
                ? {}
                : { components: input.components }
            : { components: previewStore(componentDocument, input.components) }),
        ...(input.migrations === undefined ? {} : { migrations: input.migrations }),
        ...(input.lang === undefined ? {} : { lang: input.lang }),
        ...(input.assetResolver === undefined ? {} : { assetResolver: input.assetResolver }),
        ...(input.config === undefined ? {} : { config: input.config }),
    });
    if (result.html === undefined) {
        return { html: EMPTY_PAGE, ok: false, diagnostics: result.diagnostics };
    }
    return {
        html: input.fonts === undefined
            ? withCanvasChrome(result.html)
            : withHostFonts(withCanvasChrome(result.html), input.fonts),
        ok: result.compiledOk,
        diagnostics: result.diagnostics,
    };
}
export function withSheetPreview(html, layout) {
    const [top, right, bottom, left] = layout.margins;
    const mm = (value) => `${String(value)}mm`;
    const style = `<style data-designer-preview>@media screen{body{box-sizing:border-box;margin:0;width:${mm(layout.width)};min-height:${mm(layout.height)};padding:${mm(top)} ${mm(right)} ${mm(bottom)} ${mm(left)}!important}}</style>`;
    const at = html.indexOf('</head>');
    return at < 0 ? html : `${html.slice(0, at)}${style}${html.slice(at)}`;
}
export function buildDocumentOutput(template, data, options) {
    const result = runPipeline({ template, data, ...options });
    if (result.html === undefined)
        return { ok: false, html: '', diagnostics: result.diagnostics };
    return {
        ok: !result.diagnostics.some((entry) => entry.severity === 'error'),
        html: result.html,
        diagnostics: result.diagnostics,
    };
}
export const FRAME_CSP = "default-src 'none'; style-src 'unsafe-inline'; img-src data: https:; font-src data:";
export function framePolicy(fontSources) {
    return [FRAME_CSP, ...fontSources].join(' ');
}
