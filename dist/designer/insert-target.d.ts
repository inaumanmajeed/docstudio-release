import type { ComponentPlacement } from '../core/index.js';
import type { ContainerRef, NodeIndex } from './model.js';
export interface InsertTarget {
    readonly container: ContainerRef;
    readonly index: number | undefined;
}
export declare function insertTarget(index: NodeIndex, selectedId: string | undefined): InsertTarget;
export declare function resolveInsertTarget(index: NodeIndex, selection: readonly string[], target: ContainerRef | undefined): InsertTarget;
export declare function placedTarget(placement: ComponentPlacement | undefined, index: NodeIndex, requested: InsertTarget): InsertTarget;
