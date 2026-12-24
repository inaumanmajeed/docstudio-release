import { type JsonValue } from '../core/index.js';
export declare function TextSizeSelect(props: {
    readonly value: JsonValue | undefined;
    readonly disabled: boolean;
    readonly onCommit: (value: number | undefined) => void;
}): React.JSX.Element;
