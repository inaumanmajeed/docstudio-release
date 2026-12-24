import type { Editor, EditorState } from './editor.js';
export interface DraftOffer {
    readonly rejected: boolean;
    readonly restore: () => void;
    readonly discard: () => void;
}
export declare function useDraft(editor: Editor, state: EditorState, draftKey: string | undefined, readOnly: boolean): DraftOffer | undefined;
