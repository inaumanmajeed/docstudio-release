import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo } from 'react';
import { useDesigner, useEditorState } from './context.js';
import { typeLabel } from './messages.js';
import { EmptyState } from './ui/primitives.js';
import { Icon, typeIcon } from './ui/icons.js';
function zoneOf(pointer) {
    if (pointer.startsWith('/page/header'))
        return 'header';
    if (pointer.startsWith('/page/footer'))
        return 'footer';
    return 'body';
}
export function namedNodes(entries) {
    const result = [];
    for (const entry of entries.values()) {
        const name = entry.node['name'];
        if (typeof name !== 'string' || name === '')
            continue;
        result.push({ id: entry.id, type: entry.type, name, zone: zoneOf(entry.pointer) });
    }
    return result;
}
export function PagesPanel(props) {
    const ctx = useDesigner();
    const state = useEditorState(ctx.editor);
    const entries = useMemo(() => namedNodes(state.index.entries), [state.index]);
    const zones = [
        { key: 'header', label: ctx.messages.header },
        { key: 'body', label: ctx.messages.body },
        { key: 'footer', label: ctx.messages.footer },
    ];
    return (_jsx("section", { className: "dsd-panel dsd-pages", "aria-label": ctx.messages.pages, hidden: props.hidden, children: entries.length === 0 ? (_jsx(EmptyState, { icon: "layers", title: ctx.messages.noNamedNodes })) : (zones.map((zone) => {
            const items = entries.filter((entry) => entry.zone === zone.key);
            if (items.length === 0)
                return null;
            return (_jsxs("div", { className: "dsd-pages-zone", children: [_jsx("h3", { className: "dsd-insp-subhead", children: zone.label }), _jsx("ul", { role: "list", "aria-label": zone.label, children: items.map((entry) => {
                            const selected = state.selection.includes(entry.id);
                            return (_jsx("li", { children: _jsxs("button", { type: "button", className: "dsd-row dsd-pages-row", "aria-selected": selected, "data-page-entry": entry.id, onClick: () => {
                                        ctx.editor.select([entry.id]);
                                    }, children: [_jsx("span", { className: "dsd-row-icon", "aria-hidden": "true", children: _jsx(Icon, { name: typeIcon(entry.type), size: 14 }) }), _jsx("span", { className: "dsd-row-name", children: entry.name }), _jsx("span", { className: "dsd-asset-meta", children: typeLabel(ctx.messages, entry.type) })] }) }, entry.id));
                        }) })] }, zone.key));
        })) }));
}
