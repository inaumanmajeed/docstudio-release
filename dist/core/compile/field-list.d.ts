import type { ResolvedStyle } from '../config/types.js';
import type { ExpandedNode } from '../composite/types.js';
import type { RdtFieldList } from '../rdt/types.js';
import type { Env } from './env.js';
import type { Ctx } from './context.js';
export type ExpandedFieldList = Extract<ExpandedNode, {
    type: 'fieldList';
}>;
export declare function renderFieldList(env: Env, node: ExpandedFieldList, ctx: Ctx, style: ResolvedStyle, id: string): RdtFieldList;
