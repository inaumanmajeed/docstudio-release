export const TEXT_SIZE_NAMES = ['heading', 'subheading', 'body', 'small'];
export const DEFAULT_TEXT_SIZES = {
    heading: 18,
    subheading: 14,
    body: 10,
    small: 8,
};
export function typographyStyle(typography) {
    return {
        ...(typography.family === undefined ? {} : { fontFamily: typography.family }),
        ...(typography.size === undefined ? {} : { fontSize: typography.size }),
        ...(typography.color === undefined ? {} : { color: typography.color }),
        ...(typography.lineHeight === undefined ? {} : { lineHeight: typography.lineHeight }),
        ...(typography.weight === undefined ? {} : { fontWeight: typography.weight }),
    };
}
export function applicationTypography(typography) {
    return { style: typographyStyle(typography) };
}
