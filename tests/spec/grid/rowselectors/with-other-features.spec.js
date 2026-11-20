// igGridRowSelectors with other grid features: the hover style of the row selector after igGridHiding
// hides a column, and a checkbox clicked while igGridUpdating edits a cell of a virtual grid.
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, hover, loadIgnite } from '#harness';
import { productColumns, products } from './data.js';
import { clickCheckbox, rowSelectorOf, selectionState } from './row-selectors.js';

const $ = await loadIgnite({ modules: ['igGridRowSelectors', 'igGridSelection', 'igGridHiding', 'igGridUpdating', 'igGridColumnFixing'] });

describe('igGridRowSelectors with other features', () => {
    // Bug 174550: after a column was hidden, the row selector cell of the row under the mouse was
    // not shown hovered.
    it('shows the row selector of the hovered row hovered after a column is hidden (igGridHiding)', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            dataSource: products(30),
            width: '300px',
            height: '300px',
            columns: productColumns(),
            features: [{ name: 'RowSelectors' }, { name: 'Selection' }, { name: 'Hiding' }],
        });

        await new Promise((resolve) => {
            $grid.igGridHiding('hideColumn', 1, resolve);
        });
        expect($grid.igGrid('headersTable').find('th:visible').text()).not.toContain('Product Name');
        const row = $grid.igGrid('rowAt', 0);
        await hover($(row).children('td').eq(1));

        expect(rowSelectorOf(row).hasClass('ui-state-hover')).toBe(true);
        expect(rowSelectorOf(dataRows($grid).eq(1)).hasClass('ui-state-hover')).toBe(false);
    });

    // Bugs 261291 and 261290: the checkbox did not deselect the row, and the cell kept the
    // selected style, when it was clicked while a cell was edited.
    describe.each([
        ['without fixed columns', []],
        ['with a fixed column (igGridColumnFixing)', [{ name: 'ColumnFixing', fixingDirection: 'left', columnSettings: [{ columnKey: 'ProductID', isFixed: true }] }]],
    ])('in a grid with continuous virtualization %s', (_, features) => {
        it('ends editing and deselects the row when its checkbox is unchecked while one of its cells is edited (igGridUpdating)', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: false,
                width: '500px',
                height: '400px',
                virtualization: true,
                virtualizationMode: 'continuous',
                autoCommit: true,
                primaryKey: 'ProductID',
                columns: [
                    { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '200px' },
                    { headerText: 'Product Name', key: 'Name', dataType: 'string', width: '200px' },
                ],
                dataSource: products(4),
                features: [
                    { name: 'RowSelectors', enableCheckBoxes: true },
                    { name: 'Selection', multipleSelection: true },
                    { name: 'Updating', editMode: 'cell' },
                    ...features,
                ],
            });
            $grid.igGridSelection('selectRow', 0);
            $grid.igGridUpdating('startEdit', 1, 1);
            $grid.igGridUpdating('editorForKey', 'Name').igTextEditor('value', 'test');
            // The first row: its fixed part, with the row selector, and the rest.
            const rows = [$grid.igGrid('fixedRowAt', 0), $grid.igGrid('rowAt', 0)].filter(Boolean);
            expect(rows).toHaveLength(features.length ? 2 : 1);
            expect(selectionState(...rows)).toBe('selected');

            await clickCheckbox(rows[0]);

            expect($grid.igGridUpdating('isEditing')).toBe(false);
            expect($grid.igGridSelection('selectedRows')).toEqual([]);
            expect($grid.find('td.ui-iggrid-selectedcell')).toHaveLength(0);
            expect($grid.igGrid('fixedTable').find('.ui-iggrid-selectedcell')).toHaveLength(0);
        });
    });
});
