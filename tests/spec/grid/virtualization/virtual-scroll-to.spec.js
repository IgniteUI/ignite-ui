// igGrid's virtualScrollTo with fixed and continuous row virtualization: it renders the row it
// scrolls to in view, keeps alternate row styles on the records rendered, and renders the times of
// a time column. virtualScrollTo(n) scrolls to the n-th row, the record with ID n here.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { contacts, timedProducts } from './data.js';
import { displayContainer } from './virtualization.js';

const $ = await loadIgnite({ modules: ['igGrid'] });

/** The rendered rows of the record with ID `id` (the text of the first cell). */
function rowsOfRecord($grid, id) {
    return $grid.children('tbody').children('tr').filter((_, tr) => $(tr).children('td').first().text() === String(id));
}

/** The IDs of the records whose rows are fully in view. */
function recordsInView($grid) {
    const area = displayContainer($grid).getBoundingClientRect();
    return $grid.children('tbody').children('tr').filter((_, tr) => {
        const { top, bottom } = tr.getBoundingClientRect();
        return top >= area.top - 1 && bottom <= area.bottom + 1;
    }).map((_, tr) => Number($(tr).children('td').first().text())).get();
}

/** The ID of each rendered record (the text of the first cell). */
function renderedIds($grid) {
    return $grid.children('tbody').children('tr').map((_, tr) => Number($(tr).children('td').first().text())).get();
}

/** Scrolls to row `row` with virtualScrollTo and waits until its record is in view; the grid renders the rows on the scroll event. */
async function scrollToRow($grid, row) {
    $grid.igGrid('virtualScrollTo', row);
    await expect.poll(() => recordsInView($grid), { timeout: 2000 }).toContain(row);
}

/** 10000 contacts in a grid of 500 × 300px with `options`. */
function contactsGrid(options) {
    return createGrid({
        virtualization: true,
        expandCollapseAnimations: false,
        autoGenerateColumns: false,
        dataSource: contacts(10000),
        width: '500px',
        height: '300px',
        ...options,
    });
}

describe('igGrid virtualScrollTo', () => {
    // Bug 166434: virtualScrollTo was inconsistent with fixed virtualization. The rows the old tests
    // scrolled to, in their order.
    it.each([
        ['fixed', [142, 1398, 9999, 8142, 3333, 7019, 11], {
            virtualizationMode: 'fixed',
            avgRowHeight: 30,
            columns: [
                { headerText: 'ID', key: 'ID', width: '50%', dataType: 'number' },
                { headerText: 'Field1', key: 'Field1', width: '50%', dataType: 'string' },
            ],
        }],
        ['continuous', [9999, 142, 1398, 8142, 3333, 7019, 11], {
            virtualizationMode: 'continuous',
            columns: [
                { headerText: 'ID', key: 'ID', width: '200px', dataType: 'number' },
                { headerText: 'Name', key: 'Name', width: '100px', dataType: 'string' },
                { headerText: 'Field1', key: 'Field1', width: '200px', dataType: 'string' },
            ],
        }],
    ])('renders the row it scrolls to once, in view at the top, with %s virtualization', async (_, rows, options) => {
        const $grid = await contactsGrid(options);

        for (const row of rows) {
            await scrollToRow($grid, row);

            expect(rowsOfRecord($grid, row), `rows of record ${row}`).toHaveLength(1);
            expect(rowsOfRecord($grid, row).children('td').last().text()).toBe(`field1_${row}`);
            // The last rows cannot scroll to the top.
            if (row < 9990) {
                expect(recordsInView($grid)[0], `first record in view after virtualScrollTo(${row})`).toBe(row);
            }
        }
    });

    // Bug 232098: with fixed virtualization the first row got the alternate row style.
    it('styles every second record as an alternate row on the rows it scrolls to with fixed virtualization', async () => {
        const $grid = await contactsGrid({
            virtualizationMode: 'fixed',
            avgRowHeight: 30,
            columns: [
                { headerText: 'ID', key: 'ID', width: '50%', dataType: 'number' },
                { headerText: 'Field1', key: 'Field1', width: '50%', dataType: 'string' },
            ],
        });
        /** Each rendered row as `<ID> <classes>`, with the classes of virtual and alternate rows. */
        const styles = () => $grid.children('tbody').children('tr').map((_, tr) => [
            $(tr).children('td').first().text(),
            ...['ui-iggrid-virtualrow', 'ui-ig-altrecord'].filter((name) => tr.classList.contains(name)),
        ].join(' ')).get();
        /** The styles of the rows of the records with these IDs: the records with an even ID are the second, fourth, … */
        const expected = (ids) => ids.map((id) => (id % 2 ? `${id} ui-iggrid-virtualrow` : `${id} ui-iggrid-virtualrow ui-ig-altrecord`));
        expect(renderedIds($grid)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
        expect(styles()).toEqual(expected(renderedIds($grid)));

        for (const row of [142, 1398, 9999, 8142, 3333, 7019, 11]) {
            await scrollToRow($grid, row);

            expect(renderedIds($grid), `rendered after virtualScrollTo(${row})`).toContain(row);
            expect(styles(), `rows after virtualScrollTo(${row})`).toEqual(expected(renderedIds($grid)));
        }
    });

    it.each(['fixed', 'continuous'])('renders the times of the records it scrolls to in a time column with %s virtualization', async (virtualizationMode) => {
        const $grid = await createGrid({
            virtualization: true,
            virtualizationMode,
            avgRowHeight: 30,
            autoGenerateColumns: false,
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number' },
                { headerText: 'Units In Stock', key: 'UnitsInStock', dataType: 'string' },
                { headerText: 'Time Added', key: 'TimeAdded', dataType: 'time', format: 'H:m' },
            ],
            dataSource: timedProducts(100),
            width: '500px',
            height: '210px',
        });
        /** Each rendered row as `<ProductID> <time>`; the products were added at `<ID mod 24>:<ID mod 60>`. */
        const times = () => $grid.children('tbody').children('tr').map((_, tr) => `${$(tr).children('td').first().text()} ${$(tr).children('td').last().text()}`).get();
        const expected = (ids) => ids.map((id) => `${id} ${id % 24}:${id % 60}`);

        await scrollToRow($grid, 99);

        expect(renderedIds($grid).at(-1)).toBe(100);
        expect(times()).toEqual(expected(renderedIds($grid)));

        await scrollToRow($grid, 1);

        expect(renderedIds($grid)[0]).toBe(1);
        expect(times()).toEqual(expected(renderedIds($grid)));
    });
});
