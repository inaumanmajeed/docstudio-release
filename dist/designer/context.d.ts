import type { PlacementInfo } from '../core/index.js';
import type { Typography, Diagnostic, FormatterRegistry, JsonValue, MigrationRegistry, Registry, Template } from '../core/index.js';
import type { DataContext, Truncation } from './data-context.js';
import type { ComponentLibrary } from './library.js';
import type { AssetLibrary } from './asset-library.js';
import type { DocumentHistory } from './document-history.js';
import type { MigrationOutcome } from './migration.js';
import type { Catalog } from './references.js';
import type { FormatterDescriptor } from './descriptors.js';
import type { RenderTarget } from '../render/index.js';
import type { Editor, EditorState } from './editor.js';
import type { NodeDefaults } from './factory.js';
import type { Dragged, DropTarget } from './geometry.js';
import type { Messages } from './messages.js';
import type { ContainerRef } from './model.js';
export type ViewMode = 'editor' | 'preview' | 'diagnostics';
export interface ColumnSelection {
    readonly tableId: string;
    readonly columnId: string;
}
export interface TableRowFocus {
    readonly tableId: string;
    readonly kind: 'body' | 'footer';
    readonly index: number;
}
export interface CanvasApi {
    resolveAt(clientX: number, clientY: number, dragged: Dragged): DropTarget;
    fit(mode: 'width' | 'page'): void;
}
export interface DesignerContextValue {
    readonly editor: Editor;
    readonly messages: Messages;
    readonly registry: Registry;
    readonly formatters: FormatterRegistry | undefined;
    readonly factories: NodeDefaults;
    readonly data: DataContext;
    readonly migration: MigrationOutcome | undefined;
    readonly migrationPending: boolean;
    readonly migrationKept: boolean;
    readonly acceptMigration: () => void;
    readonly keepOriginal: () => void;
    readonly openInspector: () => void;
    readonly view: ViewMode;
    readonly setView: (view: ViewMode) => void;
    readonly previewTarget: RenderTarget;
    readonly openPreview: (target?: RenderTarget) => void;
    readonly previewTemplate: Template | undefined;
    readonly library: ComponentLibrary | undefined;
    readonly assets: AssetLibrary | undefined;
    readonly history: DocumentHistory | undefined;
    readonly catalog: Catalog | undefined;
    readonly migrations: MigrationRegistry | undefined;
    readonly mode: 'template' | 'component';
    readonly sampleProps: JsonValue | undefined;
    readonly columnSelection: ColumnSelection | undefined;
    readonly selectColumn: (selection: ColumnSelection | undefined) => void;
    readonly tableRowFocus: TableRowFocus | undefined;
    readonly setTableRowFocus: (focus: TableRowFocus | undefined) => void;
    readonly selectCell: (tableId: string, position: number) => void;
    readonly setSampleData: (value: unknown) => void;
    readonly canvasData: JsonValue;
    readonly truncations: readonly Truncation[];
    readonly previewRows: number;
    readonly themes: readonly string[];
    readonly bindingDiagnostics: readonly Diagnostic[];
    readonly formatterDescriptors: readonly FormatterDescriptor[];
    readonly readOnly: boolean;
    readonly target: RenderTarget;
    readonly setTarget: (target: RenderTarget) => void;
    readonly zoom: number;
    readonly setZoom: (zoom: number) => void;
    readonly locks: {
        readonly isLocked: (path: readonly string[]) => boolean;
    };
    readonly hiddenIds: ReadonlySet<string>;
    readonly announce: (message: string) => void;
    readonly closeDrawers: () => void;
    readonly goToDiagnostics: () => void;
    readonly targetContainer: ContainerRef | undefined;
    readonly maxOpenSections: number;
    readonly typography: Typography | undefined;
    readonly publishPlacement: PlacementInfo;
    readonly setPublishPlacement: (placed: PlacementInfo) => void;
    readonly setTargetContainer: (container: ContainerRef | undefined) => void;
    readonly initialFit: 'width' | 'page' | undefined;
    readonly canvasApi: {
        current: CanvasApi | undefined;
    };
    readonly dragging: boolean;
    readonly drop: DropTarget | undefined;
    readonly layerDrop: {
        readonly id: string;
        readonly zone: 'before' | 'inside' | 'after';
    } | undefined;
    readonly compileDiagnostics: readonly Diagnostic[];
    readonly setCompileDiagnostics: (diagnostics: readonly Diagnostic[]) => void;
}
export declare const DesignerContext: import("react").Context<DesignerContextValue | undefined>;
export declare function useDesigner(): DesignerContextValue;
export declare function useEditorState(editor: Editor): EditorState;
