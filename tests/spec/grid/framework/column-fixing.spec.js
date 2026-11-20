// igGrid API for fixed columns (igGridColumnFixing puts them in a table of their own): the fixed
// containers, tables and rows, isFixedColumn and hasFixedDataSkippedColumns, and the alternate row
// style of both parts of a row.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite, rowTexts } from '#harness';
import { products } from '../../../data/northwind.js';

const $ = await loadIgnite({ modules: ['igGridColumnFixing', 'igGridRowSelectors', 'igGridSelection', 'igGridUpdating'] });

/** The five product columns; a fresh copy each time, since the grid writes to its columns. */
const columns = () => [
    { headerText: 'Product ID', key: 'ID', dataType: 'number' },
    { headerText: 'Product Name', key: 'ProductName', dataType: 'string' },
    { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number' },
    { headerText: 'Discontinued', key: 'Discontinued', dataType: 'bool' },
    { headerText: 'Quantity Per Unit', key: 'QuantityPerUnit', dataType: 'string' },
];

/** The 25 products in a grid that can fix columns, with row selectors unless `rowSelectors` is false. */
function fixingGrid({ rowSelectors = true } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        defaultColumnWidth: '150px',
        columns: columns(),
        dataSource: products(),
        primaryKey: 'ID',
        height: '400px',
        width: '700px',
        features: [
            { name: 'Selection', mode: 'cell' },
            ...(rowSelectors ? [{ name: 'RowSelectors' }] : []),
            { name: 'ColumnFixing' },
        ],
    });
}

function fix($grid, ...keys) {
    for (const key of keys) {
        $grid.igGridColumnFixing('fixColumn', key, false);
    }
}

