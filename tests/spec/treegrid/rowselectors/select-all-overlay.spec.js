// igTreeGridRowSelectors with igTreeGridPaging and tri-state checkboxes: the overlay the header
// checkbox shows above the rows, which offers to check the records of every page. Its link checks
// them all; it lies over the rows, as wide as the grid, also with a width in % and with
// virtualization; and moving the focus inside it does not close it, while a click elsewhere does.
import { describe, expect, it } from 'vitest';
import { click, clickExactly, loadIgnite, press } from '#harness';
import { checkState, checkboxOf, clickHeaderCheckbox, headerCheckbox, pagingOverlay } from '../../grid/rowselectors/row-selectors.js';
import { pager } from '../../grid/paging/pager.js';
import { employeeIdsInTreeOrder } from '../data.js';
import { rows, shownIds } from '../treegrid.js';
import { clickRecord, employeesGrid, triState } from './rowselectors.js';

await loadIgnite({ modules: ['igTreeGridRowSelectors', 'igTreeGridSelection', 'igTreeGridPaging'] });

const TRI_STATE = { enableCheckBoxes: true, checkBoxMode: 'triState' };

/** The employees on pages of two root records, with tri-state checkboxes (`rowSelectors` on top) and `options`. */
function pagedGrid({ rowSelectors = {}, ...options } = {}) {
    return employeesGrid({ rowSelectors: { ...TRI_STATE, ...rowSelectors }, features: [{ name: 'Paging', pageSize: 2 }], ...options });
}

/** The tri-state check state of every rendered row's checkbox. */
const pageStates = ($grid) => rows($grid).map((_, tr) => triState(checkboxOf(tr))).get();

describe('igTreeGridRowSelectors select-all overlay', () => {
    it('checks the records of every page with its link', async () => {
        const $grid = await pagedGrid();

        await clickHeaderCheckbox($grid);
        expect(checkState(headerCheckbox($grid))).toBe('on');
        const $link = pagingOverlay($grid, 'select').find('a[data-rs-select-all]');
        expect($link.text()).toBe('Select all 22 records');
        await clickExactly($link);

        expect(pagingOverlay($grid, 'select')).toHaveLength(0);
        expect(pageStates($grid)).toEqual(Array(9).fill('on'));
        expect($grid.igTreeGridRowSelectors('checkedRows')).toHaveLength(22);

        await click(pager($grid).button('next'));

        expect(shownIds($grid)).toEqual(employeeIdsInTreeOrder().slice(9));
        expect(checkState(headerCheckbox($grid))).toBe('on');
        expect(pageStates($grid)).toEqual(Array(13).fill('on'));
    });

    // Bug 239301: with a width in %, the overlay was wider than the grid.
    it.each([
        ['as wide as its columns', {}],
        ['with a width in %', { width: '50%' }],
        ['with a width in % and continuous virtualization', { width: '50%', height: 300, virtualization: true, virtualizationMode: 'continuous' }],
    ])('lies over the rows, as wide as the grid, in a grid %s', async (_, options) => {
        const $grid = await pagedGrid({
            rowSelectors: {
                selectAllForPagingTemplate: "<div id='paging_overlay'><div>You have selected ${checked} records. <a data-rs-select-all>Select all ${totalRecordsCount} records</a><span data-rs-close-all></span></div></div>",
            },
            ...options,
        });
        const $container = $grid.data('igGrid').container();
        const box = ($element) => $element[0].getBoundingClientRect();

        await clickHeaderCheckbox($grid);

        const $overlay = $container.find('#paging_overlay');
        expect($overlay).toHaveLength(1);
        expect($overlay.text()).toContain('You have selected 9 records.');
        const overlay = box($overlay);
        const body = box($grid.children('tbody'));
        expect(Math.abs(overlay.top - body.top), 'distance of the overlay from the top of the rows').toBeLessThanOrEqual(1);
        expect(Math.abs(overlay.left - body.left), 'distance of the overlay from the left of the rows').toBeLessThanOrEqual(1);
        expect(Math.abs(overlay.left - box($container).left), 'distance of the overlay from the left of the grid').toBeLessThanOrEqual(1);
        expect(Math.abs(overlay.width - box($container).width), 'difference of the widths of the overlay and the grid').toBeLessThanOrEqual(1);
    });

    // Bug 209302: the overlay closed when the focus moved from its link to its close button, so it
    // could not be used with the keyboard.
    it('stays open while the focus moves inside it, and closes on a click on a row', async () => {
        const $grid = await pagedGrid();
        await clickHeaderCheckbox($grid);
        const $overlay = pagingOverlay($grid, 'select');
        expect($overlay.is(':visible')).toBe(true);
        const $link = $overlay.find('a[data-rs-select-all]');
        const $close = $overlay.find('[data-rs-close-all]');

        // Tabbing to the link from the header checkbox passes every row: focus it directly.
        $link[0].focus();
        await press('{Tab}');

        expect(document.activeElement).toBe($close[0]);
        expect(pagingOverlay($grid, 'select').is(':visible')).toBe(true);

        await press('{Shift>}{Tab}{/Shift}');

        expect(document.activeElement).toBe($link[0]);
        expect(pagingOverlay($grid, 'select').is(':visible')).toBe(true);

        // The overlay lies over the first row: click the last row of the page.
        await clickRecord($grid, 1);

        expect(pagingOverlay($grid, 'select')).toHaveLength(0);
    });
});
