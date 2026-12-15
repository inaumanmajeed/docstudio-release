export type QrLevel = 'L' | 'M' | 'Q' | 'H';
export interface QrOptions {
    readonly level?: QrLevel;
    readonly mask?: number;
}
export interface QrSymbol {
    readonly version: number;
    readonly level: QrLevel;
    readonly size: number;
    readonly mask: number;
    readonly modules: readonly (readonly boolean[])[];
    readonly functions: readonly (readonly boolean[])[];
}
export interface QrVersionSpec {
    readonly version: number;
    readonly rawCodewords: number;
    readonly ecPerBlock: number;
    readonly blocks: number;
    readonly alignment: readonly number[];
}
export declare function qrSpec(version: number, level: QrLevel): QrVersionSpec;
export declare const QR_MAX_BYTES = 2331;
export declare function gfMultiply(a: number, b: number): number;
export declare function reedSolomonRemainder(data: readonly number[], degree: number): number[];
export declare function encodeQr(text: string, options?: QrOptions): QrSymbol | undefined;
export declare function qrSvg(symbol: QrSymbol, label: string): string;
