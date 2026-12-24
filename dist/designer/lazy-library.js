import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { parseComponentRef } from '../core/index.js';
import { referencesOf } from './references.js';
const MAX_REFERENCES = 1000;
export function missingReferences(document, library) {
    const queue = [...referencesOf(document)];
    const seen = new Set(queue);
    const missing = [];
    for (let ref = queue.shift(); ref !== undefined; ref = queue.shift()) {
        const { name, version } = parseComponentRef(ref);
        if (version === undefined)
            continue;
        const record = library.get(name, version);
        if (record === undefined) {
            missing.push({ name, version });
            continue;
        }
        for (const next of referencesOf(record.template)) {
            if (seen.has(next) || seen.size >= MAX_REFERENCES)
                continue;
            seen.add(next);
            queue.push(next);
        }
    }
    return missing;
}
export function useLazyLibrary(library, document) {
    const [loaded, setLoaded] = useState(0);
    const pending = useRef(new Map());
    const load = useCallback((name, version) => {
        if (library?.load === undefined || library.get(name, version) !== undefined) {
            return Promise.resolve();
        }
        const ref = `${name}@${version}`;
        const running = pending.current.get(ref);
        if (running !== undefined)
            return running;
        const request = library
            .load(name, version)
            .then(() => {
            setLoaded((count) => count + 1);
        }, () => undefined)
            .finally(() => {
            pending.current.delete(ref);
        });
        pending.current.set(ref, request);
        return request;
    }, [library]);
    const wrapped = useMemo(() => {
        if (library?.load === undefined)
            return library;
        return {
            list: () => library.list(),
            get: (name, version) => library.get(name, version),
            publish: (request) => library.publish(request),
            load,
        };
    }, [library, load, loaded]);
    useEffect(() => {
        if (wrapped?.load === undefined)
            return;
        for (const { name, version } of missingReferences(document, wrapped))
            void load(name, version);
    }, [wrapped, load, document]);
    return wrapped;
}
