import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { ConfiguredButton } from '../buttons.js';
import { hrefFor } from '../routing.js';
export function ComponentsPage(props) {
    const { config, adapter } = props;
    const [components, setComponents] = useState();
    const [message, setMessage] = useState('');
    useEffect(() => {
        adapter.listComponents().then(setComponents, () => {
            setMessage('Could not load components');
        });
    }, [adapter]);
    return (_jsxs("main", { className: "dsa-page", children: [_jsxs("header", { className: "dsa-page-head", children: [_jsx("h1", { children: "Components" }), _jsx(ConfiguredButton, { config: config.buttons?.newComponent, fallbackLabel: "New component", onClick: () => {
                            const href = hrefFor(config.routes, 'newComponent');
                            if (href !== undefined)
                                window.location.assign(href);
                        } })] }), message !== '' ? _jsx("p", { role: "status", children: message }) : null, components?.length === 0 ? _jsx("p", { role: "status", children: "No components yet" }) : null, _jsx("ul", { className: "dsa-cards", children: components?.map(({ name, versions }) => {
                    const latest = versions.at(-1);
                    const href = hrefFor(config.routes, 'component', name);
                    return (_jsx("li", { className: "dsa-card", children: _jsxs("a", { href: href, children: [_jsx("em", { children: latest?.placement ?? 'body' }), _jsx("strong", { children: name }), _jsxs("span", { children: ["Version ", latest?.version, " \u00B7 ", versions.length, " published"] }), _jsx("span", { children: latest ? new Date(latest.publishedAt).toLocaleString() : '' })] }) }, name));
                }) })] }));
}
