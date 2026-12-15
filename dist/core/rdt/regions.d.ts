import type { SpacingBox } from '../config/types.js';
import type { RegionShow, RegionSlot } from '../template/types.js';
import type { Rdt, RdtNode } from './types.js';
export declare function matchesRegionShow(show: RegionShow, pageNumber: number, totalPages: number): boolean;
export interface ResolvedSlotRegion {
    readonly id: string | undefined;
    readonly height: number | 'auto';
    readonly gap: number;
    readonly children: readonly RdtNode[];
}
export type ResolvedPageRegions = {
    readonly [slot in RegionSlot]?: ResolvedSlotRegion;
};
export declare function resolveRegionsForPage(rdt: Rdt, pageNumber: number, totalPages: number): ResolvedPageRegions;
export type PageKind = 'first' | 'odd' | 'even';
export declare const PAGE_KINDS: readonly PageKind[];
export interface KindMargins {
    readonly top: number;
    readonly bottom: number;
}
export declare function marginsForKind(rdt: Rdt, kind: PageKind, measured: ReadonlyMap<string, number>): KindMargins;
export declare function marginsByKind(rdt: Rdt, measured: ReadonlyMap<string, number>): Readonly<Record<PageKind, KindMargins>>;
export interface MinimalPage {
    readonly height: number;
    readonly margins: SpacingBox;
}
export declare function tooTallKinds(page: MinimalPage, margins: Readonly<Record<PageKind, KindMargins>>): readonly PageKind[];
