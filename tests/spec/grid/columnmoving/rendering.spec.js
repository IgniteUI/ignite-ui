// igGridColumnMoving on a grid: which headers it makes movable, what it adds to them, the settings it
// refuses, and destroying the grid.
import { describe, expect, it } from 'vitest';
import { click, createGrid, dataRows, loadIgnite, mount, waitForEvent } from '#harness';
import { groupedProductColumns, PRODUCT_KEYS, productColumns, products } from './data.js';
import { headerCell, productsGrid } from './moving.js';

await loadIgnite({
    modules: ['igGridColumnMoving', 'igGridResizing', 'igGridHiding', 'igGridGroupBy', 'igGridMultiColumnHeaders', 'igGridSorting'],
});

/** Whether a header cell can be picked up and dragged. */
const isDraggable = ($th) => $th.hasClass('ui-draggable');

describe('igGridColumnMoving rendering', () => {
    it.each([
        { name: 'igGridResizing and igGridHiding', moving: {}, features: [{ name: 'Resizing' }, { name: 'Hiding' }] },
        { name: 'igGridGroupBy, in deferred mode', moving: { mode: 'deferred' }, features: [{ name: 'GroupBy' }] },
        {
            name: 'igGridMultiColumnHeaders', moving: {}, features: [{ name: 'MultiColumnHeaders' }],
            columns: groupedProductColumns, headers: ['X', 'Y'],
        },
    ])('renders the rows and makes every header movable with $name', async ({ moving, features, columns = productColumns, headers = [] }) => {
        const $grid = await productsGrid({ moving, features, columns: columns() });

        expect($grid.data('igGridColumnMoving')).toBeTypeOf('object');
        expect(dataRows($grid)).toHaveLength(products().length);
        for (const key of [...PRODUCT_KEYS, ...headers]) {
            expect(isDraggable(headerCell($grid, key)), key).toBe(true);
        }
    });

    // Bug 230401: a column could not be excluded from moving by its index.
    it('leaves a column that columnSettings exclude by columnIndex unmovable', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            width: '500px',
            columns: productColumns(['ProductID', 'Name', 'ProductNumber']),
            dataSource: products(),
            features: [{ name: 'ColumnMoving', columnSettings: [{ columnIndex: 1, allowMoving: false }] }],
        });

        expect(isDraggable(headerCell($grid, 'Name'))).toBe(false);
        expect(headerCell($grid, 'Name').find('span.ui-iggrid-moving-indicator')).toHaveLength(0);
        for (const key of ['ProductID', 'ProductNumber']) {
            expect(isDraggable(headerCell($grid, key)), key).toBe(true);
            expect(headerCell($grid, key).find('span.ui-iggrid-moving-indicator'), key).toHaveLength(1);
        }
    });

    // Bug 232276: column moving does not work with column virtualization, so the grid refuses it.
    it('throws on initialization when column virtualization is on', () => {
        expect(() => mount('igGrid', {
            dataSource: products(),
            autoGenerateColumns: false,
            columns: productColumns(['ProductID', 'Name', 'ReorderPoint'], { width: '200px' }),
            avgColumnWidth: '200px',
            virtualization: true,
            virtualizationMode: 'fixed',
            width: '400px',
            height: '200px',
            features: [{ name: 'ColumnMoving' }],
        }, { tag: 'table' })).toThrow('Column Moving requires a different virtualization setting');
    });

    // Bug 237086: with an initial sort, the header got a second indicator container on every sort.
    it('keeps one indicator container in a sorted header when it is sorted again', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            width: '400px',
            height: '200px',
            columns: productColumns(['ProductID', 'Name', 'ReorderPoint'], { width: '200px' }),
            dataSource: products(),
            features: [
                { name: 'Sorting', type: 'local', columnSettings: [{ columnKey: 'Name', currentSortDirection: 'desc' }] },
                { name: 'ColumnMoving' },
            ],
        });
        const $header = headerCell($grid, 'Name');
        expect($header.find('.ui-iggrid-indicatorcontainer')).toHaveLength(1);

        const sorted = waitForEvent($grid, 'iggridsortingcolumnsorted');
        await click($header.find('.ui-iggrid-headertext'));
        await sorted;

        expect($header.find('.ui-iggrid-indicatorcontainer')).toHaveLength(1);
        const $sortIndicator = $header.find('.ui-iggrid-colindicator');
        expect($sortIndicator.hasClass('ui-iggrid-colindicator-asc')).toBe(true);
        expect($sortIndicator.hasClass('ui-iggrid-colindicator-desc')).toBe(false);
    });

    // Bug 185617: destroying a grid in deferred mode threw a null reference exception.
    it('destroys a grid in deferred mode with igGridGroupBy', async () => {
        const $grid = await productsGrid({ moving: { mode: 'deferred' }, features: [{ name: 'GroupBy' }] });

        $grid.igGrid('destroy');

        expect($grid.data('igGrid')).toBeUndefined();
        expect($grid.children()).toHaveLength(0);
    });
});
