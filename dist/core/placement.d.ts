export type ComponentPlacement = 'body' | 'header' | 'footer';
export interface PlacementInfo {
    readonly placement?: ComponentPlacement;
    readonly areaHeight?: number;
}
export declare const DEFAULT_AREA_HEIGHT = 20;
export declare const MAX_AREA_HEIGHT = 500;
export declare function isComponentPlacement(value: unknown): value is ComponentPlacement;
export declare function isAreaHeight(value: unknown): value is number;
export declare function placementOf(info: PlacementInfo): PlacementInfo;
export declare function readPlacement(placement: unknown, areaHeight: unknown): PlacementInfo | undefined;
