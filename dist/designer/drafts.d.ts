import { type JsonValue } from '../core/index.js';
export declare const MAX_DRAFT_CHARS = 1000000;
export interface DraftStorage {
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
    removeItem(key: string): void;
}
export interface DraftStore {
    read(): JsonValue | undefined;
    write(template: JsonValue): boolean;
    clear(): boolean;
}
export declare function createDraftStore(draftKey: string, storage: () => DraftStorage | undefined): DraftStore;
