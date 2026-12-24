const CONTAINERS = new Set(['stack', 'row', 'grid', 'section', 'fixed', 'repeater']);
export function insertTarget(index, selectedId) {
    const entry = selectedId === undefined ? undefined : index.entries.get(selectedId);
    if (entry === undefined)
        return { container: { kind: 'body' }, index: undefined };
    if (CONTAINERS.has(entry.type)) {
        return { container: { kind: 'node', id: entry.id, list: 'children' }, index: undefined };
    }
    return { container: entry.container, index: entry.index + 1 };
}
export function resolveInsertTarget(index, selection, target) {
    if (target !== undefined && selection.length === 0) {
        return { container: target, index: undefined };
    }
    return insertTarget(index, selection[0]);
}
function inPageArea(index, container) {
    if (container.kind === 'header' || container.kind === 'footer')
        return true;
    if (container.kind === 'body')
        return false;
    return index.entries.get(container.id)?.pointer.startsWith('/page/') === true;
}
export function placedTarget(placement, index, requested) {
    if (placement === 'header' || placement === 'footer') {
        return { container: { kind: placement }, index: undefined };
    }
    if (placement === 'body' && inPageArea(index, requested.container)) {
        return { container: { kind: 'body' }, index: undefined };
    }
    return requested;
}
