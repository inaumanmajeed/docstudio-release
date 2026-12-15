import type { Expr, StyledRun, TextSegment } from './types.js';
export declare function isStyledRun(segment: TextSegment): segment is StyledRun;
export declare function exprOfSegment(segment: TextSegment): Expr;
export declare function exprPointerOfSegment(segment: TextSegment, base: string): string;
