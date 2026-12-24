import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Nav } from './Nav.js';
import { AssetsPage } from './pages/AssetsPage.js';
import { ComponentEditor } from './pages/ComponentEditor.js';
import { ComponentsPage } from './pages/ComponentsPage.js';
import { TemplateEditor } from './pages/TemplateEditor.js';
import { TemplatesPage } from './pages/TemplatesPage.js';
import { matchRoute } from './routing.js';
function navCurrent(name) {
    if (name === 'newTemplate' || name === 'template')
        return 'templates';
    if (name === 'newComponent' || name === 'component')
        return 'components';
    return name;
}
export function DocStudioApp(props) {
    const { config, adapter } = props;
    const path = props.path ?? (typeof window === 'undefined' ? '/' : window.location.pathname);
    const match = matchRoute(config.routes, path);
    if (match === undefined)
        return null;
    const page = pageFor(match.name, match.id, config, adapter);
    if (config.header?.visible === false)
        return page;
    return (_jsxs("div", { className: "dsa-app", children: [_jsx(Nav, { config: config, current: navCurrent(match.name) }), page] }));
}
function pageFor(name, id, config, adapter) {
    switch (name) {
        case 'templates':
            return _jsx(TemplatesPage, { config: config, adapter: adapter });
        case 'newTemplate':
            return _jsx(TemplateEditor, { id: undefined, config: config, adapter: adapter });
        case 'template':
            return _jsx(TemplateEditor, { id: id, config: config, adapter: adapter });
        case 'components':
            return _jsx(ComponentsPage, { config: config, adapter: adapter });
        case 'newComponent':
            return _jsx(ComponentEditor, { id: undefined, config: config, adapter: adapter });
        case 'component':
            return _jsx(ComponentEditor, { id: id, config: config, adapter: adapter });
        case 'assets':
            return _jsx(AssetsPage, { config: config, adapter: adapter });
    }
}
