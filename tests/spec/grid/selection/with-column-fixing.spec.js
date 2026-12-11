// igGridSelection with igGridColumnFixing: a click on a fixed cell with igGridUpdating on throws
// nothing (bug 184611), a mouse drag in an unfixed column next to a fixed one reports the right cells
// (bug 187441), and moving the selection between fixed cells with the keyboard leaves the horizontal
// scroll position of the unfixed part alone (bug 232818).
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite, press } from '#harness';
import { productColumns, products } from '../rowselectors/data.js';
import { errorsDuring } from './grids.js';
import { cellOf, clickCell, dragSelect, reportedSelection, rowParts, shownActive, shownSelection } from './selection.js';

await loadIgnite({ modules: ['igGridSelection', 'igGridColumnFixing', 'igGridUpdating'] });

/** Five records of a primary key and three text columns, for the grids with a fixed PK column. */
function textRecords() {
    return [1, 2, 3, 4, 5].map((PK) => ({ PK, colA: 'text1', colB: 'text2', colC: 'text3' }));
}

describe('igGridSelection with igGridColumnFixing', () => {
    // Bug 184611.
    it('selects the row of a clicked fixed cell, with igGridUpdating, and throws nothing', async () => {
        const $grid = await createGrid({
            width: '300px',
            height: '400px',
            primaryKey: 'No',
            autoGenerateColumns: false,
            dataSource: [[1, 'John Smith', 45], [2, 'Mary Johnson', 32], [3, 'Bob Ferguson', 27]].map(([No, Name, Age]) => ({ No, Name, Age })),
            columns: [
                { headerText: 'No', key: 'No', width: '100px', dataType: 'number' },
                { headerText: 'Name', key: 'Name', width: '150px', dataType: 'string' },
                { headerText: 'Age', key: 'Age', width: '100px', dataType: 'number' },
            ],
            features: [
                { name: 'Selection' },
                { name: 'Updating' },
                { name: 'ColumnFixing', columnSettings: [{ columnKey: 'No', isFixed: true }] },
            ],
        });
        expect(cellOf($grid, 0, 'No').closest('table').attr('id')).toBe(`${$grid.attr('id')}_fixed`);

        const errors = await errorsDuring(() => clickCell(cellOf($grid, 0, 'No')));

        expect(errors).toEqual([]);
        expect(reportedSelection($grid)).toEqual(['row 0']);
    });

    // Bug 187441: the selected cells of a drag next to a fixed column had the wrong ids and elements.
    it('reports the cells selected with a mouse drag in an unfixed column next to a fixed one', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            primaryKey: 'PK',
            width: '900px',
            columns: [
                { key: 'PK', headerText: 'PK', dataType: 'number', width: 100 },
                { key: 'colA', headerText: 'colA', dataType: 'string', width: 300 },
                { key: 'colB', headerText: 'colB', dataType: 'string', width: 300 },
                { key: 'colC', headerText: 'colC', dataType: 'string', width: 300 },
            ],
            dataSource: textRecords(),
            features: [
                { name: 'Selection', mode: 'cell', multipleSelection: true },
                { name: 'ColumnFixing', columnSettings: [{ columnKey: 'PK', isFixed: true }] },
            ],
        });

        await dragSelect($grid.igGrid('cellById', 1, 'colB'), $grid.igGrid('cellById', 4, 'colB'));

        expect(shownSelection($grid)).toEqual(['row 0 › colB', 'row 1 › colB', 'row 2 › colB', 'row 3 › colB']);
        const cells = $grid.igGridSelection('selectedCells')
            .map(({ columnKey, id, index, rowIndex, element }) => ({ columnKey, id, index, rowIndex, element: element[0] === $grid.igGrid('cellById', id, 'colB')[0] }));
        // The index is that of the cell among the cells of the unfixed part.
        expect(cells).toEqual([1, 2, 3, 4].map((id) => ({ columnKey: 'colB', id, index: 1, rowIndex: id - 1, element: true })));
    });

    // Bug 232818.
    it('moves the selection to the previous fixed cell with Left without scrolling the unfixed part', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            width: '600px',
            height: '200px',
            defaultColumnWidth: '150px',
            columns: productColumns(),
            dataSource: products(),
            features: [
                { name: 'Selection', mode: 'cell' },
                { name: 'ColumnFixing', columnSettings: [{ columnKey: 'Name', isFixed: true }, { columnKey: 'ProductID', isFixed: true }] },
            ],
        });
        // The fixed columns are in the order of their columnSettings.
        const $fixedCells = rowParts($grid, 0).first().children('td');
        expect($fixedCells.map((_, cell) => cell.getAttribute('aria-describedby')).get())
            .toEqual([`${$grid.attr('id')}_Name`, `${$grid.attr('id')}_ProductID`]);
        const scrollbar = document.getElementById(`${$grid.attr('id')}_hscroller`);
        scrollbar.scrollLeft = 1000;
        await expect.poll(() => $grid.igGrid('scrollContainer').scrollLeft()).toBe(scrollbar.scrollLeft);
        const scrolled = scrollbar.scrollLeft;
        expect(scrolled).toBeGreaterThan(0);

        await clickCell(cellOf($grid, 0, 'ProductID'));
        await press('{ArrowLeft}');

        expect(shownSelection($grid)).toEqual(['row 0 › Name']);
        expect(shownActive($grid)).toEqual(['row 0 › Name']);
        expect(scrollbar.scrollLeft).toBe(scrolled);
        expect($grid.igGrid('scrollContainer').scrollLeft()).toBe(scrolled);
    });
});
