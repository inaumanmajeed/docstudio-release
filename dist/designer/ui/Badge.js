import { jsx as _jsx } from "react/jsx-runtime";
export function Badge(props) {
    switch (props.variant) {
        case 'numeric':
            return (_jsx("span", { className: "dsd-badge dsd-badge-numeric", role: "status", "aria-label": props.label, children: props.count }));
        case 'status':
            return (_jsx("span", { className: "dsd-badge dsd-badge-status", role: "status", "data-tone": props.tone ?? 'neutral', children: props.label }));
        case 'binding':
            return (_jsx("span", { className: "dsd-badge dsd-badge-binding", role: "status", children: _jsx("code", { children: props.path }) }));
        case 'diagnostic':
            return (_jsx("span", { className: "dsd-badge dsd-badge-diagnostic", role: "status", "data-severity": props.severity, children: props.label }));
        case 'preview':
            return (_jsx("span", { className: "dsd-badge dsd-badge-preview", role: "status", "data-state": props.state, children: props.label }));
        case 'dot':
            return (_jsx("span", { className: "dsd-badge dsd-badge-dot", role: "status", "aria-label": props.label, children: _jsx("span", { "aria-hidden": "true" }) }));
    }
}
