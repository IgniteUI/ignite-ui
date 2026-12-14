// Content for the igScroll specs. The old pages scrolled a 600×400 element (`mountScroll` in
// scroll.js) holding a table of products and a line of text, in four sizes: larger than the element
// both ways, only taller, only wider, or smaller. The specs need the size of the content, not the
// products, so the rows are generated, and every size is fixed (fixed table layout, rows ROW_HEIGHT px
// high, cells short enough to fit) so that the content measures the same with any font, here and on CI.

/** The height of a row of the table, of its header row and of the line of text after it. */
export const ROW_HEIGHT = 25;

/**
 * The HTML of a table of `rows` numbered products under a header row, `width` px wide with `columns`
 * equal columns, followed by a line of text: `width` × (`rows` + 2) · ROW_HEIGHT px.
 */
export function productsTable({ rows, columns, width }) {
    const row = (tag, cells) => `<tr style="height: ${ROW_HEIGHT}px">${cells.map((cell) => `<${tag}>${cell}</${tag}>`).join('')}</tr>`;
    const numbers = Array.from({ length: columns }, (_, index) => index + 1);
    const header = row('th', numbers.map((column) => `C${column}`));
    const body = Array.from({ length: rows }, (_, index) => row('td', numbers.map((column) => `${index + 1}.${column}`)));
    return `<table cellspacing="0" cellpadding="0" style="width: ${width}px; table-layout: fixed; white-space: nowrap;">`
        + `<thead>${header}</thead><tbody>${body.join('')}</tbody></table>`
        + `<div style="height: ${ROW_HEIGHT}px; white-space: nowrap;">Text text</div>`;
}

/** The old pages' four contents for a 600×400 element. Each call returns new HTML. */
export const content = {
    /** 800 × 1375 px: scrolls both ways (the old `contentScrollVH`). */
    both: () => productsTable({ rows: 53, columns: 12, width: 800 }),
    /** 600 × 875 px: scrolls vertically only (`contentScrollV`). */
    vertical: () => productsTable({ rows: 33, columns: 8, width: 600 }),
    /** 800 × 75 px: scrolls horizontally only (`contentScrollH`). */
    horizontal: () => productsTable({ rows: 1, columns: 12, width: 800 }),
    /** 600 × 75 px: does not scroll (`contentNoScroll`). */
    none: () => productsTable({ rows: 1, columns: 8, width: 600 }),
};
