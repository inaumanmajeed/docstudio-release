import { createDiagnostic } from '../core/index.js';
import { oneOf } from './css-values.js';
const NAME = /^[A-Za-z][A-Za-z0-9_-]{0,63}$/;
const VIEW_BOX = /^-?[0-9]+(\.[0-9]+)? -?[0-9]+(\.[0-9]+)? [0-9]+(\.[0-9]+)? [0-9]+(\.[0-9]+)?$/;
const PATH_DATA = /^[MmLlHhVvCcSsQqTtAaZz0-9\s,.-]{1,2000}$/;
const POINTS = /^[0-9\s,.-]{1,2000}$/;
const MAX_ELEMENTS = 64;
const NUMERIC_ATTRS = {
    path: [],
    circle: ['cx', 'cy', 'r'],
    ellipse: ['cx', 'cy', 'rx', 'ry'],
    rect: ['x', 'y', 'width', 'height', 'rx', 'ry'],
    line: ['x1', 'y1', 'x2', 'y2'],
    polyline: [],
    polygon: [],
};
const STRING_ATTRS = {
    path: ['d'],
    circle: [],
    ellipse: [],
    rect: [],
    line: [],
    polyline: ['points'],
    polygon: ['points'],
};
const REQUIRED_ATTRS = {
    path: ['d'],
    circle: ['cx', 'cy', 'r'],
    ellipse: ['cx', 'cy', 'rx', 'ry'],
    rect: ['x', 'y', 'width', 'height'],
    line: ['x1', 'y1', 'x2', 'y2'],
    polyline: ['points'],
    polygon: ['points'],
};
function problem(message) {
    return createDiagnostic('ICON_REJECTED', 'error', message, '');
}
function elementValid(element) {
    const numericKeys = NUMERIC_ATTRS[element.tag];
    const stringKeys = STRING_ATTRS[element.tag];
    for (const required of REQUIRED_ATTRS[element.tag]) {
        if (!Object.hasOwn(element.attrs, required))
            return false;
    }
    for (const [key, value] of Object.entries(element.attrs)) {
        if (numericKeys.includes(key)) {
            if (typeof value !== 'number' || !Number.isFinite(value))
                return false;
            continue;
        }
        if (key === 'd' && stringKeys.includes('d')) {
            if (typeof value !== 'string' || !PATH_DATA.test(value))
                return false;
            continue;
        }
        if (key === 'points' && stringKeys.includes('points')) {
            if (typeof value !== 'string' || !POINTS.test(value))
                return false;
            continue;
        }
        return false;
    }
    return true;
}
export function createIconRegistry() {
    const icons = new Map();
    return {
        register(name, icon) {
            if (!NAME.test(name))
                return problem('the icon name is not valid');
            if (icon.viewBox !== undefined && !VIEW_BOX.test(icon.viewBox)) {
                return problem('the icon viewBox is not valid');
            }
            if (icon.elements.length === 0 || icon.elements.length > MAX_ELEMENTS) {
                return problem(`the icon has no elements or more than ${String(MAX_ELEMENTS)}`);
            }
            if (icon.mode !== undefined && oneOf(icon.mode, ['stroke', 'fill']) === undefined) {
                return problem('the icon mode is not valid');
            }
            for (const element of icon.elements) {
                if (!elementValid(element)) {
                    return problem(`the icon element "${element.tag}" is not valid`);
                }
            }
            icons.set(name, icon);
            return undefined;
        },
        get: (name) => icons.get(name),
        names: () => [...icons.keys()],
    };
}
