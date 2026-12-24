const QUOTES = /^["']|["']$/g;
const URLS = /url\((["']?)([^"')]+)\1\)/g;
function sameFamily(declared, family) {
    return declared.trim().replace(QUOTES, '').toLowerCase() === family.trim().toLowerCase();
}
function readableRules(sheet) {
    try {
        return [...sheet.cssRules];
    }
    catch (error) {
        if (error instanceof DOMException)
            return [];
        throw error;
    }
}
export function hostFonts(owner, family) {
    const rules = [];
    const sources = new Set();
    const visit = (list, base) => {
        for (const rule of list) {
            if (rule instanceof CSSImportRule) {
                const sheet = rule.styleSheet;
                if (sheet !== null)
                    visit(readableRules(sheet), sheet.href ?? base);
            }
            else if (rule instanceof CSSFontFaceRule) {
                if (!sameFamily(rule.style.getPropertyValue('font-family'), family))
                    continue;
                const text = rule.cssText.replace(URLS, (_match, _quote, url) => {
                    const absolute = new URL(url, base);
                    if (absolute.protocol !== 'data:')
                        sources.add(absolute.origin);
                    return `url("${absolute.href}")`;
                });
                if (!text.includes('<'))
                    rules.push(text);
            }
            else if (rule instanceof CSSGroupingRule) {
                visit([...rule.cssRules], base);
            }
        }
    };
    for (const sheet of owner.styleSheets) {
        visit(readableRules(sheet), sheet.href ?? owner.baseURI);
    }
    return { css: rules.join(''), sources: [...sources] };
}
export function withHostFonts(html, fonts) {
    if (fonts.css === '')
        return html;
    const at = html.indexOf('</head>');
    const style = `<style data-host-fonts>${fonts.css}</style>`;
    return at < 0 ? html : `${html.slice(0, at)}${style}${html.slice(at)}`;
}
