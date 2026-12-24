import type { AppRoutes, RouteName } from './types.js';
export interface RouteMatch {
    readonly name: RouteName;
    readonly id: string | undefined;
}
export declare function firstPath(routes: AppRoutes | undefined, name: RouteName): string | undefined;
export declare function hrefFor(routes: AppRoutes | undefined, name: RouteName, id?: string): string | undefined;
export declare function matchRoute(routes: AppRoutes | undefined, pathname: string): RouteMatch | undefined;
