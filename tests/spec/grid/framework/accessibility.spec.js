// igGrid accessibility markup: ARIA roles, labels and descriptions, and the tab index of the cells.
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, loadIgnite } from '#harness';
import { products } from '../../../data/northwind.js';

await loadIgnite({ modules: ['igGrid'] });

/** A grid with its headers and footer inside the data table, the way the old page rendered it. */
function accessibleGrid(options) {
    return createGrid({
        autoGenerateColumns: false,
        defaultColumnWidth: '150px',
        fixedHeaders: false,
        fixedFooters: false,
        showFooter: true,
        tabIndex: 1,
        columns: [
            { headerText: 'Product ID', key: 'ID', dataType: 'number' },
            { headerText: 'Product Name', key: 'ProductName' },
            { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number' },
        ],
        dataSource: products(),
        ...options,
    });
}

describe('igGrid accessibility', () => {
    it('gives the table, its row groups, headers and cells their ARIA roles', async () => {
        const $grid = await accessibleGrid();

        expect($grid.attr('role')).toBe('grid');
        expect($grid.children('thead').attr('role')).toBe('rowgroup');
        expect($grid.children('tbody').attr('role')).toBe('rowgroup');
        expect($grid.children('tfoot').attr('role')).toBe('rowgroup');
        expect($grid.find('thead th').first().attr('role')).toBe('columnheader');
        expect(dataRows($grid).first().children('td').first().attr('role')).toBe('gridcell');
    });

    it('labels the headers with their text and describes the cells by their header', async () => {
        const $grid = await accessibleGrid();
        const id = $grid.attr('id');

        expect($grid.find('thead th').map((_, th) => th.getAttribute('aria-label')).get()).toEqual(['Product ID', 'Product Name', 'Unit Price']);
        expect(dataRows($grid).first().children('td').map((_, td) => td.getAttribute('aria-describedby')).get())
            .toEqual([`${id}_ID`, `${id}_ProductName`, `${id}_UnitPrice`]);
        expect($grid.find(`thead th#${id}_ID`)).toHaveLength(1);
    });

    it('gives the headers and cells the tab index of the grid', async () => {
        const $grid = await accessibleGrid();

        expect($grid.find('thead th').first().attr('tabindex')).toBe('1');
        expect(dataRows($grid).first().children('td').first().attr('tabindex')).toBe('1');
    });

    // Task 203287
    it('marks the cells as not read-only', async () => {
        const $grid = await accessibleGrid();

        expect(dataRows($grid).first().children('td').map((_, td) => td.getAttribute('aria-readonly')).get()).toEqual(['false', 'false', 'false']);
    });
});
