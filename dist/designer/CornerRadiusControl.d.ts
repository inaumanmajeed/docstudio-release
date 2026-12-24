import type { JsonObject, JsonValue } from '../core/index.js';
export declare function CornerRadiusControl(props: {
    readonly border: JsonObject;
    readonly disabled: boolean;
    readonly mixed: boolean;
    readonly onCommit: (changes: Readonly<Record<string, JsonValue | undefined>>) => void;
}): React.JSX.Element;
