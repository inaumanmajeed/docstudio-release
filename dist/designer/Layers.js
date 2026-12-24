import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useDraggable, useDroppable } from '@dnd-kit/core';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useDesigner, useEditorState } from './context.js';
import { declaredSlots } from './component-info.js';
import { scopeFor } from './data-context.js';
import { isExpr } from './expression-edit.js';
import { previewExpression } from './expression-preview.js';
import { containerPointer, isJsonObject } from './model.js';
import { typeLabel } from './messages.js';
import { Badge } from './ui/Badge.js';
import { Icon, typeIcon } from './ui/icons.js';
import { Group } from './ui/primitives.js';
function layerList(list, depth, slotsOf = () => []) {
    if (!Array.isArray(list) || depth > 64)
        return [];
    const result = [];
    for (const node of list) {
        if (!isJsonObject(node) || typeof node['id'] !== 'string' || typeof node['type'] !== 'string')
            continue;
        const id = node['id'];
        const slots = node['slots'];
        const slotRegions = [];
        if (node['type'] === 'component') {
            const present = isJsonObject(slots) ? Object.keys(slots) : [];
            for (const name of [...new Set([...slotsOf(node['ref']), ...present])].sort()) {
                slotRegions.push({
                    id: `${id}::slot:${name}`,
                    type: 'slotRegion',
                    name,
                    region: { owner: id, kind: 'slot', name },
                    children: isJsonObject(slots) ? layerList(slots[name], depth + 1, slotsOf) : [],
                });
            }
        }
        const emptyRegion = node['type'] === 'repeater'
            ? [
                {
                    id: `${id}::empty`,
                    type: 'emptyState',
                    name: undefined,
                    region: { owner: id, kind: 'empty' },
                    children: layerList(node['empty'], depth + 1, slotsOf),
                },
            ]
            : layerList(node['empty'], depth + 1, slotsOf);
        const tableRows = [];
        if (node['type'] === 'table') {
            const addRows = (list, kind) => {
                if (!Array.isArray(list))
                    return;
                list.forEach((row, index) => {
                    const rowId = isJsonObject(row) && typeof row['id'] === 'string' ? row['id'] : undefined;
                    tableRows.push({
                        id: `${id}::${kind}:${String(index)}`,
                        type: 'tableRow',
                        name: undefined,
                        children: [],
                        tableRow: { owner: id, kind, index, rowId },
                    });
                });
            };
            addRows(node['rows'], 'body');
            addRows(node['footer'], 'footer');
        }
        result.push({
            id,
            type: node['type'],
            name: typeof node['name'] === 'string' ? node['name'] : undefined,
            children: [
                ...layerList(node['children'], depth + 1, slotsOf),
                ...emptyRegion,
                ...slotRegions,
                ...tableRows,
            ],
        });
    }
    return result;
}
export function layerGroups(document, slotsOf = () => []) {
    if (!isJsonObject(document))
        return [];
    const page = document['page'];
    const region = (key) => isJsonObject(page) && isJsonObject(page[key])
        ? layerList(page[key]['children'], 0, slotsOf)
        : [];
    return [
        { key: 'header', nodes: region('header') },
        { key: 'body', nodes: layerList(document['body'], 0, slotsOf) },
        { key: 'footer', nodes: region('footer') },
    ];
}
const REGION_SHOW_VALUES = new Set([
    'all',
    'first',
    'notFirst',
    'last',
    'notLast',
    'odd',
    'even',
]);
const REGION_SLOT_VALUES = new Set(['header', 'subheader', 'footer']);
function isRegionSlot(value) {
    return REGION_SLOT_VALUES.has(value);
}
function isRegionShow(value) {
    return REGION_SHOW_VALUES.has(value);
}
export function pageRegions(document) {
    if (!isJsonObject(document))
        return [];
    const page = document['page'];
    if (!isJsonObject(page))
        return [];
    const regions = page['regions'];
    if (!Array.isArray(regions))
        return [];
    const result = [];
    for (const entry of regions) {
        if (!isJsonObject(entry) || typeof entry['id'] !== 'string')
            continue;
        const slot = entry['slot'];
        if (typeof slot !== 'string' || !isRegionSlot(slot))
            continue;
        const show = entry['show'];
        const height = entry['height'];
        const children = entry['children'];
        result.push({
            id: entry['id'],
            slot,
            show: typeof show === 'string' && isRegionShow(show) ? show : 'all',
            height: typeof height === 'number' || height === 'auto' ? height : undefined,
            childCount: Array.isArray(children) ? children.length : 0,
        });
    }
    return result;
}
export function dropZone(rectTop, rectHeight, pointerY, canContain) {
    const ratio = (pointerY - rectTop) / Math.max(rectHeight, 1);
    if (canContain && ratio > 0.25 && ratio < 0.75)
        return 'inside';
    return ratio < 0.5 ? 'before' : 'after';
}
const CONTAINER_TYPES = new Set(['stack', 'row', 'grid', 'section', 'fixed', 'repeater']);
export function canContain(type) {
    return CONTAINER_TYPES.has(type);
}
function problemCount(pointers, entry) {
    return pointers.filter((pointer) => pointer === entry.pointer || pointer.startsWith(`${entry.pointer}/`)).length;
}
function RowMenu(props) {
    const [open, setOpen] = useState(false);
    const [position, setPosition] = useState(undefined);
    const trigger = useRef(null);
    useEffect(() => {
        if (!open)
            return;
        const close = (event) => {
            if (event.target instanceof Node && trigger.current?.contains(event.target) === true)
                return;
            setOpen(false);
        };
        document.addEventListener('pointerdown', close, true);
        return () => {
            document.removeEventListener('pointerdown', close, true);
        };
    }, [open]);
    return (_jsxs(_Fragment, { children: [_jsx("button", { ref: trigger, type: "button", className: "dsd-ibtn dsd-row-act", "aria-label": props.label, "aria-haspopup": "true", "aria-expanded": open, disabled: props.disabled, onPointerDown: (event) => {
                    event.stopPropagation();
                }, onClick: (event) => {
                    event.stopPropagation();
                    const box = trigger.current?.getBoundingClientRect();
                    if (box !== undefined)
                        setPosition({ left: box.left, top: box.bottom + 4 });
                    setOpen((value) => !value);
                }, children: _jsx(Icon, { name: "more", size: 14 }) }), open && position !== undefined
                ? createPortal(_jsx("div", { className: "dsd-row-menu", role: "menu", "aria-label": props.label, style: { left: position.left, top: position.top }, children: props.actions.map((action) => (_jsx("button", { type: "button", role: "menuitem", className: "dsd-row-menu-item", disabled: action.disabled, onClick: () => {
                            setOpen(false);
                            action.onClick();
                        }, children: action.label }, action.label))) }), document.body)
                : null] }));
}
function LayerRow(props) {
    const ctx = useDesigner();
    const state = useEditorState(ctx.editor);
    const { node } = props;
    const entry = state.index.entries.get(node.id);
    const frameOwner = entry !== undefined &&
        entry.container.kind === 'node' &&
        entry.container.list === 'children' &&
        state.index.entries.get(entry.container.id)?.type === 'fixed';
    const region = node.region;
    const regionTarget = region === undefined
        ? undefined
        : region.kind === 'slot'
            ? { kind: 'slot', id: region.owner, name: region.name }
            : { kind: 'node', id: region.owner, list: 'empty' };
    const regionActive = regionTarget !== undefined &&
        ctx.targetContainer !== undefined &&
        containerPointer(state.index, regionTarget) ===
            containerPointer(state.index, ctx.targetContainer);
    const toggleRegionTarget = () => {
        ctx.editor.select([]);
        ctx.setTargetContainer(regionActive ? undefined : regionTarget);
    };
    const tableRow = node.tableRow;
    const tableRowActive = tableRow !== undefined &&
        ctx.tableRowFocus !== undefined &&
        ctx.tableRowFocus.tableId === tableRow.owner &&
        ctx.tableRowFocus.kind === tableRow.kind &&
        ctx.tableRowFocus.index === tableRow.index;
    const focusTableRow = () => {
        if (tableRow === undefined)
            return;
        ctx.editor.select([tableRow.owner]);
        ctx.setTableRowFocus(tableRowActive
            ? undefined
            : { tableId: tableRow.owner, kind: tableRow.kind, index: tableRow.index });
    };
    const selected = state.selection.includes(node.id);
    const draggable = useDraggable({
        id: `layer:${node.id}`,
        data: {
            kind: 'node',
            id: node.id,
            ...(selected && state.selection.length > 1 ? { ids: state.selection } : {}),
        },
        disabled: ctx.readOnly || region !== undefined || tableRow !== undefined,
    });
    const droppable = useDroppable({
        id: `row:${node.id}`,
        data: region === undefined
            ? tableRow === undefined
                ? { kind: 'row', id: node.id }
                : { kind: 'tableRow' }
            : {
                kind: 'region',
                owner: region.owner,
                ...(region.kind === 'slot' ? { slot: region.name } : { list: 'empty' }),
                layerId: node.id,
            },
    });
    const when = entry?.node['when'];
    const hiddenByCondition = when !== undefined &&
        isExpr(when) &&
        (() => {
            const scope = scopeFor(ctx.data, state.index, node.id);
            return (scope.data !== undefined &&
                previewExpression(when, scope.data, { purpose: 'condition' }).text === 'false');
        })();
    const zone = ctx.layerDrop?.id === node.id ? ctx.layerDrop.zone : undefined;
    const count = entry === undefined ? 0 : problemCount(props.pointers, entry);
    const label = tableRow !== undefined
        ? `${tableRow.kind === 'footer' ? ctx.messages.table.footerRow : ctx.messages.table.bodyRow} ${tableRow.rowId ?? String(tableRow.index + 1)}`
        : region === undefined
            ? `${typeLabel(ctx.messages, node.type)}${node.name === undefined ? '' : `: ${node.name}`} (${node.id})`
            : region.kind === 'slot'
                ? `${ctx.messages.library.slot}: ${region.name}`
                : ctx.messages.content.emptyState;
    const move = (direction) => {
        if (entry === undefined)
            return;
        const result = ctx.editor.execute({
            kind: 'move',
            id: node.id,
            container: entry.container,
            index: direction === -1 ? entry.index - 1 : entry.index + 2,
        });
        ctx.announce(result.ok ? ctx.messages.moved : `${ctx.messages.refused}: ${result.reason}`);
    };
    const onKeyDown = (event) => {
        if (ctx.readOnly)
            return;
        if (tableRow !== undefined) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                focusTableRow();
            }
            return;
        }
        if (region !== undefined) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                toggleRegionTarget();
            }
            return;
        }
        if (event.altKey && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
            event.preventDefault();
            move(event.key === 'ArrowUp' ? -1 : 1);
            return;
        }
        if (event.altKey && event.key === 'ArrowRight') {
            event.preventDefault();
            indent();
            return;
        }
        if (event.altKey && event.key === 'ArrowLeft') {
            event.preventDefault();
            outdent();
            return;
        }
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            ctx.editor.select([node.id]);
        }
    };
    const indent = () => {
        if (entry === undefined || entry.index === 0)
            return;
        const parentList = entry.listPointer;
        let previous;
        for (const candidate of state.index.entries.values()) {
            if (candidate.listPointer === parentList && candidate.index === entry.index - 1)
                previous = candidate;
        }
        if (previous === undefined || !canContain(previous.type))
            return;
        const result = ctx.editor.execute({
            kind: 'move',
            id: node.id,
            container: { kind: 'node', id: previous.id, list: 'children' },
            index: Number.MAX_SAFE_INTEGER,
        });
        ctx.announce(result.ok ? ctx.messages.moved : `${ctx.messages.refused}: ${result.reason}`);
    };
    const outdent = () => {
        if (entry === undefined)
            return;
        const container = entry.container;
        if (container.kind !== 'node' && container.kind !== 'slot')
            return;
        const owner = state.index.entries.get(container.id);
        if (owner === undefined)
            return;
        const result = ctx.editor.execute({
            kind: 'move',
            id: node.id,
            container: owner.container,
            index: owner.index + 1,
        });
        ctx.announce(result.ok ? ctx.messages.moved : `${ctx.messages.refused}: ${result.reason}`);
    };
    const dropClass = zone === undefined ? '' : ` dsd-drop-${zone}`;
    const hidden = props.hidden.has(node.id);
    const locked = entry?.node['locked'] === true;
    return (_jsxs("li", { role: "treeitem", "aria-selected": selected, "aria-expanded": node.children.length > 0 ? true : undefined, children: [_jsxs("div", { ref: (element) => {
                    droppable.setNodeRef(element);
                    draggable.setNodeRef(element);
                }, className: `dsd-row${dropClass}${hidden ? ' dsd-hidden' : ''}`, "aria-selected": region === undefined && tableRow === undefined ? selected : undefined, "aria-pressed": tableRow !== undefined ? tableRowActive : region === undefined ? undefined : regionActive, "data-layer": tableRow === undefined ? node.id : undefined, "data-condition": hiddenByCondition ? 'hidden' : undefined, "data-region": region?.kind, "data-table-row": tableRow === undefined ? undefined : tableRow.kind, title: tableRow !== undefined
                    ? label
                    : region === undefined
                        ? undefined
                        : `${ctx.messages.ui.addTo}: ${label}`, onClick: (event) => {
                    if (tableRow !== undefined) {
                        focusTableRow();
                        return;
                    }
                    if (region !== undefined) {
                        toggleRegionTarget();
                        return;
                    }
                    if (event.shiftKey || event.metaKey || event.ctrlKey) {
                        const current = ctx.editor.getState().selection;
                        ctx.editor.select(current.includes(node.id)
                            ? current.filter((item) => item !== node.id)
                            : [...current, node.id]);
                    }
                    else {
                        ctx.editor.select([node.id]);
                    }
                }, onKeyDown: onKeyDown, ...(region === undefined && tableRow === undefined
                    ? draggable.attributes
                    : { tabIndex: 0 }), ...(region === undefined && tableRow === undefined ? draggable.listeners : {}), children: [_jsx("span", { className: "dsd-grip", "aria-hidden": "true", children: _jsx(Icon, { name: "grip", size: 14 }) }), _jsx("span", { className: "dsd-row-icon", "aria-hidden": "true", children: _jsx(Icon, { name: tableRow !== undefined
                                ? 'table'
                                : typeIcon(node.type === 'slotRegion' ? 'slot' : node.type), size: 14 }) }), _jsx("span", { className: "dsd-row-name", title: label, children: label }), hiddenByCondition ? (_jsxs("span", { className: "dsd-cond", title: ctx.messages.content.hiddenByCondition, children: [_jsx(Icon, { name: "eyeOff", size: 12 }), _jsx("span", { className: "dsd-sr", children: `(${ctx.messages.content.hiddenByCondition})` })] })) : null, region === undefined ? (_jsx("button", { type: "button", className: "dsd-ibtn dsd-row-act", "aria-pressed": hidden, "aria-label": `Hide ${node.id}`, onPointerDown: (event) => {
                            event.stopPropagation();
                        }, onClick: (event) => {
                            event.stopPropagation();
                            props.toggleHidden(node.id);
                        }, children: _jsx(Icon, { name: hidden ? 'eyeOff' : 'eye', size: 14 }) })) : null, region === undefined && tableRow === undefined ? (_jsx("button", { type: "button", className: "dsd-ibtn dsd-row-act", "aria-pressed": locked, "aria-label": `${locked ? ctx.messages.ui.unlockElement : ctx.messages.ui.lockElement} ${node.id}`, disabled: ctx.readOnly, onPointerDown: (event) => {
                            event.stopPropagation();
                        }, onKeyDown: (event) => {
                            event.stopPropagation();
                        }, onClick: (event) => {
                            event.stopPropagation();
                            const result = ctx.editor.execute({
                                kind: 'set',
                                target: { kind: 'node', id: node.id },
                                path: ['locked'],
                                value: locked ? undefined : true,
                            });
                            if (!result.ok)
                                ctx.announce(`${ctx.messages.refused}: ${result.reason}`);
                        }, children: _jsx(Icon, { name: locked ? 'lock' : 'unlock', size: 14 }) })) : null, region === undefined && tableRow === undefined && entry !== undefined ? (_jsxs(_Fragment, { children: [_jsx("button", { type: "button", className: "dsd-ibtn dsd-row-act", "aria-label": `${ctx.messages.wrap} ${node.id}`, disabled: ctx.readOnly || locked || frameOwner, onPointerDown: (event) => {
                                    event.stopPropagation();
                                }, onClick: (event) => {
                                    event.stopPropagation();
                                    const result = ctx.editor.execute({ kind: 'wrap', ids: [node.id], type: 'stack' });
                                    if (!result.ok)
                                        ctx.announce(`${ctx.messages.refused}: ${result.reason}`);
                                }, children: _jsx(Icon, { name: "wrap", size: 14 }) }), _jsx(RowMenu, { label: `${ctx.messages.ui.moreActions} ${node.id}`, disabled: ctx.readOnly, actions: [
                                    {
                                        label: ctx.messages.duplicate,
                                        disabled: locked,
                                        onClick: () => {
                                            const result = ctx.editor.execute({ kind: 'duplicate', id: node.id });
                                            if (!result.ok)
                                                ctx.announce(`${ctx.messages.refused}: ${result.reason}`);
                                        },
                                    },
                                    {
                                        label: ctx.messages.unwrap,
                                        disabled: locked || frameOwner || !Array.isArray(entry.node['children']),
                                        onClick: () => {
                                            const result = ctx.editor.execute({ kind: 'unwrap', id: node.id });
                                            if (!result.ok)
                                                ctx.announce(`${ctx.messages.refused}: ${result.reason}`);
                                        },
                                    },
                                    {
                                        label: ctx.messages.delete,
                                        disabled: locked,
                                        onClick: () => {
                                            const result = ctx.editor.execute({ kind: 'delete', ids: [node.id] });
                                            if (!result.ok)
                                                ctx.announce(`${ctx.messages.refused}: ${result.reason}`);
                                        },
                                    },
                                ] })] })) : null, count > 0 ? (_jsx(Badge, { variant: "numeric", count: count, label: `${String(count)} ${count === 1 ? 'problem' : 'problems'}` })) : null] }), node.children.length > 0 ? (_jsx("ul", { role: "group", className: "dsd-tree", children: node.children.map((child) => (_jsx(LayerRow, { node: child, pointers: props.pointers, hidden: props.hidden, toggleHidden: props.toggleHidden }, child.id))) })) : null] }));
}
function RegionSection(props) {
    const ctx = useDesigner();
    const id = `region:${props.region}`;
    const droppable = useDroppable({
        id: `row:${id}`,
        data: { kind: 'region', zone: props.region, layerId: id },
    });
    const [open, setOpen] = useState(props.region === 'body');
    const bodyId = useId();
    const active = ctx.targetContainer !== undefined && ctx.targetContainer.kind === props.region;
    const over = ctx.layerDrop?.id === id;
    return (_jsxs("div", { className: "dsd-group dsd-region-group", "data-open": open, children: [_jsxs("button", { type: "button", ref: droppable.setNodeRef, className: `dsd-group-head dsd-region-head${over ? ' dsd-drop-inside' : ''}`, "aria-expanded": open, "aria-controls": bodyId, "aria-pressed": active, title: `${ctx.messages.ui.addTo}: ${props.label}`, disabled: ctx.readOnly, onClick: () => {
                    ctx.editor.select([]);
                    if (open) {
                        setOpen(false);
                        if (active)
                            ctx.setTargetContainer(undefined);
                    }
                    else {
                        setOpen(true);
                        ctx.setTargetContainer({ kind: props.region });
                    }
                }, children: [_jsx(Icon, { name: open ? 'chevronDown' : 'chevronRight', size: 14 }), _jsx("span", { children: props.label })] }), _jsx("div", { id: bodyId, className: "dsd-group-body", hidden: !open, children: props.children })] }));
}
function regionShowLabel(messages, show) {
    switch (show) {
        case 'all':
            return messages.regionShowAll;
        case 'first':
            return messages.regionShowFirst;
        case 'notFirst':
            return messages.regionShowNotFirst;
        case 'last':
            return messages.regionShowLast;
        case 'notLast':
            return messages.regionShowNotLast;
        case 'odd':
            return messages.regionShowOdd;
        case 'even':
            return messages.regionShowEven;
    }
}
function regionSlotLabel(messages, slot) {
    switch (slot) {
        case 'header':
            return messages.header;
        case 'subheader':
            return messages.subheader;
        case 'footer':
            return messages.footer;
    }
}
function PageRegionsList(props) {
    const ctx = useDesigner();
    if (props.regions.length === 0)
        return null;
    return (_jsx(Group, { title: ctx.messages.regions, defaultOpen: false, children: _jsx("ul", { role: "list", className: "dsd-tree dsd-region-list", "aria-label": ctx.messages.regions, children: props.regions.map((region) => (_jsxs("li", { className: "dsd-row dsd-region-row", "data-region-id": region.id, children: [_jsx("span", { className: "dsd-row-icon", "aria-hidden": "true", children: _jsx(Icon, { name: "slot", size: 14 }) }), _jsxs("span", { className: "dsd-row-name", children: [regionSlotLabel(ctx.messages, region.slot), ': ', regionShowLabel(ctx.messages, region.show)] }), region.childCount > 0 ? (_jsx(Badge, { variant: "numeric", count: region.childCount, label: `${String(region.childCount)} ${region.childCount === 1 ? 'element' : 'elements'}` })) : null] }, region.id))) }) }));
}
export function Layers(props) {
    const ctx = useDesigner();
    const state = useEditorState(ctx.editor);
    const groups = useMemo(() => layerGroups(state.document, (ref) => declaredSlots(ctx.library, ref)), [state.document, ctx.library]);
    const regions = useMemo(() => pageRegions(state.document), [state.document]);
    const pointers = [...state.diagnostics, ...ctx.compileDiagnostics, ...ctx.bindingDiagnostics]
        .filter((d) => d.severity === 'error' || d.severity === 'warning')
        .map((d) => d.path);
    const labels = {
        header: ctx.messages.header,
        body: ctx.messages.body,
        footer: ctx.messages.footer,
    };
    return (_jsxs("section", { className: "dsd-panel dsd-layers", "aria-label": ctx.messages.layers, hidden: props.panelHidden, children: [groups.map((group) => (_jsx(RegionSection, { region: group.key, label: labels[group.key], children: _jsx("ul", { role: "tree", className: "dsd-tree", "aria-label": labels[group.key], children: group.nodes.map((node) => (_jsx(LayerRow, { node: node, pointers: pointers, hidden: props.hidden, toggleHidden: props.toggleHidden }, node.id))) }) }, group.key))), _jsx(PageRegionsList, { regions: regions })] }));
}
