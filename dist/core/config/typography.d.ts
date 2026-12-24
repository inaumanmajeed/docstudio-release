import type { Style } from '../template/types.js';
import type { ApplicationConfig } from './types.js';
export declare const TEXT_SIZE_NAMES: readonly ["heading", "subheading", "body", "small"];
export type TextSizeName = (typeof TEXT_SIZE_NAMES)[number];
export declare const DEFAULT_TEXT_SIZES: Readonly<Record<TextSizeName, number>>;
export interface Typography {
    readonly family?: string;
    readonly size?: number;
    readonly color?: string;
    readonly lineHeight?: number;
    readonly weight?: number | 'normal' | 'bold';
    readonly sizes?: Partial<Readonly<Record<TextSizeName, number>>>;
}
export declare function typographyStyle(typography: Typography): Style;
export declare function applicationTypography(typography: Typography): ApplicationConfig;
