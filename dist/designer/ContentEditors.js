import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { isFunctionName, isJsonValue, } from '../core/index.js';
import { useDesigner } from './context.js';
import { pathChoices } from './data-context.js';
import { FUNCTION_DESCRIPTORS } from './descriptors.js';
import { ExpressionEditor } from './ExpressionEditor.js';
import { isExpr } from './expression-edit.js';
import { previewEnvironment, previewExpression } from './expression-preview.js';
import { insertItem, moveItem, removeItem, replaceItem, summarizeSegment } from './list-edit.js';
import { isJsonObject } from './model.js';
import { StyleProps } from './StyleProps.js';
import { IconButton } from './ui/primitives.js';
function useNodeSetter(entry) {
    const ctx = useDesigner();
    return (key, value, coalesce) => {
        const result = ctx.editor.execute({ kind: 'set', target: { kind: 'node', id: entry.id }, path: [key], value }, coalesce === undefined ? {} : { coalesceKey: coalesce });
        if (!result.ok)
            ctx.announce(`${ctx.messages.refused}: ${result.reason}`);
    };
}
function describeFunction(name) {
    return isFunctionName(name) ? FUNCTION_DESCRIPTORS[name].label : name;
}
export function SegmentsEditor(props) {
    const ctx = useDesigner();
    const t = ctx.messages.content;
    const set = useNodeSetter(props.entry);
    const [open, setOpen] = useState(undefined);
    const raw = props.entry.node['content'];
    const content = Array.isArray(raw) ? raw : [];
    const commit = (next, coalesce) => {
        set('content', [...next], coalesce);
    };
    return (_jsxs("div", { className: "dsd-segments", role: "group", "aria-label": t.segments, children: [_jsx("h3", { children: t.segments }), _jsx("ol", { className: "dsd-segment-list", "aria-label": t.segments, children: content.map((segment, index) => {
                    const summary = isExpr(segment) ? summarizeSegment(segment, describeFunction) : '?';
                    return (_jsxs("li", { "data-segment": index, children: [_jsxs("div", { className: "dsd-segment-row", children: [_jsx("button", { type: "button", className: "dsd-btn dsd-chip", "aria-expanded": open === index, "aria-label": `${t.segment} ${String(index + 1)}: ${summary}`, onClick: () => {
                                            setOpen(open === index ? undefined : index);
                                        }, children: summary }), _jsx(IconButton, { icon: "arrowUp", label: `${t.moveUp} ${String(index + 1)}`, disabled: ctx.readOnly || index === 0, onClick: () => {
                                            commit(moveItem(content, index, index - 1));
                                        } }), _jsx(IconButton, { icon: "arrowDown", label: `${t.moveDown} ${String(index + 1)}`, disabled: ctx.readOnly || index === content.length - 1, onClick: () => {
                                            commit(moveItem(content, index, index + 1));
                                        } }), _jsx(IconButton, { icon: "x", label: `${t.remove} ${String(index + 1)}`, tone: "danger", disabled: ctx.readOnly, onClick: () => {
                                            setOpen(undefined);
                                            commit(removeItem(content, index));
                                        } })] }), open === index && isExpr(segment) ? (_jsx(ExpressionEditor, { label: `${t.segment} ${String(index + 1)}`, value: segment, scope: props.scope, purpose: "text", disabled: ctx.readOnly, onChange: (next) => {
                                    if (isJsonValue(next)) {
                                        commit(replaceItem(content, index, next), `${props.entry.id}:content.${String(index)}`);
                                    }
                                } })) : null] }, index));
                }) }), _jsxs("div", { className: "dsd-add-row", children: [_jsx("button", { type: "button", className: "dsd-btn", disabled: ctx.readOnly, onClick: () => {
                            commit(insertItem(content, 'Text'));
                        }, children: t.addText }), _jsx("button", { type: "button", className: "dsd-btn", disabled: ctx.readOnly, onClick: () => {
                            commit(insertItem(content, { path: pathChoices(props.scope)[0]?.path ?? 'value' }));
                        }, children: t.addBinding })] })] }));
}
export function ConditionEditor(props) {
    const ctx = useDesigner();
    const t = ctx.messages.content;
    const set = useNodeSetter(props.entry);
    const when = props.entry.node['when'];
    return (_jsxs("div", { className: "dsd-condition", role: "group", "aria-label": t.condition, children: [_jsx("h3", { children: t.condition }), when === undefined ? (_jsx("button", { type: "button", className: "dsd-btn", disabled: ctx.readOnly, onClick: () => {
                    set('when', true);
                }, children: t.addCondition })) : (_jsxs(_Fragment, { children: [_jsx(ExpressionEditor, { label: t.condition, value: isExpr(when) ? when : null, scope: props.scope, purpose: "condition", disabled: ctx.readOnly, onChange: (next) => {
                            if (isJsonValue(next))
                                set('when', next, `${props.entry.id}:when`);
                        } }), _jsx("button", { type: "button", className: "dsd-btn", disabled: ctx.readOnly, onClick: () => {
                            set('when', undefined);
                        }, children: t.removeCondition })] }))] }));
}
export function StyleWhenEditor(props) {
    const ctx = useDesigner();
    const t = ctx.messages.content;
    const set = useNodeSetter(props.entry);
    const raw = props.entry.node['styleWhen'];
    const list = Array.isArray(raw) ? raw : [];
    const commit = (next, coalesce) => {
        set('styleWhen', next.length === 0 ? undefined : [...next], coalesce);
    };
    return (_jsxs("div", { className: "dsd-style-when", role: "group", "aria-label": t.conditionalStyles, children: [_jsx("h3", { children: t.conditionalStyles }), list.map((item, index) => {
                const entry = isJsonObject(item) ? item : {};
                const style = isJsonObject(entry['style']) ? entry['style'] : {};
                const write = (when, nextStyle, coalesce) => {
                    commit(replaceItem(list, index, { when: when ?? true, style: nextStyle }), coalesce);
                };
                const when = entry['when'];
                return (_jsxs("fieldset", { className: "dsd-rule", "data-rule": index, children: [_jsx("legend", { children: `${t.rule} ${String(index + 1)}` }), _jsx(ExpressionEditor, { label: `${t.rule} ${String(index + 1)} ${t.condition}`, value: isExpr(when) ? when : null, scope: props.scope, purpose: "condition", disabled: ctx.readOnly, onChange: (next) => {
                                if (isJsonValue(next))
                                    write(next, style, `${props.entry.id}:styleWhen.${String(index)}.when`);
                            } }), _jsx(StyleProps, { style: style, label: `${t.rule} ${String(index + 1)}`, ordinal: String(index + 1), coalescePrefix: `${props.entry.id}.styleWhen.${String(index)}`, onChange: (nextStyle, coalesce) => {
                                write(when, nextStyle, coalesce);
                            } }), _jsx("button", { type: "button", className: "dsd-btn", "aria-label": `${t.moveUp} ${t.rule} ${String(index + 1)}`, disabled: ctx.readOnly || index === 0, onClick: () => {
                                commit(moveItem(list, index, index - 1));
                            }, children: t.moveUp }), _jsx("button", { type: "button", className: "dsd-btn", "aria-label": `${t.moveDown} ${t.rule} ${String(index + 1)}`, disabled: ctx.readOnly || index === list.length - 1, onClick: () => {
                                commit(moveItem(list, index, index + 1));
                            }, children: t.moveDown }), _jsx("button", { type: "button", className: "dsd-btn", "aria-label": `${t.removeRule} ${String(index + 1)}`, disabled: ctx.readOnly, onClick: () => {
                                commit(removeItem(list, index));
                            }, children: t.removeRule })] }, index));
            }), _jsx("button", { type: "button", className: "dsd-btn", disabled: ctx.readOnly, onClick: () => {
                    commit(insertItem(list, { when: true, style: {} }));
                }, children: t.addRule })] }));
}
export function RepeaterTools(props) {
    const ctx = useDesigner();
    const t = ctx.messages.content;
    const source = props.entry.node['source'];
    const environment = previewEnvironment(ctx.editor.getState().document, ctx.formatters);
    const rows = isExpr(source)
        ? previewExpression(source, props.scope.data, {
            purpose: 'collection',
            policy: environment.policy,
            formatters: environment.formatters,
            limits: ctx.editor.limits,
        })
        : undefined;
    return (_jsxs("div", { className: "dsd-repeater", role: "group", "aria-label": ctx.messages.nodeTypes['repeater'] ?? 'repeater', children: [_jsxs("p", { "data-testid": "repeater-rows", children: [t.repeaterRows, ":", ' ', rows === undefined ? '' : rows.state === 'unavailable' ? rows.binding : rows.text] }), _jsx("button", { type: "button", className: "dsd-btn", disabled: ctx.readOnly, onClick: () => {
                    const result = ctx.editor.execute({
                        kind: 'insertType',
                        container: { kind: 'node', id: props.entry.id, list: 'empty' },
                        type: 'text',
                    });
                    ctx.announce(result.ok ? ctx.messages.inserted : `${ctx.messages.refused}: ${result.reason}`);
                }, children: t.addEmptyText })] }));
}
function itemIds(items) {
    const ids = new Set();
    for (const item of items) {
        if (isJsonObject(item) && typeof item['id'] === 'string')
            ids.add(item['id']);
    }
    return ids;
}
function uniqueItemId(items) {
    const taken = itemIds(items);
    for (let counter = 1;; counter += 1) {
        const candidate = `item-${String(counter)}`;
        if (!taken.has(candidate))
            return candidate;
    }
}
function labelText(label) {
    const segments = Array.isArray(label) ? label : [];
    const first = segments[0];
    return typeof first === 'string' ? first : '';
}
export function FieldListEditor(props) {
    const ctx = useDesigner();
    const t = ctx.messages.content;
    const set = useNodeSetter(props.entry);
    const raw = props.entry.node['items'];
    const items = Array.isArray(raw) ? raw : [];
    const commit = (next) => {
        set('items', [...next]);
    };
    const patchItem = (index, patch) => {
        const current = items[index];
        const base = isJsonObject(current) ? current : {};
        commit(replaceItem(items, index, { ...base, ...patch }));
    };
    return (_jsxs("div", { className: "dsd-fieldlist-items", role: "group", "aria-label": t.fieldListItems, children: [_jsx("h3", { children: t.fieldListItems }), _jsx("ol", { className: "dsd-segment-list", "aria-label": t.fieldListItems, children: items.map((item, index) => {
                    const object = isJsonObject(item) ? item : {};
                    const rawValue = object['value'];
                    const value = isExpr(rawValue) ? rawValue : '';
                    const span = typeof object['span'] === 'number' ? object['span'] : undefined;
                    return (_jsxs("li", { "data-item": index, children: [_jsxs("div", { className: "dsd-segment-row", children: [_jsx("input", { type: "text", "aria-label": `${t.itemLabel} ${String(index + 1)}`, value: labelText(object['label']), disabled: ctx.readOnly, onChange: (event) => {
                                            patchItem(index, { label: [event.target.value] });
                                        } }), _jsx("input", { type: "number", min: 1, max: 12, "aria-label": `${t.itemSpan} ${String(index + 1)}`, value: span ?? '', disabled: ctx.readOnly, onChange: (event) => {
                                            const next = Number(event.target.value);
                                            patchItem(index, { span: Number.isFinite(next) && next > 0 ? next : 1 });
                                        } }), _jsx(IconButton, { icon: "arrowUp", label: `${t.moveUp} ${String(index + 1)}`, disabled: ctx.readOnly || index === 0, onClick: () => {
                                            commit(moveItem(items, index, index - 1));
                                        } }), _jsx(IconButton, { icon: "arrowDown", label: `${t.moveDown} ${String(index + 1)}`, disabled: ctx.readOnly || index === items.length - 1, onClick: () => {
                                            commit(moveItem(items, index, index + 1));
                                        } }), _jsx(IconButton, { icon: "trash", label: `${t.remove} ${String(index + 1)}`, disabled: ctx.readOnly || items.length <= 1, onClick: () => {
                                            commit(removeItem(items, index));
                                        } })] }), _jsx(ExpressionEditor, { label: `${t.itemValue} ${String(index + 1)}`, value: value, scope: props.scope, purpose: "value", disabled: ctx.readOnly, onChange: (next) => {
                                    if (isJsonValue(next))
                                        patchItem(index, { value: next });
                                } })] }, typeof object['id'] === 'string' ? object['id'] : index));
                }) }), _jsx("div", { className: "dsd-add-row", children: _jsx("button", { type: "button", className: "dsd-btn", disabled: ctx.readOnly || items.length >= 100, onClick: () => {
                        commit(insertItem(items, {
                            id: uniqueItemId(items),
                            label: [`${t.fieldListItem} ${String(items.length + 1)}`],
                            value: { path: pathChoices(props.scope)[0]?.path ?? 'value' },
                        }));
                    }, children: t.addItem }) })] }));
}
