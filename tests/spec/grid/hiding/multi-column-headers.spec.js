// igGridHiding with igGridMultiColumnHeaders: hiding and showing a group of columns by the key of
// its multi-column header.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { productColumns, products } from './data.js';
import { callHidingMethod, visibleHeaderKeys } from './hiding.js';

await loadIgnite({ modules: ['igGridHiding', 'igGridMultiColumnHeaders'] });

const keysOf = (columns) => columns.map(({ key }) => key);

const ALL_CONTACT_KEYS = ['ID', 'CompanyName', 'ContactName', 'ContactTitle', 'location', 'Address', 'City', 'Country'];

/** Four columns and the multi-column header `location` over Address, City and Country. */
function contactGrid() {
    return createGrid({
        columns: [
            { headerText: 'ID', key: 'ID', dataType: 'string', width: '100px' },
            { headerText: 'CompanyName', key: 'CompanyName', dataType: 'string', width: '250px' },
            { headerText: 'ContactName', key: 'ContactName', dataType: 'string', width: '200px' },
            { headerText: 'ContactTitle', key: 'ContactTitle', dataType: 'string', width: '200px' },
            {
                headerText: 'location', key: 'location', width: '500px', group: [
                    { headerText: 'Address', key: 'Address', dataType: 'string', width: '200px' },
                    { headerText: 'City', key: 'City', dataType: 'string', width: '150px' },
                    { headerText: 'Country', key: 'Country', dataType: 'string', width: '150px' },
                ],
            },
        ],
        dataSource: [], width: '1000px', height: '400px', primaryKey: 'ID',
        features: [{ name: 'MultiColumnHeaders' }, { name: 'Hiding' }],
    });
}

describe('igGridHiding with multi-column headers', () => {
    it('hides and shows the columns of a multi-column header with hideColumn and showColumn', async () => {
        const [productId, name, productNumber, , , , , standardCost] = productColumns();
        const $grid = await createGrid({
            columns: [productId, { headerText: 'Product Info', key: 'ProductInfo', group: [name, productNumber] }, standardCost],
            fixedHeaders: true, autoGenerateColumns: false, dataSource: products(), width: '400px', height: '400px',
            features: [
                {
                    name: 'Hiding', dropDownAnimationDuration: 0, columnChooserAnimationDuration: 0,
                    columnSettings: [{ columnKey: 'ProductID', allowHiding: false, hidden: true }],
                },
                { name: 'MultiColumnHeaders' },
            ],
        });

        const hidden = await callHidingMethod($grid, 'igGridHiding', 'hideColumn', 'ProductInfo');

        expect({ keys: keysOf(hidden.columns), isHidden: hidden.isHidden }).toEqual({ keys: ['Name', 'ProductNumber'], isHidden: true });
        expect(visibleHeaderKeys($grid)).toEqual(['StandardCost']);

        const shown = await callHidingMethod($grid, 'igGridHiding', 'showColumn', 'ProductInfo');

        expect({ keys: keysOf(shown.columns), isHidden: shown.isHidden }).toEqual({ keys: ['Name', 'ProductNumber'], isHidden: false });
        expect(visibleHeaderKeys($grid)).toEqual(['ProductInfo', 'StandardCost', 'Name', 'ProductNumber']);
    });

    // Bug 264863: hideMultiColumns and showMultiColumns did not take the key of a multi-column header.
    it('hides and shows a column and a multi-column header with hideMultiColumns and showMultiColumns', async () => {
        const $grid = await contactGrid();
        expect(visibleHeaderKeys($grid)).toEqual(ALL_CONTACT_KEYS);

        const hidden = await callHidingMethod($grid, 'igGridHiding', 'hideMultiColumns', ['ContactTitle', 'location']);

        expect({ keys: keysOf(hidden.columns), isHidden: hidden.isHidden })
            .toEqual({ keys: ['ContactTitle', 'Address', 'City', 'Country'], isHidden: true });
        expect(visibleHeaderKeys($grid)).toEqual(['ID', 'CompanyName', 'ContactName']);

        const shown = await callHidingMethod($grid, 'igGridHiding', 'showMultiColumns', ['ContactTitle', 'location']);

        expect({ keys: keysOf(shown.columns), isHidden: shown.isHidden })
            .toEqual({ keys: ['ContactTitle', 'Address', 'City', 'Country'], isHidden: false });
        expect(visibleHeaderKeys($grid)).toEqual(ALL_CONTACT_KEYS);
    });

    // IgniteUI/igniteui-jquery#127: the keys listed after a multi-column header were skipped.
    it('hides the columns listed after a multi-column header with hideMultiColumns', async () => {
        const $grid = await contactGrid();

        const hidden = await callHidingMethod($grid, 'igGridHiding', 'hideMultiColumns', ['location', 'ContactTitle']);

        expect(keysOf(hidden.columns)).toEqual(['Address', 'City', 'Country', 'ContactTitle']);
        expect(visibleHeaderKeys($grid)).toEqual(['ID', 'CompanyName', 'ContactName']);
    });

    // IgniteUI/igniteui-jquery#127: with a multi-column header later in the list than it has columns, the call looped forever
    // (location, with three columns, is the fifth key here). Without the fix this test hangs the run.
    it('shows the columns of a multi-column header listed after more keys than it has columns', async () => {
        const $grid = await contactGrid();
        await callHidingMethod($grid, 'igGridHiding', 'hideMultiColumns', ['ContactName', 'ContactTitle', 'location']);
        expect(visibleHeaderKeys($grid)).toEqual(['ID', 'CompanyName']);

        await callHidingMethod($grid, 'igGridHiding', 'showMultiColumns', ['ID', 'CompanyName', 'ContactName', 'ContactTitle', 'location']);

        expect(visibleHeaderKeys($grid)).toEqual(ALL_CONTACT_KEYS);
    });
});
