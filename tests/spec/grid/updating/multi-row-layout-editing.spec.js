// igGridUpdating editing a grid with a multi-row layout: in row edit mode every editable cell of a
// record's rows (or of the row for adding records) gets an editor over it, in cell edit mode the
// edited cell does, and the typed value reaches the cell and the record. Tab and Shift+Tab move the
// focus in the order of the columns' navigationIndex and Enter to the record below, also after the
// primary key was changed, and a click on "Add new row" starts adding a record with and without a
// grid height and with virtualization.
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, delay, loadIgnite, press, renderedRecordIds, waitForEvent } from '#harness';
import { companies, companyColumns, multiRowGrid, multiRowLayouts } from './data.js';
import {
    addRowButton, cell, editingCells, keyOf, layoutOf, newRows, replaceText, shownValues, updatingEvent,
} from './updating.js';

const $ = await loadIgnite({ modules: ['igGridUpdating'] });

/** The keys of the columns of a layout that igGridUpdating edits, in the order of their cells. */
const editableKeys = (layout) => layout.cells.flat().map((text) => text.split(' ')[0]).filter((key) => !layout.readOnly.includes(key));

/** The keys of the cells of `$rows` that are being edited, in order. */
const editedKeys = ($grid, $rows) => $rows.children('td.ui-iggrid-editingcell').map((_, td) => keyOf($grid, td)).get();

/**
 * The cell whose editor has the focus, as "<column key> of <record id>" ("of the new record" in the
 * row for adding records), or null when no editor has it.
 */
function focusedEditor($grid) {
    const $td = $(document.activeElement).filter('input.ui-igedit-input').closest('td');
    return $td.length ? `${keyOf($grid, $td[0])} of ${$td.parent().attr('data-id') ?? 'the new record'}` : null;
}

/**
 * igGridUpdating focuses an editor when an edit starts and once more 5ms later (`_activateEditor`),
 * which takes the focus back from an editor that keys or a click moved it to in the meantime: wait
 * for that before the next input.
 */
const refocused = () => delay(20);

/**
 * Checks that the editor in each edited cell of `$rows` sits over that cell (its edges within 2 pixels
 * of the cell's), and that the other cells of `$rows` have none. A record's last column reaches
 * under the vertical scrollbar, and its editor stops at the scrollbar.
 */
function expectEditorsOverCells($grid, $rows) {
    const view = $grid.igGrid('scrollContainer')[0];
    const viewRight = view.getBoundingClientRect().left + view.clientLeft + view.clientWidth;
    for (const td of $rows.children('td').toArray()) {
        const key = keyOf($grid, td);
        const $editor = $(td).children('.ui-iggrid-editor');
        if (!$(td).hasClass('ui-iggrid-editingcell')) {
            expect($editor, `editor in ${key}`).toHaveLength(0);
            continue;
        }
        expect($editor, `editor in ${key}`).toHaveLength(1);
        expect($editor[0], `editor in ${key}`).toBeVisible();
        const { left, top, right, bottom } = td.getBoundingClientRect();
        const cellRect = { left, top, right: $.contains(view, td) ? Math.min(right, viewRight) : right, bottom };
        const editor = $editor[0].getBoundingClientRect();
        for (const edge of ['left', 'top', 'right', 'bottom']) {
            expect(Math.abs(editor[edge] - cellRect[edge]), `${edge} edge of the editor in ${key}`).toBeLessThanOrEqual(2);
        }
    }
}

