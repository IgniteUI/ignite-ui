// igGrid on a touch-only device (see touchOnly in scroll.js): igScroll draws the scrollbars there, in
// an element the grid adds after the rows, and the grid has it redraw them when the height of the rows
// or of their viewport changes.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { box, newProduct, parts, productColumns, productGrid, products, touchOnly } from './scroll.js';

await loadIgnite({ modules: ['igGridSummaries', 'igGridUpdating'] });

const height = (element) => box(element).height;

/** Checks that igScroll's vertical scrollbar is as tall as the rows' viewport (the product sizes it with jQuery's height()). */
function expectScrollbarAsTallAsViewport($grid) {
    const p = parts($grid);
    expect(Math.abs(p.scrollbar().height() - p.scroll().height())).toBeLessThanOrEqual(1);
}

describe('igGrid scrollbars on a touch-only device', () => {
    // Bug 232916 (igscroll.spec.js checks that a desktop gets no such element).
    it('puts igScroll\'s vertical scrollbar in an element after the rows', async () => {
        touchOnly();
        const $grid = await productGrid();
        const p = parts($grid);

        expect(p.scroll().next().is(p.scrollbarsWrapper())).toBe(true);
        expect(p.scrollbar().parent().is(p.scrollbarsWrapper())).toBe(true);
        expectScrollbarAsTallAsViewport($grid);
    });

    // Bug 227164: the vertical scrollbar kept its height when the summary rows were hidden.
    it('makes the vertical scrollbar as tall as the rows\' viewport when the summary rows are hidden', async () => {
        touchOnly();
        const $grid = await productGrid({
            width: '900px',
            columns: [
                { headerText: 'Product Name', key: 'Name', dataType: 'string', width: '40%' },
                { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string', width: '20%' },
                { headerText: 'List Price', key: 'ListPrice', dataType: 'number', width: '20%' },
                { headerText: 'Standard Cost', key: 'StandardCost', dataType: 'number', width: '20%' },
            ],
            features: [{ name: 'Summaries' }],
        });
        const p = parts($grid);
        const before = height(p.scrollbar());

        $grid.igGridSummaries('toggleSummariesRows', false, null);

        expect(height(p.scrollbar())).toBeGreaterThan(before);
        expectScrollbarAsTallAsViewport($grid);
    });

    // Bug 227171: the scrollbar did not change when rows were added or deleted through the API.
    it('lengthens the vertical scrollbar\'s range when rows are added and shortens it when one is deleted', async () => {
        touchOnly();
        const $grid = await productGrid({ features: [{ name: 'Updating' }] });
        const range = () => height(parts($grid).scrollbarContent());
        const ranges = [range()];
        expect(ranges[0]).toBeCloseTo(height($grid), 0);

        $grid.igGridUpdating('addRow', newProduct());
        ranges.push(range());
        $grid.igGridUpdating('addRow', newProduct());
        ranges.push(range());
        $grid.igGridUpdating('deleteRow', 1);
        ranges.push(range());

        expect(ranges[1]).toBeGreaterThan(ranges[0]);
        expect(ranges[2]).toBeGreaterThan(ranges[1]);
        expect(ranges[3]).toBeLessThan(ranges[2]);
        expect(ranges[3]).toBeCloseTo(height($grid), 0);
    });

    // Bug 227171, with continuous row virtualization.
    it('shrinks the vertical scrollbar\'s thumb when rows are added and grows it when one is deleted, with row virtualization', async () => {
        touchOnly();
        const $grid = await productGrid({
            dataSource: products(20),
            columns: productColumns(),
            rowVirtualization: true,
            virtualizationMode: 'continuous',
            features: [{ name: 'Updating' }],
        });
        const thumb = () => height(parts($grid).virtualScrollbarThumb());
        const thumbs = [thumb()];

        $grid.igGridUpdating('addRow', newProduct());
        thumbs.push(thumb());
        $grid.igGridUpdating('addRow', newProduct());
        thumbs.push(thumb());
        $grid.igGridUpdating('deleteRow', 2);
        thumbs.push(thumb());

        expect(thumbs[0]).toBeGreaterThan(0);
        expect(thumbs[1]).toBeLessThan(thumbs[0]);
        expect(thumbs[2]).toBeLessThan(thumbs[1]);
        expect(thumbs[3]).toBeGreaterThan(thumbs[2]);
    });
});
