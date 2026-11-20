// igGridMultiColumnHeaders: the header rows and cells it renders.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { products } from '../../../data/northwind.js';
import { columnHeader, groupHeader, headerRows, headerText, shownHeaderTextsByRow } from './headers.js';

const $ = await loadIgnite({ modules: ['igGridMultiColumnHeaders', 'igGridColumnFixing'] });

/** How far apart (px) sizes that depend on fonts may be on different platforms. */
const TOLERANCE = 1;

/** ID, the multi-column header Info over Units In Stock (hidden) and Product Name, and Unit Price. */
function productsGrid(features = []) {
    return createGrid({
        autoGenerateColumns: false,
        // igGridColumnFixing needs a width.
        width: '600px',
        height: '500px',
        columns: [
            { headerText: 'Product ID', key: 'ID', width: '100px', dataType: 'number' },
            {
                headerText: 'Info', key: 'Info', group: [
                    { headerText: 'Units in Stock', key: 'UnitsInStock', width: '150px', dataType: 'number', hidden: true },
                    { headerText: 'Product Name', key: 'ProductName', width: '150px', dataType: 'string' },
                ],
            },
            { headerText: 'Unit Price', key: 'UnitPrice', width: '100px', dataType: 'number' },
        ],
        dataSource: products(),
        primaryKey: 'ID',
        features: [{ name: 'MultiColumnHeaders' }, ...features],
    });
}

function height($element) {
    return $element[0].getBoundingClientRect().height;
}

describe('igGridMultiColumnHeaders rendering', () => {
    it('renders a header row per level, with the columns under their multi-column header', async () => {
        const $grid = await productsGrid();

        expect(shownHeaderTextsByRow($grid)).toEqual([['Product ID', 'Info', 'Unit Price'], ['Product Name']]);
        expect(columnHeader($grid, 'ID').attr('rowspan')).toBe('2');
        // Info spans the columns of its group that are shown: Product Name.
        const info = groupHeader($grid, 'Info')[0].getBoundingClientRect();
        const productName = columnHeader($grid, 'ProductName')[0].getBoundingClientRect();
        expect(Math.abs(info.left - productName.left)).toBeLessThanOrEqual(TOLERANCE);
        expect(Math.abs(info.right - productName.right)).toBeLessThanOrEqual(TOLERANCE);
    });

    // Bug 202233
    it('gives the header rows and cells their ARIA roles and labels', async () => {
        const $grid = await productsGrid();
        const id = $grid.attr('id');
        const $thead = $grid.igGrid('headersTable').children('thead');
        const $cells = $thead.find('th');

        expect($thead.attr('role')).toBe('rowgroup');
        expect(headerRows($grid).get().map((tr) => tr.getAttribute('role'))).toEqual(['row', 'row']);
        // Hidden columns keep their (hidden) cells, Units in Stock among them.
        expect($cells.length).toBe(5);
        for (const th of $cells.get()) {
            expect({ role: th.getAttribute('role'), label: th.getAttribute('aria-label'), tabIndex: th.getAttribute('tabindex') }, th.id)
                // The grid's tabIndex option is 0 by default.
                .toEqual({ role: 'columnheader', label: headerText(th), tabIndex: '0' });
        }
        expect(groupHeader($grid, 'Info').attr('aria-owns')).toBe(`${id}_UnitsInStock ${id}_ProductName`);
    });

    // Bug 208811: a multi-column header with feature icons in it was twice as high as a column header.
    it.each([
        ['without feature icons', []],
        ['with the pin buttons of igGridColumnFixing', [{ name: 'ColumnFixing' }]],
    ])('makes a multi-column header as high as the column header below it, %s', async (_, features) => {
        const $grid = await productsGrid(features);
        const $info = groupHeader($grid, 'Info');
        if (features.length) {
            expect($info.find('.ui-iggrid-indicatorcontainer').children().length).toBeGreaterThan(0);
        }

        expect(height($info)).toBeGreaterThan(0);
        expect(Math.abs(height($info) - height(columnHeader($grid, 'ProductName')))).toBeLessThanOrEqual(TOLERANCE);
    });

    // Bug 219305
    it('lets a multi-column header span several header rows with rowSpan', async () => {
        const $grid = await createGrid({
            dataSource: [],
            autoGenerateColumns: false,
            columns: [
                {
                    headerText: 'QUESTION I', group: [
                        { headerText: 'A', group: [{ headerText: 'A.1', group: [{ key: 'Q1', headerText: '2', rowSpan: 1 }] }] },
                    ],
                },
                {
                    headerText: 'QUESTION II', group: [
                        { headerText: '1', rowSpan: 2, group: [{ key: 'Q6', headerText: '4', rowSpan: 1 }] },
                        { headerText: '2', rowSpan: 2, group: [{ key: 'Q7', headerText: '4', rowSpan: 1 }] },
                    ],
                },
            ],
            features: [{ name: 'MultiColumnHeaders' }],
        });

        expect(shownHeaderTextsByRow($grid)).toEqual([['QUESTION I', 'QUESTION II'], ['A', '1', '2'], ['A.1'], ['2', '4', '4']]);
        const [$a, $one, $two] = headerRows($grid).eq(1).children('th').get().map((th) => $(th));
        expect([$a.attr('rowspan'), $one.attr('rowspan'), $two.attr('rowspan')]).toEqual([undefined, '2', '2']);
        // The spanning cells reach down to the row of the column headers.
        const leafTop = columnHeader($grid, 'Q6')[0].getBoundingClientRect().top;
        for (const $cell of [$one, $two]) {
            expect(Math.abs($cell[0].getBoundingClientRect().bottom - leafTop)).toBeLessThanOrEqual(TOLERANCE);
            expect(height($cell)).toBeGreaterThan(height($a) * 1.5);
        }
    });
});
