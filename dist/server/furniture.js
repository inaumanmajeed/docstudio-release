import { resolveRegionsForPage, } from '../core/index.js';
import { formatCounter, } from '../render/index.js';
function isCounterStyle(value) {
    return (value === 'decimal' ||
        value === 'lowerRoman' ||
        value === 'upperRoman' ||
        value === 'lowerAlpha' ||
        value === 'upperAlpha');
}
const PAGE_NUMBER_MARKER = /<span class="ds-furniture-(n|total)"(?: data-style="([a-zA-Z]+)")?><\/span>/g;
const PX_PER_MM = 96 / 25.4;
export function furnitureMeasureScript(furniture, widthMm) {
    const toMeasure = furniture.autoRegionIds
        .map((id) => furniture.regions.find((r) => r.id === id))
        .filter((r) => r !== undefined);
    if (toMeasure.length === 0)
        return undefined;
    const entries = toMeasure.map((r) => [r.id, r.style + r.html]);
    return `(() => {
  const measure = (html) => {
    const host = document.createElement('div');
    host.style.cssText = 'position:absolute;left:-100000px;top:0;visibility:hidden;width:${String(widthMm)}mm';
    const shadow = host.attachShadow({ mode: 'open' });
    shadow.append(document.createRange().createContextualFragment(html));
    document.body.append(host);
    const template = shadow.querySelector('.ds-tpl');
    let result = null;
    if (template !== null) {
      const style = getComputedStyle(template);
      result = template.scrollHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    }
    host.remove();
    return result;
  };
  const entries = ${JSON.stringify(entries)};
  return entries.map(([id, html]) => [id, measure(html)]);
})()`;
}
export function parseFurnitureMeasurements(measured) {
    const result = new Map();
    if (!Array.isArray(measured))
        return result;
    for (const entry of measured) {
        if (!Array.isArray(entry) || entry.length !== 2)
            continue;
        const id = entry[0];
        const px = entry[1];
        if (typeof id !== 'string' || typeof px !== 'number' || !Number.isFinite(px))
            continue;
        result.set(id, Math.max(0, px) / PX_PER_MM);
    }
    return result;
}
function regionHtmlFor(furniture, slot, id) {
    return furniture.regions.find((r) => r.slot === slot && r.id === id)?.html;
}
function heightOf(height, id, measured) {
    if (height !== 'auto')
        return height;
    return (id === undefined ? undefined : measured.get(id)) ?? 0;
}
function substitutePageNumbers(html, pageNumber, totalPages) {
    return html.replaceAll(PAGE_NUMBER_MARKER, (_match, kind, style) => {
        const counterStyle = style !== undefined && isCounterStyle(style) ? style : 'decimal';
        return formatCounter(kind === 'n' ? pageNumber : totalPages, counterStyle);
    });
}
export function buildFurnitureDocument(rdt, furniture, pageCount, measured) {
    const [top, right, bottom, left] = rdt.page.margins;
    const sheets = [];
    for (let pageNumber = 1; pageNumber <= pageCount; pageNumber += 1) {
        const resolved = resolveRegionsForPage(rdt, pageNumber, pageCount);
        const parts = [];
        let headerBottom = top;
        if (resolved.header !== undefined) {
            const html = regionHtmlFor(furniture, 'header', resolved.header.id);
            if (html !== undefined) {
                const height = heightOf(resolved.header.height, resolved.header.id, measured);
                parts.push(`<div class="ds-region" style="top:${String(top)}mm;left:${String(left)}mm;right:${String(right)}mm;height:${String(height)}mm">${substitutePageNumbers(html, pageNumber, pageCount)}</div>`);
                headerBottom = top + height + (height > 0 ? resolved.header.gap : 0);
            }
        }
        if (resolved.subheader !== undefined) {
            const html = regionHtmlFor(furniture, 'subheader', resolved.subheader.id);
            if (html !== undefined) {
                const height = heightOf(resolved.subheader.height, resolved.subheader.id, measured);
                parts.push(`<div class="ds-region" style="top:${String(headerBottom)}mm;left:${String(left)}mm;right:${String(right)}mm;height:${String(height)}mm">${substitutePageNumbers(html, pageNumber, pageCount)}</div>`);
            }
        }
        if (resolved.footer !== undefined) {
            const html = regionHtmlFor(furniture, 'footer', resolved.footer.id);
            if (html !== undefined) {
                const height = heightOf(resolved.footer.height, resolved.footer.id, measured);
                parts.push(`<div class="ds-region" style="bottom:${String(bottom)}mm;left:${String(left)}mm;right:${String(right)}mm;height:${String(height)}mm">${substitutePageNumbers(html, pageNumber, pageCount)}</div>`);
            }
        }
        sheets.push(`<section class="ds-sheet">${parts.join('')}</section>`);
    }
    const css = `*{box-sizing:border-box}html,body{margin:0;padding:0}@page{size:${String(rdt.page.width)}mm ${String(rdt.page.height)}mm;margin:0}.ds-sheet{position:relative;width:${String(rdt.page.width)}mm;height:${String(rdt.page.height)}mm;break-after:page;overflow:hidden}.ds-region{position:absolute;overflow:hidden}`;
    const regionStyles = furniture.regions.map((r) => r.style).join('');
    return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style>${regionStyles}</head><body>${sheets.join('')}</body></html>`;
}
