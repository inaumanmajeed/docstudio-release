import type { NodeEntry } from './model.js';
export type NamedNodeZone = 'header' | 'body' | 'footer';
export interface NamedNodeEntry {
    readonly id: string;
    readonly type: string;
    readonly name: string;
    readonly zone: NamedNodeZone;
}
export declare function namedNodes(entries: ReadonlyMap<string, NodeEntry>): readonly NamedNodeEntry[];
export declare function PagesPanel(props: {
    readonly hidden?: boolean;
}): React.JSX.Element;
