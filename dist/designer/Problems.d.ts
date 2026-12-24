import type { Messages } from './messages.js';
import type { Diagnostic } from '../core/index.js';
import { type NodeIndex } from './model.js';
export declare function DiagnosticList(props: {
    readonly diagnostics: readonly Diagnostic[];
    readonly index: NodeIndex;
    readonly messages: Messages;
    readonly onSelect: (id: string) => void;
    readonly empty: string;
}): React.JSX.Element;
export declare function Problems(): React.JSX.Element;
