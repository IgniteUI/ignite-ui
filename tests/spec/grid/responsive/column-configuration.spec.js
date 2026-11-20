// igGridResponsive column configuration: what each column shows in each responsive mode (hidden or
// shown, and with which template), when the grid is created and when the mode changes.
import { describe, expect, it } from 'vitest';
import { dataRows, loadIgnite } from '#harness';
import { productColumns, products } from './data.js';
import {
    DESKTOP, PHONE, TABLET, createHostedGrid, currentMode, expectLayout, hostWidthModes, layout, resizeHost,
    responsiveHost, useHostWidthModes,
} from './responsive.js';

const $ = await loadIgnite({ modules: ['igGridResponsive'] });
useHostWidthModes();

/**
 * The old page's grid: six product columns filling a 200px high host, with a configuration per mode
 * for five of them. In each mode some columns are hidden and some use a template that colours the
 * value.
 */
async function configuredGrid(width) {
    responsiveHost(width);
    return createHostedGrid({
        fixedFooters: false,
        fixedHeaders: true,
        virtualization: false,
        autoGenerateColumns: false,
        width: '100%',
        height: '100%',
        columns: productColumns(),
        dataSource: products(),
        features: [{
            name: 'Responsive',
            enableVerticalRendering: false,
            responsiveModes: hostWidthModes(),
            columnSettings: [
                {
                    columnKey: 'Name',
                    configuration: {
                        phone: { hidden: false },
                        tablet: { hidden: false },
                        desktop: { hidden: false, template: "<span style='color:green;'>${Name}</span>" },
                    },
                },
                {
                    columnKey: 'ReorderPoint',
                    configuration: {
                        phone: { hidden: false },
                        tablet: { hidden: false, template: "<span style='color:yellow;'>${SafetyStockLevel}</span>" },
                        desktop: { hidden: true },
                    },
                },
                {
                    columnKey: 'ProductNumber',
                    configuration: {
                        phone: { hidden: false, template: "<span style='color:yellow;'>${SafetyStockLevel}</span>" },
                        tablet: { hidden: true },
                        desktop: { hidden: false },
                    },
                },
                {
                    columnKey: 'Color',
                    configuration: {
                        phone: { hidden: true },
                        tablet: { hidden: false, template: "<span style='color:blue;'>${SafetyStockLevel}</span>" },
                        desktop: { hidden: false },
                    },
                },
                {
                    columnKey: 'SafetyStockLevel',
                    configuration: {
                        phone: { hidden: true },
                        tablet: { hidden: true },
                        desktop: { hidden: false, template: "<span style='color:red;'>${SafetyStockLevel}</span>" },
                    },
                },
            ],
        }],
    });
}

/** What the configuration above shows in each mode. */
const LAYOUTS = {
    desktop: {
        mode: 'desktop',
        columns: ['ProductID', 'Name', 'ProductNumber', 'Color', 'SafetyStockLevel'],
        templates: { Name: 'green', SafetyStockLevel: 'red' },
    },
    tablet: {
        mode: 'tablet',
        columns: ['ProductID', 'Name', 'ReorderPoint', 'Color'],
        templates: { ReorderPoint: 'yellow', Color: 'blue' },
    },
    phone: {
        mode: 'phone',
        columns: ['ProductID', 'Name', 'ReorderPoint', 'ProductNumber'],
        templates: { ProductNumber: 'yellow' },
    },
};

describe('igGridResponsive column configuration', () => {
    it('renders every record', async () => {
        const $grid = await configuredGrid(DESKTOP);

        expect($grid.data('igGridResponsive')).toBeTypeOf('object');
        expect(dataRows($grid).map((_, row) => Number(row.cells[0].textContent)).get())
            .toEqual(products().map(({ ProductID }) => ProductID));
    });

    it('starts in the mode of the host with that mode\'s columns and templates', async () => {
        const $grid = await configuredGrid(DESKTOP);

        expect(layout($grid)).toEqual(LAYOUTS.desktop);
    });

    it('renders the template of a column with the record\'s values', async () => {
        const $grid = await configuredGrid(DESKTOP);
        const cells = dataRows($grid).first().children('td');

        expect(cells.eq(1).html()).toBe('<span style="color:green;">Adjustable Race</span>');
        expect(cells.eq(4).html()).toBe('<span style="color:red;">1000</span>');
        expect(cells.eq(2).text(), 'Product Number without a template').toBe('AR-5381');
    });

    it.each([
        ['desktop', 'tablet', DESKTOP, TABLET],
        ['tablet', 'phone', TABLET, PHONE],
        ['phone', 'tablet', PHONE, TABLET],
        ['tablet', 'desktop', TABLET, DESKTOP],
    ])('switches the columns and templates from %s to %s when the host is resized', async (from, to, fromWidth, toWidth) => {
        const $grid = await configuredGrid(fromWidth);
        expect(layout($grid), from).toEqual(LAYOUTS[from]);

        await resizeHost($grid, toWidth);

        await expectLayout($grid, LAYOUTS[to]);
    });

    it('comes back to the desktop columns and templates after going through tablet and phone', async () => {
        const $grid = await configuredGrid(DESKTOP);

        for (const [mode, width] of [['tablet', TABLET], ['phone', PHONE], ['tablet', TABLET], ['desktop', DESKTOP]]) {
            await resizeHost($grid, width);
            await expectLayout($grid, LAYOUTS[mode]);
        }
    });

    it('fires responsiveModeChanged with the previous and the new mode', async () => {
        const $grid = await configuredGrid(DESKTOP);

        expect(await resizeHost($grid, TABLET)).toEqual({ previousMode: 'desktop', mode: 'tablet' });
        expect(currentMode($grid)).toBe('tablet');
        expect(await resizeHost($grid, PHONE)).toEqual({ previousMode: 'tablet', mode: 'phone' });
        expect(currentMode($grid)).toBe('phone');
        expect(await resizeHost($grid, DESKTOP)).toEqual({ previousMode: 'phone', mode: 'desktop' });
        expect(currentMode($grid)).toBe('desktop');
    });
});
