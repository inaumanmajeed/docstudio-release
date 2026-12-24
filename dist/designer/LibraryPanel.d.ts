import { type PublishedComponent } from './library.js';
export declare function LibraryPanel(props: {
    readonly onPublish: ((published: PublishedComponent) => void) | undefined;
    readonly defaultName: string | undefined;
}): React.JSX.Element;
