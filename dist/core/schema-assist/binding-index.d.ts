import type { Limits } from '../limits.js';
import type { Template } from '../template/types.js';
import type { DataSchema } from './schema.js';
export type BindingStatus = 'bound' | 'unbound';
export interface BindingKeyInfo {
    readonly path: string;
    readonly type: string;
    readonly status: BindingStatus;
    readonly boundAt: readonly string[];
}
export interface MissingBindingInfo {
    readonly path: string;
    readonly pointer: string;
    readonly message: string;
}
export interface BindingIndexResult {
    readonly keys: readonly BindingKeyInfo[];
    readonly missing: readonly MissingBindingInfo[];
}
export interface BindingIndexOptions {
    readonly limits?: Limits;
    readonly maxPaths?: number;
}
export declare function bindingIndex(template: Template, schema: DataSchema, options?: BindingIndexOptions): BindingIndexResult;
