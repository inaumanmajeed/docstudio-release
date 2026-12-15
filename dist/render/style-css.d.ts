import type { ResolvedStyle } from '../core/index.js';
export interface StyleCss {
    readonly declarations: string;
    readonly rejected: readonly string[];
}
declare const SIDES: readonly ["top", "end", "bottom", "start"];
export type Side = (typeof SIDES)[number];
export declare function borderLine(own: unknown, base: Readonly<{
    width?: unknown;
    color?: unknown;
    style?: unknown;
}>, side: Side): string | undefined;
export declare function styleCss(style: ResolvedStyle): StyleCss;
export {};
