import type { JsonValue } from '../core/index.js';
export interface DocumentRevisionSummary {
    readonly revision: number;
    readonly updatedAt: string;
    readonly notes?: string;
}
export interface DocumentHistory {
    list(): readonly DocumentRevisionSummary[];
    get(revision: number): JsonValue | undefined;
    load?(revision: number): Promise<void>;
}
export interface MemoryRevision extends DocumentRevisionSummary {
    readonly document: JsonValue;
}
export declare function createMemoryDocumentHistory(initial?: readonly MemoryRevision[]): DocumentHistory;
