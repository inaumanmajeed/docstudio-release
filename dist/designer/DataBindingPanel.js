import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { bindingIndex } from '../core/index.js';
import { useDesigner, useEditorState } from './context.js';
import { entryForPointer } from './model.js';
import { Badge } from './ui/Badge.js';
import { EmptyState } from './ui/primitives.js';
function primaryBindingTarget(type) {
    switch (type) {
        case 'text':
            return { path: ['content'], value: (key) => [{ path: key }] };
        case 'image':
            return { path: ['src'], value: (key) => ({ path: key }) };
        case 'qr':
        case 'barcode':
            return { path: ['value'], value: (key) => ({ path: key }) };
        case 'checkbox':
            return { path: ['checked'], value: (key) => ({ path: key }) };
        default:
            return undefined;
    }
}
function matches(entry, query) {
    if (query === '')
        return true;
    const needle = query.toLowerCase();
    return entry.path.toLowerCase().includes(needle) || entry.type.toLowerCase().includes(needle);
}
function KeyRow(props) {
    const ctx = useDesigner();
    const state = useEditorState(ctx.editor);
    const [open, setOpen] = useState(false);
    const { entry } = props;
    const selectedId = state.selection.length === 1 ? state.selection[0] : undefined;
    const selectedEntry = selectedId === undefined ? undefined : state.index.entries.get(selectedId);
    const target = selectedEntry === undefined ? undefined : primaryBindingTarget(selectedEntry.type);
    const apply = () => {
        if (selectedEntry === undefined || target === undefined)
            return;
        const result = ctx.editor.execute({
            kind: 'set',
            target: { kind: 'node', id: selectedEntry.id },
            path: target.path,
            value: target.value(entry.path),
        });
        ctx.announce(result.ok
            ? `${ctx.messages.applied}: ${entry.path}`
            : `${ctx.messages.refused}: ${result.reason}`);
    };
    return (_jsxs("li", { className: "dsd-bind-key", children: [_jsxs("button", { type: "button", className: "dsd-row dsd-bind-row", "aria-expanded": open, onClick: () => {
                    setOpen((value) => !value);
                }, children: [_jsx("code", { className: "dsd-row-name", children: entry.path }), _jsx("span", { className: "dsd-asset-meta", children: entry.type }), _jsx(Badge, { variant: "status", label: entry.status === 'bound' ? ctx.messages.bound : ctx.messages.unbound, tone: entry.status === 'bound' ? 'primary' : 'neutral' })] }), open ? (_jsxs("div", { className: "dsd-bind-detail", children: [entry.boundAt.length === 0 ? null : (_jsx("ul", { className: "dsd-bind-locations", children: entry.boundAt.map((pointer) => {
                            const owner = entryForPointer(state.index, pointer);
                            return (_jsx("li", { children: _jsx("button", { type: "button", className: "dsd-btn", disabled: owner === undefined, onClick: () => {
                                        if (owner !== undefined)
                                            ctx.editor.select([owner.id]);
                                    }, children: owner === undefined ? pointer : `${owner.type} (#${owner.id})` }) }, pointer));
                        }) })), entry.status === 'unbound' ? (_jsx("button", { type: "button", className: "dsd-btn dsd-primary", disabled: ctx.readOnly || target === undefined, title: target === undefined
                            ? ctx.messages.selectBindableElement
                            : `${ctx.messages.applyBinding}: ${entry.path}`, onClick: apply, children: ctx.messages.applyBinding })) : null] })) : null] }));
}
export function DataBindingPanel() {
    const ctx = useDesigner();
    const state = useEditorState(ctx.editor);
    const [query, setQuery] = useState('');
    const result = useMemo(() => state.template === undefined || ctx.data.schema === undefined
        ? { keys: [], missing: [] }
        : bindingIndex(state.template, ctx.data.schema), [state.template, ctx.data.schema]);
    const shown = useMemo(() => result.keys.filter((entry) => matches(entry, query)), [result.keys, query]);
    if (ctx.data.schema === undefined) {
        return _jsx(EmptyState, { icon: "data", title: ctx.messages.noSchemaForBindings });
    }
    return (_jsxs("div", { className: "dsd-bind-workbench", children: [_jsx("div", { className: "dsd-asset-search", children: _jsx("input", { type: "search", "aria-label": ctx.messages.searchBindings, placeholder: ctx.messages.searchBindings, value: query, onChange: (event) => {
                        setQuery(event.target.value);
                    } }) }), result.missing.length === 0 ? null : (_jsx("p", { className: "dsd-error", role: "alert", children: `${String(result.missing.length)} ${ctx.messages.missingBindingPaths}` })), shown.length === 0 ? (_jsx(EmptyState, { icon: "data", title: result.keys.length === 0 ? ctx.messages.noBindablePaths : ctx.messages.noBindingsMatch })) : (_jsx("ul", { className: "dsd-tree dsd-bind-list", "aria-label": ctx.messages.bindingPaths, children: shown.map((entry) => (_jsx(KeyRow, { entry: entry }, entry.path))) }))] }));
}
