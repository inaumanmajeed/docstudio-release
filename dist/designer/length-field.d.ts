import type { JsonValue } from '../core/index.js';
import { type FieldSpec, type ParsedValue } from './schema-fields.js';
import { type LengthUnit } from './units.js';
export declare function lengthText(value: JsonValue, unit: LengthUnit): JsonValue;
export declare function lengthSpec(spec: FieldSpec, unit: LengthUnit): FieldSpec;
export declare function parseLengthValue(spec: FieldSpec, input: string, unit: LengthUnit): ParsedValue;
