import { type ComponentLibrary, type ComponentSummary, type DocumentHistory, type DocumentRevisionSummary } from '../designer/index.js';
import type { DocStudioAdapter } from './types.js';
export declare function createAdapterLibrary(summaries: readonly ComponentSummary[], adapter: DocStudioAdapter): ComponentLibrary;
export declare function createAdapterHistory(id: string, revisions: readonly DocumentRevisionSummary[], adapter: DocStudioAdapter): DocumentHistory;
