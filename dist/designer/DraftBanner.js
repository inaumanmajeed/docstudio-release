import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useDesigner } from './context.js';
export function DraftBanner(props) {
    const t = useDesigner().messages.ui;
    const offer = props.offer;
    if (offer === undefined)
        return null;
    return (_jsxs("section", { className: "dsd-note", role: "region", "aria-label": t.draftFound, "data-testid": "draft-banner", children: [_jsx("span", { children: offer.rejected ? t.draftUnusable : t.draftFound }), ' ', offer.rejected ? null : (_jsx("button", { type: "button", className: "dsd-btn dsd-primary", onClick: offer.restore, children: t.restoreDraft })), ' ', _jsx("button", { type: "button", className: "dsd-btn", onClick: offer.discard, children: t.discardDraft })] }));
}
