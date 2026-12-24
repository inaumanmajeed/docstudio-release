import { jsx as _jsx } from "react/jsx-runtime";
export function ConfiguredButton(props) {
    const { config, onClick } = props;
    if (config?.component !== undefined) {
        const Component = config.component;
        return _jsx(Component, { onClick: onClick });
    }
    return (_jsx("button", { type: "button", className: config?.className, onClick: onClick, children: config?.label ?? props.fallbackLabel }));
}
