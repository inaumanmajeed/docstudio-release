export function matchesRegionShow(show, pageNumber, totalPages) {
    switch (show) {
        case 'all':
            return true;
        case 'first':
            return pageNumber === 1;
        case 'notFirst':
            return pageNumber !== 1;
        case 'last':
            return pageNumber === totalPages;
        case 'notLast':
            return pageNumber !== totalPages;
        case 'odd':
            return pageNumber % 2 === 1;
        case 'even':
            return pageNumber % 2 === 0;
    }
}
export function resolveRegionsForPage(rdt, pageNumber, totalPages) {
    const resolved = {};
    if (rdt.header !== undefined) {
        resolved.header = {
            id: undefined,
            height: rdt.header.height,
            gap: 0,
            children: rdt.header.children,
        };
    }
    if (rdt.footer !== undefined) {
        resolved.footer = {
            id: undefined,
            height: rdt.footer.height,
            gap: 0,
            children: rdt.footer.children,
        };
    }
    for (const entry of rdt.regions ?? []) {
        if (!matchesRegionShow(entry.show, pageNumber, totalPages))
            continue;
        resolved[entry.slot] = {
            id: entry.id,
            height: entry.height,
            gap: entry.gap,
            children: entry.children,
        };
    }
    return resolved;
}
export const PAGE_KINDS = ['first', 'odd', 'even'];
function couldApplyToKind(show, kind) {
    switch (show) {
        case 'all':
            return true;
        case 'first':
            return kind === 'first';
        case 'notFirst':
            return kind !== 'first';
        case 'last':
            return true;
        case 'notLast':
            return true;
        case 'odd':
            return kind === 'first' || kind === 'odd';
        case 'even':
            return kind === 'even';
    }
}
function boundedWithin(value, min, max) {
    return Number.isFinite(value) ? Math.min(Math.max(value, min), max) : min;
}
function reservationForSlot(rdt, slot, kind, measured) {
    let winner = { height: 0, gap: 0 };
    const consider = (show, height, gap) => {
        if (!couldApplyToKind(show, kind))
            return;
        const bounded = boundedWithin(height, 0, 500);
        if (bounded > winner.height)
            winner = { height: bounded, gap: boundedWithin(gap, 0, 1000) };
    };
    if (slot === 'header' && rdt.header !== undefined)
        consider('all', rdt.header.height, 0);
    if (slot === 'footer' && rdt.footer !== undefined)
        consider('all', rdt.footer.height, 0);
    for (const entry of rdt.regions ?? []) {
        if (entry.slot !== slot)
            continue;
        const height = entry.height === 'auto' ? (measured.get(entry.id) ?? 0) : entry.height;
        consider(entry.show, height, entry.gap);
    }
    return winner;
}
export function marginsForKind(rdt, kind, measured) {
    const header = reservationForSlot(rdt, 'header', kind, measured);
    const subheader = reservationForSlot(rdt, 'subheader', kind, measured);
    const footer = reservationForSlot(rdt, 'footer', kind, measured);
    const top = (header.height > 0 ? header.height + header.gap : 0) +
        (subheader.height > 0 ? subheader.height + subheader.gap : 0);
    const bottom = footer.height > 0 ? footer.height + footer.gap : 0;
    return { top, bottom };
}
export function marginsByKind(rdt, measured) {
    return {
        first: marginsForKind(rdt, 'first', measured),
        odd: marginsForKind(rdt, 'odd', measured),
        even: marginsForKind(rdt, 'even', measured),
    };
}
export function tooTallKinds(page, margins) {
    const [top, , bottom] = page.margins;
    return PAGE_KINDS.filter((kind) => {
        const kindMargins = margins[kind];
        return page.height - top - bottom - kindMargins.top - kindMargins.bottom < 20;
    });
}
