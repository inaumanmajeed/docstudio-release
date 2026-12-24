import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { useDesigner, useEditorState } from './context.js';
import { DiagnosticList } from './Problems.js';
import { Icon } from './ui/icons.js';
const TABS = ['problems', 'json', 'data'];
export function BottomDrawer() {
    const ctx = useDesigner();
    const messages = ctx.messages;
    const ui = messages.ui;
    const state = useEditorState(ctx.editor);
    const [open, setOpen] = useState(false);
    const [tab, setTab] = useState('problems');
    const all = useMemo(() => [...state.diagnostics, ...ctx.compileDiagnostics, ...ctx.bindingDiagnostics], [state.diagnostics, ctx.compileDiagnostics, ctx.bindingDiagnostics]);
    const errorCount = all.filter((entry) => entry.severity === 'error').length;
    const warningCount = all.filter((entry) => entry.severity === 'warning').length;
    const json = useMemo(() => JSON.stringify(state.document, null, 2), [state.document]);
    const data = useMemo(() => JSON.stringify(ctx.canvasData, null, 2), [ctx.canvasData]);
    const tabLabel = (id) => id === 'problems'
        ? `${messages.problems} (${String(all.length)})`
        : id === 'json'
            ? messages.json
            : ui.dataPreview;
    const summary = errorCount > 0
        ? `${String(errorCount)} ${messages.severityErrors.toLowerCase()}`
        : warningCount > 0
            ? `${String(warningCount)} ${messages.severityWarnings.toLowerCase()}`
            : ui.noProblemsShort;
    return (_jsxs("div", { className: "dsd-bottom-drawer", "data-state": open ? 'open' : 'closed', children: [open ? (_jsxs("div", { className: "dsd-bottom-panel", role: "region", "aria-label": ui.commandDrawer, children: [_jsx("div", { className: "dsd-bottom-tabs", role: "tablist", "aria-label": ui.commandDrawer, children: TABS.map((id) => (_jsx("button", { type: "button", role: "tab", "aria-selected": tab === id, className: "dsd-bottom-tab", onClick: () => {
                                setTab(id);
                            }, children: tabLabel(id) }, id))) }), _jsx("div", { className: "dsd-bottom-body", children: tab === 'problems' ? (_jsx(DiagnosticList, { diagnostics: all, index: state.index, messages: messages, empty: messages.noProblems, onSelect: (id) => {
                                ctx.editor.select([id]);
                            } })) : (_jsx("pre", { className: "dsd-bottom-pre", children: tab === 'json' ? json : data })) })] })) : null, _jsxs("button", { type: "button", className: "dsd-bottom-pill", "aria-expanded": open, "aria-label": ui.commandDrawer, "data-tone": errorCount > 0 ? 'danger' : warningCount > 0 ? 'warning' : undefined, onClick: () => {
                    setOpen((value) => !value);
                }, children: [_jsx(Icon, { name: open ? 'chevronDown' : 'chevronRight', size: 14 }), _jsx("span", { children: summary })] })] }));
}
