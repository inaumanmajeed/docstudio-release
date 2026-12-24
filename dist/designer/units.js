export const LENGTH_UNITS = ['px', 'mm', 'in', 'pt'];
export const DEFAULT_LENGTH_UNIT = 'px';
const MILLIMETRES_PER_UNIT = {
    px: 25.4 / 96,
    mm: 1,
    in: 25.4,
    pt: 25.4 / 72,
};
const SUFFIXED = /^\s*(-?(?:\d+\.?\d*|\.\d+))\s*(px|mm|in|pt)\s*$/i;
function rounded(value, places) {
    const factor = 10 ** places;
    return Math.round(value * factor) / factor;
}
export function isLengthUnit(value) {
    return LENGTH_UNITS.some((unit) => unit === value);
}
export function toMillimetres(value, unit) {
    return rounded(value * MILLIMETRES_PER_UNIT[unit], 3);
}
export function toUnit(millimetres, unit) {
    return rounded(millimetres / MILLIMETRES_PER_UNIT[unit], unit === 'in' ? 3 : 2);
}
export function parseLength(input, unit) {
    const suffixed = SUFFIXED.exec(input);
    if (suffixed !== null) {
        const written = suffixed[2]?.toLowerCase() ?? '';
        if (!isLengthUnit(written))
            return undefined;
        const value = Number(suffixed[1]);
        return written === unit
            ? value
            : rounded((value * MILLIMETRES_PER_UNIT[written]) / MILLIMETRES_PER_UNIT[unit], 6);
    }
    if (input.trim() === '')
        return undefined;
    const plain = Number(input);
    return Number.isFinite(plain) ? plain : undefined;
}
