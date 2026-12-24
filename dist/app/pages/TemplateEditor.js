import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { isJsonValue } from '../../core/index.js';
import { Designer, SubmitConflictError, createMemoryAssetLibrary, } from '../../designer/index.js';
import { createAdapterHistory, createAdapterLibrary } from '../adapters.js';
import { ConfiguredButton } from '../buttons.js';
import { hrefFor } from '../routing.js';
import { TemplateConflictError } from '../types.js';
const EMPTY_TEMPLATE = { schemaVersion: '1.1.0', body: [] };
async function load(id, adapter) {
    const [components, assets, features] = await Promise.all([
        adapter.listComponents(),
        adapter.listAssets(),
        adapter.features?.() ?? Promise.resolve({ serverPdf: false }),
    ]);
    const [stored, data, revisions] = id === undefined
        ? [undefined, undefined, []]
        : await Promise.all([
            adapter.getTemplate(id),
            adapter.loadSampleData(id),
            adapter.listRevisions(id),
        ]);
    if (id !== undefined && stored === undefined)
        throw new Error('template not found');
    return {
        template: stored?.template ?? EMPTY_TEMPLATE,
        revision: stored?.revision ?? 0,
        sampleData: data ?? {},
        library: createAdapterLibrary(components, adapter),
        assets: createMemoryAssetLibrary(assets),
        revisions,
        serverPdf: features.serverPdf,
    };
}
export function TemplateEditor(props) {
    const { id, config, adapter } = props;
    const templateId = useRef(id);
    const revision = useRef(0);
    const sampleData = useRef({});
    const [loaded, setLoaded] = useState(undefined);
    const [notice, setNotice] = useState('');
    useEffect(() => {
        let active = true;
        setLoaded(undefined);
        setNotice('');
        templateId.current = id;
        load(id, adapter).then((result) => {
            if (!active)
                return;
            revision.current = result.revision;
            sampleData.current = result.sampleData;
            setLoaded({ ...result, key: id ?? 'new' });
        }, () => {
            if (active)
                setNotice(id === undefined ? 'Could not reach the adapter' : 'Template not found');
        });
        return () => {
            active = false;
        };
    }, [id, adapter]);
    const save = async (payload) => {
        try {
            const stored = templateId.current === undefined
                ? await adapter.createTemplate(payload.template)
                : await adapter.saveTemplate(templateId.current, payload.template, revision.current);
            await adapter.saveSampleData(stored.id, payload.data);
            templateId.current = stored.id;
            revision.current = stored.revision;
        }
        catch (error) {
            if (error instanceof TemplateConflictError)
                throw new SubmitConflictError();
            throw error;
        }
    };
    const print = () => {
        const id = templateId.current;
        if (id === undefined || adapter.renderPdf === undefined)
            return;
        adapter.renderPdf(id, sampleData.current).then((bytes) => {
            const blob = new Blob([bytes], { type: 'application/pdf' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `${id}.pdf`;
            link.click();
            URL.revokeObjectURL(link.href);
        }, () => {
            setNotice('PDF failed (save the template first)');
        });
    };
    const cancelHref = hrefFor(config.routes, 'templates');
    return (_jsxs("div", { className: "dsa-editor", children: [notice !== '' ? _jsx("p", { role: "status", children: notice }) : null, cancelHref !== undefined ? (_jsx(ConfiguredButton, { config: config.buttons?.cancel, fallbackLabel: "Cancel", onClick: () => {
                    window.location.assign(cancelHref);
                } })) : null, loaded !== undefined ? (_jsx(Designer, { defaultTemplate: loaded.template, sampleData: loaded.sampleData, onSampleDataChange: (next) => {
                    sampleData.current = isJsonValue(next) ? next : {};
                }, library: loaded.library, assets: loaded.assets, onSubmit: save, history: createAdapterHistory(templateId.current ?? '', loaded.revisions, adapter), draftKey: loaded.key, ...(loaded.serverPdf ? { onPrint: print } : {}), ...(config.units === undefined ? {} : { unit: config.units }), ...(config.typography === undefined ? {} : { typography: config.typography }), ...(config.sidebars?.maxOpenSections === undefined
                    ? {}
                    : { maxOpenSections: config.sidebars.maxOpenSections }) }, loaded.key)) : null] }));
}
