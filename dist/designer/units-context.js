import { createContext, useContext } from 'react';
export const UnitContext = createContext({ unit: 'mm', setUnit: () => undefined });
export function useUnit() {
    return useContext(UnitContext);
}
