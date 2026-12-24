export function createMemoryAssetLibrary(initial = []) {
    const assets = new Map(initial.map((asset) => [asset.id, asset]));
    return {
        list() {
            return [...assets.values()]
                .map(({ id, mime, size }) => ({ id, mime, size }))
                .sort((a, b) => a.id.localeCompare(b.id));
        },
        resolve(id) {
            return assets.get(id)?.url;
        },
    };
}
