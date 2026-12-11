// igGridCellMerging with physical merging in a grid that renders only some of its rows or columns:
// it merges the rendered cells, and merges again when other rows or columns are rendered.
//
// The grids show `manyProducts()`: product N is row N, and products 63–201 (LONG_RUN) all cost
// $ 1000, a group longer than the rows rendered at a time.
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, loadIgnite, renderedRecordIds, waitForEvent } from '#harness';
import { LONG_RUN, manyProducts, productColumns } from './data.js';
import { columnCells, physicalGroup, physicalMerging, spanningCells, unmerged } from './merging.js';

const $ = await loadIgnite({ modules: ['igGridCellMerging'] });

function virtualGrid(options) {
    return createGrid({
        autoGenerateColumns: false,
        width: '600px',
        height: '400px',
        primaryKey: 'ProductID',
        columns: productColumns(),
        dataSource: manyProducts(),
        features: [{ name: 'CellMerging', mergeOn: 'always', mergeType: 'physical' }],
        ...options,
    });
}

const unitPrices = ($grid) => physicalMerging(columnCells($grid, 'UnitPrice'));

/** Scrolls so that product `id` is the first rendered row, and waits until the rows are rendered. */
async function scrollToProduct($grid, id) {
    const rendered = waitForEvent($grid, 'iggridvirtualrecordsrender');
    $grid.igGrid('virtualScrollTo', id);
    await rendered;
    expect(renderedRecordIds($grid)[0]).toBe(String(id));
}

/** Scrolls the columns `left` pixels to the right, and waits until they are rendered. */
async function scrollColumns($grid, left) {
    const rendered = waitForEvent($grid, 'iggridvirtualhorizontalscroll');
    $(`#${$grid.attr('id')}_horizontalScrollContainer`).scrollLeft(left);
    await rendered;
}

/** The keys of the columns whose headers are rendered. */
function renderedColumns($grid) {
    const id = $grid.attr('id');
    return $(`#${id}_headers thead tr[data-header-row] th`).map((_, th) => th.id.slice(id.length + 1)).get();
}

// A group that goes on past the last rendered row gets a rowspan one larger than the rows rendered:
// the grid looks one record ahead to find where the group ends. Browsers end a rowspan at the last
// row there is.

describe('igGridCellMerging with continuous row virtualization', () => {
    const continuousGrid = () => virtualGrid({ rowVirtualization: true, virtualizationMode: 'continuous' });

    it('merges the rows it renders first', async () => {
        const $grid = await continuousGrid();

        // $ 1000, $ 10, $ 1000 × 9, $ 10.
        expect(unitPrices($grid).slice(0, 12)).toEqual([...unmerged(2), ...physicalGroup(9), '-']);
        expect(spanningCells(dataRows($grid).eq(2))).toHaveLength(1);
    });

    it('merges the rows it renders after a scroll', async () => {
        const $grid = await continuousGrid();

        await scrollToProduct($grid, 212);

        // $ 10, $ 500, $ 1000 × 8, $ 10.
        expect(unitPrices($grid).slice(0, 11)).toEqual([...unmerged(2), ...physicalGroup(8), '-']);
        expect(spanningCells(dataRows($grid).eq(2))).toHaveLength(1);
    });

    it('merges a group that spans several chunks of rows in each of them', async () => {
        const $grid = await continuousGrid();

        // The chunk where the group starts: product 62 costs $ 10, the group runs to the last row.
        await scrollToProduct($grid, 46);
        const start = renderedRecordIds($grid).indexOf(String(LONG_RUN.first));
        const rest = dataRows($grid).length - start;
        expect(start).toBeGreaterThan(0);
        expect(unitPrices($grid).slice(start - 1)).toEqual(['-', ...physicalGroup(rest, { rowspan: rest + 1 })]);
        expect(spanningCells(dataRows($grid).eq(start))).toHaveLength(1);

        // A chunk in the middle of the group: it fills every row.
        await scrollToProduct($grid, 91);
        const rows = dataRows($grid).length;
        expect(unitPrices($grid)).toEqual(physicalGroup(rows, { rowspan: rows + 1 }));
        expect(spanningCells(dataRows($grid).first())).toHaveLength(1);

        // The chunk where the group ends: products 181–201, then 202 costs $ 10.
        await scrollToProduct($grid, 181);
        expect(unitPrices($grid).slice(0, 22)).toEqual([...physicalGroup(LONG_RUN.last - 180), '-']);
        expect(spanningCells(dataRows($grid).first())).toHaveLength(1);
    });
});

describe('igGridCellMerging with fixed row virtualization', () => {
    const fixedGrid = () => virtualGrid({ rowVirtualization: true, virtualizationMode: 'fixed' });

    it('merges the rows it renders first', async () => {
        const $grid = await fixedGrid();

        // Products 1–14: $ 1000, $ 10, $ 1000 × 9, $ 10, $ 500, then the first of a group of $ 1000.
        expect(dataRows($grid)).toHaveLength(14);
        expect(unitPrices($grid)).toEqual([
            ...unmerged(2), ...physicalGroup(9), ...unmerged(2), ...physicalGroup(1, { rowspan: 2 }),
        ]);
    });

    it('merges the reused rows again after a scroll', async () => {
        const $grid = await fixedGrid();

        // The grid renders the new records into the same rows: the merging of the records it showed
        // before (a group in rows 3–11) must not stay.
        await scrollToProduct($grid, 9);

        // Products 9–22: $ 1000 × 3, $ 10, $ 500, $ 1000 × 8, $ 10.
        expect(unitPrices($grid)).toEqual([...physicalGroup(3), ...unmerged(2), ...physicalGroup(8), '-']);
        expect(spanningCells(dataRows($grid).first())).toHaveLength(1);
    });
});

describe('igGridCellMerging with fixed row and column virtualization', () => {
    it('merges the columns it renders after a horizontal scroll', async () => {
        const $grid = await virtualGrid({
            width: '550px',
            // The horizontal scrollbar takes room from the rows: leave the rows the room they have
            // in the grids above, so that 14 are rendered here too.
            height: `${400 + $.ig.util.getScrollHeight()}px`,
            virtualization: true,
            virtualizationMode: 'fixed',
            columns: productColumns({ all: true }),
        });
        const initialUnitPrices = [...unmerged(2), ...physicalGroup(9), ...unmerged(2), ...physicalGroup(1, { rowspan: 2 })];
        expect(renderedColumns($grid)).toEqual(['ProductID', 'UnitsInStock', 'ProductDescription', 'UnitPrice']);
        expect(unitPrices($grid)).toEqual(initialUnitPrices);
        expect(spanningCells(dataRows($grid).eq(2))).toHaveLength(1);

        await scrollColumns($grid, 200);

        expect(renderedColumns($grid)).toEqual(['ProductDescription', 'UnitPrice', 'Country', 'Brand']);
        expect(spanningCells(dataRows($grid).first())).toHaveLength(0);
        expect(unitPrices($grid)).toEqual(initialUnitPrices);
        // England, USA, Germany × 2, England, Poland, Ukraine, France, Greece, Portugal, Russia × 3, Ukraine.
        expect(physicalMerging(columnCells($grid, 'Country'))).toEqual([
            ...unmerged(2), ...physicalGroup(2), ...unmerged(6), ...physicalGroup(3), '-',
        ]);
        // Six brands, Bavaria Tech × 3, five brands.
        expect(physicalMerging(columnCells($grid, 'Brand'))).toEqual([...unmerged(6), ...physicalGroup(3), ...unmerged(5)]);
    });
});
