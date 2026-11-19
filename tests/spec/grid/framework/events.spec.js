// igGrid events: the rendering and data binding events, and cellClick and cellRightClick.
import { describe, expect, it } from 'vitest';
import { click, createGrid, dataRows, loadIgnite, recordEvents, waitForEvent } from '#harness';
import { products } from '../../../data/northwind.js';
import { productsJsonp, productsService, rightClick, sellerColumns, sellerRecords } from './framework.js';

const $ = await loadIgnite({ modules: ['igGrid'] });

const RENDER_EVENTS = ['rendering', 'dataBinding', 'dataBound', 'headerRendering', 'headerCellRendered', 'headerRendered', 'dataRendering', 'dataRendered', 'rendered'];

/** The product grid of the old page's event tests: no headers, a primary key, 300px wide. */
function productGrid(options) {
    return createGrid({
        autoGenerateColumns: false,
        primaryKey: 'ID',
        columns: [
            { headerText: 'Product ID', key: 'ID', width: '100px', dataType: 'number' },
            { headerText: 'Product Name', key: 'ProductName', width: '100px' },
            { headerText: 'Unit Price', key: 'UnitPrice', width: '100px', dataType: 'number' },
        ],
        dataSource: products(),
        height: '400px',
        width: '300px',
        ...options,
    });
}

describe('igGrid events', () => {
    it('fires the rendering and data events while it renders data from a server', async () => {
        await productsService();
        const fired = [];
        const handlers = Object.fromEntries(RENDER_EVENTS.map((name) => [name, (event, ui) => {
            fired.push({ name, ui });
        }]));

        const $grid = await productGrid({ dataSource: productsJsonp(), ...handlers });

        const names = fired.map(({ name }) => name);
        for (const name of RENDER_EVENTS) {
            expect(names, name).toContain(name);
        }
        expect(names.indexOf('dataBinding')).toBeLessThan(names.indexOf('dataBound'));
        expect(names.indexOf('dataRendering')).toBeLessThan(names.indexOf('dataRendered'));
        expect(names.at(-1)).toBe('rendered');
        expect(fired.filter(({ name }) => name === 'headerCellRendered').map(({ ui }) => ui.columnKey)).toEqual(['ID', 'ProductName', 'UnitPrice']);
        expect($(fired.find(({ name }) => name === 'headerCellRendered').ui.th).attr('id')).toBe(`${$grid.attr('id')}_ID`);
        expect(fired.find(({ name }) => name === 'dataBound').ui.dataSource.dataView()).toHaveLength(25);
        expect(dataRows($grid)).toHaveLength(25);
    });

    it('fires dataBinding and then dataBound when dataBind is called', async () => {
        await productsService();
        const $grid = await productGrid({ dataSource: productsJsonp(), showHeader: false });
        const fired = recordEvents($grid, ['iggriddatabinding', 'iggriddatabound']);

        const bound = waitForEvent($grid, 'iggriddatabound');
        $grid.igGrid('dataBind');
        expect(fired.map(({ type }) => type)).toEqual(['iggriddatabinding']);
        await bound;

        expect(fired.map(({ type }) => type)).toEqual(['iggriddatabinding', 'iggriddatabound']);
    });

    describe('cellClick and cellRightClick', () => {
        // #165339: the row key in cellClick was a string even for a number primary key.
        it('cellClick tells the row and column of the clicked cell, with the primary key as a number', async () => {
            const $grid = await productGrid({ showHeader: false });
            const fired = recordEvents($grid, ['iggridcellclick']);

            await click(dataRows($grid).first().children('td').first());

            expect(fired).toHaveLength(1);
            expect(fired[0].ui).toMatchObject({ rowKey: 1, rowIndex: 0, colIndex: 0, colKey: 'ID' });
            expect(fired[0].ui.cellElement).toBe(dataRows($grid).first().children('td')[0]);
        });

        it('cellRightClick tells the row and column of the cell clicked with the right button', async () => {
            const $grid = await productGrid({ showHeader: false });
            const fired = recordEvents($grid, ['iggridcellclick', 'iggridcellrightclick']);

            await rightClick(dataRows($grid).eq(1).children('td').eq(2));

            expect(fired.map(({ type }) => type)).toEqual(['iggridcellrightclick']);
            expect(fired[0].ui).toMatchObject({ rowKey: 2, rowIndex: 1, colIndex: 2, colKey: 'UnitPrice' });
        });

        // Bug 228175
        it('cellClick tells the column of a cell with a value of its own added to aria-describedby', async () => {
            const $grid = await createGrid({
                height: 200,
                width: '100%',
                dataSource: sellerRecords(),
                primaryKey: 'ProductID',
                autoGenerateColumns: false,
                columns: sellerColumns(),
                rendered: (event, ui) => {
                    const $td = ui.owner.element.find('tbody > tr:first > td:last');
                    $td.attr('aria-describedby', `${$td.attr('aria-describedby')} customDesc`);
                },
            });
            const fired = recordEvents($grid, ['iggridcellclick']);

            await click(dataRows($grid).first().children('td').last());

            expect(fired).toHaveLength(1);
            expect(fired[0].ui).toMatchObject({ colKey: 'UnitPrice', colIndex: 3, rowKey: 1 });
        });
    });
});
