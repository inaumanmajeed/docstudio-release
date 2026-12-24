import type { CounterStyle } from '../core/index.js';
export interface PageBox {
    readonly width: number;
    readonly height: number;
    readonly margins: readonly [number, number, number, number];
    readonly background: string | undefined;
}
export declare function pageBoxOf(page: Readonly<Record<string, unknown>>): PageBox;
export declare function pageRule(box: PageBox, reservedTop: number, reservedBottom: number, boxes: string): string;
export declare function pageRulesByKind(box: PageBox, evenMargins: {
    readonly top: number;
    readonly bottom: number;
}, firstMargins: {
    readonly top: number;
    readonly bottom: number;
}, oddMargins: {
    readonly top: number;
    readonly bottom: number;
}, oddSelector: ':right' | ':left'): string;
export declare function screenCss(box: PageBox): string;
export declare function printColorCss(box: PageBox): string;
export declare const TEMPLATE_INSET_MM = 5.29;
export declare const FRAME_CSS = ".ds-frame{width:100%;border-collapse:collapse}.ds-frame>thead{display:table-header-group}.ds-frame>tfoot{display:table-footer-group}.ds-frame>thead>tr>td,.ds-frame>tbody>tr>td,.ds-frame>tfoot>tr>td{padding:0}";
export declare function pinnedFooterCss(box: PageBox): string;
export interface PageNumberContent {
    readonly format: string;
    readonly counterStyle: CounterStyle;
}
export declare function marginBoxes(header: PageNumberContent | undefined, footer: PageNumberContent | undefined): string;
export declare const TEMPLATE_BASE_CSS = "*,*::before,*::after{box-sizing:border-box}html,body{margin:0;padding:0}p{margin:0}.ds-tpl{width:100%;-webkit-print-color-adjust:exact;print-color-adjust:exact}";
