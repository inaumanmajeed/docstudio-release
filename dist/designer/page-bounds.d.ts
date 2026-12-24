import { type JsonValue } from '../core/index.js';
import type { FieldSpec } from './schema-fields.js';
export interface ContentSize {
    readonly w: number;
    readonly h: number;
}
export interface PageLayout {
    readonly width: number;
    readonly height: number;
    readonly margins: readonly [number, number, number, number];
}
export declare function pageLayoutOf(document: JsonValue): PageLayout;
export declare function contentSizeOf(document: JsonValue): ContentSize;
export declare function pageLimit(path: readonly string[], content: ContentSize): number | undefined;
export declare function withinPage(spec: FieldSpec, path: readonly string[], content: ContentSize): FieldSpec;
