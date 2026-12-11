// igGridUpdating with other grid features: igGridHiding hiding a column after the record being edited
// was deleted, igGridRowSelectors' checkbox clicked while a row is edited, the scroll position of a
// grid with igGridSummaries and continuous virtualization after edits, and the unfixed columns of
// igGridColumnFixing when a cell of a fixed column is edited.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { callHidingMethod, headerTexts } from '../hiding/hiding.js';
import { checkboxOf, clickCheckbox, selectionState } from '../rowselectors/row-selectors.js';
import { summaryTexts } from '../summaries/summaries.js';
import { expectLastRowAtBottom, moveScrollbarTo, verticalScrollbar, watchRows } from '../virtualization/virtualization.js';
import { cell, editingCells, keyOf, startEdit } from './updating.js';

await loadIgnite({ modules: ['igGridUpdating', 'igGridHiding', 'igGridSelection', 'igGridRowSelectors', 'igGridSummaries', 'igGridColumnFixing'] });

/** The column keys of the cells that are edited, with the records they are in. */
const edited = ($grid) => editingCells($grid).map((_, td) => `${td.parentNode.getAttribute('data-id')} ${keyOf($grid, td)}`).get();

/**
 * The old page's grid of five records (`_rowId` 0 to 4) with a string column and a bool column shown
 * as checkboxes, and the given features.
 */
function lettersGrid(features) {
    return createGrid({
        autoGenerateColumns: false,
        autoCommit: true,
        primaryKey: '_rowId',
        width: '600px',
        columns: [
            { headerText: 'rowId(PK)', key: '_rowId', dataType: 'number' },
            { headerText: 'col1', key: 'col1', dataType: 'string' },
            { headerText: 'col3', key: 'col2', dataType: 'bool', format: 'checkbox' },
        ],
        dataSource: ['A', 'B', 'C', 'D', 'E'].map((col1, _rowId) => ({ _rowId, col1, col2: false })),
        features,
    });
}

/** `count` bonds, secId 0 to `count` - 1, with the same values but the ticker. */
function bonds(count) {
    return Array.from({ length: count }, (_, secId) => ({
        ticker: `AA${secId}`,
        issuer: 'RTI International Metals Inc',
        coupon: 1.625,
        putMtyF: '2019/10/15',
        secType: 'Bond',
        convRatio: 70.2841871315852,
        secId,
    }));
}

/** The columns of `bonds()`, without widths. */
function bondColumns() {
    return [
        { headerText: 'Ticker', key: 'ticker', dataType: 'string' },
        { headerText: 'Issuer', key: 'issuer', dataType: 'string' },
        { headerText: 'Cpn', key: 'coupon', dataType: 'number' },
        { headerText: 'Put / Mty', key: 'putMtyF', dataType: 'string' },
        { headerText: 'Type', key: 'secType', dataType: 'string' },
        { headerText: 'Conv Ratio', key: 'convRatio', dataType: 'number' },
        { headerText: 'SecId', key: 'secId', dataType: 'number' },
    ];
}

describe('igGridUpdating with igGridHiding', () => {
    // Bug 185054: hiding a column threw after the record whose cell was edited had been deleted.
    it('hides a column after the record whose cell is edited is deleted through the API', async () => {
        const $grid = await lettersGrid([
            { name: 'Updating', editMode: 'cell', enableAddRow: false, enableDeleteRow: false, showDoneCancelButtons: false },
            { name: 'Hiding' },
        ]);
        await startEdit($grid, 2, 'col2');
        expect(edited($grid)).toEqual(['2 col2']);

        $grid.igGridUpdating('deleteRow', 2);
        await callHidingMethod($grid, 'igGridHiding', 'hideColumn', '_rowId');

        expect(headerTexts($grid)).toEqual(['col1', 'col3']);
        expect($grid.igGridUpdating('isEditing')).toBe(false);
        expect($grid.children('tbody').children('tr').map((_, tr) => tr.getAttribute('data-id')).get()).toEqual(['0', '1', '3', '4']);
        expect($grid.children('tbody').children('tr').first().children('td')).toHaveLength(2);
        expect($grid.igGrid('container').find('.ui-iggrid-editor')).toHaveLength(0);
    });
});

describe('igGridUpdating with igGridRowSelectors', () => {
    // Bug 172073: the checkboxes of the row selectors could not be clicked while a row was edited.
    it('ends the edit and selects the row whose checkbox is clicked while another row is edited', async () => {
        const $grid = await lettersGrid([{ name: 'Updating' }, { name: 'Selection' }, { name: 'RowSelectors', enableCheckBoxes: true }]);
        const row = (id) => $grid.igGrid('rowById', id);
        $grid.igGridUpdating('startEdit', 0);
        expect(edited($grid)).toEqual(['0 _rowId', '0 col1', '0 col2']);

        await clickCheckbox(row(1));

        expect($grid.igGridUpdating('isEditing')).toBe(false);
        expect(edited($grid)).toEqual([]);
        expect(selectionState(row(1))).toBe('selected');
        expect(selectionState(row(0))).toBe('not selected');
        expect(checkboxOf(row(1)).attr('data-chk')).toBe('on');
        expect($grid.igGridSelection('selectedRow')).toMatchObject({ id: 1 });
    });
});

