import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Fragment, useState } from 'react';
import { isJsonValue } from '../core/index.js';
import { printHtml } from '../pdf/index.js';
import { resolveActions, SubmitConflictError, } from './actions.js';
import { libraryStore } from './library.js';
import { useDesigner } from './context.js';
import { assetResolverFor } from './asset-resolver.js';
import { buildDocumentOutput } from './canvas-html.js';
import { withHostFonts } from './host-fonts.js';
import { useDocumentStyling } from './styling.js';
export function ActionBar(props) {
    const ctx = useDesigner();
    const t = ctx.messages.actions;
    const [busy, setBusy] = useState('idle');
    const resolved = resolveActions(props, ctx.mode === 'component');
    if (resolved.length === 0)
        return null;
    const payload = () => {
        const data = isJsonValue(ctx.data.sample) ? ctx.data.sample : {};
        return { template: ctx.editor.getState().document, data };
    };
    const styling = useDocumentStyling();
    const render = (current, target) => {
        const output = buildDocumentOutput(current.template, current.data, {
            registry: ctx.registry,
            limits: ctx.editor.limits,
            target,
            ...(styling.config === undefined ? {} : { config: styling.config }),
            ...(ctx.library === undefined ? {} : { components: libraryStore(ctx.library) }),
            ...(ctx.migrations === undefined ? {} : { migrations: ctx.migrations }),
            ...(ctx.formatters === undefined ? {} : { formatters: ctx.formatters }),
            ...(ctx.assets === undefined ? {} : { assetResolver: assetResolverFor(ctx.assets) }),
        });
        return { ...output, html: withHostFonts(output.html, styling.fonts) };
    };
    const view = () => {
        const current = payload();
        if (props.onView !== undefined) {
            props.onView(current);
            return;
        }
        ctx.openPreview('screen');
    };
    const print = () => {
        const current = payload();
        if (props.onPrint !== undefined) {
            props.onPrint(current);
            return;
        }
        const result = render(current, 'print');
        if (!result.ok) {
            ctx.openPreview('print');
            ctx.announce(t.printFailed);
            return;
        }
        printHtml(result.html).then(() => {
            ctx.announce(t.printed);
        }, () => {
            ctx.announce(t.printFailed);
        });
    };
    const submit = () => {
        if (props.onSubmit === undefined || busy === 'submitting')
            return;
        const current = payload();
        setBusy('submitting');
        ctx.announce(t.submitting);
        Promise.resolve()
            .then(() => props.onSubmit?.(current))
            .then(() => {
            if (ctx.editor.getState().document === current.template)
                ctx.editor.markSaved();
            setBusy('idle');
            ctx.announce(t.submitted);
        }, (reason) => {
            const conflict = reason instanceof SubmitConflictError;
            setBusy(conflict ? 'conflict' : 'error');
            ctx.announce(conflict ? `${t.conflictTitle}. ${t.conflictBody}` : t.submitFailed);
        });
    };
    const run = { view, print, submit };
    const defaults = { view: t.view, print: t.print, submit: t.submit };
    return (_jsx("div", { className: "dsd-tgroup dsd-actions", role: "group", "aria-label": t.group, children: resolved.map((action) => action.name === 'submit' && (busy === 'error' || busy === 'conflict') ? (_jsxs(Fragment, { children: [_jsx("span", { className: "dsd-submit-error", title: busy === 'conflict' ? t.conflictBody : undefined, children: busy === 'conflict' ? t.conflictTitle : t.submitFailed }), _jsx("button", { type: "button", className: "dsd-btn dsd-action dsd-primary", "data-action": "submit-retry", onClick: submit, children: t.retry }), _jsx("button", { type: "button", className: "dsd-btn dsd-action", "data-action": "submit-dismiss", onClick: () => {
                        setBusy('idle');
                    }, children: t.dismiss })] }, action.name)) : (_jsx("button", { type: "button", className: `dsd-btn dsd-action${action.name === 'submit' ? ' dsd-primary' : ''}`, "data-action": action.name, disabled: action.name === 'submit' && busy === 'submitting', onClick: run[action.name], children: action.label ?? defaults[action.name] }, action.name))) }));
}
