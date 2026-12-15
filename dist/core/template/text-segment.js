export function isStyledRun(segment) {
    return typeof segment === 'object' && segment !== null && 'text' in segment;
}
export function exprOfSegment(segment) {
    return isStyledRun(segment) ? segment.text : segment;
}
export function exprPointerOfSegment(segment, base) {
    return isStyledRun(segment) ? `${base}/text` : base;
}
