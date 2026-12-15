import { type Diagnostic } from '../core/index.js';
export type IconTag = 'path' | 'circle' | 'ellipse' | 'rect' | 'line' | 'polyline' | 'polygon';
export interface IconElement {
    readonly tag: IconTag;
    readonly attrs: Readonly<Record<string, string | number>>;
}
export interface IconNodeData {
    readonly viewBox?: string;
    readonly elements: readonly IconElement[];
    readonly directional?: boolean;
    readonly mode?: 'stroke' | 'fill';
}
export interface IconRegistry {
    register(name: string, icon: IconNodeData): Diagnostic | undefined;
    get(name: string): IconNodeData | undefined;
    names(): readonly string[];
}
export declare function createIconRegistry(): IconRegistry;
