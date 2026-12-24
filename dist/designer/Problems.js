import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { formatDiagnostic } from './diagnostic-format.js';
import { Badge } from './ui/Badge.js';
import { EmptyState, Segmented } from './ui/primitives.js';
import { useDesigner, useEditorState } from './context.js';
import { entryForPointer } from './model.js';
export function DiagnosticList(props) {
    if (props.diagnostics.length === 0)
        return props.empty === '' ? _jsx("p", {}) : _jsx(EmptyState, { icon: "check", title: props.empty });
    return (_jsx("ul", { className: "dsd-diag", children: props.diagnostics.map((diagnostic, i) => {
            const entry = entryForPointer(props.index, diagnostic.path);
            const copy = formatDiagnostic(diagnostic, props.index, props.messages);
            return (_jsxs("li", { className: `dsd-sev-${diagnostic.severity}`, children: [_jsx("button", { type: "button", className: "dsd-btn", disabled: entry === undefined, onClick: () => {
                            if (entry !== undefined)
                                props.onSelect(entry.id);
                        }, children: _jsx(Badge, { variant: "diagnostic", severity: diagnostic.severity, label: diagnostic.severity }) }), _jsx("span", { children: copy.message }), _jsx("span", { className: "dsd-diag-path", children: copy.location })] }, `${diagnostic.code}${diagnostic.path}${String(i)}`));
        }) }));
}
export function Problems() {
    const ctx = useDesigner();
    const state = useEditorState(ctx.editor);
    const [filter, setFilter] = useState('all');
    const all = useMemo(() => [...state.diagnostics, ...ctx.compileDiagnostics, ...ctx.bindingDiagnostics], [state.diagnostics, ctx.compileDiagnostics, ctx.bindingDiagnostics]);
    const counts = useMemo(() => {
        const result = { error: 0, warning: 0, info: 0 };
        for (const diagnostic of all)
            result[diagnostic.severity] += 1;
        return result;
    }, [all]);
    const shown = filter === 'all' ? all : all.filter((d) => d.severity === filter);
    return (_jsxs("section", { className: "dsd-panel dsd-fill", "aria-label": ctx.messages.problems, children: [_jsxs("div", { className: "dsd-btnrow", children: [_jsx(Segmented, { label: ctx.messages.problems, value: filter, onChange: setFilter, options: [
                            { value: 'all', label: `${ctx.messages.severityAll} (${String(all.length)})` },
                            { value: 'error', label: `${ctx.messages.severityErrors} (${String(counts.error)})` },
                            {
                                value: 'warning',
                                label: `${ctx.messages.severityWarnings} (${String(counts.warning)})`,
                            },
                            { value: 'info', label: `${ctx.messages.severityInfo} (${String(counts.info)})` },
                        ] }), _jsx("button", { type: "button", className: "dsd-btn", onClick: () => {
                            ctx.setView('diagnostics');
                        }, children: ctx.messages.ui.openFullScreen })] }), _jsx(DiagnosticList, { diagnostics: shown, index: state.index, messages: ctx.messages, empty: all.length === 0 ? ctx.messages.noProblems : '', onSelect: (id) => {
                    ctx.editor.select([id]);
                } })] }));
}
