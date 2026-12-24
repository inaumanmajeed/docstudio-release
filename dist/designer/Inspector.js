import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { ENGINE_DEFAULTS, typographyStyle, } from '../core/index.js';
import { TextSizeSelect } from './TextSizeSelect.js';
import { useDesigner, useEditorState } from './context.js';
import { contentSizeOf, withinPage } from './page-bounds.js';
import { toggleSection } from './open-sections.js';
import { Group } from './ui/primitives.js';
import { ConditionEditor, FieldListEditor, RepeaterTools, SegmentsEditor, StyleWhenEditor, } from './ContentEditors.js';
import { scopeFor } from './data-context.js';
import { Field } from './Field.js';
import { InstanceTools } from './InstanceTools.js';
import { BorderControl, GridColumnsEditor, SpacingControl, TextAlignControl, } from './InspectorControls.js';
import { UNIT_FOR_KEY, labelFor, shownStyleKeys, splitTypeFields, styleGroupsFor, } from './inspector-model.js';
import { TableDesigner } from './TableDesigner.js';
import { StyleProps } from './StyleProps.js';
import { isJsonObject } from './model.js';
import { Icon, typeIcon } from './ui/icons.js';
import { IconButton } from './ui/primitives.js';
import { Header, Section, useSections, valueAt } from './InspectorParts.js';
import { MultiInspector } from './MultiInspector.js';
import { typeLabel } from './messages.js';
import { frameFields, nodeFields, sizeFields, styleFields, templateFields, } from './schema-fields.js';
export { Field, formatValue } from './Field.js';
const TABLE_OWN_KEYS = new Set([
    'columns',
    'rows',
    'headerStyle',
    'footer',
    'repeatHeader',
    'zebra',
    'rowBreak',
    'emptyState',
    'source',
]);
const NO_KEYS = new Set();
const REPEATER_ITEM_KEY = new Set(['as']);
const REGIONS = ['header', 'footer'];
const REGION_HEIGHT = { key: 'height', kind: 'number', required: true, min: 0 };
const SLOT_SPEC = { key: 'slot', kind: 'text', required: true };
const NAME_SPEC = { key: 'name', kind: 'text', required: false };
const DIRECTION_SPEC = {
    key: 'direction',
    kind: 'select',
    options: ['ltr', 'rtl'],
    required: false,
};
const SIZE_NUMBER = { key: 'size', kind: 'number', min: 0, max: 10000, required: false };
const CROP_X_SPEC = { key: 'x', kind: 'number', min: 0, max: 100, required: true };
const CROP_Y_SPEC = { key: 'y', kind: 'number', min: 0, max: 100, required: true };
const CROP_W_SPEC = { key: 'w', kind: 'number', min: 0.1, max: 100, required: true };
const CROP_H_SPEC = { key: 'h', kind: 'number', min: 0.1, max: 100, required: true };
const TYPE_KEYS = [
    'fontSize',
    'fontWeight',
    'lineHeight',
    'letterSpacing',
    'fontStyle',
    'textDecoration',
    'direction',
];
const LOCALE_OPTIONS = ['en', 'ar', 'ur'];
const PAGE_DEFAULTS = {
    size: typeof ENGINE_DEFAULTS.page.size === 'string' ? ENGINE_DEFAULTS.page.size : 'A4',
    orientation: ENGINE_DEFAULTS.page.orientation,
    margins: String(ENGINE_DEFAULTS.page.margins),
    direction: ENGINE_DEFAULTS.page.direction,
    mode: ENGINE_DEFAULTS.page.mode,
    locale: ENGINE_DEFAULTS.locale,
    missingData: ENGINE_DEFAULTS.missingData,
};
function styleDefault(key, typography) {
    const defaults = { ...ENGINE_DEFAULTS.style, ...typographyStyle(typography ?? {}) };
    const value = Reflect.get(defaults, key);
    return typeof value === 'string' || typeof value === 'number' ? String(value) : undefined;
}
function specMap(specs) {
    return new Map(specs.map((spec) => [spec.key, spec]));
}
function PageInspector(props) {
    const ctx = useDesigner();
    const { editor, messages } = ctx;
    const m = messages.insp;
    const state = useEditorState(editor);
    const commit = (path, value) => {
        const result = editor.execute({ kind: 'set', target: { kind: 'template' }, path, value }, { coalesceKey: `template:${path.join('.')}` });
        if (!result.ok)
            ctx.announce(`${messages.refused}: ${result.reason}`);
    };
    const fields = useMemo(() => templateFields(), []);
    const lockOf = (path) => ctx.locks.isLocked(path.slice(path[0] === 'config' ? 1 : 0));
    const render = (path, base, label) => {
        const locked = lockOf(path);
        const current = valueAt(state.document, path);
        const spec = base.key === 'theme'
            ? {
                ...base,
                kind: 'select',
                required: false,
                options: [
                    ...ctx.themes,
                    ...(typeof current === 'string' && current !== '' && !ctx.themes.includes(current)
                        ? [current]
                        : []),
                ],
            }
            : base.key === 'locale'
                ? {
                    ...base,
                    kind: 'select',
                    required: false,
                    options: [
                        ...LOCALE_OPTIONS,
                        ...(typeof current === 'string' &&
                            current !== '' &&
                            !LOCALE_OPTIONS.includes(current)
                            ? [current]
                            : []),
                    ],
                }
                : base;
        return (_jsx(Field, { spec: spec, label: label ?? labelFor(messages, spec.key), value: valueAt(state.document, path), disabled: ctx.readOnly || locked, ...(locked ? { title: messages.locked } : {}), ...(UNIT_FOR_KEY[spec.key] === undefined ? {} : { unit: UNIT_FOR_KEY[spec.key] }), ...(PAGE_DEFAULTS[spec.key] === undefined ? {} : { placeholder: PAGE_DEFAULTS[spec.key] }), onCommit: (value) => {
                commit(path, value);
            } }, path.join('.')));
    };
    const pick = (...keys) => keys.flatMap((key) => {
        const found = fields.find((field) => field.path[field.path.length - 1] === key);
        if (found === undefined)
            return [];
        const label = key === 'size'
            ? m['pageSize']
            : key === 'orientation'
                ? m['orientation']
                : key === 'background'
                    ? m['pageBackground']
                    : undefined;
        return [render(found.path, found.spec, label)];
    });
    const marginsPath = ['config', 'page', 'margins'];
    const marginsLocked = lockOf(marginsPath);
    const regions = REGIONS.filter((region) => isJsonObject(valueAt(state.document, ['page', region])));
    const name = valueAt(state.document, ['name']);
    return (_jsxs("section", { className: "dsd-panel dsd-insp", "aria-label": messages.inspector, children: [_jsx(Header, { icon: _jsx(Icon, { name: "body", size: 18 }), title: messages.page, subtitle: typeof name === 'string' && name !== '' ? name : (m['documentUntitled'] ?? '') }), _jsx("p", { className: "dsd-insp-hint", children: messages.noSelection }), _jsxs(Section, { ...props, id: "page", title: m['secPage'] ?? 'Page', children: [_jsx("div", { className: "dsd-grid", "data-cols": "2", children: pick('size', 'orientation') }), _jsx(SpacingControl, { label: m['margins'] ?? 'Margins', unit: "mm", placeholder: PAGE_DEFAULTS['margins'] ?? '', value: valueAt(state.document, marginsPath), disabled: ctx.readOnly || marginsLocked, ...(marginsLocked ? { title: messages.locked } : {}), onCommit: (value) => {
                            commit(marginsPath, value);
                        } }), _jsx("div", { className: "dsd-grid", "data-cols": "2", children: pick('direction', 'mode') }), pick('background')] }), _jsxs(Section, { ...props, id: "language", title: m['secLanguage'] ?? 'Language and data', children: [_jsx("div", { className: "dsd-grid", "data-cols": "2", children: pick('locale', 'theme') }), pick('missingData')] }), _jsx(Section, { ...props, id: "document", title: m['secDocument'] ?? 'Document', children: pick('name', 'description') }), regions.length === 0 ? null : (_jsx(Section, { ...props, id: "regions", title: m['secRegions'] ?? 'Header and footer', children: _jsx("div", { className: "dsd-grid", "data-cols": "2", children: regions.map((region) => {
                        const path = ['page', region, 'height'];
                        return (_jsx(Field, { spec: { ...REGION_HEIGHT, max: contentSizeOf(state.document).h }, label: m[`${region}Height`] ?? `${region} height`, unit: "mm", value: valueAt(state.document, path), disabled: ctx.readOnly, onCommit: (value) => {
                                commit(path, value);
                            } }, path.join('.')));
                    }) }) }))] }));
}
function ElementInspector(props) {
    const { entry } = props;
    const ctx = useDesigner();
    const { editor, messages } = ctx;
    const m = messages.insp;
    const state = useEditorState(editor);
    const target = { kind: 'node', id: entry.id };
    const frameOwner = entry.container.kind === 'node' &&
        entry.container.list === 'children' &&
        state.index.entries.get(entry.container.id)?.type === 'fixed';
    const scope = scopeFor(ctx.data, state.index, entry.id);
    const type = entry.type;
    const nodeLocked = entry.node['locked'] === true;
    const editDisabled = ctx.readOnly || nodeLocked;
    const nodeSpecs = useMemo(() => nodeFields(type), [type]);
    const styleSpecs = useMemo(() => specMap(styleFields()), []);
    const frameSpecs = useMemo(() => specMap(frameFields()), []);
    const sizeSpecs = useMemo(() => specMap(sizeFields()), []);
    const groups = styleGroupsFor(type);
    const split = splitTypeFields(nodeSpecs, type === 'table' ? TABLE_OWN_KEYS : type === 'repeater' ? REPEATER_ITEM_KEY : NO_KEYS);
    const run = (command) => {
        const result = editor.execute(command);
        if (!result.ok)
            ctx.announce(`${messages.refused}: ${result.reason}`);
    };
    const commit = (path, value) => {
        const result = editor.execute({ kind: 'set', target, path, value }, { coalesceKey: `${entry.id}:${path.join('.')}` });
        if (!result.ok)
            ctx.announce(`${messages.refused}: ${result.reason}`);
    };
    const field = (path, spec, extra = {}) => {
        if (spec === undefined)
            return null;
        const key = spec.key;
        const unit = extra.unit === undefined ? UNIT_FOR_KEY[key] : (extra.unit ?? undefined);
        const placeholder = extra.placeholder ??
            (path[0] === 'style'
                ? styleDefault(key, ctx.typography)
                : key === 'width' || key === 'height'
                    ? 'auto'
                    : undefined);
        return (_jsx(Field, { spec: withinPage(spec, path, contentSizeOf(state.document)), label: extra.label ?? labelFor(messages, key), value: valueAt(entry.node, path), disabled: editDisabled, scope: scope, ...(extra.prefix === undefined ? {} : { prefix: extra.prefix }), ...(unit === undefined ? {} : { unit }), ...(extra.hint === undefined ? {} : { hint: extra.hint }), ...(placeholder === undefined ? {} : { placeholder }), onCommit: (value) => {
                commit(path, value);
            } }, path.join('.')));
    };
    const style = (key, extra = {}) => field(['style', key], styleSpecs.get(key), extra);
    const styleObject = isJsonObject(entry.node['style']) ? entry.node['style'] : {};
    const hasContent = ['text', 'component', 'table', 'repeater', 'fieldList'].includes(type);
    const hasPosition = frameOwner || sizeSpecs.size > 0;
    const hasLayout = split.layout.length > 0 || type === 'fixed' || type === 'section';
    const typeTitle = typeLabel(messages, type);
    const buttons = (_jsxs(_Fragment, { children: [_jsx(IconButton, { icon: "copy", label: messages.duplicate, disabled: editDisabled, onClick: () => {
                    run({ kind: 'duplicate', id: entry.id });
                } }), _jsx(IconButton, { icon: "wrap", label: messages.wrap, disabled: editDisabled || frameOwner, onClick: () => {
                    run({ kind: 'wrap', ids: [entry.id], type: 'stack' });
                } }), _jsx(IconButton, { icon: "unwrap", label: messages.unwrap, disabled: editDisabled || frameOwner || !Array.isArray(entry.node['children']), onClick: () => {
                    run({ kind: 'unwrap', id: entry.id });
                } }), _jsx(IconButton, { icon: "trash", label: messages.delete, tone: "danger", disabled: editDisabled, onClick: () => {
                    run({ kind: 'delete', ids: [entry.id] });
                } }), _jsx(IconButton, { icon: nodeLocked ? 'unlock' : 'lock', label: nodeLocked ? messages.ui.unlockElement : messages.ui.lockElement, disabled: ctx.readOnly, onClick: () => {
                    commit(['locked'], nodeLocked ? undefined : true);
                } })] }));
    const nameValue = entry.node['name'];
    const shown = shownStyleKeys(type);
    const restStyle = {};
    const pickStyle = {};
    for (const [key, value] of Object.entries(styleObject)) {
        if (shown.has(key))
            pickStyle[key] = value;
        else
            restStyle[key] = value;
    }
    const typographyOf = (key) => {
        if (key === 'textAlign') {
            return (_jsx(TextAlignControl, { value: styleObject['textAlign'], disabled: editDisabled, onCommit: (value) => {
                    commit(['style', 'textAlign'], value);
                } }, "textAlign"));
        }
        return style(key);
    };
    const sections = [
        ...(split.data.length > 0 || type === 'table'
            ? [{ key: 'data', label: m['secData'] ?? 'Data' }]
            : []),
        ...(hasContent ? [{ key: 'content', label: messages.ui.groupContent }] : []),
        ...(split.own.length > 0 ? [{ key: 'own', label: typeTitle }] : []),
        { key: 'identity', label: m['secIdentity'] ?? 'Identity' },
        ...(groups.includes('typography')
            ? [{ key: 'typography', label: m['secTypography'] ?? 'Typography' }]
            : []),
        ...(groups.includes('fill') || groups.includes('effects')
            ? [{ key: 'appearance', label: m['secAppearance'] ?? 'Appearance' }]
            : []),
        ...(groups.includes('border') ? [{ key: 'border', label: m['secBorder'] ?? 'Border' }] : []),
        { key: 'advanced', label: m['secAdvanced'] ?? 'Advanced' },
        ...(hasPosition ? [{ key: 'position', label: m['secPosition'] ?? 'Position and size' }] : []),
        ...(hasLayout ? [{ key: 'layout', label: m['secLayout'] ?? 'Layout' }] : []),
        ...(groups.includes('spacing')
            ? [{ key: 'spacing', label: m['secSpacing'] ?? 'Spacing' }]
            : []),
        { key: 'conditions', label: m['secConditions'] ?? 'Conditions' },
    ];
    const [openSections, setOpenSections] = useState([]);
    const isOpen = (key) => openSections.includes(key);
    const group = (key) => ({
        open: isOpen(key),
        onToggle: () => {
            const present = sections.map((section) => section.key);
            setOpenSections((current) => toggleSection(current, key, present, ctx.maxOpenSections));
        },
    });
    return (_jsxs("section", { className: "dsd-panel dsd-insp", "aria-label": messages.inspector, "data-type": type, children: [_jsx(Header, { icon: _jsx(Icon, { name: typeIcon(type), size: 18 }), title: typeTitle, subtitle: typeof nameValue === 'string' && nameValue !== '' ? nameValue : entry.id, chip: {
                    text: frameOwner ? messages.ui.fixedPosition : messages.ui.flowPosition,
                    position: frameOwner ? 'fixed' : 'flow',
                }, children: buttons }), _jsxs("div", { className: "dsd-insp-body", children: [_jsxs(_Fragment, { children: [type === 'slot' ? field(['slot'], SLOT_SPEC) : null, split.data.length > 0 || type === 'table' ? (_jsx(Group, { title: m['secData'] ?? 'Data', ...group('data'), children: isOpen('data') ? (_jsxs(_Fragment, { children: [split.data.map((spec) => field([spec.key], spec)), type === 'table'
                                            ? field(['source'], nodeSpecs.find((spec) => spec.key === 'source'))
                                            : null, type === 'repeater'
                                            ? field(['as'], nodeSpecs.find((spec) => spec.key === 'as'))
                                            : null] })) : null })) : null, hasContent ? (_jsx(Group, { title: messages.ui.groupContent, ...group('content'), children: isOpen('content') ? (_jsxs(_Fragment, { children: [type === 'text' ? _jsx(SegmentsEditor, { entry: entry, scope: scope }) : null, type === 'component' ? _jsx(InstanceTools, { entry: entry, scope: scope }) : null, type === 'table' ? _jsx(TableDesigner, { entry: entry }) : null, type === 'repeater' ? _jsx(RepeaterTools, { entry: entry, scope: scope }) : null, type === 'fieldList' ? _jsx(FieldListEditor, { entry: entry, scope: scope }) : null] })) : null })) : null, split.own.length > 0 ? (_jsx(Group, { title: typeTitle, ...group('own'), children: isOpen('own') ? (_jsxs(_Fragment, { children: [_jsx("div", { className: "dsd-grid", "data-cols": "2", children: split.own.map((spec) => field([spec.key], spec)) }), type === 'image' ? (_jsx("div", { className: "dsd-crop-editor", children: isJsonObject(entry.node['crop']) ? (_jsxs(_Fragment, { children: [_jsxs("div", { className: "dsd-grid", "data-cols": "2", children: [field(['crop', 'x'], CROP_X_SPEC, {
                                                                label: messages.ui.cropX,
                                                                unit: '%',
                                                            }), field(['crop', 'y'], CROP_Y_SPEC, {
                                                                label: messages.ui.cropY,
                                                                unit: '%',
                                                            }), field(['crop', 'w'], CROP_W_SPEC, {
                                                                label: messages.ui.cropW,
                                                                unit: '%',
                                                            }), field(['crop', 'h'], CROP_H_SPEC, {
                                                                label: messages.ui.cropH,
                                                                unit: '%',
                                                            })] }), _jsx("button", { type: "button", className: "dsd-btn", disabled: editDisabled, onClick: () => {
                                                            commit(['crop'], undefined);
                                                        }, children: messages.ui.resetCrop })] })) : (_jsx("button", { type: "button", className: "dsd-btn", disabled: editDisabled, onClick: () => {
                                                    commit(['crop'], { x: 0, y: 0, w: 100, h: 100 });
                                                }, children: messages.ui.crop })) })) : null] })) : null })) : null, _jsx(Group, { title: m['secIdentity'] ?? 'Identity', ...group('identity'), children: isOpen('identity') ? _jsx(_Fragment, { children: field(['name'], NAME_SPEC) }) : null })] }), _jsxs(_Fragment, { children: [groups.includes('typography') ? (_jsx(Group, { title: m['secTypography'] ?? 'Typography', ...group('typography'), children: isOpen('typography') ? (_jsxs(_Fragment, { children: [style('fontFamily'), _jsx(TextSizeSelect, { value: styleObject['fontSize'], disabled: editDisabled, onCommit: (value) => {
                                                commit(['style', 'fontSize'], value);
                                            } }), _jsx("div", { className: "dsd-grid", "data-cols": "2", children: TYPE_KEYS.map((key) => style(key)) }), typographyOf('textAlign'), style('color')] })) : null })) : null, groups.includes('fill') || groups.includes('effects') ? (_jsx(Group, { title: m['secAppearance'] ?? 'Appearance', ...group('appearance'), children: isOpen('appearance') ? (_jsxs(_Fragment, { children: [groups.includes('fill') ? style('background') : null, groups.includes('effects') ? style('opacity', { hint: '0 to 1' }) : null] })) : null })) : null, groups.includes('border') ? (_jsx(Group, { title: m['secBorder'] ?? 'Border', ...group('border'), children: isOpen('border') ? (_jsx(_Fragment, { children: _jsx(BorderControl, { value: styleObject['border'], disabled: editDisabled, onCommit: (value) => {
                                            commit(['style', 'border'], value);
                                        } }) })) : null })) : null, _jsx(Group, { title: m['secAdvanced'] ?? 'Advanced', ...group('advanced'), children: isOpen('advanced') ? (_jsx(_Fragment, { children: _jsx(StyleProps, { style: restStyle, label: messages.style, ordinal: "element", coalescePrefix: `${entry.id}:style`, hide: shown, onChange: (next) => {
                                            const merged = { ...pickStyle, ...next };
                                            commit(['style'], Object.keys(merged).length === 0 ? undefined : merged);
                                        } }) })) : null })] }), _jsxs(_Fragment, { children: [hasPosition ? (_jsx(Group, { title: m['secPosition'] ?? 'Position and size', ...group('position'), children: isOpen('position') ? (_jsx(_Fragment, { children: frameOwner ? (_jsxs(_Fragment, { children: [_jsxs("div", { className: "dsd-grid", "data-cols": "2", children: [field(['frame', 'x'], frameSpecs.get('x'), {
                                                        prefix: m['x'] ?? 'X',
                                                        label: 'X',
                                                    }), field(['frame', 'y'], frameSpecs.get('y'), {
                                                        prefix: m['y'] ?? 'Y',
                                                        label: 'Y',
                                                    }), field(['frame', 'w'], frameSpecs.get('w'), {
                                                        prefix: m['w'] ?? 'W',
                                                        label: m['width'] ?? 'Width',
                                                    }), field(['frame', 'h'], frameSpecs.get('h'), {
                                                        prefix: m['h'] ?? 'H',
                                                        label: m['height'] ?? 'Height',
                                                    })] }), _jsxs("div", { className: "dsd-grid", "data-cols": "2", children: [field(['frame', 'rotate'], frameSpecs.get('rotate')), field(['frame', 'z'], frameSpecs.get('z'))] })] })) : (_jsxs("div", { className: "dsd-grid", "data-cols": "2", children: [field(['width'], sizeSpecs.get('width'), {
                                                prefix: m['w'] ?? 'W',
                                                label: m['width'] ?? 'Width',
                                            }), field(['height'], sizeSpecs.get('height'), {
                                                prefix: m['h'] ?? 'H',
                                                label: m['height'] ?? 'Height',
                                            })] })) })) : null })) : null, hasLayout ? (_jsx(Group, { title: m['secLayout'] ?? 'Layout', ...group('layout'), children: isOpen('layout') ? (_jsxs(_Fragment, { children: [type === 'fixed' ? (_jsxs("div", { className: "dsd-grid", "data-cols": "2", children: [field(['size', 'w'], SIZE_NUMBER, {
                                                    label: m['regionWidth'] ?? 'Region width',
                                                }), field(['size', 'h'], SIZE_NUMBER, {
                                                    label: m['regionHeight'] ?? 'Region height',
                                                })] })) : null, type === 'section'
                                            ? field(['config', 'direction'], DIRECTION_SPEC, {
                                                label: m['direction'] ?? 'Direction',
                                            })
                                            : null, _jsx("div", { className: "dsd-grid", "data-cols": "2", children: split.layout.map((spec) => spec.key === 'columns' ? null : field([spec.key], spec)) }), split.layout.map((spec) => spec.key === 'columns' ? (_jsx(GridColumnsEditor, { maxMm: contentSizeOf(state.document).w, value: valueAt(entry.node, ['columns']), disabled: editDisabled, onCommit: (next) => {
                                                commit(['columns'], [...next]);
                                            } }, "columns")) : null), type === 'section'
                                            ? field(['config'], nodeFields('section').find((spec) => spec.key === 'config'), { label: m['config'] ?? 'Section settings' })
                                            : null] })) : null })) : null, groups.includes('spacing') ? (_jsx(Group, { title: m['secSpacing'] ?? 'Spacing', ...group('spacing'), children: isOpen('spacing') ? (_jsx(_Fragment, { children: ['padding', 'margin'].map((key) => (_jsx(SpacingControl, { label: labelFor(messages, key), unit: "mm", value: styleObject[key], disabled: editDisabled, onCommit: (value) => {
                                            commit(['style', key], value);
                                        } }, key))) })) : null })) : null] }), _jsx(_Fragment, { children: _jsx(Group, { title: m['secConditions'] ?? 'Conditions', ...group('conditions'), children: isOpen('conditions') ? (_jsxs(_Fragment, { children: [_jsx(ConditionEditor, { entry: entry, scope: scope }), _jsx(StyleWhenEditor, { entry: entry, scope: scope })] })) : null }) })] })] }));
}
export function Inspector() {
    const ctx = useDesigner();
    const state = useEditorState(ctx.editor);
    const sections = useSections();
    const id = state.selection.length === 1 ? state.selection[0] : undefined;
    const entry = id === undefined ? undefined : state.index.entries.get(id);
    const panel = state.selection.length > 1 ? (_jsx(MultiInspector, { ...sections })) : entry === undefined ? (_jsx(PageInspector, { ...sections })) : (_jsx(ElementInspector, { entry: entry }));
    return panel;
}
