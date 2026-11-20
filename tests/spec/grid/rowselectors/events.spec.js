// igGridRowSelectors events: rowSelectorClicked for a click on a row selector cell, and
// checkBoxStateChanging and checkBoxStateChanged for a click on a row's checkbox or the header
// checkbox, with their arguments.
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, loadIgnite } from '#harness';
import { productColumns, products } from './data.js';
import { checkState, checkboxOf, clickCheckbox, clickHeaderCheckbox, clickRowSelector, headerCheckbox, selectionState } from './row-selectors.js';

const $ = await loadIgnite({ modules: ['igGridRowSelectors', 'igGridSelection', 'igGridPaging'] });

const CLICKED = 'iggridrowselectorsrowselectorclicked';
const CHANGING = 'iggridrowselectorscheckboxstatechanging';
const CHANGED = 'iggridrowselectorscheckboxstatechanged';

/** The 60 products on pages of 25, with numbered row selectors, checkboxes and multiple selection. */
function eventsGrid() {
    return createGrid({
        autoGenerateColumns: false,
        primaryKey: 'ProductID',
        width: '600px',
        height: '400px',
        defaultColumnWidth: '90px',
        columns: productColumns(),
        dataSource: products(60),
        features: [
            { name: 'Paging', type: 'local', pageSize: 25 },
            { name: 'RowSelectors', enableCheckBoxes: true, enableRowNumbering: true, rowSelectorColumnWidth: 60, rowNumberingSeed: 5 },
            { name: 'Selection', multipleSelection: true, mode: 'cell', persist: true },
        ],
    });
}

const KEYS = ['row', 'rowIndex', 'rowKey', 'rowSelector', 'isHeader', 'currentState', 'newState', 'state'];

/** An element of the grid's body as `tr 3` (the row of record 3) or `th.ui-iggrid-rowselector-class in tr 3`. */
function label(element) {
    const $element = $(element);
    const id = $element.closest('tr').attr('data-id');
    return $element.is('tr') ? `tr ${id}` : `${element.tagName.toLowerCase()}.${element.classList[0]} in tr ${id}`;
}

/**
 * Records the row selectors' events with a copy of their arguments taken when each fires, with the
 * elements in jQuery objects as labels (see `label`): the widget changes the object it passes to
 * checkBoxStateChanging before it passes it on to checkBoxStateChanged.
 */
function recordArgs($grid) {
    const fired = [];
    $grid.on([CLICKED, CHANGING, CHANGED].join(' '), (event, ui) => {
        const args = Object.fromEntries(KEYS.filter((key) => key in ui)
            .map((key) => [key, ui[key]?.jquery ? ui[key].get().map(label) : ui[key]]));
        fired.push({ type: event.type, args, owner: ui.owner });
    });
    return fired;
}

describe('igGridRowSelectors events', () => {
    it('fires rowSelectorClicked with the row and its row selector when a row selector cell is clicked', async () => {
        const $grid = await eventsGrid();
        const fired = recordArgs($grid);
        const $row = dataRows($grid).eq(1);

        await clickRowSelector($row);

        expect(fired.map(({ type }) => type)).toEqual([CLICKED]);
        expect(fired[0].args).toEqual({
            row: ['tr 2'],
            rowIndex: 1,
            rowKey: '2',
            rowSelector: ['th.ui-iggrid-rowselector-class in tr 2'],
        });
        expect(fired[0].owner).toBe($grid.data('igGridRowSelectors'));
        // A click on the row selector selects the row, and checks its checkbox.
        expect(selectionState($row)).toBe('selected');
    });

    it('fires checkBoxStateChanging and checkBoxStateChanged, and not rowSelectorClicked, when a row checkbox is clicked', async () => {
        const $grid = await eventsGrid();
        const $row = dataRows($grid).eq(2);
        await clickRowSelector($row);
        const fired = recordArgs($grid);

        await clickCheckbox($row);

        expect(fired.map(({ type }) => type)).toEqual([CHANGING, CHANGED]);
        const row = { row: ['tr 3'], rowIndex: 2, rowKey: '3', rowSelector: ['th.ui-iggrid-rowselector-class in tr 3'], isHeader: false };
        expect(fired[0].args).toEqual({ ...row, currentState: 'on', newState: 'off' });
        expect(fired[1].args).toEqual({ ...row, state: 'off' });
        expect(checkState(checkboxOf($row))).toBe('off');
    });

    it('fires checkBoxStateChanging and checkBoxStateChanged without a row when the header checkbox is clicked', async () => {
        const $grid = await eventsGrid();
        const fired = recordArgs($grid);

        await clickHeaderCheckbox($grid);

        // No row, row index or row selector: only what tells the header checkbox apart.
        expect(fired.map(({ type }) => type)).toEqual([CHANGING, CHANGED]);
        expect(fired[0].args).toEqual({ isHeader: true, currentState: 'off', newState: 'on' });
        expect(fired[1].args).toEqual({ isHeader: true, state: 'on' });
        expect(checkState(headerCheckbox($grid))).toBe('on');
    });
});