describe('igGrid with fixed columns', () => {
    it('fixedContainer, fixedBodyContainer, fixedHeaderContainer and fixedFooterContainer return the fixed area', async () => {
        const $grid = await fixingGrid();
        const id = $grid.attr('id');
        fix($grid, 'ID', 'ProductName', 'UnitPrice');

        expect($grid.igGrid('fixedContainer')[0].id).toBe(`${id}_mainFixedContainer`);
        expect($grid.igGrid('fixedBodyContainer')[0].id).toBe(`${id}_fixedBodyContainer`);
        expect($grid.igGrid('fixedHeaderContainer')[0].id).toBe(`${id}_fixedHeaderContainer`);
        expect($grid.igGrid('fixedFooterContainer')[0].id).toBe(`${id}_fixedFooterContainer`);
        expect($grid.igGrid('fixedBodyContainer').closest(`#${id}_mainFixedContainer`)).toHaveLength(1);
    });

    it('fixedTable, fixedHeadersTable and fixedFootersTable return the tables of the fixed columns', async () => {
        const $grid = await fixingGrid();
        const id = $grid.attr('id');
        fix($grid, 'ID', 'ProductName', 'UnitPrice');

        expect($grid.igGrid('fixedTable')[0].id).toBe(`${id}_fixed`);
        expect($grid.igGrid('fixedHeadersTable')[0].id).toBe(`${id}_headers_fixed`);
        expect($grid.igGrid('fixedFootersTable')[0].id).toBe(`${id}_footers_fixed`);
        expect($grid.igGrid('fixedHeadersTable').find('thead th[id]').map((_, th) => th.id).get())
            .toEqual([`${id}_ID`, `${id}_ProductName`, `${id}_UnitPrice`]);
    });

    it('fixedRowAt, fixedRows and allFixedRows return the fixed part of the rows', async () => {
        const $grid = await fixingGrid();
        fix($grid, 'ID', 'ProductName', 'UnitPrice');
        const data = products();
        const fixedTexts = (row) => rowTexts(row);

        // The row selector is a <th>; the fixed data cells follow it.
        const row = $grid.igGrid('fixedRowAt', 1);
        expect(row.getAttribute('data-id')).toBe('2');
        expect(fixedTexts(row)).toEqual(['2', 'Chang', '19']);
        expect($(row).children()).toHaveLength(4);
        expect(row).toBe($grid.igGrid('fixedBodyContainer').find('tbody > tr')[1]);

        // Bug 177775: fixedRows did not return the fixed rows.
        const fixedRows = $grid.igGrid('fixedRows');
        expect(fixedRows).toHaveLength(data.length);
        expect(fixedRows.first().find('td')).toHaveLength(3);
        expect($grid.igGrid('allFixedRows').map((_, tr) => [fixedTexts(tr)]).get())
            .toEqual(data.map((product) => [String(product.ID), product.ProductName, String(product.UnitPrice)]));
    });

    it('allFixedRows returns the fixed rows of a grid without row selectors', async () => {
        const $grid = await fixingGrid({ rowSelectors: false });
        fix($grid, 'QuantityPerUnit');

        expect($grid.igGrid('allFixedRows').map((_, tr) => $(tr).text()).get()).toEqual(products().map((product) => product.QuantityPerUnit));
    });

    it('cellAt returns a cell of the fixed table when asked for fixed cells', async () => {
        const $grid = await fixingGrid({ rowSelectors: false });
        fix($grid, 'ID');

        const cell = $grid.igGrid('cellAt', 0, 4, true);

        expect(cell).toBe($grid.igGrid('fixedTable').children('tbody').children('tr').eq(4).children('td')[0]);
        expect(cell.textContent).toBe('5');
    });

    it('isFixedColumn tells whether a column is fixed', async () => {
        const $grid = await fixingGrid();
        fix($grid, 'ProductName');

        expect($grid.igGrid('isFixedColumn', 'ProductName')).toBe(true);
        expect($grid.igGrid('isFixedColumn', 'UnitPrice')).toBe(false);
    });

    // Bug 179199: hasFixedDataSkippedColumns returned the grid element when there were none.
    it('hasFixedDataSkippedColumns tells whether a column without data (the row selectors) is fixed', async () => {
        const $grid = await fixingGrid();
        const $plain = await fixingGrid({ rowSelectors: false });

        expect($grid.igGrid('hasFixedDataSkippedColumns')).toBe(true);
        $grid.igGridColumnFixing('unfixDataSkippedColumns');
        expect($grid.igGrid('hasFixedDataSkippedColumns')).toBe(false);
        expect($plain.igGrid('hasFixedDataSkippedColumns')).toBe(false);
    });

    // Bug 247099: the alternate row style was not reapplied to the fixed part of the rows.
    it('restyles alternate rows in both parts of the rows after a row is deleted', async () => {
        const $grid = await createGrid({
            columns: [
                { headerText: 'ID', key: 'ProductID', dataType: 'number' },
                { headerText: 'Product Name', key: 'Name', dataType: 'string', template: 'Product: ${Name}' },
                { headerText: 'Make Flag', key: 'MakeFlag', dataType: 'bool' },
                { headerText: 'Price', key: 'ListPrice', dataType: 'number' },
            ],
            autoGenerateColumns: false,
            autoCommit: true,
            defaultColumnWidth: 200,
            dataSource: [1, 2, 3, 4].map((ProductID) => ({ ProductID, Name: `Product ${ProductID}`, MakeFlag: ProductID % 2 === 1, ListPrice: '0.0000' })),
            width: '800px',
            height: '600px',
            primaryKey: 'ProductID',
            features: [
                { name: 'ColumnFixing', columnSettings: [{ columnKey: 'ProductID', isFixed: true }, { columnKey: 'Name', isFixed: true }] },
                { name: 'Updating' },
            ],
        });
        const alternate = (id) => [
            $grid.igGrid('rowById', id, true).hasClass('ui-iggrid-altrecord'),
            $grid.igGrid('rowById', id).hasClass('ui-iggrid-altrecord'),
        ];
        expect(alternate(3)).toEqual([false, false]);
        expect(alternate(4)).toEqual([true, true]);

        $grid.igGridUpdating('deleteRow', 2);

        expect(alternate(3)).toEqual([true, true]);
        expect(alternate(4)).toEqual([false, false]);
    });
});
