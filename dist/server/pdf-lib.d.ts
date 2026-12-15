import type { PDFDocument } from '@cantoo/pdf-lib';
export interface PdfLibModule {
    readonly PDFDocument: typeof PDFDocument;
}
export declare function loadPdfLib(): Promise<PdfLibModule | undefined>;
export declare function overlayFurniture(pdfLib: PdfLibModule, bodyBytes: Uint8Array, furnitureBytes: Uint8Array): Promise<Uint8Array>;
