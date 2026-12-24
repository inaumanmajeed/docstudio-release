const DATA_URL = /^data:(image\/[a-z0-9.+-]+);base64,([A-Za-z0-9+/]*={0,2})$/;
export function resolvedAsset(url) {
    const match = DATA_URL.exec(url);
    if (match === null)
        return { kind: 'url', url };
    const [, mime = '', encoded = ''] = match;
    const decoded = atob(encoded);
    return {
        kind: 'bytes',
        mime,
        bytes: Uint8Array.from(decoded, (character) => character.charCodeAt(0)),
    };
}
export function assetResolverFor(assets) {
    return {
        resolve(id) {
            const url = assets.resolve(id);
            return url === undefined ? undefined : resolvedAsset(url);
        },
    };
}
