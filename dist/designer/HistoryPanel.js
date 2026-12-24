import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo } from 'react';
import { useDesigner } from './context.js';
import { EmptyState } from './ui/primitives.js';
export function HistoryPanel() {
    const ctx = useDesigner();
    const history = ctx.history;
    const revisions = useMemo(() => {
        const list = history?.list() ?? [];
        return [...list].sort((a, b) => b.revision - a.revision);
    }, [history]);
    if (history === undefined)
        return null;
    const t = ctx.messages.history;
    const current = revisions[0]?.revision;
    const apply = (revision) => {
        const document = history.get(revision);
        if (document === undefined)
            return;
        const result = ctx.editor.execute({ kind: 'replaceDocument', document }, { label: 'history' });
        ctx.announce(result.ok ? t.restored : `${ctx.messages.refused}: ${result.reason}`);
    };
    const restore = (revision) => {
        if (history.get(revision) !== undefined || history.load === undefined) {
            apply(revision);
            return;
        }
        history.load(revision).then(() => {
            apply(revision);
        }, () => {
            ctx.announce(ctx.messages.refused);
        });
    };
    return (_jsx("section", { className: "dsd-panel dsd-history", "aria-label": t.title, "data-testid": "history", children: revisions.length === 0 ? (_jsx(EmptyState, { icon: "undo", title: t.noHistory })) : (_jsx("ul", { className: "dsd-history-list", children: revisions.map((entry) => (_jsxs("li", { className: "dsd-row dsd-history-row", "data-revision": entry.revision, children: [_jsxs("span", { className: "dsd-history-info", children: [_jsxs("strong", { children: [t.revisionLabel, " ", entry.revision, entry.revision === current ? ` (${t.current})` : ''] }), _jsx("span", { className: "dsd-history-time", children: entry.updatedAt }), entry.notes === undefined ? null : (_jsx("span", { className: "dsd-history-notes", children: entry.notes }))] }), _jsx("button", { type: "button", className: "dsd-btn", disabled: ctx.readOnly || entry.revision === current, onClick: () => {
                            restore(entry.revision);
                        }, children: t.restore })] }, entry.revision))) })) }));
}
