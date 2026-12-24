import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { isJsonValue } from '../core/index.js';
import { assetResolverFor } from './asset-resolver.js';
import { buildDocumentOutput, framePolicy, withSheetPreview, } from './canvas-html.js';
import { withHostFonts } from './host-fonts.js';
import { useDocumentStyling } from './styling.js';
import { pageLayoutOf } from './page-bounds.js';
import { useDesigner, useEditorState } from './context.js';
import { libraryStore } from './library.js';
import { Icon } from './ui/icons.js';
import { Segmented } from './ui/primitives.js';
import { Select } from './ui/Select.js';
const PX_PER_MM = 96 / 25.4;
const ZOOMS = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 3, 4];
export function PreviewRoute(props) {
    const ctx = useDesigner();
    const messages = ctx.messages;
    const t = messages.actions;
    const ui = messages.ui;
    const state = useEditorState(ctx.editor);
    const [target, setTarget] = useState(ctx.previewTarget);
    const [zoom, setZoom] = useState(1);
    const [baseSize, setBaseSize] = useState(undefined);
    const slot = useRef(null);
    const frameRef = useRef(null);
    const wrapperRef = useRef(null);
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
    const styling = useDocumentStyling();
    const data = isJsonValue(ctx.data.sample) ? ctx.data.sample : {};
    const output = buildDocumentOutput(state.document, data, {
        registry: ctx.registry,
        limits: ctx.editor.limits,
        target,
        ...(styling.config === undefined ? {} : { config: styling.config }),
        ...(ctx.library === undefined ? {} : { components: libraryStore(ctx.library) }),
        ...(ctx.migrations === undefined ? {} : { migrations: ctx.migrations }),
        ...(ctx.formatters === undefined ? {} : { formatters: ctx.formatters }),
        ...(ctx.assets === undefined ? {} : { assetResolver: assetResolverFor(ctx.assets) }),
    });
    const layout = pageLayoutOf(state.document);
    const pageWidth = Math.ceil(layout.width * PX_PER_MM);
    const html = target === 'screen' || output.html === ''
        ? withHostFonts(output.html, styling.fonts)
        : withHostFonts(withSheetPreview(output.html, layout), styling.fonts);
    useLayoutEffect(() => {
        const host = slot.current;
        frameRef.current = null;
        wrapperRef.current = null;
        setBaseSize(undefined);
        if (host === null || html === '')
            return;
        const wrapper = host.ownerDocument.createElement('div');
        wrapper.className = 'dsd-preview-stage-wrap';
        const frame = host.ownerDocument.createElement('iframe');
        frame.className = 'dsd-modal-frame dsd-preview-stage';
        frame.setAttribute('title', t.previewTitle);
        frame.setAttribute('sandbox', 'allow-same-origin');
        frame.setAttribute('csp', framePolicy(styling.fonts.sources));
        frame.style.width = `${String(pageWidth)}px`;
        frame.srcdoc = html;
        frame.addEventListener('load', () => {
            const doc = frame.contentDocument;
            if (doc === null)
                return;
            const root = doc.documentElement;
            setBaseSize({
                w: Math.max(pageWidth, root.scrollWidth),
                h: root.getBoundingClientRect().height,
            });
        });
        wrapper.appendChild(frame);
        host.replaceChildren(wrapper);
        frameRef.current = frame;
        wrapperRef.current = wrapper;
        return () => {
            wrapper.remove();
        };
    }, [html, pageWidth, t.previewTitle]);
    useLayoutEffect(() => {
        const frame = frameRef.current;
        const wrapper = wrapperRef.current;
        if (frame === null || wrapper === null || baseSize === undefined)
            return;
        frame.style.width = `${String(baseSize.w)}px`;
        frame.style.height = `${String(baseSize.h)}px`;
        frame.style.transform = `scale(${String(zoom)})`;
        frame.style.transformOrigin = 'top left';
        wrapper.style.width = `${String(baseSize.w * zoom)}px`;
        wrapper.style.height = `${String(baseSize.h * zoom)}px`;
    }, [baseSize, zoom]);
    const errors = output.diagnostics.filter((entry) => entry.severity === 'error');
    const warnings = output.diagnostics.filter((entry) => entry.severity === 'warning');
    const showDocument = html !== '';
    const sourceLabel = ctx.data.schemaSource === 'supplied'
        ? messages.schemaSupplied
        : ctx.data.schemaSource === 'inferred'
            ? messages.schemaInferred
            : messages.schemaNone;
    return (_jsxs("div", { className: "dsd-route dsd-preview-route", "data-testid": "preview-route", children: [_jsxs("header", { className: "dsd-route-head", children: [_jsxs("button", { type: "button", className: "dsd-btn", onClick: props.onBack, children: [_jsx(Icon, { name: "arrowLeft", size: 14 }), ui.backToEditor] }), _jsx("h2", { children: t.previewTitle }), _jsx("span", { className: "dsd-badge dsd-badge-status", role: "status", "data-testid": "preview-context", children: `${ui.previewContext}: ${sourceLabel}` }), _jsx("span", { className: "dsd-spacer" }), _jsx(Segmented, { label: messages.target, value: target, options: [
                            { value: 'screen', label: ui.viewScreen, icon: 'monitor', tip: ui.tipScreen },
                            { value: 'print', label: ui.viewPrint, icon: 'print', tip: ui.tipPrint },
                            { value: 'pdf', label: ui.viewPdf, icon: 'pdf', tip: ui.tipPdf },
                        ], onChange: setTarget }), showDocument && baseSize !== undefined ? (_jsxs("div", { className: "dsd-tgroup dsd-zoomgroup", children: [_jsx("button", { type: "button", className: "dsd-ibtn", "aria-label": ui.zoomOut, title: ui.zoomOut, disabled: zoom <= (ZOOMS[0] ?? 0.25), onClick: () => {
                                    setZoom(ZOOMS.filter((z) => z < zoom).pop() ?? zoom);
                                }, children: _jsx(Icon, { name: "zoomOut" }) }), _jsx(Select, { className: "dsd-zoom", label: messages.zoom, value: String(zoom), options: (ZOOMS.includes(zoom) ? ZOOMS : [...ZOOMS, zoom].sort((a, b) => a - b)).map((z) => ({ value: String(z), label: `${String(Math.round(z * 100))}%` })), onChange: (next) => {
                                    setZoom(Number(next));
                                } }), _jsx("button", { type: "button", className: "dsd-ibtn", "aria-label": ui.zoomIn, title: ui.zoomIn, disabled: zoom >= (ZOOMS[ZOOMS.length - 1] ?? 4), onClick: () => {
                                    setZoom(ZOOMS.find((z) => z > zoom) ?? zoom);
                                }, children: _jsx(Icon, { name: "zoomIn" }) })] })) : null] }), errors.length > 0 ? (_jsxs("div", { className: "dsd-alert", role: "alert", "data-testid": "preview-errors", children: [_jsx("strong", { children: t.cannotRender }), _jsx("ul", { children: errors.map((entry, position) => (_jsxs("li", { children: [_jsx("code", { children: entry.code }), " ", entry.message] }, `${entry.code}${entry.path}${String(position)}`))) })] })) : warnings.length > 0 ? (_jsx("p", { className: "dsd-muted", "data-testid": "preview-warnings", children: `${String(warnings.length)} ${t.warnings}` })) : null, showDocument ? _jsx("div", { ref: slot, className: "dsd-modal-slot dsd-route-body" }) : null] }));
}
