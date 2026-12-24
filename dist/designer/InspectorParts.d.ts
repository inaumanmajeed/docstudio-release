import type { JsonValue } from '../core/index.js';
export declare function valueAt(root: JsonValue | undefined, path: readonly string[]): JsonValue | undefined;
export interface PanelProps {
    readonly open: (key: string) => boolean;
    readonly toggle: (key: string) => void;
}
export declare function Section(props: PanelProps & {
    readonly id: string;
    readonly title: string;
    readonly children: React.ReactNode;
}): React.JSX.Element;
export interface TabGroupProps<K extends string> {
    readonly tab: K;
    readonly setTab: (key: K) => void;
    readonly tabs: readonly {
        readonly id: K;
        readonly label: string;
    }[];
    readonly label?: string;
    readonly className?: string;
}
export declare function TabGroup<K extends string>(props: TabGroupProps<K>): React.JSX.Element;
export declare function useTab<K extends string>(initial: K): [K, (key: K) => void];
export declare function useSections(): PanelProps;
export declare function Header(props: {
    readonly icon: React.JSX.Element;
    readonly title: string;
    readonly subtitle: string | undefined;
    readonly chip?: {
        readonly text: string;
        readonly position: string;
    };
    readonly children?: React.ReactNode;
}): React.JSX.Element;
