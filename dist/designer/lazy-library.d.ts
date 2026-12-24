import { type JsonValue } from '../core/index.js';
import type { ComponentLibrary } from './library.js';
export declare function missingReferences(document: JsonValue, library: ComponentLibrary): readonly {
    readonly name: string;
    readonly version: string;
}[];
export declare function useLazyLibrary(library: ComponentLibrary | undefined, document: JsonValue): ComponentLibrary | undefined;
