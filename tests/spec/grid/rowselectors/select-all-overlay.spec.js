// igGridRowSelectors with paging and enableSelectAllForPaging: the overlay above the rows that offers
// to select, or deselect, the records of every page.
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, loadIgnite } from '#harness';

await loadIgnite({ modules: ['igGridRowSelectors', 'igGridSelection', 'igGridPaging'] });

const records = () => Array.from({ length: 12 }, (_, i) => ({ ID: i + 1, Name: `Product ${i + 1}` }));

/** Twelve records on pages of five, with checkboxes and the select-all overlay. */
function pagedGrid() {
    return createGrid({
        autoGenerateColumns: false,
        primaryKey: 'ID',
        width: '400px',
        columns: [
            { headerText: 'ID', key: 'ID', dataType: 'number' },
            { headerText: 'Name', key: 'Name', dataType: 'string' },
        ],
        dataSource: records(),
        features: [
            { name: 'Paging', pageSize: 5 },
            { name: 'Selection', multipleSelection: true },
            { name: 'RowSelectors', enableCheckBoxes: true, enableSelectAllForPaging: true },
        ],
    });
}

const headerCheckbox = ($grid) => $grid.igGrid('headersTable').find("th.ui-iggrid-rowselector-header span[data-role='checkbox']");
const overlay = ($grid, kind) => $grid.igGrid('container').find(`#${$grid.attr('id')}_${kind}_all_overlay`);

describe('igGridRowSelectors select-all overlay', () => {
    // IgniteUI/igniteui-jquery#133, a jQuery 4 regression: changeLocale finds the overlay by its
    // data-rs-overlay attribute, which jQuery 4's .attr(name, false) removes from the deselect-all
    // overlay, so that overlay kept its old text.
    it('takes new texts from changeLocale, also in the deselect-all overlay', async () => {
        const $grid = await pagedGrid();

        await clickExactly(headerCheckbox($grid));
        expect(overlay($grid, 'select').find('a[data-rs-select-all]').text()).toBe('Select all 12 records');
        await clickExactly(overlay($grid, 'select').find('a[data-rs-select-all]'));
        await clickExactly(headerCheckbox($grid));
        expect(overlay($grid, 'deselect').find('a[data-rs-deselect-all]').text()).toBe('Deselect all 12 records');

        $grid.igGridRowSelectors('option', 'locale', { deselectAllText: 'Clear all ${totalRecordsCount}' });
        $grid.igGridRowSelectors('changeLocale');

        expect(overlay($grid, 'deselect').find('a[data-rs-deselect-all]').text()).toBe('Clear all 12');
    });
});
