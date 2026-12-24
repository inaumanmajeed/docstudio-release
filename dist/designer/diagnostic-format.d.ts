import type { Diagnostic } from '../core/index.js';
import type { Messages } from './messages.js';
import { type NodeIndex } from './model.js';
export interface DiagnosticCardCopy {
    readonly message: string;
    readonly location: string;
}
export declare function formatDiagnostic(diagnostic: Diagnostic, index: NodeIndex, messages: Messages): DiagnosticCardCopy;
