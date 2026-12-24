import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { useDesigner, useEditorState } from './context.js';
import { uniqueId } from './factory.js';
import { resolveInsertTarget } from './insert-target.js';
import { EmptyState, IconButton } from './ui/primitives.js';
import { Icon } from './ui/icons.js';
function formatSize(bytes) {
    if (bytes < 1024)
        return `${String(bytes)} B`;
    if (bytes < 1024 * 1024)
        return `${String(Math.round(bytes / 1024))} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
function matches(asset, query) {
    if (query === '')
        return true;
    const needle = query.toLowerCase();
    return asset.id.toLowerCase().includes(needle) || asset.mime.toLowerCase().includes(needle);
}
function AssetCard(props) {
    const ctx = useDesigner();
    const state = useEditorState(ctx.editor);
    const preview = ctx.assets?.resolve(props.asset.id);
    const insert = () => {
        const where = resolveInsertTarget(state.index, state.selection, ctx.targetContainer);
        const node = {
            id: uniqueId(state.index, props.asset.id, new Set()),
            type: 'image',
            src: `asset:${props.asset.id}`,
            alt: props.asset.id,
            width: 40,
            height: 30,
        };
        const result = ctx.editor.execute({
            kind: 'insert',
            container: where.container,
            ...(where.index === undefined ? {} : { index: where.index }),
            node,
        });
        ctx.announce(result.ok
            ? `${ctx.messages.inserted}: ${props.asset.id}`
            : `${ctx.messages.refused}: ${result.reason}`);
    };
    return (_jsxs("button", { type: "button", className: "dsd-asset-card", disabled: ctx.readOnly, onClick: insert, "data-asset": props.asset.id, title: props.asset.id, children: [_jsx("span", { className: "dsd-asset-thumb", "aria-hidden": "true", children: preview === undefined ? _jsx(Icon, { name: "image", size: 20 }) : _jsx("img", { src: preview, alt: "" }) }), _jsx("span", { className: "dsd-asset-name", children: props.asset.id }), _jsxs("span", { className: "dsd-asset-meta", children: [props.asset.mime, ' · ', formatSize(props.asset.size)] })] }));
}
export function AssetsPanel(props) {
    const ctx = useDesigner();
    const [query, setQuery] = useState('');
    const all = useMemo(() => ctx.assets?.list() ?? [], [ctx.assets]);
    const shown = useMemo(() => all.filter((asset) => matches(asset, query)), [all, query]);
    return (_jsxs("section", { className: "dsd-panel dsd-assets", "aria-label": ctx.messages.assets, hidden: props.hidden, children: [_jsxs("div", { className: "dsd-asset-search", children: [_jsx("input", { type: "search", "aria-label": ctx.messages.searchAssets, placeholder: ctx.messages.searchAssets, value: query, onChange: (event) => {
                            setQuery(event.target.value);
                        } }), query === '' ? null : (_jsx(IconButton, { icon: "x", label: ctx.messages.clearSearch, onClick: () => {
                            setQuery('');
                        } }))] }), all.length === 0 ? (_jsx(EmptyState, { icon: "image", title: ctx.messages.noAssets })) : shown.length === 0 ? (_jsx(EmptyState, { icon: "image", title: ctx.messages.noAssetsMatch })) : (_jsx("div", { className: "dsd-asset-grid", children: shown.map((asset) => (_jsx(AssetCard, { asset: asset }, asset.id))) }))] }));
}
