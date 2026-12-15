import { cloneJson, createDefaultRegistry, isJsonValue, migrate, validateTemplate, } from '../core/index.js';
const EMPTY = {};
function differsOnlyInVersion(original, migrated) {
    return (typeof original === 'object' &&
        original !== null &&
        !Array.isArray(original) &&
        JSON.stringify({ ...migrated, schemaVersion: original['schemaVersion'] }) ===
            JSON.stringify(original));
}
export function prepareTemplate(input, migrations, registry = createDefaultRegistry()) {
    if (!isJsonValue(input)) {
        return {
            status: 'failed',
            original: EMPTY,
            document: EMPTY,
            applied: [],
            diagnostics: [
                {
                    code: 'INVALID_JSON_VALUE',
                    severity: 'error',
                    message: 'the template is not JSON',
                    path: '',
                },
            ],
        };
    }
    const original = cloneJson(input);
    const result = migrate(original, migrations === undefined ? {} : { registry: migrations });
    if (result.template === undefined) {
        return {
            status: 'failed',
            original,
            document: original,
            applied: [],
            diagnostics: result.diagnostics,
        };
    }
    if (result.applied.length === 0 || differsOnlyInVersion(original, result.template)) {
        return {
            status: 'current',
            original,
            document: original,
            applied: [],
            diagnostics: result.diagnostics,
        };
    }
    const checked = validateTemplate(result.template, { registry });
    if (!checked.valid) {
        return {
            status: 'failed',
            original,
            document: original,
            applied: result.applied,
            diagnostics: [
                ...result.diagnostics,
                ...checked.diagnostics.filter((entry) => entry.severity === 'error'),
            ],
        };
    }
    return {
        status: 'migrated',
        original,
        document: result.template,
        applied: result.applied,
        diagnostics: [...result.diagnostics, ...checked.diagnostics],
    };
}
export function isPending(outcome, document) {
    if (outcome === undefined || outcome.status === 'current')
        return false;
    return JSON.stringify(document) === JSON.stringify(outcome.original);
}
