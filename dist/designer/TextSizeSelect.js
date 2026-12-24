import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { DEFAULT_TEXT_SIZES, TEXT_SIZE_NAMES } from '../core/index.js';
import { useDesigner } from './context.js';
import { Select } from './ui/Select.js';
export function TextSizeSelect(props) {
    const { typography, messages } = useDesigner();
    const sizes = { ...DEFAULT_TEXT_SIZES, ...typography?.sizes };
    const label = messages.insp['textSize'] ?? 'Text size';
    const current = TEXT_SIZE_NAMES.find((name) => sizes[name] === props.value);
    return (_jsxs("div", { className: "dsd-field", children: [_jsx("span", { className: "dsd-field-label", children: label }), _jsx(Select, { label: label, value: current ?? '', allowEmpty: true, disabled: props.disabled, options: TEXT_SIZE_NAMES.map((name) => ({
                    value: name,
                    label: `${messages.insp[`textSize_${name}`] ?? name} (${String(sizes[name])} pt)`,
                })), onChange: (next) => {
                    const name = TEXT_SIZE_NAMES.find((entry) => entry === next);
                    props.onCommit(name === undefined ? undefined : sizes[name]);
                } })] }));
}
