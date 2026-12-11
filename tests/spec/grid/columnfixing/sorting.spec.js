// igGridColumnFixing with igGridSorting: a column sorts from its header in either part, the rows of
// both parts follow the sort, and the sort direction shows in the header and the cells of the part
// the column is in; unfixing, hiding and showing columns keep the sort, and sorting keeps the parts
// in line (also with a very narrow fixed column) and the horizontal scroll position.
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { clickExactly, createGrid, loadIgnite, waitForEvent } from '#harness';
import {
    colWidths, expectPartsSameHeight, expectSplitLayout, fixColumn, fixedPart, headerCell, hideColumn,
    showFromIndicator, unfixColumn, unfixedPart,
} from './fixed-layout.js';
import { columnKeysExcept, columns, records } from './records.js';

const $ = await loadIgnite({ modules: ['igGridColumnFixing', 'igGridSorting', 'igGridHiding'] });

/** ProductID 0 … 19. */
const IDS = Array.from({ length: 20 }, (_, id) => id);

/**
 * The ProductIDs in the order of a text that ends in the ProductID: ProductDescription beer0, beer1,
 * beer10 … beer19, beer2 … beer9, or UnitPrice $ 0, $ 1, $ 10 ….
 */
const BY_TEXT = [0, 1, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * The records of `records()` in an order that no column sorts them in (ProductID 0, 7, 14, 1, 8, …),
 * so that every sort changes the order of the rows.
 */
function shuffledRecords() {
    const all = records();
    return all.map((_, i) => all[(i * 7) % all.length]);
}

function grid({ sorting = {}, features = [], ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: columns(),
        dataSource: shuffledRecords(),
        primaryKey: 'ProductID',
        width: '800px',
        height: '300px',
        features: [{ name: 'ColumnFixing' }, { name: 'Sorting', ...sorting }, ...features],
        ...options,
    });
}

/**
 * Sorts by a column with a click on its header (in the middle, unless `position` says otherwise), in
 * either part, and resolves once igGridSorting has sorted.
 */
async function sortByHeader($grid, key, position) {
    const sorted = waitForEvent($grid, 'iggridsortingcolumnsorted');
    // "Product Description" is part of "Product Description2", so only a test id finds the header.
    await clickExactly(headerCell($grid, key), position && { position });
    await sorted;
}

/** The ProductIDs of the records the grid shows, in order (`expectSplitLayout` checks that both parts show them). */
function shownIds($grid) {
    return $grid.data('igGrid').dataSource.dataView().map(({ ProductID }) => ProductID);
}

/**
 * The sort direction a header shows, checking all that shows it: `aria-sort`, the header's class
 * and the sort indicator's icon. Returns `'asc'`, `'desc'`, `'none'`, or a description of the mismatch.
 */
function headerDirection($th) {
    const aria = $th.attr('aria-sort');
    const fromAria = aria === 'ascending' ? 'asc' : aria === 'descending' ? 'desc' : aria === undefined ? 'none' : aria;
    const fromClass = $th.hasClass('ui-iggrid-colheaderasc') ? 'asc' : $th.hasClass('ui-iggrid-colheaderdesc') ? 'desc' : 'none';
    const $indicator = $th.find('.ui-iggrid-colindicator');
    const fromIcon = $indicator.hasClass('ui-iggrid-colindicator-asc') ? 'asc'
        : $indicator.hasClass('ui-iggrid-colindicator-desc') ? 'desc' : 'none';
    return fromAria === fromClass && fromClass === fromIcon ? fromAria : `aria-sort=${aria} class=${fromClass} indicator=${fromIcon}`;
}

/** The sort direction a cell is styled with (`'asc'`, `'desc'` or `'none'`), or its classes when they do not agree. */
function cellDirection($td) {
    const asc = $td.hasClass('ui-iggrid-colasc');
    const desc = $td.hasClass('ui-iggrid-coldesc');
    if (!asc && !desc) {
        return 'none';
    }
    return asc !== desc && $td.hasClass('ui-state-highlight') ? (asc ? 'asc' : 'desc') : `class=${$td.attr('class')}`;
}

