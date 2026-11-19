// igGridCellMerging with mergeType 'physical': the first cell of a group spans the group and the
// other cells are hidden.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { productColumns, products } from './data.js';
import { columnCells, physicalGroup, physicalMerging, unmerged } from './merging.js';

await loadIgnite({ modules: ['igGridCellMerging'] });

/** The 20 products, every column merged physically. */
function physicalGrid({ cellMerging = {}, ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        width: '600px',
        primaryKey: 'ProductID',
        columns: productColumns(),
        dataSource: products(),
        features: [{ name: 'CellMerging', mergeOn: 'always', mergeType: 'physical', ...cellMerging }],
        ...options,
    });
}

describe('igGridCellMerging physical merging', () => {
    it('spans the first cell of a group over the group and hides the others', async () => {
        const $grid = await physicalGrid();

        // $ 1000, $ 10, $ 1000 × 9, $ 10, $ 500, $ 1000 × 7.
        expect(physicalMerging(columnCells($grid, 'UnitPrice'))).toEqual([
            ...unmerged(2), ...physicalGroup(9), ...unmerged(2), ...physicalGroup(7),
        ]);
    });

    // Bug 253293: cells were merged although cellsMerging was cancelled.
    it('does not merge the pair of cells whose cellsMerging event is cancelled', async () => {
        const $grid = await physicalGrid({
            cellMerging: {
                mergeRows: true,
                cellsMerging(event, ui) {
                    if (ui.record.ProductID === 4 || ui.record.ProductID === 17) {
                        return false;
                    }
                },
            },
        });

        // Products 3–11 cost $ 1000. Cancelling the pair (3, 4) leaves product 3 on its own, and the
        // group starts at the next pair, (4, 5). Products 14–20 merge from the pair (14, 15) on; no
        // event asks about product 17 inside that group, so it stays whole.
        expect(physicalMerging(columnCells($grid, 'UnitPrice'))).toEqual([
            ...unmerged(3), ...physicalGroup(8), ...unmerged(2), ...physicalGroup(7),
        ]);
    });

    it('merges time cells by the time they show, not by their value', async () => {
        // Three distinct times to the minute; within each, the dates and seconds all differ.
        const times = products().map(({ ProductID }, index) => {
            const [hours, minutes] = index < 2 ? [0, index] : index < 5 ? [1, 5] : [12, 7];
            return { ProductID, DateAdded: new Date(2010 - index, index % 12, 5, hours, minutes, 59 - index) };
        });
        const $grid = await physicalGrid({
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '100px' },
                { headerText: 'Date Added', key: 'DateAdded', dataType: 'time', width: '150px' },
            ],
            dataSource: times,
        });

        // 12:00 AM, 12:01 AM, 1:05 AM × 3, 12:07 PM × 15.
        expect(physicalMerging(columnCells($grid, 'DateAdded'))).toEqual([
            ...unmerged(2), ...physicalGroup(3), ...physicalGroup(15),
        ]);
    });
});
