// Columns of dataType "time": the formats igGrid shows them in, dateDisplayType, and editing them with
// igGridUpdating: setCellValue, the spin buttons of the time picker (which spin the part of the time
// the caret is in) and the times in its drop-down.
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, loadIgnite, press } from '#harness';
import { cell, editorInput, editorOf, endEditWith, startEdit } from './updating.js';

await loadIgnite({ modules: ['igGridUpdating'] });

/** Five products added at different times; 4 was added at 1:07 at night and 5 at 13:17. */
function timedProducts() {
    return [
        { ID: 1, Description: 'Laptop', Added: new Date(2004, 1, 15, 12, 1) },
        { ID: 2, Description: 'Hamburger', Added: new Date(2005, 2, 15, 12, 1) },
        { ID: 3, Description: 'Beer', Added: new Date(2006, 3, 15, 12, 5) },
        { ID: 4, Description: 'Mouse', Added: new Date(2010, 1, 15, 1, 7) },
        { ID: 5, Description: 'BMW 323 CI', Added: new Date(2010, 7, 15, 13, 17) },
    ];
}

/** A grid of `timedProducts()` whose Added column shows the time as "HH:mm", edited a cell at a time. */
function timesGrid(updating = {}) {
    return createGrid({
        autoGenerateColumns: false,
        autoCommit: true,
        primaryKey: 'ID',
        width: '600px',
        columns: [
            { headerText: 'ID', key: 'ID', dataType: 'number', width: '100px' },
            { headerText: 'Description', key: 'Description', dataType: 'string', width: '200px' },
            { headerText: 'Added', key: 'Added', dataType: 'time', width: '170px', format: 'HH:mm' },
        ],
        dataSource: timedProducts(),
        features: [{ name: 'Updating', editMode: 'cell', enableAddRow: false, enableDeleteRow: false, ...updating }],
    });
}

/** The time of a Date as "HH:mm". */
const hhmm = (date) => `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

describe('time columns', () => {
    it.each([
        ['time', '1:07 AM', '1:17 PM'],
        ['HH:mm', '01:07', '13:17'],
        ['H:mm', '1:07', '13:17'],
        ['H:m', '1:7', '13:17'],
        ['hh:mm', '01:07', '01:17'],
        ['h:mm', '1:07', '1:17'],
        ['h:m', '1:7', '1:17'],
        ['h:m tt', '1:7 AM', '1:17 PM'],
    ])('shows the times in the format "%s"', async (format, night, afternoon) => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            primaryKey: 'ID',
            columns: [
                { headerText: 'ID', key: 'ID', dataType: 'number', width: '100px' },
                { headerText: 'Added', key: 'Added', dataType: 'time', width: '170px', format },
            ],
            dataSource: timedProducts(),
        });

        expect(cell($grid, 4, 'Added').text()).toBe(night);
        expect(cell($grid, 5, 'Added').text()).toBe(afternoon);
    });

    // The hours of the local time and of UTC differ on the test machine only if its time zone is not
    // UTC (CI's is), so the time is a Date whose local hours are 12 and whose UTC hours are 10.
    it.each([
        [undefined, '12:'],
        ['local', '12:'],
        ['utc', '10:'],
    ])('shows the time in the time zone dateDisplayType %s says', async (dateDisplayType, hours) => {
        const added = new Date(2020, 5, 15, 12, 30);
        added.getHours = () => 12;
        added.getUTCHours = () => 10;
        const $grid = await createGrid({
            autoGenerateColumns: false,
            primaryKey: 'ID',
            columns: [
                { headerText: 'ID', key: 'ID', dataType: 'number', width: '100px' },
                { headerText: 'Added', key: 'Added', dataType: 'time', width: '170px', format: 'time', dateDisplayType },
            ],
            dataSource: [{ ID: 1, Added: added }],
        });

        expect(cell($grid, 1, 'Added').text().startsWith(hours)).toBe(true);
    });

    describe('edited', () => {
        it('shows a time set with setCellValue in the column\'s format', async () => {
            const $grid = await timesGrid();

            $grid.igGridUpdating('setCellValue', 2, 'Added', '01:03');

            expect(cell($grid, 2, 'Added').text()).toBe('01:03');
        });

        it.each([
            ['the minutes', '{End}', 'down', 3, '12:04'],
            ['the hours', '{Home}', 'up', 5, '14:17'],
        ])('spins %s with the spin buttons when the caret is in them', async (_, caret, button, id, expected) => {
            const $grid = await timesGrid();
            await startEdit($grid, id, 'Added');
            const $spinButtons = cell($grid, id, 'Added').find('.ui-igedit-spinupperimage, .ui-igedit-spinlowerimage');
            expect($spinButtons).toHaveLength(2);
            await press(caret);

            await clickExactly($spinButtons.filter(button === 'up' ? '.ui-igedit-spinupperimage' : '.ui-igedit-spinlowerimage'));

            expect(editorInput($grid, 'Added').val()).toBe(expected);

            const ui = await endEditWith($grid, '{Enter}');

            expect(ui).toMatchObject({ rowID: id, columnKey: 'Added', update: true });
            expect(cell($grid, id, 'Added').text()).toBe(expected);
            expect(hhmm($grid.data('igGrid').getCellValue(id, 'Added'))).toBe(expected);
        });

        it('sets the time clicked in the drop-down of the time picker', async () => {
            const $grid = await timesGrid({ columnSettings: [{ columnKey: 'Added', editorOptions: { buttonType: 'dropdown' } }] });
            await startEdit($grid, 3, 'Added');
            const $editor = editorOf($grid, 'Added');

            await clickExactly(cell($grid, 3, 'Added').find('.ui-igedit-dropdown-button'));
            await expect.poll(() => $editor.igTimePicker('dropDownVisible')).toBe(true);
            const $items = $editor.igTimePicker('dropDownContainer').find('.ui-igedit-listitem');
            expect($items.slice(0, 3).map((_, item) => item.textContent).get()).toEqual(['00:00', '00:30', '01:00']);

            await clickExactly($items.eq(2));

            expect(editorInput($grid, 'Added').val()).toBe('01:00');

            await endEditWith($grid, '{Enter}');

            expect(cell($grid, 3, 'Added').text()).toBe('01:00');
            expect(hhmm($grid.data('igGrid').getCellValue(3, 'Added'))).toBe('01:00');
        });
    });
});
