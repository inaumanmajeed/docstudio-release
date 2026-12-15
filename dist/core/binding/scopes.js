export function enterItem(parent, item, index, rows, alias) {
    return {
        root: parent.root,
        current: item,
        parent,
        index,
        rows,
        props: parent.props,
        alias,
    };
}
export function enterProps(scope, props) {
    return {
        root: scope.root,
        current: scope.current,
        parent: scope.parent,
        index: scope.index,
        rows: scope.rows,
        props,
        alias: scope.alias,
    };
}
export function createItemCursor(parent, rows, alias) {
    const scope = {
        root: parent.root,
        current: null,
        parent,
        index: 0,
        rows,
        props: parent.props,
        alias,
    };
    return {
        at(index) {
            scope.current = rows[index] ?? null;
            scope.index = index;
            return scope;
        },
    };
}
