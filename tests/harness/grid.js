// igGrid helpers shared by the grid feature specs.
import { fixture, track, uniqueId } from './fixture.js';

const RENDER_TIMEOUT = 5000;

/**
 * Creates an igGrid in the fixture and resolves once it has rendered, which for remote data is
 * after the response has arrived. Returns the grid's jQuery object (`<table id="gridN">`).
 *
 *   const $grid = await createGrid({ dataSource: products, features: [{ name: 'Paging' }] });
 */
export async function createGrid(options, { id = uniqueId('grid'), parent = fixture() } = {}) {
    const $ = window.jQuery;
    const $grid = $('<table></table>').attr('id', id).appendTo(parent);
    track($grid, 'igGrid');
    let timer;
    const rendered = new Promise((resolve, reject) => {
        $grid.one('iggridrendered', () => resolve());
        timer = setTimeout(() => reject(new Error(`igGrid #${id} did not render within ${RENDER_TIMEOUT} ms.`)), RENDER_TIMEOUT);
    });
    try {
        // A grid that throws while it initializes must fail the test with that error, not with
        // the render timeout.
        $grid.igGrid(options);
        await rendered;
    } finally {
        clearTimeout(timer);
    }
    return $grid;
}

/** The data rows (`<tr data-id>` elements) of the grid body, as a jQuery object. */
export function dataRows($grid) {
    return $grid.children('tbody').children('tr');
}

/** The text of every cell of a row, trimmed. */
export function rowTexts(row) {
    return window.jQuery(row).children('td').map((_, cell) => cell.textContent.trim()).get();
}

/** The text of the cells in one column (by index among the rendered cells) for every data row. */
export function columnTexts($grid, columnIndex = 0) {
    return dataRows($grid).map((_, row) => window.jQuery(row).children('td').eq(columnIndex).text().trim()).get();
}

/** The distinct record ids (`data-id`) of the rendered rows, in order. */
export function renderedRecordIds($grid) {
    return [...new Set(dataRows($grid).map((_, row) => row.getAttribute('data-id')).get())];
}
