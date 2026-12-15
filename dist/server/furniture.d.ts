import { type Rdt } from '../core/index.js';
import { type PdfFurnitureLayout } from '../render/index.js';
export declare function furnitureMeasureScript(furniture: PdfFurnitureLayout, widthMm: number): string | undefined;
export declare function parseFurnitureMeasurements(measured: unknown): ReadonlyMap<string, number>;
export declare function buildFurnitureDocument(rdt: Rdt, furniture: PdfFurnitureLayout, pageCount: number, measured: ReadonlyMap<string, number>): string;
