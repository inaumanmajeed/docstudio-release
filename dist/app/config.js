const ROUTE_NAMES = [
    'templates',
    'newTemplate',
    'template',
    'components',
    'newComponent',
    'component',
    'assets',
];
function shapeOf(path) {
    return path
        .split('/')
        .map((segment) => (segment.startsWith(':') ? ':' : segment))
        .join('/');
}
export function checkRoutes(routes) {
    const problems = [];
    const owners = new Map();
    for (const name of ROUTE_NAMES) {
        for (const path of routes?.[name] ?? []) {
            const shape = shapeOf(path);
            const owner = owners.get(shape);
            if (owner !== undefined && owner !== name) {
                problems.push(`routes "${owner}" and "${name}" are both bound to "${path}"`);
                continue;
            }
            owners.set(shape, name);
        }
    }
    return problems;
}
export function defineConfig(config) {
    const problems = checkRoutes(config.routes);
    if (problems.length > 0)
        throw new Error(`docstudio.config: ${problems.join('; ')}`);
    return config;
}
