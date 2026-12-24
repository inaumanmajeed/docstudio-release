import type { ApplicationConfig } from '../core/index.js';
import { type HostFonts } from './host-fonts.js';
import { type Diagnostic, type ComponentStore, type FormatterRegistry, type JsonValue, type Limits, type MigrationRegistry, type Registry, type Template } from '../core/index.js';
import { type AssetResolver, type RenderTarget } from '../render/index.js';
import type { PageLayout } from './page-bounds.js';
export type { RenderTarget };
export interface CanvasInput {
    readonly fonts?: HostFonts;
    readonly config?: ApplicationConfig;
    readonly template: Template | undefined;
    readonly data: unknown;
    readonly target: RenderTarget;
    readonly registry?: Registry;
    readonly formatters?: FormatterRegistry;
    readonly limits?: Limits;
    readonly components?: ComponentStore;
    readonly migrations?: MigrationRegistry;
    readonly sampleProps?: JsonValue;
    readonly previewFooterHeight?: number;
    readonly componentDocument?: JsonValue;
    readonly lang?: string;
    readonly assetResolver?: AssetResolver;
}
export interface CanvasOutput {
    readonly html: string;
    readonly ok: boolean;
    readonly diagnostics: readonly Diagnostic[];
}
export declare const PREVIEW_INSTANCE = "preview";
export declare const PREVIEW_NAME = "previewComponent";
export declare const PREVIEW_VERSION = "1.0.0";
export declare function buildCanvasHtml(input: CanvasInput): CanvasOutput;
export declare function withSheetPreview(html: string, layout: PageLayout): string;
export interface DocumentOutput {
    readonly ok: boolean;
    readonly html: string;
    readonly diagnostics: readonly Diagnostic[];
}
export interface DocumentOutputOptions {
    readonly registry: Registry;
    readonly limits: Limits;
    readonly target: RenderTarget;
    readonly formatters?: FormatterRegistry;
    readonly components?: ComponentStore;
    readonly migrations?: MigrationRegistry;
    readonly assetResolver?: AssetResolver;
    readonly config?: ApplicationConfig;
}
export declare function buildDocumentOutput(template: JsonValue, data: JsonValue, options: DocumentOutputOptions): DocumentOutput;
export declare const FRAME_CSP = "default-src 'none'; style-src 'unsafe-inline'; img-src data: https:; font-src data:";
export declare function framePolicy(fontSources: readonly string[]): string;