/**
 * What the grid shows as sorted, in both parts, by column key: `headers`, the direction each header
 * shows (see `headerDirection`), and `cells`, the direction the column's cells are styled with, or
 * the style of each cell when they differ. Columns that show nothing are left out.
 */
function sortMarks($grid) {
    const prefix = `${$grid.attr('id')}_`;
    const headers = {};
    const cells = {};
    for (const part of [fixedPart($grid), unfixedPart($grid)]) {
        const $rows = part.body.children('tbody').children('tr');
        part.header.children('thead').children('tr').first().children('th').each((index, th) => {
            const key = th.id.slice(prefix.length);
            const header = headerDirection($(th));
            if (header !== 'none') {
                headers[key] = header;
            }
            const styles = $rows.map((_, row) => cellDirection($(row).children('td').eq(index))).get();
            const distinct = [...new Set(styles)];
            if (distinct.length > 1) {
                cells[key] = styles;
            } else if (distinct.length && distinct[0] !== 'none') {
                cells[key] = distinct[0];
            }
        });
    }
    return { headers, cells };
}

/** Header and cells of one column, and nothing else, show the sort direction `direction`. */
const sortedBy = (key, direction) => ({ headers: { [key]: direction }, cells: { [key]: direction } });

describe('igGridColumnFixing with igGridSorting', () => {
    describe('without fixed headers', () => {
        const fixed = ['UnitsInStock', 'ProductID'];
        const split = { fixed, unfixed: columnKeysExcept(...fixed) };

        /** Units in Stock and ProductID fixed, without fixed headers. */
        async function fixedGrid() {
            const $grid = await grid({ fixedHeaders: false });
            await fixColumn($grid, 'UnitsInStock');
            await fixColumn($grid, 'ProductID');
            return $grid;
        }

        it('sorts the rows of both parts by a fixed column and by an unfixed column from their headers', async () => {
            const $grid = await fixedGrid();
            expectSplitLayout($grid, split);

            await sortByHeader($grid, 'UnitsInStock');

            expect(shownIds($grid)).toEqual(IDS);
            expect(sortMarks($grid)).toEqual(sortedBy('UnitsInStock', 'asc'));
            expectSplitLayout($grid, split);

            await sortByHeader($grid, 'ProductDescription');

            expect(shownIds($grid)).toEqual(BY_TEXT);
            expect(sortMarks($grid)).toEqual(sortedBy('ProductDescription', 'asc'));
            expectSplitLayout($grid, split);
        });

        it('keeps the sort when the columns are unfixed, and sorts by an unfixed column in descending order', async () => {
            const $grid = await fixedGrid();
            await sortByHeader($grid, 'ProductDescription');

            await unfixColumn($grid, 'UnitsInStock');
            await unfixColumn($grid, 'ProductID');

            // An unfixed column becomes the first unfixed column.
            const joined = { fixed: [], unfixed: ['ProductID', 'UnitsInStock', ...columnKeysExcept(...fixed)] };
            expect(shownIds($grid)).toEqual(BY_TEXT);
            expect(sortMarks($grid)).toEqual(sortedBy('ProductDescription', 'asc'));
            expectSplitLayout($grid, joined);

            await sortByHeader($grid, 'UnitsInStock');
            await sortByHeader($grid, 'UnitsInStock');

            expect(shownIds($grid)).toEqual(IDS.toReversed());
            expect(sortMarks($grid)).toEqual(sortedBy('UnitsInStock', 'desc'));
            expectSplitLayout($grid, joined);
        });
    });

    it('sorts by a fixed and an unfixed column together in multiple sorting mode, and reverses both', async () => {
        // Units in Stock 0, 1, 2, 3, 0, 1, …: five records each, which the second column sorts.
        const $grid = await grid({
            dataSource: shuffledRecords().map((record) => ({ ...record, UnitsInStock: record.ProductID % 4 })),
            sorting: { mode: 'multi' },
        });
        const fixed = ['UnitsInStock', 'ProductID'];
        const split = { fixed, unfixed: columnKeysExcept(...fixed) };
        const expressions = () => $grid.data('igGrid').dataSource.settings.sorting.expressions.map(({ fieldName, dir }) => [fieldName, dir]);
        await fixColumn($grid, 'UnitsInStock');
        await fixColumn($grid, 'ProductID');
        expectSplitLayout($grid, split);

        await sortByHeader($grid, 'UnitsInStock');
        await sortByHeader($grid, 'ProductDescription');

        expect(expressions()).toEqual([['UnitsInStock', 'asc'], ['ProductDescription', 'asc']]);
        expect(shownIds($grid)).toEqual([0, 12, 16, 4, 8, 1, 13, 17, 5, 9, 10, 14, 18, 2, 6, 11, 15, 19, 3, 7]);
        // Both headers show their direction; igGridSorting styles the cells of the column sorted last only.
        expect(sortMarks($grid)).toEqual({ headers: { UnitsInStock: 'asc', ProductDescription: 'asc' }, cells: { ProductDescription: 'asc' } });
        expectSplitLayout($grid, split);

        await sortByHeader($grid, 'ProductDescription');
        await sortByHeader($grid, 'UnitsInStock');

        expect(expressions()).toEqual([['UnitsInStock', 'desc'], ['ProductDescription', 'desc']]);
        expect(shownIds($grid)).toEqual([7, 3, 19, 15, 11, 6, 2, 18, 14, 10, 9, 5, 17, 13, 1, 8, 4, 16, 12, 0]);
        expect(sortMarks($grid)).toEqual({ headers: { UnitsInStock: 'desc', ProductDescription: 'desc' }, cells: { UnitsInStock: 'desc' } });
        expectSplitLayout($grid, split);
    });

    describe('with igGridHiding', () => {
        const fixed = ['UnitsInStock', 'ProductID'];
        const split = { fixed, unfixed: columnKeysExcept(...fixed) };
        const hiddenKeys = ($grid) => $grid.igGrid('option', 'columns').filter((column) => column.hidden).map(({ key }) => key);

        /** Units in Stock and ProductID fixed, then ProductID and Product Description2 hidden. */
        async function hiddenInBothParts() {
            const $grid = await grid({ features: [{ name: 'Hiding' }] });
            await fixColumn($grid, 'UnitsInStock');
            await fixColumn($grid, 'ProductID');
            await hideColumn($grid, 'ProductID');
            await hideColumn($grid, 'ProductDescription2');
            return $grid;
        }

        it('sorts by a fixed and by an unfixed column while a column of each part is hidden', async () => {
            const $grid = await hiddenInBothParts();

            await sortByHeader($grid, 'UnitsInStock');

            expect(shownIds($grid)).toEqual(IDS);
            expect(sortMarks($grid)).toEqual(sortedBy('UnitsInStock', 'asc'));
            expectSplitLayout($grid, split);

            await sortByHeader($grid, 'ProductDescription');

            expect(shownIds($grid)).toEqual(BY_TEXT);
            expect(sortMarks($grid)).toEqual(sortedBy('ProductDescription', 'asc'));
            expectSplitLayout($grid, split);
            expect(hiddenKeys($grid)).toEqual(['ProductID', 'ProductDescription2']);
        });

        it('keeps the sort when a hidden fixed column is shown again, and sorts by that column', async () => {
            const $grid = await hiddenInBothParts();
            await sortByHeader($grid, 'ProductDescription');

            await showFromIndicator($grid, 'UnitsInStock', 'right', 'ProductID');

            expect(hiddenKeys($grid)).toEqual(['ProductDescription2']);
            expect(shownIds($grid)).toEqual(BY_TEXT);
            expect(sortMarks($grid)).toEqual(sortedBy('ProductDescription', 'asc'));
            expectSplitLayout($grid, split);

            await sortByHeader($grid, 'ProductID');

            expect(shownIds($grid)).toEqual(IDS);
            expect(sortMarks($grid)).toEqual(sortedBy('ProductID', 'asc'));
            expectSplitLayout($grid, split);
        });
    });

    it('keeps the parts in line when a very narrow fixed column is sorted', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            // A width without a unit is in pixels.
            columns: columns().map((column) => (column.key === 'ProductID' ? { ...column, width: '30' } : column)),
            dataSource: shuffledRecords(),
            width: '600px',
            height: '300px',
            features: [
                { name: 'ColumnFixing', columnSettings: [{ columnKey: 'ProductID', isFixed: true }, { columnKey: 'UnitsInStock', isFixed: true }] },
                { name: 'Sorting' },
            ],
        });
        const fixed = ['ProductID', 'UnitsInStock'];

        // The pin button that unfixes the column covers the middle of its 30px header: the user
        // clicks beside it, in the top left corner.
        await sortByHeader($grid, 'ProductID', { x: 4, y: 4 });

        expect(shownIds($grid)).toEqual(IDS);
        expect(sortMarks($grid)).toEqual(sortedBy('ProductID', 'asc'));
        expect(colWidths(fixedPart($grid).header)).toEqual([30, 120]);
        // The <col> widths are compared above: the column option is '30', the <col> has 30px.
        expectSplitLayout($grid, { fixed, unfixed: columnKeysExcept(...fixed), widths: false });
        expectPartsSameHeight($grid);
    });

    // Bug 231766: paging, sorting, filtering and hiding reset the horizontal scroll position.
    it.each([
        ['', {}, ($grid) => $(`#${$grid.attr('id')}_hscroller`)],
        [', with continuous row virtualization', { rowVirtualization: true, virtualizationMode: 'continuous' }, ($grid) => $(`#${$grid.attr('id')}_horizontalScrollContainer`)],
    ])('keeps the horizontal scroll position of the unfixed part when one of its columns is sorted%s', async (_, options, scrollbar) => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            dataSource: shuffledRecords(),
            width: '500px',
            height: '400px',
            autofitLastColumn: false,
            columns: columns().filter(({ key }) => ['ProductID', 'UnitsInStock', 'UnitPrice', 'Seller'].includes(key))
                .map((column) => ({ ...column, width: '300px' })),
            features: [{ name: 'ColumnFixing', columnSettings: [{ columnKey: 'ProductID', isFixed: true }] }, { name: 'Sorting' }],
            ...options,
        });
        const $scrollbar = scrollbar($grid);
        /** How far the unfixed rows and headers are scrolled, as the user sees it. */
        const scrolledBy = () => {
            const fixedRight = fixedPart($grid).body[0].getBoundingClientRect().right;
            return [$grid.igGrid('headersTable'), $grid].map(($table) => Math.round(fixedRight - $table[0].getBoundingClientRect().left));
        };
        expect($scrollbar.scrollLeft()).toBe(0);

        // The unfixed part shows about 185px of its 900px of columns; scrolled by 300px or a little
        // more, it shows the unit price, so the user sorts that column.
        await userEvent.wheel($grid.children('tbody').children('tr').first().children('td')[0], { delta: { x: 300 } });
        await expect.poll(() => $scrollbar.scrollLeft()).toBeGreaterThanOrEqual(300);

        // A click scrolls what it clicks into view if it has to: compare with the position the
        // sorting starts from.
        let before;
        $grid.one('iggridsortingcolumnsorting', () => {
            before = $scrollbar.scrollLeft();
        });
        await sortByHeader($grid, 'UnitPrice');

        expect(shownIds($grid)).toEqual(BY_TEXT); // $ 0, $ 1, $ 10 … $ 19, $ 2 … $ 9
        expect(before).toBeGreaterThanOrEqual(300);
        expect($scrollbar.scrollLeft()).toBe(before);
        expect(scrolledBy()).toEqual([before, before]);
    });
});
