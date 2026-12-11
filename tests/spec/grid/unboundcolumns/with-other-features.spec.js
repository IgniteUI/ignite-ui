// Unbound columns with other features: the rows continuous virtualization renders on scrolling,
// values set and recomputed through igGridUpdating, and the root grid of an igHierarchicalGrid.
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, loadIgnite } from '#harness';
import { createHierarchicalGrid } from '../hierarchical/hierarchy.js';
import { PROMOTIONS, manyProducts, products } from './data.js';
import { cellOf, checkboxState, productsGrid, textsOf } from './unbound-columns.js';

await loadIgnite({ modules: ['igGridUpdating', 'igHierarchicalGrid'] });

/** The data row of the record with the primary key `id`. */
const rowOf = ($grid, id) => dataRows($grid).filter(`[data-id='${id}']`);

/** The texts of the Unbound Date, Total and Name without Color and Size cells of a row. */
const unboundTexts = ($row) => ['UnboundDate', 'Total', 'SimpleName'].map((key) => cellOf($row, key).text().trim());

describe('igGrid unbound columns with other features', () => {
    it('renders the unbound cells of the records virtualScrollTo scrolls to (continuous virtualization)', async () => {
        const $grid = await productsGrid({
            dataSource: manyProducts(300),
            primaryKey: 'ProductID',
            fixedFooters: true,
            virtualization: true,
            virtualizationMode: 'continuous',
            avgRowHeight: 30,
        });
        expect(dataRows($grid).length).toBeLessThan(100);

        $grid.igGrid('virtualScrollTo', 300);

        await expect.poll(() => dataRows($grid).last().attr('data-id')).toBe('300');
        const $last = dataRows($grid).last();
        // Only the first six records have a date; the total is 300 × 2.
        expect(unboundTexts($last)).toEqual(['', 'Total: 600', 'Product 300']);
        expect(checkboxState(cellOf($last, 'IsPromotion'))).toBe('unchecked');

        $grid.igGrid('virtualScrollTo', 0);

        await expect.poll(() => dataRows($grid).first().attr('data-id')).toBe('1');
        const $first = dataRows($grid).first();
        expect(unboundTexts($first)).toEqual(['24/03/2013', 'Total: 2', 'Product 1']);
        expect(checkboxState(cellOf($first, 'IsPromotion'))).toBe('checked');
    });

    describe('with igGridUpdating', () => {
        it('setCellValue sets the value of an unbound column', async () => {
            const $grid = await productsGrid({
                dataSource: products().slice(0, 3),
                primaryKey: 'ProductID',
                features: [{ name: 'Updating' }],
            });

            $grid.igGridUpdating('setCellValue', 680, 'Total', 100);
            $grid.igGridUpdating('setCellValue', 709, 'UnboundDate', new Date(2020, 0, 2));

            expect($grid.igGrid('getCellValue', 680, 'Total')).toBe(100);
            expect($grid.igGrid('getCellValue', 709, 'UnboundDate')).toEqual(new Date(2020, 0, 2));
            // The cell of a formula column keeps showing what the formula computes from the row
            // (bug 202165), so the date column shows the cell rendering the value.
            expect(cellOf(rowOf($grid, 709), 'UnboundDate').text()).toBe('02/01/2020');
            expect(dataRows($grid).map((_, row) => row.classList.contains('ui-iggrid-modifiedrecord')).get())
                .toEqual([false, true, true]);
        });

        it('computes a formula column from an edited row and puts the value into the cell, getUnboundValues and the data source (autoCommit)', async () => {
            const $grid = await createGrid({
                columns: [
                    { headerText: 'ID', key: 'id', dataType: 'number' },
                    { headerText: 'Unit price', key: 'unitPrice', dataType: 'number' },
                    { headerText: 'Quantity', key: 'quantity', dataType: 'number' },
                    {
                        headerText: 'Amount (unbound column)', key: 'amount', dataType: 'number', unbound: true,
                        formula: (record) => record.unitPrice * record.quantity,
                    },
                ],
                dataSource: [{ id: 1, unitPrice: 100, quantity: 1 }, { id: 2, unitPrice: 200, quantity: 2 }],
                primaryKey: 'id',
                defaultColumnWidth: 150,
                autoCommit: true,
                features: [{
                    name: 'Updating',
                    editMode: 'row',
                    columnSettings: [{ columnKey: 'id', readOnly: true }, { columnKey: 'amount', readOnly: true }],
                }],
            });
            expect(textsOf($grid, 'amount')).toEqual(['100', '400']);

            $grid.igGridUpdating('startEdit', 1, 'unitPrice');
            $grid.igGridUpdating('setCellValue', 1, 'unitPrice', 300);
            $grid.igGridUpdating('endEdit', true);

            expect(textsOf($grid, 'amount')).toEqual(['300', '400']);
            expect($grid.igGrid('getUnboundValues', 'amount')).toEqual([300, 400]);
            expect($grid.data('igGrid').dataSource.data().map(({ amount }) => amount)).toEqual([300, 400]);
        });
    });

    // Bugs 171264, 171267 and 171309.
    it('renders the unbound columns of the root grid of an igHierarchicalGrid from unboundValues, a formula and setUnboundValues', async () => {
        const $grid = await createHierarchicalGrid({
            columns: [
                { headerText: 'Product ID', key: 'ProductID', width: 100, dataType: 'number' },
                { headerText: 'Product Name', key: 'Name', width: 200, dataType: 'string' },
                { headerText: 'Unbound Values', key: 'unbound1', width: 200, unbound: true, unboundValues: ['yes', 'nooo', 'why?'] },
                { headerText: 'Unbound Values (to set)', key: 'unbound2', width: 200, unbound: true },
                { headerText: 'hidden', key: 'IsPromotion', width: 200, hidden: true },
                {
                    headerText: 'Is Promotion (unbound formula)', key: 'unbound3', width: 200, unbound: true,
                    formula: (record) => (record.IsPromotion ? 'MUST GO' : 'No discount :('),
                },
            ],
            autoGenerateColumns: false,
            dataSource: products().map((record, index) => ({ ...record, IsPromotion: PROMOTIONS[index] ?? false })),
            height: 500,
        });
        const empty = products().map(() => '');

        expect(textsOf($grid, 'unbound1')).toEqual(['yes', 'nooo', 'why?', '', '', '', '']);
        expect(textsOf($grid, 'unbound3'))
            .toEqual(['MUST GO', 'No discount :(', 'No discount :(', 'MUST GO', 'No discount :(', 'No discount :(', 'No discount :(']);
        expect(textsOf($grid, 'unbound2')).toEqual(empty);

        $grid.igGrid('setUnboundValues', 'unbound2', ['Fade in with magic']);

        expect(textsOf($grid, 'unbound2')).toEqual(['Fade in with magic', ...empty.slice(1)]);
    });
});
