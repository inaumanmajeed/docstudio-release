import { typeLabel } from './messages.js';
import { entryForPointer } from './model.js';
function zoneLabel(container) {
    switch (container.kind) {
        case 'header':
            return 'Header';
        case 'footer':
            return 'Footer';
        case 'body':
            return 'Body';
        case 'node':
        case 'slot':
            return undefined;
    }
}
export function formatDiagnostic(diagnostic, index, messages) {
    const entry = entryForPointer(index, diagnostic.path);
    if (entry === undefined) {
        return { message: diagnostic.message, location: diagnostic.path };
    }
    const zone = zoneLabel(entry.container);
    const type = typeLabel(messages, entry.type);
    return {
        message: diagnostic.message,
        location: zone === undefined ? `${type} (#${entry.id})` : `${zone}, ${type} (#${entry.id})`,
    };
}
