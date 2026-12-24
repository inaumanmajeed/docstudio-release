import { useMemo } from 'react';
import { applicationTypography } from '../core/index.js';
import { useDesigner } from './context.js';
import { hostFonts } from './host-fonts.js';
const NO_FONTS = { css: '', sources: [] };
export function useDocumentStyling() {
    const { typography } = useDesigner();
    return useMemo(() => {
        if (typography === undefined)
            return { config: undefined, fonts: NO_FONTS };
        const family = typography.family;
        return {
            config: applicationTypography(typography),
            fonts: family === undefined ? NO_FONTS : hostFonts(document, family),
        };
    }, [typography]);
}
