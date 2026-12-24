import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { Designer, createMemoryAssetLibrary, } from '../../designer/index.js';
import { createAdapterLibrary } from '../adapters.js';
import { ConfiguredButton } from '../buttons.js';
import { hrefFor } from '../routing.js';
const EMPTY_TEMPLATE = { schemaVersion: '1.1.0', body: [] };
async function load(name, adapter) {
    const [components, assets] = await Promise.all([adapter.listComponents(), adapter.listAssets()]);
    const library = createAdapterLibrary(components, adapter);
    const summary = components.find((entry) => entry.name === name);
    const latest = summary?.versions.at(-1);
    let template = EMPTY_TEMPLATE;
    let defaults = {};
    if (name !== undefined) {
        if (summary === undefined || latest === undefined)
            throw new Error('component not found');
        await library.load?.(summary.name, latest.version);
        template = library.get(summary.name, latest.version)?.template ?? template;
        defaults = {
            name: summary.name,
            ...(latest.placement === undefined ? {} : { placement: latest.placement }),
            ...(latest.areaHeight === undefined ? {} : { areaHeight: latest.areaHeight }),
        };
    }
    return { template, defaults, library, assets: createMemoryAssetLibrary(assets) };
}
export function ComponentEditor(props) {
    const { id, config, adapter } = props;
    const componentName = useRef(id);
    const [loaded, setLoaded] = useState(undefined);
    const [notice, setNotice] = useState('');
    useEffect(() => {
        let active = true;
        setLoaded(undefined);
        setNotice('');
        componentName.current = id;
        load(id, adapter).then((result) => {
            if (active)
                setLoaded({ ...result, key: id ?? 'new' });
        }, () => {
            if (active)
                setNotice(id === undefined ? 'Could not reach the adapter' : 'Component not found');
        });
        return () => {
            active = false;
        };
    }, [id, adapter]);
    const publish = async (component) => {
        await adapter.publishComponent(component);
        componentName.current = component.name;
    };
    const cancelHref = hrefFor(config.routes, 'components');
    return (_jsxs("div", { className: "dsa-editor", children: [notice !== '' ? _jsx("p", { role: "status", children: notice }) : null, cancelHref !== undefined ? (_jsx(ConfiguredButton, { config: config.buttons?.cancel, fallbackLabel: "Cancel", onClick: () => {
                    window.location.assign(cancelHref);
                } })) : null, loaded !== undefined ? (_jsx(Designer, { mode: "component", defaultTemplate: loaded.template, publishDefaults: loaded.defaults, library: loaded.library, assets: loaded.assets, onPublish: (component) => {
                    publish(component).catch(() => {
                        setNotice('Publish failed');
                    });
                }, ...(config.units === undefined ? {} : { unit: config.units }), ...(config.typography === undefined ? {} : { typography: config.typography }), ...(config.sidebars?.maxOpenSections === undefined
                    ? {}
                    : { maxOpenSections: config.sidebars.maxOpenSections }) }, loaded.key)) : null] }));
}
