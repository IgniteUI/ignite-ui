// The ARIA attributes of igTreeGrid: the treegrid role, each row's role and level, and the rows a
// parent row owns and whether it is expanded.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { employeeIdsInTreeOrder } from './data.js';
import { ariaOwnsOf, callRowMethod, employeesTreeGrid, row, rowElementIds, rows, tableOf } from './treegrid.js';

await loadIgnite({ modules: ['igTreeGrid'] });

/** The record ids of the rows a row's `aria-owns` names, found by their element ids. */
function ownedRecordIds($row) {
    return ariaOwnsOf($row).map((id) => document.getElementById(id)?.getAttribute('data-id'));
}

describe('igTreeGrid ARIA attributes', () => {
    it('has the treegrid role, and gives each row the row role, its level and the class of its level', async () => {
        const $grid = await employeesTreeGrid();

        expect(tableOf($grid).attr('role')).toBe('treegrid');
        expect(rows($grid).map((_, tr) => [[tr.getAttribute('data-id'), tr.getAttribute('role'), tr.getAttribute('aria-level')]]).get())
            .toEqual(employeeIdsInTreeOrder().map((id, index) => [
                String(id), 'row', String([0, 1, 2, 2, 2, 1, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 2, 2, 2, 3, 3, 4][index]),
            ]));
        rows($grid).each((_, tr) => {
            expect(tr.classList.contains(`ui-igtreegrid-rowlevel${tr.getAttribute('aria-level')}`), `class of row ${tr.getAttribute('data-id')}`)
                .toBe(true);
        });
    });

    it('lists the rows of the child records in aria-owns of a parent row, which aria-expanded shows expanded or collapsed', async () => {
        const $grid = await employeesTreeGrid();

        expect(ariaOwnsOf(row($grid, 0))).toEqual(rowElementIds($grid, [4, 5, 6, 7]));
        expect(ownedRecordIds(row($grid, 0)), 'rows aria-owns names').toEqual(['4', '5', '6', '7']);
        expect(ownedRecordIds(row($grid, 4))).toEqual(['8', '9', '10']);
        expect(ownedRecordIds(row($grid, 15))).toEqual(['16', '17', '18']);
        expect(ownedRecordIds(row($grid, 20))).toEqual(['21']);
        expect(row($grid, 0).attr('aria-expanded')).toBe('true');
        for (const leaf of [1, 8, 21]) {
            expect(row($grid, leaf).attr('aria-owns'), `aria-owns of row ${leaf}`).toBeUndefined();
            expect(row($grid, leaf).attr('aria-expanded'), `aria-expanded of row ${leaf}`).toBeUndefined();
        }

        await callRowMethod($grid, 'collapseRow', 0);

        expect(row($grid, 0).attr('aria-expanded')).toBe('false');
        expect(ownedRecordIds(row($grid, 0)), 'collapsed').toEqual(['4', '5', '6', '7']);
    });

    it('renders every record as a row with the row role with accessibilityRendering', async () => {
        const $grid = await employeesTreeGrid({ accessibilityRendering: true });

        expect(rows($grid).filter('[role="row"]').map((_, tr) => Number(tr.getAttribute('data-id'))).get()).toEqual(employeeIdsInTreeOrder());
    });
});
