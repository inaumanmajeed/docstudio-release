import { isJsonValue } from '../core/index.js';
export const MAX_DRAFT_CHARS = 1_000_000;
const PREFIX = 'docstudio:draft:';
export function createDraftStore(draftKey, storage) {
    const key = `${PREFIX}${draftKey}`;
    const attempt = (run, otherwise) => {
        try {
            const target = storage();
            return target === undefined ? otherwise : run(target);
        }
        catch {
            return otherwise;
        }
    };
    const clear = () => attempt((target) => {
        target.removeItem(key);
        return true;
    }, false);
    return {
        read: () => attempt((target) => {
            const text = target.getItem(key);
            if (text === null || text.length > MAX_DRAFT_CHARS)
                return undefined;
            const parsed = JSON.parse(text);
            return isJsonValue(parsed) ? parsed : undefined;
        }, undefined),
        write: (template) => {
            const text = JSON.stringify(template);
            if (text.length > MAX_DRAFT_CHARS) {
                clear();
                return false;
            }
            return attempt((target) => {
                target.setItem(key, text);
                return true;
            }, false);
        },
        clear,
    };
}
