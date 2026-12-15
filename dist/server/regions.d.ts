import { type Diagnostic } from '../core/index.js';
import type { PdfLayout } from '../render/index.js';
export declare function regionMeasureScript(layout: PdfLayout): string | undefined;
export declare function regionDiagnostics(layout: PdfLayout, measured: unknown): readonly Diagnostic[];
