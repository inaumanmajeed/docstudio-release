export const DEFAULT_AREA_HEIGHT = 20;
export const MAX_AREA_HEIGHT = 500;
export function isComponentPlacement(value) {
    return value === 'body' || value === 'header' || value === 'footer';
}
export function isAreaHeight(value) {
    return typeof value === 'number' && value >= 1 && value <= MAX_AREA_HEIGHT;
}
export function placementOf(info) {
    return {
        ...(info.placement === undefined ? {} : { placement: info.placement }),
        ...(info.areaHeight === undefined ? {} : { areaHeight: info.areaHeight }),
    };
}
export function readPlacement(placement, areaHeight) {
    if (placement !== undefined && !isComponentPlacement(placement))
        return undefined;
    if (areaHeight !== undefined && !isAreaHeight(areaHeight))
        return undefined;
    return placementOf({
        ...(placement === undefined ? {} : { placement }),
        ...(areaHeight === undefined ? {} : { areaHeight }),
    });
}
