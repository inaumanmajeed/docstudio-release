import { checkBindings } from './bindings.js';
import { listBindingPaths } from './paths.js';
const UNKNOWN_BINDING_PATTERN = /^"(.*)" is not in the data schema/;
export function bindingIndex(template, schema, options = {}) {
    const boundAt = new Map();
    const diagnostics = checkBindings(template, schema, {
        ...(options.limits === undefined ? {} : { limits: options.limits }),
        onResolved: (binding) => {
            const list = boundAt.get(binding.path);
            if (list === undefined)
                boundAt.set(binding.path, [binding.pointer]);
            else
                list.push(binding.pointer);
        },
    });
    const keys = listBindingPaths(schema, {
        ...(options.maxPaths === undefined ? {} : { maxPaths: options.maxPaths }),
    }).map((entry) => {
        const at = boundAt.get(entry.path);
        const status = at === undefined ? 'unbound' : 'bound';
        return { path: entry.path, type: entry.type, status, boundAt: at ?? [] };
    });
    const missing = diagnostics
        .filter((diagnostic) => diagnostic.code === 'UNKNOWN_BINDING')
        .map((diagnostic) => {
        const match = UNKNOWN_BINDING_PATTERN.exec(diagnostic.message);
        return {
            path: match?.[1] ?? diagnostic.message,
            pointer: diagnostic.path,
            message: diagnostic.message,
        };
    });
    return { keys, missing };
}
