import type { JsonValue } from '../core/index.js';
import type { AssetSummary, ComponentSummary, DocumentRevisionSummary, LengthUnit, MemoryAsset, PublishedComponent, PublishRequest, Typography } from '../designer/index.js';
export type RouteName = 'templates' | 'newTemplate' | 'template' | 'components' | 'newComponent' | 'component' | 'assets';
export interface TemplateSummary {
    readonly id: string;
    readonly name: string | undefined;
    readonly revision: number;
    readonly updatedAt: string;
}
export interface StoredTemplate extends TemplateSummary {
    readonly template: JsonValue;
}
export interface AppFeatures {
    readonly serverPdf: boolean;
}
export declare class TemplateConflictError extends Error {
    readonly name = "TemplateConflictError";
}
export interface DocStudioAdapter {
    listTemplates(): Promise<readonly TemplateSummary[]>;
    getTemplate(id: string): Promise<StoredTemplate | undefined>;
    createTemplate(template: JsonValue): Promise<StoredTemplate>;
    saveTemplate(id: string, template: JsonValue, revision: number): Promise<StoredTemplate>;
    deleteTemplate(id: string): Promise<void>;
    loadSampleData(id: string): Promise<JsonValue | undefined>;
    saveSampleData(id: string, data: JsonValue): Promise<void>;
    listRevisions(id: string): Promise<readonly DocumentRevisionSummary[]>;
    loadRevision(id: string, revision: number): Promise<JsonValue>;
    listComponents(): Promise<readonly ComponentSummary[]>;
    loadComponent(name: string, version: string): Promise<PublishedComponent>;
    publishComponent(request: PublishRequest): Promise<void>;
    listAssets(): Promise<readonly MemoryAsset[]>;
    uploadAsset(name: string, dataUrl: string): Promise<AssetSummary>;
    deleteAsset(id: string): Promise<void>;
    features?(): Promise<AppFeatures>;
    renderPdf?(templateId: string, data: JsonValue): Promise<ArrayBuffer>;
}
export interface ButtonConfig {
    readonly label?: string;
    readonly className?: string;
    readonly component?: (props: {
        readonly onClick: () => void;
    }) => React.JSX.Element;
}
export interface AppRoutes {
    readonly templates?: readonly string[];
    readonly newTemplate?: readonly string[];
    readonly template?: readonly string[];
    readonly components?: readonly string[];
    readonly newComponent?: readonly string[];
    readonly component?: readonly string[];
    readonly assets?: readonly string[];
}
export interface AppHeader {
    readonly visible?: boolean;
}
export interface AppButtons {
    readonly newTemplate?: ButtonConfig;
    readonly newComponent?: ButtonConfig;
    readonly uploadAsset?: ButtonConfig;
    readonly delete?: ButtonConfig;
    readonly cancel?: ButtonConfig;
}
export interface AppSidebars {
    readonly maxOpenSections?: number;
}
export type AppInspector = Record<string, never>;
export interface AppConfig {
    readonly routes?: AppRoutes;
    readonly header?: AppHeader;
    readonly buttons?: AppButtons;
    readonly sidebars?: AppSidebars;
    readonly inspector?: AppInspector;
    readonly units?: LengthUnit;
    readonly typography?: Typography;
}
