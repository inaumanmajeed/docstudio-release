export interface HostFonts {
    readonly css: string;
    readonly sources: readonly string[];
}
export declare function hostFonts(owner: Document, family: string): HostFonts;
export declare function withHostFonts(html: string, fonts: HostFonts): string;
