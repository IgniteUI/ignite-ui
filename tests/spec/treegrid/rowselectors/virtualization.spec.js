// igTreeGridRowSelectors with continuous row virtualization: the rows rendered when the tree grid
// scrolls carry their numbers, sequential and hierarchical, and their row selectors and checkboxes
// select and check them; tri-state checkboxes checked, and rows selected, before their rows are
// rendered show so when they are.
import { describe, expect, it } from 'vitest';
import { loadIgnite, nextFrame } from '#harness';
import { checkState, checkboxOf, clickCheckbox, clickHeaderCheckbox, clickRowSelector, headerCheckbox, rowNumbers, selectionState } from '../../grid/rowselectors/row-selectors.js';
import { rows } from '../treegrid.js';
import { clickRecord, generatedGrid, numberOfRecord, recordSelection, selectionOf, selectorRow, triState } from './rowselectors.js';

await loadIgnite({ modules: ['igTreeGridRowSelectors', 'igTreeGridSelection'] });

const TRI_STATE = { enableCheckBoxes: true, checkBoxMode: 'triState', rowSelectorNumberingMode: 'hierarchical' };

/** The ids of the rendered rows from the row of record `id` on, in order. */
function renderedFrom($grid, id) {
    const ids = rows($grid).get().map((tr) => Number(tr.getAttribute('data-id')));
    return ids.slice(ids.indexOf(id));
}

/**
 * Scrolls with virtualScrollTo to the row at `index` (past the end for the last row) and waits until
 * the row of record `id` is rendered: the grid renders the rows for the new position when the browser
 * fires scroll, on a later frame.
 */
async function scrollTo($grid, index, id) {
    $grid.igTreeGrid('virtualScrollTo', index);
    await expect.poll(() => selectorRow($grid, id).length, { message: `row of record ${id} rendered`, timeout: 5000 }).toBe(1);
    await nextFrame();
}

describe('igTreeGridRowSelectors with continuous virtualization', () => {
    it('numbers the rows rendered at the end by their position, up to 2449, and selects the last with a click on its row selector', async () => {
        const $grid = await generatedGrid(50, { height: '800px' });

        await scrollTo($grid, 10000, 2499);

        const numbers = rowNumbers($grid);
        expect(numbers.length, 'rendered rows').toBeLessThan(2449);
        expect(numbers).toEqual(Array.from({ length: numbers.length }, (_, i) => 2449 - numbers.length + 1 + i));
        expect(numberOfRecord($grid, 2499)).toBe('2449');

        await clickRowSelector(selectorRow($grid, 2499));

        expect(recordSelection($grid, 2499)).toBe('selected');
    });

    it('selects the last of 2449 rows with its checkbox', async () => {
        const $grid = await generatedGrid(50, { height: '800px', rowSelectors: { enableCheckBoxes: true } });

        await scrollTo($grid, 10000, 2499);
        expect(numberOfRecord($grid, 2499)).toBe('2449');
        await clickCheckbox(selectorRow($grid, 2499));

        expect(selectionState(selectorRow($grid, 2499))).toBe('selected');
    });

    it('checks the rows under the last parent row with its tri-state checkbox, also those rendered later, and keeps a child row checked when it is selected', async () => {
        const $grid = await generatedGrid(50, { height: '800px', rowSelectors: TRI_STATE });

        // The row of 49, the last report of 1, is the 2399th row.
        await scrollTo($grid, 2398, 49);
        expect(numberOfRecord($grid, 49)).toBe('1.48');
        await clickCheckbox(selectorRow($grid, 49));

        const under49 = renderedFrom($grid, 49).slice(1);
        expect(under49.length, 'rendered rows under 49').toBeGreaterThan(0);
        expect(under49.every((id) => id >= 2450 && id <= 2499)).toBe(true);
        expect(under49.map((id) => triState(checkboxOf(selectorRow($grid, id))))).toEqual(Array(under49.length).fill('on'));
        expect(under49.map((id) => recordSelection($grid, id))).toEqual(Array(under49.length).fill('not selected'));

        await scrollTo($grid, 10000, 2499);
        expect(numberOfRecord($grid, 2499)).toBe('1.48.50');
        expect(triState(checkboxOf(selectorRow($grid, 2499)))).toBe('on');
        await clickRecord($grid, 2499);

        expect(recordSelection($grid, 2499)).toBe('selected');
        expect(triState(checkboxOf(selectorRow($grid, 2499)))).toBe('on');
    });

    it('shows a row selected with selectRowById before it is rendered selected and unchecked when it is scrolled to, with its parent row unchecked', async () => {
        const $grid = await generatedGrid(10, { height: '400px', rowSelectors: TRI_STATE });
        expect(selectorRow($grid, 99), 'row of 99 rendered').toHaveLength(0);

        $grid.igTreeGridSelection('selectRowById', 99);

        expect(triState(checkboxOf(selectorRow($grid, 1)))).toBe('off');

        await scrollTo($grid, 10000, 99);

        expect(recordSelection($grid, 99)).toBe('selected');
        expect(numberOfRecord($grid, 99)).toBe('1.8.10');
        expect(rows($grid).map((_, tr) => triState(checkboxOf(tr))).get()).toEqual(Array(rows($grid).length).fill('off'));
        expect($grid.igTreeGridRowSelectors('checkStateById', 9)).toBe('off');
    });

    it('checks every rendered row with the header checkbox after scrolling to the end, without selecting them, and unchecks them with it', async () => {
        const $grid = await generatedGrid(10, { height: '400px', rowSelectors: TRI_STATE });
        await scrollTo($grid, 10000, 99);
        const count = rows($grid).length;

        await clickHeaderCheckbox($grid);

        expect(checkState(headerCheckbox($grid))).toBe('on');
        expect(rows($grid).map((_, tr) => triState(checkboxOf(tr))).get()).toEqual(Array(count).fill('on'));
        expect(rows($grid).map((_, tr) => selectionOf(tr)).get()).toEqual(Array(count).fill('not selected'));

        await clickHeaderCheckbox($grid);

        expect(checkState(headerCheckbox($grid))).toBe('off');
        expect(rows($grid).map((_, tr) => triState(checkboxOf(tr))).get()).toEqual(Array(count).fill('off'));
        expect(recordSelection($grid, 99)).toBe('not selected');
    });
});
