import { useCallback, useEffect, useRef, useState } from 'react';
import { createDraftStore } from './drafts.js';
const WRITE_DELAY_MS = 1000;
function browserStorage() {
    return typeof window === 'undefined' ? undefined : window.localStorage;
}
export function useDraft(editor, state, draftKey, readOnly) {
    const [store] = useState(() => draftKey === undefined ? undefined : createDraftStore(draftKey, browserStorage));
    const [offered, setOffered] = useState(() => {
        const draft = store?.read();
        return draft === undefined || JSON.stringify(draft) === JSON.stringify(state.document)
            ? undefined
            : draft;
    });
    const [rejected, setRejected] = useState(false);
    const pending = useRef(undefined);
    const flush = useCallback(() => {
        if (pending.current === undefined)
            return;
        store?.write(pending.current);
        pending.current = undefined;
    }, [store]);
    useEffect(() => {
        if (store === undefined || readOnly || offered !== undefined)
            return;
        if (!state.dirty) {
            pending.current = undefined;
            store.clear();
            return;
        }
        pending.current = state.document;
        const timer = setTimeout(flush, WRITE_DELAY_MS);
        return () => {
            clearTimeout(timer);
        };
    }, [store, readOnly, offered, state.document, state.dirty, flush]);
    useEffect(() => {
        window.addEventListener('pagehide', flush);
        return () => {
            window.removeEventListener('pagehide', flush);
            flush();
        };
    }, [flush]);
    if (offered === undefined || readOnly)
        return undefined;
    return {
        rejected,
        restore: () => {
            const result = editor.execute({ kind: 'replaceDocument', document: offered });
            if (result.ok)
                setOffered(undefined);
            else
                setRejected(true);
        },
        discard: () => {
            store?.clear();
            setOffered(undefined);
        },
    };
}
