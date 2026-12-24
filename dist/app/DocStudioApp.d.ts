import type { AppConfig, DocStudioAdapter } from './types.js';
export declare function DocStudioApp(props: {
    readonly config: AppConfig;
    readonly adapter: DocStudioAdapter;
    readonly path?: string;
}): React.JSX.Element | null;
