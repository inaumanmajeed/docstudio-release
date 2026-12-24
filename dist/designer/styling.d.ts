import { type ApplicationConfig } from '../core/index.js';
import { type HostFonts } from './host-fonts.js';
export interface DocumentStyling {
    readonly config: ApplicationConfig | undefined;
    readonly fonts: HostFonts;
}
export declare function useDocumentStyling(): DocumentStyling;
