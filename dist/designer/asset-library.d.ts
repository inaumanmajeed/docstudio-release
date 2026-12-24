export interface AssetSummary {
    readonly id: string;
    readonly mime: string;
    readonly size: number;
}
export interface AssetLibrary {
    list(): readonly AssetSummary[];
    resolve(id: string): string | undefined;
}
export interface MemoryAsset extends AssetSummary {
    readonly url: string;
}
export declare function createMemoryAssetLibrary(initial?: readonly MemoryAsset[]): AssetLibrary;
