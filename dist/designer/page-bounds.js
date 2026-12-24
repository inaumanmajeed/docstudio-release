import { resolvePageDimensions } from '../core/index.js';
import { isJsonObject } from './model.js';
const DEFAULT_MARGIN_MM = 15;
function marginsOf(value) {
    const list = (Array.isArray(value) ? value : [value]).filter((entry) => typeof entry === 'number');
    const [top = DEFAULT_MARGIN_MM, right = top, bottom = top, left = right] = list;
    return [top, right, bottom, left];
}
const NAMED_SIZES = ['A3', 'A4', 'A5', 'A6', 'Letter', 'Legal'];
function sizeOf(value) {
    if (isJsonObject(value)) {
        const { w, h } = value;
        return typeof w === 'number' && typeof h === 'number' ? { w, h } : 'A4';
    }
    return NAMED_SIZES.find((name) => name === value) ?? 'A4';
}
function roundDown(value) {
    return Math.max(0, Math.floor(value * 10) / 10);
}
export function pageLayoutOf(document) {
    const root = isJsonObject(document) ? document['config'] : undefined;
    const config = isJsonObject(root) ? root['page'] : undefined;
    const page = isJsonObject(config) ? config : {};
    const { width, height } = resolvePageDimensions({
        size: sizeOf(page['size']),
        orientation: page['orientation'] === 'landscape' ? 'landscape' : 'portrait',
    });
    return { width, height, margins: marginsOf(page['margins']) };
}
export function contentSizeOf(document) {
    const { width, height, margins } = pageLayoutOf(document);
    const [top, right, bottom, left] = margins;
    return { w: roundDown(width - left - right), h: roundDown(height - top - bottom) };
}
const WIDTH_PATHS = new Set(['width', 'size.w', 'frame.w', 'frame.x']);
const HEIGHT_PATHS = new Set(['height', 'size.h', 'frame.h', 'frame.y']);
export function pageLimit(path, content) {
    const key = path.join('.');
    if (WIDTH_PATHS.has(key))
        return content.w;
    if (HEIGHT_PATHS.has(key))
        return content.h;
    return key === 'size' ? Math.min(content.w, content.h) : undefined;
}
export function withinPage(spec, path, content) {
    const limit = pageLimit(path, content);
    return limit === undefined ? spec : { ...spec, max: Math.min(spec.max ?? limit, limit) };
}
