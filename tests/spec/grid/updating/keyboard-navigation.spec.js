// igGridUpdating's keyboard navigation while editing: Tab from the last editor of a row ends its edit
// (an edit, not an add), Tab scrolls the next editor into view with row virtualization, and does not
// scroll a grid that has no horizontal scrollbar.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite, press, recordEvents } from '#harness';
import { productColumns, products, productsGrid, releaseColumns, releases, statuses } from './data.js';
import { editingCells, keyOf, replaceText, startEdit, updatingEvent } from './updating.js';

const $ = await loadIgnite({
    modules: ['igGridUpdating', 'igGridSelection', 'igGridRowSelectors', 'igGridFiltering', 'igGridPaging', 'igCombo'],
});

/** The grid cell that holds the element with the focus. */
const focusedCell = () => $(document.activeElement).closest('td');

describe('igGridUpdating keyboard navigation', () => {
    // Bug 228101: rowAdding was undefined in editRowEnding and editRowEnded.
    it('ends the edit of a row on Tab from its last editor, with rowAdding false in editRowEnding and editRowEnded', async () => {
        const $grid = await productsGrid({ enableAddRow: false, enableDeleteRow: false, showDoneCancelButtons: false }, { autoCommit: true });
        const fired = recordEvents($grid, [updatingEvent('editRowEnding'), updatingEvent('editRowEnded')]);
        await startEdit($grid, 2, 'Price');
        await replaceText($grid, 'Price', '7');

        await press('{Tab}');

        expect(fired.map(({ type, ui }) => [type, ui.rowID, ui.rowAdding, ui.update])).toEqual([
            [updatingEvent('editRowEnding'), 2, false, true],
            [updatingEvent('editRowEnded'), 2, false, true],
        ]);
        expect($grid.igGrid('findRecordByKey', 2).Price).toBe(7);
        // Editing moved on to the next record.
        expect(editingCells($grid).closest('tr').attr('data-id')).toBe('3');
    });

    // Bug 227241: with row virtualization, Tab moved to an editor out of view.
    it('scrolls each editor into view on Tab with continuous virtualization', async () => {
        const combo = { editorType: 'combo', editorOptions: { dataSource: statuses(), valueKey: 'Status', textKey: 'Text', mode: 'dropdown' } };
        const $grid = await createGrid({
            width: '400px',
            height: '400px',
            autoGenerateColumns: false,
            autoCommit: true,
            primaryKey: 'ID',
            rowVirtualization: true,
            virtualizationMode: 'continuous',
            columns: releaseColumns(),
            dataSource: releases(),
            features: [
                { name: 'Updating', columnSettings: ['Status1', 'Status2', 'Status3'].map((columnKey) => ({ columnKey, ...combo })) },
                { name: 'Selection', multipleSelection: true },
                { name: 'RowSelectors', enableSelectAllForPaging: true, enableCheckBoxes: true, enableNumbering: true },
                { name: 'Filtering' },
                { name: 'Paging', pageSize: 6 },
            ],
        });
        // The rows scroll horizontally in the display container.
        const container = $(`#${$grid.attr('id')}_displayContainer`)[0];
        const view = () => {
            const left = container.getBoundingClientRect().left + container.clientLeft;
            return { left, right: left + container.clientWidth };
        };
        await startEdit($grid, 2, 'Name');

        for (const key of ['Name', 'Released', 'Number', 'Status1', 'Status2', 'Status3']) {
            expect(keyOf($grid, focusedCell()[0])).toBe(key);
            expect(focusedCell().closest('tr').attr('data-id')).toBe('2');
            await expect.poll(() => focusedCell()[0].getBoundingClientRect().left, `left edge of ${key}`).toBeGreaterThanOrEqual(view().left - 1);
            await expect.poll(() => focusedCell()[0].getBoundingClientRect().right, `right edge of ${key}`).toBeLessThanOrEqual(view().right + 1);

            await press('{Tab}');
        }
    });

    // Bug 230021: Tab scrolled a grid without a horizontal scrollbar horizontally.
    it('does not scroll a grid without a horizontal scrollbar on Tab', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            primaryKey: 'ID',
            // No widths: the columns share the width of the grid.
            columns: [...productColumns().map(({ width, ...column }) => column), { headerText: 'In Stock', key: 'InStock', dataType: 'bool' }],
            dataSource: products().map((record) => ({ ...record, InStock: record.ID % 2 === 1 })),
            renderCheckboxes: true,
            autoCommit: true,
            width: '800px',
            height: '200px',
            features: [{ name: 'Updating', editMode: 'cell' }],
        });
        const $scroll = $grid.igGrid('scrollContainer');
        // The last column reaches under the vertical scrollbar, so the rows could still scroll by its width.
        expect($(`#${$grid.attr('id')}_hscroller`).is(':visible'), 'horizontal scrollbar').toBe(false);
        expect($scroll[0].scrollWidth).toBeGreaterThan($scroll[0].clientWidth);
        await startEdit($grid, 1, 'Price');

        await press('{Tab}');

        expect(keyOf($grid, editingCells($grid)[0])).toBe('InStock');
        expect($scroll.scrollLeft()).toBe(0);
    });
});
