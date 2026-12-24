import type { ButtonConfig } from './types.js';
export declare function ConfiguredButton(props: {
    readonly config: ButtonConfig | undefined;
    readonly fallbackLabel: string;
    readonly onClick: () => void;
}): React.JSX.Element;
