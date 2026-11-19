// igGridColumnFixing with igGridFiltering: the filter row is split between the fixed and the
// unfixed part like the header row, filtering through it filters the rows of both parts, and
// fixing or unfixing columns keeps the filter (and the horizontal scroll position).
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { createGrid, dataRows, loadIgnite, rowTexts, type, waitForEvent } from '#harness';
import { expectSplitLayout, fixColumn, fixedPart, unfixColumn } from './fixed-layout.js';
import { columnKeys, columns, records } from './records.js';

const $ = await loadIgnite({ modules: ['igGridColumnFixing', 'igGridFiltering', 'igGridHiding'] });

/** Every header has a header row and a filter row. */
const headerRows = 2;

/** The column keys without `keys`, in their original order. */
const allBut = (...keys) => columnKeys().filter((key) => !keys.includes(key));

function grid({ filtering = {}, features = [], ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: columns(),
        dataSource: records(),
        width: '800px',
        height: '300px',
        accessibilityRendering: true,
        features: [{ name: 'ColumnFixing' }, { name: 'Filtering', ...filtering }, ...features],
        ...options,
    });
}

/** The text box of the column's filter editor in the filter row. */
function filterInput($grid, key) {
    return $grid.igGrid('container')
        .find(`td.ui-iggrid-filtercell[aria-describedby="${$grid.attr('id')}_${key}"]`)
        .find('input.ui-iggrid-filtereditor:not([type="hidden"])');
}

/** Types into the column's filter editor and resolves once the grid has filtered. */
async function filterByTyping($grid, key, text) {
    const filtered = waitForEvent($grid, 'iggridfilteringdatafiltered');
    await type(filterInput($grid, key), text);
    await filtered;
}

/** The "… matching records" text in the footer. */
const filterSummary = ($grid) => $grid.igGrid('container').find('span.ui-iggrid-results').text();

describe('igGridColumnFixing with igGridFiltering', () => {
    it('splits the header, filter row and rows when two columns are fixed, and joins them when they are unfixed', async () => {
        const $grid = await grid({ primaryKey: 'ProductID', fixedHeaders: true });

        await fixColumn($grid, 'ProductID');
        await fixColumn($grid, 'UnitsInStock');

        expectSplitLayout($grid, { fixed: ['ProductID', 'UnitsInStock'], unfixed: allBut('ProductID', 'UnitsInStock'), headerRows });

        await unfixColumn($grid, 'ProductID');
        await unfixColumn($grid, 'UnitsInStock');

        // An unfixed column becomes the first unfixed column.
        expectSplitLayout($grid, { fixed: [], unfixed: ['UnitsInStock', 'ProductID', ...allBut('ProductID', 'UnitsInStock')], headerRows });
    });

    describe('without fixed headers', () => {
        /** Two fixed columns, filtered to ProductID 1 through the filter row of the fixed part. */
        async function fixedAndFiltered() {
            const $grid = await grid({ fixedHeaders: false, filtering: { filterDelay: 0 } });
            await fixColumn($grid, 'ProductID');
            await fixColumn($grid, 'UnitsInStock');
            await filterByTyping($grid, 'ProductID', '1');
            return $grid;
        }

        // Known bug JQ4-PUSH, #94 (Tests/README.md): under jQuery 4, creating a grid with a height and
        // fixedHeaders: false throws "children.push is not a function".
        it('filters the rows of both parts through the filter editor of a fixed column', async () => {
            const $grid = await fixedAndFiltered();

            expect(rowTexts(fixedPart($grid).body.children('tbody').children('tr'))).toEqual(['1', '1']);
            expect(dataRows($grid)).toHaveLength(1);
            expectSplitLayout($grid, { fixed: ['ProductID', 'UnitsInStock'], unfixed: allBut('ProductID', 'UnitsInStock'), headerRows });
        });

        // Known bug JQ4-PUSH, #94 (Tests/README.md): under jQuery 4, creating a grid with a height and
        // fixedHeaders: false throws "children.push is not a function".
        it('keeps the filtered rows and the filter summary when the columns are unfixed', async () => {
            const $grid = await fixedAndFiltered();

            await unfixColumn($grid, 'ProductID');
            await unfixColumn($grid, 'UnitsInStock');

            expect(dataRows($grid)).toHaveLength(1);
            expectSplitLayout($grid, { fixed: [], unfixed: ['UnitsInStock', 'ProductID', ...allBut('ProductID', 'UnitsInStock')], headerRows });
            expect(filterSummary($grid)).toBe('1 matching records');
        });
    });

    // Work item 204649.
    it('fixes columns beside an initially hidden column and filters them', async () => {
        const $grid = await grid({
            primaryKey: 'ProductID',
            fixedHeaders: true,
            features: [{ name: 'Hiding', columnSettings: [{ columnKey: 'UnitsInStock', hidden: true }] }],
        });
        const split = { fixed: ['ProductID', 'ProductDescription'], unfixed: allBut('ProductID', 'ProductDescription'), headerRows };

        await fixColumn($grid, 'ProductID');
        await fixColumn($grid, 'ProductDescription');

        expectSplitLayout($grid, split);

        await filterByTyping($grid, 'ProductID', '1');

        expect(dataRows($grid)).toHaveLength(1);
        expect(rowTexts(fixedPart($grid).body.children('tbody').children('tr'))).toEqual(['1', 'beer1']);
        expectSplitLayout($grid, split);
    });

    // Bug 231766: paging, sorting, filtering and hiding reset the horizontal scroll position.
    it('keeps the horizontal scroll position of the unfixed part when one of its columns is filtered', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            dataSource: records(),
            width: '500px',
            height: '400px',
            autofitLastColumn: false,
            columns: columns().filter(({ key }) => ['ProductID', 'UnitsInStock', 'UnitPrice', 'Seller'].includes(key))
                .map((column) => ({ ...column, width: '300px' })),
            features: [{ name: 'ColumnFixing', columnSettings: [{ columnKey: 'ProductID', isFixed: true }] }, { name: 'Filtering' }],
        });
        const $scrollbar = $(`#${$grid.attr('id')}_hscroller`);
        const $rows = $grid.igGrid('scrollContainer');
        expect($scrollbar.scrollLeft()).toBe(0);

        // The unfixed part shows 200px of its 900px of columns; scrolled by 300px, it shows the unit
        // price, so the user filters that column.
        await userEvent.wheel($rows[0], { delta: { x: 300 } });
        await expect.poll(() => $scrollbar.scrollLeft()).toBe(300);

        // Clicking into the editor may scroll it into view by a pixel: compare with the position
        // the filtering starts from.
        let before;
        $grid.one('iggridfilteringdatafiltering', () => {
            before = $scrollbar.scrollLeft();
        });
        await filterByTyping($grid, 'UnitPrice', '1');

        expect(dataRows($grid)).toHaveLength(11); // $ 1, $ 10 … $ 19
        expect(before).toBeGreaterThanOrEqual(300);
        expect($scrollbar.scrollLeft()).toBe(before);
        expect($rows.scrollLeft()).toBe(before);
    });
});
