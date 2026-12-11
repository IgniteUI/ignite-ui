// igGridMultiColumnHeaders combined with igGridColumnMoving and igGridHiding.
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, loadIgnite, rowTexts } from '#harness';
import { columnHeader, headerRows, shownColumnKeys, shownGroupKeys } from './headers.js';

await loadIgnite({ modules: ['igGridMultiColumnHeaders', 'igGridColumnMoving', 'igGridHiding'] });

/** Calls a method that takes a callback as its last argument and resolves when it calls back. */
function callWithCallback($grid, widget, method, ...args) {
    return new Promise((resolve) => {
        $grid[widget](method, ...args, () => resolve());
    });
}

describe('igGridMultiColumnHeaders with other features', () => {
    // Bug 265476
    it.each([
        ['by rendering the grid again', false],
        ['in the DOM', true],
    ])('shows a hidden column in its place after its group was moved %s', async (_, inDom) => {
        const $grid = await createGrid({
            dataSource: [{ Q1: 'a', Q2: '1', Q3: '2', Q4: 'b' }],
            autoGenerateColumns: false,
            columns: [
                { headerText: 'QUESTION I', key: 'Group1', group: [{ headerText: 'A', key: 'Q1' }, { headerText: 'B', key: 'Q4' }] },
                { headerText: 'QUESTION II', key: 'Group2', group: [{ headerText: '1', key: 'Q2', hidden: true }, { headerText: '2', key: 'Q3' }] },
            ],
            features: [{ name: 'MultiColumnHeaders' }, { name: 'Hiding' }, { name: 'ColumnMoving' }],
        });

        await callWithCallback($grid, 'igGridColumnMoving', 'moveColumn', 'Group2', 'Group1', false, inDom);

        expect(shownGroupKeys($grid, 1)).toEqual(['Group2', 'Group1']);
        expect(shownColumnKeys($grid)).toEqual(['Q3', 'Q1', 'Q4']);

        await callWithCallback($grid, 'igGridHiding', 'showColumn', 'Q2');

        expect(shownColumnKeys($grid)).toEqual(['Q2', 'Q3', 'Q1', 'Q4']);
        const $columnHeaders = headerRows($grid).filter('[data-mch-level=0]').children('th');
        expect($columnHeaders.length).toBe(4);
        expect($columnHeaders[0]).toBe(columnHeader($grid, 'Q2')[0]);
        expect(rowTexts(dataRows($grid).first())).toEqual(['1', '2', 'a', 'b']);
    });
});
