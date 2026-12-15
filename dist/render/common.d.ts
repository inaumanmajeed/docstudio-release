import { createDiagnostic, type CounterStyle, type DiagnosticCollector } from '../core/index.js';
import type { AssetResolver } from './assets.js';
import type { IconRegistry } from './icons.js';
import type { StyleSheet } from './stylesheet.js';
import type { RenderTarget } from './types.js';
export declare const FURNITURE_PAGE_NUMBER_MARKER = "<span class=\"ds-furniture-n\"></span>";
export declare const FURNITURE_TOTAL_PAGES_MARKER = "<span class=\"ds-furniture-total\"></span>";
export declare function furniturePageNumberMarker(counterStyle: CounterStyle): string;
export declare function furnitureTotalPagesMarker(counterStyle: CounterStyle): string;
export interface PageNumberEntry {
    readonly format: string;
    readonly counterStyle: CounterStyle;
}
export interface Env {
    readonly sheet: StyleSheet;
    readonly collector: DiagnosticCollector;
    readonly target: RenderTarget;
    readonly assets: AssetResolver | undefined;
    readonly maxImageBytes: number;
    readonly icons: IconRegistry | undefined;
    readonly maxNodes: number;
    readonly region: 'header' | 'subheader' | 'footer' | undefined;
    readonly overlay: boolean;
    readonly families: Set<string>;
    readonly pageNumbers: PageNumberEntry[];
    nodes: number;
    exhausted: boolean;
}
export { isRecord, type Record2 } from './css-values.js';
import { type Record2 } from './css-values.js';
export declare function listOf(value: unknown): readonly unknown[];
export declare function textOf(value: unknown): string;
export declare function warn(env: Env, code: Parameters<typeof createDiagnostic>[0], message: string, pointer: string): void;
export interface Prepared {
    readonly css: string[];
    readonly name: string;
}
export declare function prepare(env: Env, node: Record2, pointer: string, parentKind: string): Prepared;
export declare function classAttr(env: Env, hook: string, css: readonly string[]): string;
export declare function idAttr(node: Record2): string;
export declare function styleDeclarations(env: Env, value: unknown, pointer: string): string;
export declare function renderRuns(env: Env, runs: readonly unknown[], pointer: string): string;
export declare function escapeCell(text: string, bound: boolean): string;
