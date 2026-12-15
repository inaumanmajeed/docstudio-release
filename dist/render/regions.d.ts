import type { KindMargins, RdtNode, RegionShow, RegionSlot } from '../core/index.js';
export interface FurnitureSource {
    readonly id: string | undefined;
    readonly slot: RegionSlot;
    readonly show: RegionShow;
    readonly height: number | 'auto';
    readonly gap: number;
    readonly children: readonly RdtNode[];
}
interface MinimalRdt {
    readonly header?: {
        readonly height: number;
        readonly children: readonly RdtNode[];
    };
    readonly footer?: {
        readonly height: number;
        readonly children: readonly RdtNode[];
    };
    readonly regions?: readonly {
        readonly id: string;
        readonly slot: RegionSlot;
        readonly show: RegionShow;
        readonly height: number | 'auto';
        readonly gap: number;
        readonly children: readonly RdtNode[];
    }[];
}
export declare function needsRegionOverlay(rdt: MinimalRdt): boolean;
export declare function furnitureSources(rdt: MinimalRdt): readonly FurnitureSource[];
export declare function boundedHeight(value: number): number;
export declare function boundedGap(value: number): number;
export interface SlotWinner {
    readonly id: string | undefined;
    readonly height: number;
    readonly gap: number;
    readonly children: readonly RdtNode[];
}
export declare function allShowWinners(rdt: MinimalRdt, measured?: ReadonlyMap<string, number>): {
    -readonly [slot in RegionSlot]?: SlotWinner;
};
export declare function fallbackMargins(winners: Readonly<{
    -readonly [slot in RegionSlot]?: SlotWinner;
}>): KindMargins;
export declare function oddEvenSelectors(direction: 'ltr' | 'rtl'): {
    readonly odd: ':right' | ':left';
    readonly even: ':right' | ':left';
};
export {};
