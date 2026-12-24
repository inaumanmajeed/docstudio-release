const ROUTE_NAMES = [
    'templates',
    'newTemplate',
    'template',
    'components',
    'newComponent',
    'component',
    'assets',
];
function parts(path) {
    return path.split('/').filter((segment) => segment.length > 0);
}
function dynamicCount(expected) {
    return expected.filter((segment) => segment.startsWith(':')).length;
}
function bindingsOf(routes) {
    return ROUTE_NAMES.flatMap((name) => (routes?.[name] ?? []).map((path) => ({ name, expected: parts(path) }))).sort((a, b) => dynamicCount(a.expected) - dynamicCount(b.expected));
}
export function firstPath(routes, name) {
    return routes?.[name]?.[0];
}
export function hrefFor(routes, name, id = '') {
    const path = firstPath(routes, name);
    return path === undefined ? undefined : path.replace(':id', encodeURIComponent(id));
}
export function matchRoute(routes, pathname) {
    const actual = parts(pathname);
    for (const { name, expected } of bindingsOf(routes)) {
        const same = expected.length === actual.length &&
            expected.every((segment, index) => segment.startsWith(':') || segment === actual[index]);
        if (!same)
            continue;
        const at = expected.indexOf(':id');
        return { name, id: at < 0 ? undefined : decodeURIComponent(actual[at] ?? '') };
    }
    return undefined;
}
