import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { ConfiguredButton } from '../buttons.js';
import { hrefFor } from '../routing.js';
export function TemplatesPage(props) {
    const { config, adapter } = props;
    const [templates, setTemplates] = useState();
    const [message, setMessage] = useState('');
    const refresh = () => {
        adapter.listTemplates().then(setTemplates, () => {
            setMessage('Could not load templates');
        });
    };
    useEffect(refresh, []);
    const remove = (id) => {
        adapter.deleteTemplate(id).then(refresh, () => {
            setMessage(`Could not delete ${id}`);
        });
    };
    return (_jsxs("main", { className: "dsa-page", children: [_jsxs("header", { className: "dsa-page-head", children: [_jsx("h1", { children: "Templates" }), _jsx(ConfiguredButton, { config: config.buttons?.newTemplate, fallbackLabel: "New template", onClick: () => {
                            const href = hrefFor(config.routes, 'newTemplate');
                            if (href !== undefined)
                                window.location.assign(href);
                        } })] }), message !== '' ? _jsx("p", { role: "status", children: message }) : null, templates?.length === 0 ? _jsx("p", { role: "status", children: "No templates yet" }) : null, _jsx("ul", { className: "dsa-cards", children: templates?.map(({ id, name, revision, updatedAt }) => {
                    const href = hrefFor(config.routes, 'template', id);
                    return (_jsxs("li", { className: "dsa-card", children: [_jsxs("a", { href: href, children: [_jsx("strong", { children: name ?? 'Untitled template' }), _jsx("span", { children: id }), _jsxs("span", { children: ["Revision ", revision, " \u00B7 ", new Date(updatedAt).toLocaleString()] })] }), _jsx(ConfiguredButton, { config: config.buttons?.delete, fallbackLabel: "Delete", onClick: () => {
                                    remove(id);
                                } })] }, id));
                }) })] }));
}
