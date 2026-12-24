import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useState } from 'react';
import { useDesigner, useEditorState } from './context.js';
import { formatDiagnostic } from './diagnostic-format.js';
import { entryForPointer } from './model.js';
import { Badge } from './ui/Badge.js';
import { Icon } from './ui/icons.js';
import { EmptyState, Segmented } from './ui/primitives.js';
export function DiagnosticsRoute(props) {
    const ctx = useDesigner();
    const messages = ctx.messages;
    const ui = messages.ui;
    const state = useEditorState(ctx.editor);
    const { onBack } = props;
    useEffect(() => {
        const onKey = (event) => {
            if (event.key === 'Escape')
                onBack();
        };
        document.addEventListener('keydown', onKey, true);
        return () => {
            document.removeEventListener('keydown', onKey, true);
        };
    }, [onBack]);
    const [filter, setFilter] = useState('all');
    const all = useMemo(() => [...state.diagnostics, ...ctx.compileDiagnostics, ...ctx.bindingDiagnostics], [state.diagnostics, ctx.compileDiagnostics, ctx.bindingDiagnostics]);
    const counts = useMemo(() => {
        const result = { error: 0, warning: 0, info: 0 };
        for (const diagnostic of all)
            result[diagnostic.severity] += 1;
        return result;
    }, [all]);
    const shown = filter === 'all' ? all : all.filter((d) => d.severity === filter);
    const jumpTo = (id) => {
        ctx.editor.select([id]);
        props.onBack();
    };
    return (_jsxs("div", { className: "dsd-route dsd-diagnostics-route", "data-testid": "diagnostics-route", children: [_jsxs("header", { className: "dsd-route-head", children: [_jsxs("button", { type: "button", className: "dsd-btn", onClick: props.onBack, children: [_jsx(Icon, { name: "arrowLeft", size: 14 }), ui.backToEditor] }), _jsx("h2", { children: ui.diagnosticsPage }), _jsx("span", { className: "dsd-spacer" }), _jsx(Segmented, { label: messages.problems, value: filter, onChange: setFilter, options: [
                            { value: 'all', label: `${messages.severityAll} (${String(all.length)})` },
                            { value: 'error', label: `${messages.severityErrors} (${String(counts.error)})` },
                            {
                                value: 'warning',
                                label: `${messages.severityWarnings} (${String(counts.warning)})`,
                            },
                            { value: 'info', label: `${messages.severityInfo} (${String(counts.info)})` },
                        ] })] }), shown.length === 0 ? (_jsx(EmptyState, { icon: "check", title: messages.noProblems })) : (_jsx("div", { className: "dsd-route-body dsd-diag-cards", children: shown.map((diagnostic, i) => {
                    const entry = entryForPointer(state.index, diagnostic.path);
                    const copy = formatDiagnostic(diagnostic, state.index, messages);
                    return (_jsxs("article", { className: "dsd-diag-card", "data-severity": diagnostic.severity, children: [_jsx(Badge, { variant: "diagnostic", severity: diagnostic.severity, label: diagnostic.severity }), _jsx("p", { className: "dsd-diag-card-message", children: copy.message }), _jsx("p", { className: "dsd-diag-card-location dsd-muted", children: copy.location }), _jsx("button", { type: "button", className: "dsd-btn", disabled: entry === undefined, onClick: () => {
                                    if (entry !== undefined)
                                        jumpTo(entry.id);
                                }, children: ui.viewElement })] }, `${diagnostic.code}${diagnostic.path}${String(i)}`));
                }) }))] }));
}
