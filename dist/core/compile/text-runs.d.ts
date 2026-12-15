import type { ResolvedStyle } from '../config/types.js';
import type { RdtRun } from '../rdt/types.js';
import type { TextSegment } from '../template/types.js';
import type { Ctx } from './context.js';
import type { Env } from './env.js';
export declare function textRuns(env: Env, content: readonly TextSegment[], base: string, ctx: Ctx, inherited: ResolvedStyle): RdtRun[];
