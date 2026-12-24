import type { AssetResolver, ResolvedAsset } from '../render/index.js';
import type { AssetLibrary } from './asset-library.js';
export declare function resolvedAsset(url: string): ResolvedAsset;
export declare function assetResolverFor(assets: AssetLibrary): AssetResolver;
