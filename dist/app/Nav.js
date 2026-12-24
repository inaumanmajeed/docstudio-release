import { jsx as _jsx } from "react/jsx-runtime";
import { hrefFor } from './routing.js';
const LINKS = [
    ['templates', 'Templates'],
    ['components', 'Components'],
    ['assets', 'Assets'],
];
export function Nav(props) {
    const { config, current } = props;
    return (_jsx("nav", { className: "dsa-nav", children: LINKS.map(([name, label]) => {
            const href = hrefFor(config.routes, name);
            return href === undefined ? null : (_jsx("a", { href: href, "aria-current": name === current ? 'page' : undefined, children: label }, name));
        }) }));
}