describe('igGridUpdating editing a multi-row layout', () => {
    describe('updating a record', () => {
        it.each(multiRowLayouts)('edits every editable cell of the rows of a record in the $name layout in row edit mode, and updates the record with endEdit', async (layout) => {
            const $grid = await multiRowGrid(layout, { editMode: 'row' });

            $grid.igGridUpdating('startEdit', 1);
            await refocused();

            expect($grid.igGridUpdating('isEditing')).toBe(true);
            const $rows = $grid.igGrid('rowById', 1);
            expect(editedKeys($grid, $rows)).toEqual(editableKeys(layout));
            expect(editingCells($grid)).toHaveLength(editableKeys(layout).length);
            expectEditorsOverCells($grid, $rows);

            await replaceText($grid, 'UnitPrice', '1000000');
            $grid.igGridUpdating('endEdit', true, true);

            expect($grid.igGridUpdating('isEditing')).toBe(false);
            expect(cell($grid, 1, 'UnitPrice').text()).toBe('1,000,000');
            expect($grid.igGrid('findRecordByKey', 1).UnitPrice).toBe(1000000);
            expect(layoutOf($grid, $grid.igGrid('rowById', 1))).toEqual(layout.cells);
        });

        it.each(multiRowLayouts)('edits the cell startEdit names in the $name layout in cell edit mode, and updates the record with endEdit', async (layout) => {
            const $grid = await multiRowGrid(layout, { editMode: 'cell' });

            $grid.igGridUpdating('startEdit', 1, 'UnitPrice');
            await refocused();

            expect($grid.igGridUpdating('isEditing')).toBe(true);
            expect(editingCells($grid)).toHaveLength(1);
            expect(editingCells($grid)[0]).toBe(cell($grid, 1, 'UnitPrice')[0]);
            expectEditorsOverCells($grid, $grid.igGrid('rowById', 1));

            await replaceText($grid, 'UnitPrice', '1000000');
            $grid.igGridUpdating('endEdit', true, true);

            expect($grid.igGridUpdating('isEditing')).toBe(false);
            expect(cell($grid, 1, 'UnitPrice').text()).toBe('1,000,000');
            expect($grid.igGrid('findRecordByKey', 1).UnitPrice).toBe(1000000);
        });
    });

    describe('adding a record', () => {
        it.each(['row', 'cell'].flatMap((editMode) => multiRowLayouts.map((layout) => ({ editMode, layout }))))(
            'edits every editable cell of the row for adding records in the $layout.name layout in $editMode edit mode, and adds the record with endEdit',
            async ({ editMode, layout }) => {
                const $grid = await multiRowGrid(layout, { editMode });

                $grid.igGridUpdating('startAddRowEdit');
                await refocused();

                expect($grid.igGridUpdating('isEditing')).toBe(true);
                expect(newRows($grid).filter(':visible')).toHaveLength(layout.rows);
                expect(editedKeys($grid, newRows($grid))).toEqual(editableKeys(layout));
                expect(editingCells($grid)).toHaveLength(editableKeys(layout).length);
                expectEditorsOverCells($grid, newRows($grid));

                await replaceText($grid, 'UnitPrice', '1000000');
                $grid.igGridUpdating('endEdit', true, true);

                expect($grid.igGridUpdating('isEditing')).toBe(false);
                expect(newRows($grid).filter(':visible')).toHaveLength(0);
                expect(renderedRecordIds($grid)).toEqual(['1', '2', '3', '4', '5', '6']);
                expect(cell($grid, 6, 'UnitPrice').text()).toBe('1,000,000');
                expect($grid.igGrid('findRecordByKey', 6).UnitPrice).toBe(1000000);
                expect(layoutOf($grid, $grid.igGrid('rowById', 6))).toEqual(layout.cells);
            },
        );
    });

    // The two rows layout: ProductDescription has navigationIndex 0, DateAdded 1.
    describe('keyboard navigation', () => {
        it('moves the focus from the editor of navigationIndex 0 to that of 1 on Tab in the row for adding records, and adds the record on Enter', async () => {
            const $grid = await multiRowGrid(multiRowLayouts[0], { editMode: 'row' });

            $grid.igGridUpdating('startAddRowEdit');
            await refocused();
            expect(focusedEditor($grid)).toBe('ProductDescription of the new record');

            await press('{Tab}');
            expect(focusedEditor($grid)).toBe('DateAdded of the new record');

            const added = waitForEvent($grid, updatingEvent('rowAdded'));
            await press('{Enter}');
            await added;
            expect(renderedRecordIds($grid)).toEqual(['1', '2', '3', '4', '5', '6']);
            expect($grid.igGrid('rowById', 6)).toHaveLength(2);
        });

        it.each([
            { editMode: 'row', showDoneCancelButtons: false },
            { editMode: 'cell' },
        ])('moves the focus by navigationIndex on Tab and Shift+Tab, and to the same column of the record below on Enter, in $editMode edit mode', async (updating) => {
            const $grid = await multiRowGrid(multiRowLayouts[0], updating);

            $grid.igGridUpdating('startEdit', 1, 'ProductDescription');
            await refocused();
            expect(focusedEditor($grid)).toBe('ProductDescription of 1');

            await press('{Tab}');
            expect(focusedEditor($grid)).toBe('DateAdded of 1');

            await press('{Enter}');
            expect(focusedEditor($grid)).toBe('DateAdded of 2');

            await press('{Shift>}{Tab}{/Shift}');
            expect(focusedEditor($grid)).toBe('ProductDescription of 2');
            expect($grid.igGridUpdating('isEditing')).toBe(true);
        });
    });

    describe('changing the primary key in cell edit mode', () => {
        // Bug 229046: changing the primary key in its cell broke the record.
        it('gives every row of the record the primary key typed into its cell', async () => {
            const $grid = await multiRowGrid(multiRowLayouts[0], { editMode: 'cell', columnSettings: [] });
            $grid.igGridUpdating('startEdit', 2, 'ProductID');
            await refocused();
            await replaceText($grid, 'ProductID', '40');

            $grid.igGridUpdating('endEdit', true, true);

            expect(renderedRecordIds($grid)).toEqual(['1', '40', '3', '4', '5']);
            expect($grid.igGrid('rowById', 2)).toHaveLength(0);
            const $rows = $grid.igGrid('rowById', 40);
            expect($rows).toHaveLength(2);
            expect(shownValues($grid, $rows)).toEqual({
                ProductID: '40', UnitsInStock: '602', ProductDescription: 'eliyoqfqfei', UnitPrice: '140.29', DateAdded: '2/21/2000', InStock: 'true',
            });
            expect($grid.igGrid('findRecordByKey', 40)).toMatchObject({ ProductID: 40, UnitsInStock: 602 });
        });

        // Bug 229046: Tab from a changed primary key did not move on to the next cell.
        it('moves editing on to the next cell of the record on Tab from its changed primary key', async () => {
            const $grid = await multiRowGrid(multiRowLayouts[0], { editMode: 'cell', columnSettings: [] });
            $grid.igGridUpdating('startEdit', 2, 'ProductID');
            await refocused();
            await replaceText($grid, 'ProductID', '1000');

            await press('{Tab}');

            expect($grid.igGridUpdating('isEditing')).toBe(true);
            expect(focusedEditor($grid)).toBe('UnitsInStock of 1000');
            expect(editingCells($grid)).toHaveLength(1);
            expect(editingCells($grid)[0]).toBe(cell($grid, 1000, 'UnitsInStock')[0]);
            expect($grid.igGrid('rowById', 1000)).toHaveLength(2);
        });
    });

    describe('"Add new row"', () => {
        // Bug 229385: a click on "Add new row" of a multi-row layout did not start adding a record.
        it.each([
            { name: 'a grid with a height', rows: 2, focus: 'ProductDescription', create: () => multiRowGrid(multiRowLayouts[0], { editMode: 'row' }) },
            {
                name: 'a grid without a height',
                rows: 3,
                focus: 'company',
                create: () => createGrid({
                    autoGenerateColumns: false,
                    primaryKey: 'company',
                    columns: companyColumns(),
                    dataSource: companies(3),
                    features: [{ name: 'Updating' }],
                }),
            },
            {
                name: 'a grid with continuous virtualization',
                rows: 3,
                focus: 'company',
                create: () => createGrid({
                    autoGenerateColumns: false,
                    primaryKey: 'company',
                    columns: companyColumns(),
                    dataSource: companies(28),
                    autoCommit: true,
                    width: '800px',
                    height: '400px',
                    virtualization: true,
                    virtualizationMode: 'continuous',
                    features: [{ name: 'Updating' }],
                }),
            },
        ])('starts adding a record on a click on "Add new row" in $name', async ({ rows, focus, create }) => {
            const $grid = await create();

            await clickExactly(addRowButton($grid));

            expect($grid.igGridUpdating('isEditing')).toBe(true);
            expect(newRows($grid).filter(':visible')).toHaveLength(rows);
            expect(focusedEditor($grid)).toBe(`${focus} of the new record`);
        });
    });
});
