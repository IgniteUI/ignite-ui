// igGridUpdating destroyed on its own while the grid stays: the handlers it bound on the grid's
// container go, and the handlers others bound there stay.
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, loadIgnite } from '#harness';

const $ = await loadIgnite({ modules: ['igGridUpdating'] });

/** The event namespaces igGridUpdating binds its handlers on the grid's container with. */
const UPDATING_NAMESPACES = ['triggers', 'deletebutton', 'donecancel', 'updating'];

/** Three records with an ID and a Name column, and igGridUpdating with `updating` as its options. */
function grid(updating = {}) {
    return createGrid({
        autoGenerateColumns: false,
        primaryKey: 'ID',
        dataSource: [{ ID: 1, Name: 'Chai' }, { ID: 2, Name: 'Chang' }, { ID: 3, Name: 'Aniseed Syrup' }],
        columns: [
            { headerText: 'ID', key: 'ID', dataType: 'number' },
            { headerText: 'Name', key: 'Name', dataType: 'string' },
        ],
        features: [{ name: 'Updating', ...updating }],
    });
}

/** The jQuery handlers bound on the grid's container in igGridUpdating's namespaces, as `type.namespace`. */
function updatingHandlers($grid) {
    const events = $._data($grid.igGrid('container')[0], 'events') || {};
    return Object.values(events).flat()
        .filter(({ namespace }) => namespace.split('.').some((name) => UPDATING_NAMESPACES.includes(name)))
        .map(({ origType, type, namespace }) => `${origType || type}.${namespace}`);
}

describe('igGridUpdating destroy', () => {
    // IgniteUI/igniteui-jquery#218: destroy unbinds the handlers that start editing (namespace "triggers") from the grid's
    // container. Left behind, they kept the destroyed feature in memory, and F2 or Enter in a cell
    // threw in them.
    it.each([
        ['row', {}],
        ['cell', { editMode: 'cell' }],
    ])('leaves none of its handlers on the grid\'s container (editMode "%s")', async (_, updating) => {
        const $grid = await grid(updating);
        expect(updatingHandlers($grid).length, 'handlers before destroy').toBeGreaterThan(0);

        $grid.igGridUpdating('destroy');

        expect(updatingHandlers($grid), 'handlers after destroy').toEqual([]);
    });

    // IgniteUI/igniteui-jquery#218: destroy removed every click handler on the grid's container, also those of the
    // application.
    it('keeps a click handler the application bound on the grid\'s container', async () => {
        const $grid = await grid();
        const clicks = [];
        $grid.igGrid('container').on('click', () => clicks.push('application'));

        $grid.igGridUpdating('destroy');
        // A header cell, away from the cells igGridUpdating listened to.
        await clickExactly($grid.igGrid('headersTable').find('th').eq(1));

        expect(clicks).toEqual(['application']);
    });
});
