export function createMemoryDocumentHistory(initial = []) {
    const revisions = new Map(initial.map((entry) => [entry.revision, entry]));
    return {
        list() {
            return [...revisions.values()]
                .map(({ revision, updatedAt, notes }) => notes === undefined ? { revision, updatedAt } : { revision, updatedAt, notes })
                .sort((a, b) => a.revision - b.revision);
        },
        get(revision) {
            return revisions.get(revision)?.document;
        },
    };
}
