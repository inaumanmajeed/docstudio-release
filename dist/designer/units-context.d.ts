import type { LengthUnit } from './units.js';
export interface UnitChoice {
    readonly unit: LengthUnit;
    readonly setUnit: (unit: LengthUnit) => void;
}
export declare const UnitContext: import("react").Context<UnitChoice>;
export declare function useUnit(): UnitChoice;
