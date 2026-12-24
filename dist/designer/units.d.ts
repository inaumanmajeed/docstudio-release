export declare const LENGTH_UNITS: readonly ["px", "mm", "in", "pt"];
export type LengthUnit = (typeof LENGTH_UNITS)[number];
export declare const DEFAULT_LENGTH_UNIT: LengthUnit;
export declare function isLengthUnit(value: string): value is LengthUnit;
export declare function toMillimetres(value: number, unit: LengthUnit): number;
export declare function toUnit(millimetres: number, unit: LengthUnit): number;
export declare function parseLength(input: string, unit: LengthUnit): number | undefined;
