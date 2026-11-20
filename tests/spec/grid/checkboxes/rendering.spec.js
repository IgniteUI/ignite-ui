// igGrid checkboxes: how bool columns render with `renderCheckboxes`, and without it.
import { describe, expect, it } from 'vitest';
import { columnTexts, dataRows, loadIgnite } from '#harness';
import { cell, cellCheckbox, cellCheckboxes, checkboxGrid, isCellChecked, middle, records, visibleMiddle } from './checkboxes.js';

await loadIgnite({ modules: ['igGrid'] });

const IDS = [1, 2, 3, 4, 5, 6];

describe('igGrid checkboxes', () => {
    describe('with renderCheckboxes', () => {
        it('renders a checkbox in every cell of the bool columns and nowhere else', async () => {
            const $grid = await checkboxGrid();

            for (const id of IDS) {
                expect(cellCheckboxes(cell($grid, id, 'Bool1')), `Bool1 of ${id}`).toHaveLength(1);
                expect(cellCheckboxes(cell($grid, id, 'Bool2')), `Bool2 of ${id}`).toHaveLength(1);
            }
            expect(cellCheckboxes($grid)).toHaveLength(2 * IDS.length);
            expect($grid.find('.ui-igcheckbox-container')).toHaveLength(2 * IDS.length);
        });

        it('renders a string column with format checkbox as text', async () => {
            const $grid = await checkboxGrid();

            expect(columnTexts($grid, 1)).toEqual(['true', 'true', 'false', '', '', 'false']);
        });

        it('checks the checkbox of true and leaves false, null and missing values unchecked', async () => {
            const $grid = await checkboxGrid();
            const checked = (key) => IDS.map((id) => isCellChecked(cellCheckboxes(cell($grid, id, key))[0]));

            // Record 2 has neither field, record 4 has Bool1: null and no Bool2.
            expect(checked('Bool1')).toEqual([false, false, true, false, true, false]);
            expect(checked('Bool2')).toEqual([true, false, false, false, false, false]);
        });

        it('stretches the checkbox container over the width of the cell', async () => {
            const $grid = await checkboxGrid();

            for (const key of ['Bool1', 'Bool2']) {
                const td = cell($grid, 1, key)[0];
                const style = getComputedStyle(td);
                const contentWidth = td.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);

                expect(cellCheckbox(cell($grid, 1, key))[0].offsetWidth, key).toBeCloseTo(contentWidth, 0);
            }
        });

        // Bug 160198: the checkbox was not centered in its cell.
        it('centers the checkbox in its cell, also in a row taller than the checkbox and next to the vertical scrollbar', async () => {
            // Record 1's description wraps over several lines; in the other rows the checkbox cells
            // set the row height.
            const data = records();
            data[0].Description = 'A laptop with a description long enough to wrap over several lines';
            // The grid is low enough for the rows to overflow whatever the platform's fonts, so Bool2,
            // the last column, reaches under the vertical scrollbar: its checkbox belongs in the
            // middle of the part that shows.
            const $grid = await checkboxGrid({ dataSource: data, height: '150px' });
            expect(cell($grid, 1, 'Bool1').outerHeight()).toBeGreaterThan(2 * cell($grid, 3, 'Bool1').outerHeight());
            const scroll = $grid.igGrid('scrollContainer')[0];
            expect(scroll.scrollHeight).toBeGreaterThan(scroll.clientHeight);

            for (const id of [1, 3]) {
                for (const key of ['Bool1', 'Bool2']) {
                    const $cell = cell($grid, id, key);
                    const cellMiddle = visibleMiddle($cell);
                    const checkboxMiddle = middle(cellCheckbox($cell).children('span'));

                    expect(Math.abs(checkboxMiddle.x - cellMiddle.x), `${key} of ${id} horizontally`).toBeLessThan(2);
                    // The icon sits on the text baseline of its container, so how far it is from the
                    // middle depends on the platform's font metrics: about 1 px on Windows, 2 px in CI
                    // on Linux. A checkbox at the top or bottom of the tall row is about 30 px off.
                    expect(Math.abs(checkboxMiddle.y - cellMiddle.y), `${key} of ${id} vertically`).toBeLessThan(3);
                }
            }
        });
    });

    describe('without renderCheckboxes', () => {
        it('renders bool values as text', async () => {
            const $grid = await checkboxGrid({ renderCheckboxes: false });
            // The records that hold true or false in both bool columns.
            const text = (key) => [1, 3, 5, 6].map((id) => cell($grid, id, key).text());

            expect(dataRows($grid)).toHaveLength(IDS.length);
            expect($grid.find('.ui-igcheckbox-container, .ui-icon-check')).toHaveLength(0);
            expect(text('Bool1')).toEqual(['false', 'true', 'true', 'false']);
            expect(text('Bool2')).toEqual(['true', 'false', 'false', 'false']);
        });
    });
});