describe('igGridUpdating with igGridSummaries and continuous virtualization', () => {
    const COUNT = 300;

    /** The old page's grid: `COUNT` bonds, edited a cell at a time, with summaries of every column. */
    function bondsGrid() {
        const widths = { ticker: 120, issuer: 150, coupon: 140, putMtyF: 155, secType: 140, convRatio: 150 };
        return createGrid({
            autoGenerateColumns: false,
            autoCommit: true,
            primaryKey: 'secId',
            width: '1000px',
            height: '612px',
            rowVirtualization: true,
            virtualizationMode: 'continuous',
            columns: bondColumns().map((column) => (column.key === 'secId' ? { ...column, hidden: true } : { ...column, width: `${widths[column.key]}px` })),
            dataSource: bonds(COUNT),
            features: [{ name: 'Summaries' }, { name: 'Updating', editMode: 'cell', excelNavigationMode: true }],
        });
    }

    /** Watches the rendered rows (see watchRows): each shows its record's ticker. */
    const watchBonds = ($grid) => watchRows($grid, { expected: bonds(COUNT).map(({ ticker }) => `record ${ticker}`), keyColumn: 'ticker' });

    // Bug 218719: the grid scrolled away from the last records when the edit of a cell ended.
    it('stays at the last records when the edit of a cell there ends', async () => {
        const $grid = await bondsGrid();
        const rows = watchBonds($grid);
        await moveScrollbarTo($grid, 1);
        expectLastRowAtBottom($grid, rows.check(), COUNT);
        const scrollTop = verticalScrollbar($grid).scrollTop;

        $grid.igGridUpdating('startEdit', COUNT - 1, 'coupon');
        $grid.igGridUpdating('editorForKey', 'coupon').igNumericEditor('value', 2);
        $grid.igGridUpdating('endEdit', true);

        expect(verticalScrollbar($grid).scrollTop).toBe(scrollTop);
        expectLastRowAtBottom($grid, rows.check(), COUNT);
        expect(cell($grid, COUNT - 1, 'coupon').text()).toBe('2');
        expect(summaryTexts($grid, 'coupon')).toEqual(['Count = 300', 'Min = 1.625', 'Max = 2', 'Sum = 487.875', 'Avg = 1.62625']);
    });

    // Bug 214557: with igGridSummaries, updateRow and setCellValue reset the scroll position.
    it('stays at the last records when updateRow and setCellValue change a record there', async () => {
        const $grid = await bondsGrid();
        const rows = watchBonds($grid);
        await moveScrollbarTo($grid, 1);
        expectLastRowAtBottom($grid, rows.check(), COUNT);

        $grid.igGridUpdating('updateRow', COUNT - 1, { coupon: 2 });

        expectLastRowAtBottom($grid, rows.check(), COUNT);
        expect(summaryTexts($grid, 'coupon')[3]).toBe('Sum = 487.875');

        $grid.igGridUpdating('setCellValue', COUNT - 1, 'issuer', 'MODIFIED!');

        expectLastRowAtBottom($grid, rows.check(), COUNT);
        expect(cell($grid, COUNT - 1, 'issuer').text()).toBe('MODIFIED!');
    });
});

describe('igGridUpdating with igGridColumnFixing', () => {
    // Bug 222632: editing a cell of a fixed column scrolled the unfixed columns.
    it('leaves the unfixed columns where they are when a cell of a fixed column is edited', async () => {
        // Ticker and Issuer fixed, 300px; the other five columns, 750px, in the 200px left.
        const $grid = await createGrid({
            autoGenerateColumns: false,
            autoCommit: true,
            primaryKey: 'secId',
            width: '500px',
            defaultColumnWidth: '150px',
            columns: bondColumns(),
            dataSource: bonds(10),
            features: [
                { name: 'Updating', editMode: 'cell' },
                { name: 'ColumnFixing', columnSettings: [{ columnKey: 'issuer', isFixed: true }, { columnKey: 'ticker', isFixed: true }] },
            ],
        });
        const scrollContainer = $grid.igGrid('scrollContainer')[0];
        expect(scrollContainer.scrollLeft).toBe(0);

        $grid.igGridUpdating('startEdit', 1, 'ticker');

        expect(edited($grid)).toEqual(['1 ticker']);
        expect(scrollContainer.scrollLeft).toBe(0);

        $grid.igGridUpdating('endEdit');
        scrollContainer.scrollLeft = 200;
        $grid.igGridUpdating('startEdit', 1, 'issuer');

        expect(edited($grid)).toEqual(['1 issuer']);
        expect(scrollContainer.scrollLeft).toBe(200);

        // A cell of an unfixed column is scrolled into view.
        $grid.igGridUpdating('endEdit');
        $grid.igGridUpdating('startEdit', 1, 'coupon');

        expect(edited($grid)).toEqual(['1 coupon']);
        expect(scrollContainer.scrollLeft).toBe(0);
    });
});
