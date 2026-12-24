import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useDesigner } from './context.js';
import { Field } from './Field.js';
import { IconButton } from './ui/primitives.js';
const RADIUS_SPEC = {
    key: 'radius',
    kind: 'number',
    min: 0,
    max: 1000,
    required: false,
};
const CORNERS = ['topStart', 'topEnd', 'bottomStart', 'bottomEnd'];
const CORNER_PREFIX = {
    topStart: 'TS',
    topEnd: 'TE',
    bottomStart: 'BS',
    bottomEnd: 'BE',
};
export function CornerRadiusControl(props) {
    const ctx = useDesigner();
    const m = ctx.messages.insp;
    const label = m['borderRadius'] ?? 'Radius';
    const shared = typeof props.border['radius'] === 'number' ? props.border['radius'] : undefined;
    const raw = props.border['corners'];
    const corners = typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? raw : {};
    const sizeOf = (corner) => {
        const own = corners[corner];
        return typeof own === 'number' ? own : shared;
    };
    const uneven = new Set(CORNERS.map((corner) => sizeOf(corner) ?? 0)).size > 1;
    const [forced, setForced] = useState(false);
    const expanded = forced || uneven;
    const commitCorner = (corner, value) => {
        const sizes = CORNERS.map((name) => (name === corner ? value : (sizeOf(name) ?? 0)));
        const even = new Set(sizes).size === 1;
        const next = {};
        for (const name of CORNERS) {
            const size = name === corner ? value : corners[name];
            if (typeof size === 'number' && size !== (shared ?? 0))
                next[name] = size;
        }
        props.onCommit(even
            ? { radius: value, corners: undefined }
            : { corners: Object.keys(next).length === 0 ? undefined : next });
    };
    return (_jsxs("div", { className: "dsd-spacing", children: [_jsxs("div", { className: "dsd-spacing-head", children: [_jsx("span", { className: "dsd-field-label", children: label }), _jsx(IconButton, { icon: "sides", label: `${label}: ${expanded ? (m['allCorners'] ?? '') : (m['corners'] ?? '')}`, pressed: expanded, disabled: props.disabled || uneven, onClick: () => {
                            setForced(!forced);
                        } })] }), expanded ? (_jsx("div", { className: "dsd-grid", "data-cols": "2", children: CORNERS.map((corner) => (_jsx(Field, { spec: RADIUS_SPEC, label: `${label} ${m[corner] ?? corner}`, prefix: CORNER_PREFIX[corner], unit: "mm", mixed: props.mixed, value: sizeOf(corner), disabled: props.disabled, title: m[corner] ?? corner, onCommit: (value) => {
                        commitCorner(corner, typeof value === 'number' ? value : 0);
                    } }, corner))) })) : (_jsx(Field, { spec: RADIUS_SPEC, label: label, prefix: m['all'] ?? 'All', unit: "mm", mixed: props.mixed, value: shared, disabled: props.disabled, onCommit: (value) => {
                    props.onCommit({
                        radius: value,
                        ...(props.border['corners'] === undefined ? {} : { corners: undefined }),
                    });
                } }))] }));
}
