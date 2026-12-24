import { type Diagnostic } from '../diagnostics.js';
import { type Limits } from '../limits.js';
import type { Template } from '../template/types.js';
import { type DataSchema } from './schema.js';
export interface ResolvedRootBinding {
    readonly path: string;
    readonly pointer: string;
}
export interface CheckBindingsOptions {
    readonly limits?: Limits;
    readonly onResolved?: (binding: ResolvedRootBinding) => void;
}
export declare function checkBindings(template: Template, schema: DataSchema, options?: CheckBindingsOptions): readonly Diagnostic[];
