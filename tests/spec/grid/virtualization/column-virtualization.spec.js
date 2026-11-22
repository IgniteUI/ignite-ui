// Column virtualization in igGrid, which fixed virtualization turns on when the columns are wider than
// the grid: setups it refuses, aria-readonly on the cells it renders when it scrolls horizontally,
// and the horizontal scrollbar with hidden columns.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite, waitForEvent } from '#harness';
import { contacts } from './data.js';

const $ = await loadIgnite({ modules: ['igGridUpdating', 'igGridMultiColumnHeaders'] });

/** The horizontal scrollbar of a grid with column virtualization. */
function horizontalScrollbar($grid) {
    return document.getElementById(`${$grid.attr('id')}_horizontalScrollContainer`);
}

/** Moves the horizontal scrollbar to `left` (px), as dragging its thumb does, and waits until the grid has rendered the columns there. */
async function moveHorizontalScrollbar($grid, left) {
    const rendered = waitForEvent($grid, 'iggridvirtualhorizontalscroll');
    horizontalScrollbar($grid).scrollLeft = left;
    await rendered;
}

/** The key of the column of each cell of the first rendered row. */
function renderedColumns($grid) {
    const prefix = `${$grid.attr('id')}_`;
    return $grid.children('tbody').children('tr').first().children('td').map((_, td) => td.getAttribute('aria-describedby').slice(prefix.length)).get();
}

describe('igGrid with column virtualization', () => {
    describe('setups it refuses', () => {
        it.each([
            ['columnVirtualization', { columnVirtualization: true }],
            ['virtualization', { virtualization: true }],
        ])('refuses multi-column headers with %s and fixed virtualization', async (_, virtualization) => {
            await expect(createGrid({
                dataSource: contacts(100),
                primaryKey: 'ID',
                width: '500px',
                height: '330px',
                autoGenerateColumns: false,
                columns: [
                    { headerText: 'ID', key: 'ID', dataType: 'number', width: '400px' },
                    {
                        headerText: 'Contact Data', key: 'ContactData', group: [
                            { headerText: 'Field1', key: 'Field1', dataType: 'string', width: '400px' },
                            { headerText: 'Field2', key: 'Field2', dataType: 'string', width: '400px' },
                            { headerText: 'Field3', key: 'Field3', dataType: 'string', width: '400px' },
                            { headerText: 'Field4', key: 'Field4', dataType: 'string', width: '400px' },
                        ],
                    },
                ],
                features: [{ name: 'MultiColumnHeaders' }],
                ...virtualization,
            })).rejects.toThrow('Multi-column headers require a different configuration. columnVirtualization should be disabled.');
        });

        it('refuses a grid width in percent', async () => {
            await expect(createGrid({
                dataSource: contacts(100),
                width: '100%',
                height: '400px',
                columnVirtualization: true,
                autoGenerateColumns: false,
                columns: [
                    { headerText: 'ID', key: 'ID', dataType: 'number' },
                    { headerText: 'Name', key: 'Name', dataType: 'string' },
                    { headerText: 'Field1', key: 'Field1', dataType: 'string' },
                ],
            })).rejects.toThrow('Column virtualization requires a different grid width configuration. The column width should be set as a number in pixels.');
        });
    });

    // Task 203287: aria-readonly of the cells rendered when the grid scrolls horizontally.
    it('marks the cells of a read-only column with aria-readonly in the columns rendered on scrolling (igGridUpdating)', async () => {
        const $grid = await createGrid({
            dataSource: contacts(500),
            primaryKey: 'ID',
            width: '400px',
            autoCommit: true,
            height: '600px',
            defaultColumnWidth: 100,
            virtualization: true,
            autoGenerateColumns: false,
            columns: [
                { headerText: 'ID', key: 'ID', dataType: 'number' },
                { headerText: 'Name', key: 'Name', dataType: 'string' },
                { headerText: 'Field1', key: 'Field1', dataType: 'string' },
                { headerText: 'Field2', key: 'Field2', dataType: 'string' },
                { headerText: 'Field3', key: 'Field3', dataType: 'string' },
            ],
            features: [{ name: 'Updating', editMode: 'cell', columnSettings: [{ columnKey: 'Name', readOnly: true }] }],
        });
        /** `<column> <aria-readonly>` for each cell of the rendered rows, row by row. */
        const readOnly = () => $grid.children('tbody').children('tr').map((_, tr) => [$(tr).children('td').map((__, td) => (
            `${td.getAttribute('aria-describedby').slice($grid.attr('id').length + 1)} ${td.getAttribute('aria-readonly')}`
        )).get()]).get();
        const expected = (columns, rows) => Array(rows).fill(columns.map((key) => `${key} ${key === 'Name'}`));
        expect(renderedColumns($grid)).toEqual(['ID', 'Name', 'Field1', 'Field2']);
        const rows = readOnly().length;
        expect(rows).toBeGreaterThan(5);
        expect(readOnly()).toEqual(expected(['ID', 'Name', 'Field1', 'Field2'], rows));

        // The old test's 20px: one column further.
        await moveHorizontalScrollbar($grid, 20);

        expect(renderedColumns($grid)).toEqual(['Name', 'Field1', 'Field2', 'Field3']);
        expect(readOnly()).toEqual(expected(['Name', 'Field1', 'Field2', 'Field3'], rows));
    });

    // Bug 226496: with hidden columns the horizontal scrollbar was not shown.
    it('shows a horizontal scrollbar for the shown columns when some are hidden', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            renderCheckboxes: true,
            width: '400px',
            height: '500px',
            virtualization: true,
            virtualizationMode: 'fixed',
            avgRowHeight: '30px',
            columns: [
                { headerText: 'ID', key: 'ID', dataType: 'number', width: '200px' },
                { headerText: 'Name', key: 'Name', dataType: 'string', width: '200px', hidden: true },
                { headerText: 'Field1', key: 'Field1', dataType: 'string', width: '200px' },
                { headerText: 'In Stock', key: 'InStock', dataType: 'bool', width: '200px', hidden: true },
                { headerText: 'Field2', key: 'Field2', dataType: 'string', width: '200px' },
                { headerText: 'Field3', key: 'Field3', dataType: 'string', width: '200px' },
            ],
            dataSource: contacts(500),
        });
        const scrollbar = horizontalScrollbar($grid);
        expect(renderedColumns($grid)).toEqual(['ID', 'Field1']);

        expect($(scrollbar).is(':visible'), 'horizontal scrollbar shown').toBe(true);
        // Four columns of 200px are shown.
        expect(scrollbar.scrollWidth).toBe(800);

        await moveHorizontalScrollbar($grid, scrollbar.scrollWidth);

        expect(renderedColumns($grid)).toEqual(['Field2', 'Field3']);
    });
});
