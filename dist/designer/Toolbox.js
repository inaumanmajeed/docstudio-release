import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useDraggable } from '@dnd-kit/core';
import { useDesigner, useEditorState } from './context.js';
import { uniqueId } from './factory.js';
import { resolveInsertTarget } from './insert-target.js';
import { typeLabel } from './messages.js';
import { Icon, typeIcon } from './ui/icons.js';
import { Group } from './ui/primitives.js';
function ToolItem(props) {
    const ctx = useDesigner();
    const state = useEditorState(ctx.editor);
    const { attributes, listeners, setNodeRef } = useDraggable({
        id: `tool:${props.type}`,
        data: { kind: 'tool', type: props.type },
        disabled: ctx.readOnly,
    });
    const label = typeLabel(ctx.messages, props.type);
    const insert = () => {
        const where = resolveInsertTarget(state.index, state.selection, ctx.targetContainer);
        const result = ctx.editor.execute({
            kind: 'insertType',
            container: where.container,
            ...(where.index === undefined ? {} : { index: where.index }),
            type: props.type,
        });
        if (result.ok)
            ctx.closeDrawers();
        ctx.announce(result.ok
            ? `${ctx.messages.inserted}: ${label}`
            : `${ctx.messages.refused}: ${result.reason}`);
    };
    return (_jsxs("button", { type: "button", ref: setNodeRef, className: "dsd-btn dsd-tool", disabled: ctx.readOnly, onClick: insert, "data-tool": props.type, ...attributes, ...listeners, children: [_jsx(Icon, { name: typeIcon(props.type), size: 16 }), _jsx("span", { children: label })] }));
}
function PresetToolItem(props) {
    const ctx = useDesigner();
    const state = useEditorState(ctx.editor);
    const insert = () => {
        const where = resolveInsertTarget(state.index, state.selection, ctx.targetContainer);
        const node = { ...props.node, id: uniqueId(state.index, props.id, new Set()) };
        const result = ctx.editor.execute({
            kind: 'insert',
            container: where.container,
            ...(where.index === undefined ? {} : { index: where.index }),
            node,
        });
        if (result.ok)
            ctx.closeDrawers();
        ctx.announce(result.ok
            ? `${ctx.messages.inserted}: ${props.label}`
            : `${ctx.messages.refused}: ${result.reason}`);
    };
    return (_jsxs("button", { type: "button", className: "dsd-btn dsd-tool", disabled: ctx.readOnly, onClick: insert, "data-preset": props.id, children: [_jsx(Icon, { name: props.icon, size: 16 }), _jsx("span", { children: props.label })] }));
}
const SIGNATURE_PRESET = {
    type: 'image',
    src: 'asset:signature',
    alt: 'Signature',
    width: 50,
    height: 20,
};
const SPACER_PRESET = {
    type: 'stack',
    children: [],
    height: 24,
};
const PAGE_BREAK_PRESET = {
    type: 'stack',
    children: [],
    height: 0,
    break: { before: true },
};
const DATE_STAMP_PRESET = {
    type: 'text',
    content: [{ fn: 'format', args: ['date', { path: 'meta.generatedAt' }, 'medium'] }],
};
const CONTENT = new Set([
    'text',
    'image',
    'divider',
    'shape',
    'pageNumber',
    'qr',
    'barcode',
    'fieldList',
    'icon',
    'checkbox',
]);
const LAYOUT = new Set(['stack', 'row', 'grid', 'fixed', 'section']);
const DATA = new Set(['table', 'repeater']);
export function Toolbox(props) {
    const ctx = useDesigner();
    const ui = ctx.messages.ui;
    const types = ctx.registry
        .types()
        .filter((type) => Object.hasOwn(ctx.factories, type))
        .sort();
    const categories = [
        { label: ui.groupContent, items: types.filter((type) => CONTENT.has(type)) },
        { label: ui.groupLayout, items: types.filter((type) => LAYOUT.has(type)) },
        { label: ui.categoryData, items: types.filter((type) => DATA.has(type)) },
        {
            label: ui.categoryOther,
            items: types.filter((type) => !CONTENT.has(type) && !LAYOUT.has(type) && !DATA.has(type)),
        },
    ].filter((category) => category.items.length > 0);
    return (_jsx("section", { className: "dsd-panel dsd-toolbox", "aria-label": ctx.messages.toolbox, hidden: props.hidden, children: _jsx(Group, { title: ctx.messages.toolbox, defaultOpen: true, children: categories.map((category) => (_jsx(Group, { title: category.label, children: _jsxs("div", { className: "dsd-tools", children: [category.items.map((type) => (_jsx(ToolItem, { type: type }, type))), category.label === ui.groupContent ? (_jsxs(_Fragment, { children: [_jsx(PresetToolItem, { id: "signature", label: ui.signature, icon: "signature", node: SIGNATURE_PRESET }), _jsx(PresetToolItem, { id: "date-stamp", label: ui.dateStamp, icon: "calendar", node: DATE_STAMP_PRESET })] })) : null, category.label === ui.groupLayout ? (_jsxs(_Fragment, { children: [_jsx(PresetToolItem, { id: "spacer", label: ui.spacer, icon: "spacer", node: SPACER_PRESET }), _jsx(PresetToolItem, { id: "page-break", label: ui.pageBreak, icon: "pageBreak", node: PAGE_BREAK_PRESET })] })) : null] }) }, category.label))) }) }));
}
