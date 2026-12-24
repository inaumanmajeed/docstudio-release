import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useRef, useState } from 'react';
import { isJsonValue, validateTemplate } from '../core/index.js';
import { useDesigner, useEditorState } from './context.js';
import { typeLabel } from './messages.js';
import { DiagnosticList } from './Problems.js';
import { Badge } from './ui/Badge.js';
export function parseJsonText(text) {
    try {
        const value = JSON.parse(text);
        return isJsonValue(value) ? { ok: true, value } : { ok: false };
    }
    catch {
        return { ok: false };
    }
}
export function JsonView() {
    const ctx = useDesigner();
    const { editor, messages } = ctx;
    const state = useEditorState(editor);
    const formatted = JSON.stringify(state.document, null, 2);
    const [draft, setDraft] = useState(formatted);
    const [outcome, setOutcome] = useState(undefined);
    const textareaRef = useRef(null);
    useEffect(() => {
        setDraft(formatted);
        setOutcome(undefined);
    }, [formatted]);
    const live = useMemo(() => {
        const parsed = parseJsonText(draft);
        if (!parsed.ok)
            return false;
        return validateTemplate(parsed.value, {
            registry: ctx.registry,
            limits: editor.limits,
            ...(ctx.mode === 'component' ? { allowProps: true, allowSlots: true } : {}),
            ...(ctx.formatters === undefined ? {} : { formatters: ctx.formatters }),
        }).valid;
    }, [draft, ctx.registry, editor.limits, ctx.mode, ctx.formatters]);
    const apply = () => {
        const parsed = parseJsonText(draft);
        if (!parsed.ok) {
            setOutcome({ ok: false, message: messages.invalidJson, diagnostics: [] });
            return;
        }
        const checked = validateTemplate(parsed.value, {
            registry: ctx.registry,
            limits: editor.limits,
            ...(ctx.mode === 'component' ? { allowProps: true, allowSlots: true } : {}),
            ...(ctx.formatters === undefined ? {} : { formatters: ctx.formatters }),
        });
        if (!checked.valid) {
            setOutcome({ ok: false, message: messages.refused, diagnostics: checked.diagnostics });
            return;
        }
        const result = editor.execute({ kind: 'replaceDocument', document: parsed.value }, { label: 'json' });
        setOutcome(result.ok
            ? { ok: true }
            : { ok: false, message: result.reason, diagnostics: result.diagnostics });
        if (result.ok)
            ctx.announce(messages.applied);
    };
    const jumpTo = (id) => {
        const marker = `"id": "${id}"`;
        const at = draft.indexOf(marker);
        const textarea = textareaRef.current;
        if (at === -1 || textarea === null)
            return;
        textarea.focus();
        textarea.setSelectionRange(at, at + marker.length);
        const line = draft.slice(0, at).split('\n').length;
        textarea.scrollTop = Math.max(0, (line - 4) * 18);
    };
    const outline = [...state.index.entries.values()].sort((a, b) => a.pointer.localeCompare(b.pointer));
    return (_jsxs("section", { className: "dsd-panel dsd-fill dsd-json-panel", "aria-label": messages.json, children: [_jsx("div", { className: "dsd-json-head", children: _jsx(Badge, { variant: "preview", state: live ? 'ok' : 'invalid', label: live ? messages.jsonValid : messages.invalidJson }) }), _jsxs("div", { className: "dsd-json-body", children: [_jsx("textarea", { ref: textareaRef, className: "dsd-json", spellCheck: false, dir: "ltr", value: draft, readOnly: ctx.readOnly, "aria-label": messages.json, onChange: (event) => {
                            setDraft(event.target.value);
                        } }), outline.length === 0 ? null : (_jsxs("div", { className: "dsd-json-outline", role: "group", "aria-label": messages.jsonOutline, children: [_jsx("h3", { children: messages.jsonOutline }), _jsx("ul", { children: outline.map((entry) => (_jsx("li", { children: _jsxs("button", { type: "button", className: "dsd-btn dsd-json-outline-item", "aria-label": `${messages.jumpToNode} ${typeLabel(messages, entry.type)} ${entry.id}`, onClick: () => {
                                            jumpTo(entry.id);
                                        }, children: [_jsx("span", { className: "dsd-muted", children: typeLabel(messages, entry.type) }), _jsx("span", { children: entry.id })] }) }, entry.id))) })] }))] }), _jsxs("div", { className: "dsd-btnrow", children: [_jsx("button", { type: "button", className: "dsd-btn dsd-primary", disabled: ctx.readOnly || draft === formatted, onClick: apply, children: messages.apply }), _jsx("button", { type: "button", className: "dsd-btn", disabled: draft === formatted, onClick: () => {
                            setDraft(formatted);
                            setOutcome(undefined);
                        }, children: messages.revert })] }), outcome === undefined || outcome.ok ? null : (_jsxs("div", { role: "alert", className: "dsd-alert", children: [_jsx("p", { children: outcome.message }), _jsx(DiagnosticList, { diagnostics: outcome.diagnostics, index: state.index, messages: messages, empty: "", onSelect: (id) => {
                            editor.select([id]);
                        } })] }))] }));
}
