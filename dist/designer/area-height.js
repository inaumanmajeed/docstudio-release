import { DEFAULT_AREA_HEIGHT } from '../core/index.js';
import { isJsonObject } from './model.js';
export function areaHeightCommands(document, placed) {
    const { placement, areaHeight } = placed;
    if (placement === undefined || placement === 'body' || areaHeight === undefined)
        return [];
    const page = isJsonObject(document) ? document['page'] : undefined;
    const region = isJsonObject(page) ? page[placement] : undefined;
    const current = isJsonObject(region) ? region['height'] : undefined;
    if (areaHeight <= (typeof current === 'number' ? current : DEFAULT_AREA_HEIGHT))
        return [];
    return [
        {
            kind: 'set',
            target: { kind: 'template' },
            path: ['page', placement, 'height'],
            value: areaHeight,
        },
    ];
}
