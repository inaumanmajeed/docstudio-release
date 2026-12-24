export const DEFAULT_MAX_OPEN_SECTIONS = 2;
export function toggleSection(open, key, present, maxOpen) {
    const shown = open.filter((entry) => present.includes(entry));
    if (shown.includes(key))
        return shown.filter((entry) => entry !== key);
    return [...shown, key].slice(-Math.max(1, maxOpen));
}
