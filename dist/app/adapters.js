import { createMemoryLibrary, } from '../designer/index.js';
export function createAdapterLibrary(summaries, adapter) {
    const fetched = new Map();
    const published = createMemoryLibrary();
    return {
        list() {
            const added = published.list();
            const merged = summaries.map(({ name, versions }) => ({
                name,
                versions: [...versions, ...(added.find((entry) => entry.name === name)?.versions ?? [])],
            }));
            return [
                ...merged,
                ...added.filter((entry) => !summaries.some(({ name }) => name === entry.name)),
            ];
        },
        get: (name, version) => fetched.get(`${name}@${version}`) ?? published.get(name, version),
        publish: (request) => published.publish(request),
        async load(name, version) {
            fetched.set(`${name}@${version}`, await adapter.loadComponent(name, version));
        },
    };
}
export function createAdapterHistory(id, revisions, adapter) {
    const fetched = new Map();
    return {
        list: () => revisions,
        get: (revision) => fetched.get(revision),
        async load(revision) {
            fetched.set(revision, await adapter.loadRevision(id, revision));
        },
    };
}
