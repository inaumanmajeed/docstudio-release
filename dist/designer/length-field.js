import { parseFieldValue } from './schema-fields.js';
import { parseLength, toMillimetres, toUnit } from './units.js';
export function lengthText(value, unit) {
    return typeof value === 'number' ? toUnit(value, unit) : value;
}
export function lengthSpec(spec, unit) {
    return {
        ...spec,
        ...(spec.min === undefined ? {} : { min: toUnit(spec.min, unit) }),
        ...(spec.max === undefined ? {} : { max: toUnit(spec.max, unit) }),
    };
}
export function parseLengthValue(spec, input, unit) {
    const length = parseLength(input, unit);
    if (length === undefined)
        return parseFieldValue(spec, input);
    const parsed = parseFieldValue(lengthSpec(spec, unit), String(length));
    if (!parsed.ok || typeof parsed.value !== 'number')
        return parsed;
    const millimetres = toMillimetres(parsed.value, unit);
    return { ok: true, value: Math.min(millimetres, spec.max ?? millimetres) };
}
