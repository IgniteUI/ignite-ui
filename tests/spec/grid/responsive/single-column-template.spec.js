// igGridResponsive singleColumnTemplate: in the modes it has a template for, the grid renders each
// record as one cell from that template and hides its header; in the other modes it renders its
// columns as usual.
import { describe, expect, it } from 'vitest';
import { dataRows, loadIgnite } from '#harness';
import { employees, productColumns, products } from './data.js';
import {
    DESKTOP, PHONE, TABLET, columnWidths, createHostedGrid, currentMode, headerShown, hostWidthModes, resizeHost,
    responsiveHost, useHostWidthModes, visibleColumnKeys,
} from './responsive.js';

const $ = await loadIgnite({
    modules: ['igGridResponsive', 'infragistics.templating.advanced'],
    libraries: ['jsrender'],
});
useHostWidthModes();

const ALL_COLUMNS = ['ProductID', 'Name', 'ReorderPoint', 'ProductNumber', 'Color', 'SafetyStockLevel'];

/** The old page's templates: the product number is red on a phone and blue on a tablet. */
const TEMPLATES = {
    infragistics: {
        phone: '<span>Product Name:&nbsp;</span><span>${Name}</span><br/>'
            + '<span>Reorder Point:&nbsp;</span><span>${ReorderPoint}</span><br/>'
            + "<span>Product Number:&nbsp;</span><span class='red' style='color: red;'>${ProductNumber}</span><br/>"
            + '<span>Color:&nbsp;</span><span>${Color}</span><br/>'
            + '<span>Safety Level:&nbsp;</span><span>${SafetyStockLevel}</span><br/>',
        tablet: '<span>Product Name:&nbsp;</span><span>${Name}</span><br/>'
            + '<span>Reorder Point:&nbsp;</span><span>${ReorderPoint}</span><br/>'
            + "<span>Product Number:&nbsp;</span><span class='blue' style='color: blue;'>${ProductNumber}</span><br/>"
            + '<span>Color:&nbsp;</span><span>${Color}</span><br/>'
            + '<span>Safety Level:&nbsp;</span><span>${SafetyStockLevel}</span><br/>',
    },
    jsRender: {
        phone: '<span>Product Name:&nbsp;</span><span>{{>Name}}</span><br/>'
            + '<span>Reorder Point:&nbsp;</span><span>{{>ReorderPoint}}</span><br/>'
            + "<span>Product Number:&nbsp;</span><span class='red' style='color: red;'>{{>ProductNumber}}</span><br/>"
            + '<span>Color:&nbsp;</span><span>{{>Color}}</span><br/>'
            + '<span>Safety Level:&nbsp;</span><span>{{>SafetyStockLevel}}</span><br/>',
        tablet: '<span>Product Name:&nbsp;</span><span>{{>Name}}</span><br/>'
            + '<span>Reorder Point:&nbsp;</span><span>{{>ReorderPoint}}</span><br/>'
            + "<span>Product Number:&nbsp;</span><span class='blue' style='color: blue;'>{{>ProductNumber}}</span><br/>"
            + '<span>Color:&nbsp;</span><span>{{>Color}}</span><br/>'
            + '<span>Safety Level:&nbsp;</span><span>{{>SafetyStockLevel}}</span><br/>',
    },
};

/** A 500px high grid of the products with a single column template for phones and tablets. */
function singleColumnGrid(templatingEngine) {
    responsiveHost(DESKTOP);
    return createHostedGrid({
        dataSource: products(),
        primaryKey: 'ProductID',
        width: '100%',
        height: '500px',
        autoGenerateColumns: false,
        templatingEngine,
        columns: productColumns(),
        features: [{
            name: 'Responsive',
            enableVerticalRendering: false,
            responsiveModes: hostWidthModes(),
            singleColumnTemplate: TEMPLATES[templatingEngine],
        }],
    });
}

/** The text of the `span.<className>` of every data row, or `null` for a row without one. */
function templatedTexts($grid, className) {
    return dataRows($grid).map((_, row) => {
        const cells = row.querySelectorAll(':scope > td');
        const span = cells.length === 1 ? cells[0].querySelector(`span.${className}`) : null;
        return span ? span.textContent : null;
    }).get();
}

const productNumbers = () => products().map(({ ProductNumber }) => ProductNumber);

describe.each(['infragistics', 'jsRender'])('igGridResponsive singleColumnTemplate with %s templating', (engine) => {
    it('renders the columns in a mode without a template', async () => {
        const $grid = await singleColumnGrid(engine);

        expect(currentMode($grid)).toBe('desktop');
        expect(visibleColumnKeys($grid)).toEqual(ALL_COLUMNS);
        expect(headerShown($grid)).toBe(true);
        expect(dataRows($grid).first().children('td')).toHaveLength(ALL_COLUMNS.length);
    });

    it('renders each record as one cell from the template of the mode and hides the header', async () => {
        const $grid = await singleColumnGrid(engine);

        await resizeHost($grid, PHONE);
        await expect.poll(() => templatedTexts($grid, 'red'), { timeout: 5000 }).toEqual(productNumbers());
        expect(currentMode($grid)).toBe('phone');
        expect(columnWidths($grid)).toEqual(['100%']);
        expect(headerShown($grid)).toBe(false);

        await resizeHost($grid, TABLET);
        await expect.poll(() => templatedTexts($grid, 'blue'), { timeout: 5000 }).toEqual(productNumbers());
        expect(currentMode($grid)).toBe('tablet');
        expect(columnWidths($grid)).toEqual(['100%']);
        expect(headerShown($grid)).toBe(false);
    });

    it('renders the columns and the header again in a mode without a template', async () => {
        const $grid = await singleColumnGrid(engine);
        await resizeHost($grid, PHONE);
        await expect.poll(() => columnWidths($grid), { timeout: 5000 }).toEqual(['100%']);

        await resizeHost($grid, DESKTOP);

        await expect.poll(() => dataRows($grid).first().children('td').length, { timeout: 5000 }).toBe(ALL_COLUMNS.length);
        expect(currentMode($grid)).toBe('desktop');
        expect(visibleColumnKeys($grid)).toEqual(ALL_COLUMNS);
        expect(headerShown($grid)).toBe(true);
        expect(dataRows($grid).first().children('td').map((_, td) => td.textContent).get())
            .toEqual(['1', 'Adjustable Race', '750', 'AR-5381', '\u00a0', '1000']);
    });
});

describe('igGridResponsive singleColumnTemplate with arrays', () => {
    const languagesTemplate = '{{each ${Languages} }} ${Languages.name} <br> {{/each}}';

    /** The names in an `{{each}}` over the languages, as the cell shows them. */
    const languages = (element) => element.textContent.trim().split(/\s+/);

    // Bug 231342: the single column template rendered arrays as text, so {{each}} over an array
    // property did not work.
    it('renders {{each}} over an array property in the single column and the column templates', async () => {
        responsiveHost(800);
        const $grid = await createHostedGrid({
            dataSource: employees(),
            width: '100%',
            autoGenerateColumns: false,
            columns: [
                { headerText: 'Employee ID', key: 'ID', dataType: 'number', hidden: true },
                { headerText: 'Name', key: 'Name', dataType: 'string' },
                { headerText: 'Title', key: 'Title', dataType: 'string' },
                { headerText: 'Phone', key: 'Phone', dataType: 'string' },
                { headerText: 'Hire Date', key: 'HireDate', dataType: 'date' },
                { headerText: 'Languages', key: 'Languages', dataType: 'object', template: languagesTemplate },
            ],
            features: [{
                name: 'Responsive',
                enableVerticalRendering: false,
                responsiveModes: hostWidthModes(),
                singleColumnTemplate: {
                    phone: "<div class='right' style='float: left;'>"
                        + '<span>Name:&nbsp;</span><span>${Name}</span><br/>'
                        + "<span>Phone:&nbsp;</span><span><a href='${PhoneUrl}'>${Phone}</a></span><br/>"
                        + `<span>Languages:&nbsp;</span><span>${languagesTemplate}</span><br/>`
                        + '</div>',
                    tablet: "<div class='right' style='float: left;'>"
                        + '<span>Name:&nbsp;</span><span>${Name}</span><br/>'
                        + "<span>Phone:&nbsp;</span><span><a href='${PhoneUrl}'>${Phone}</a></span><br/>"
                        + `<span>Languages:&nbsp;</span><span>${languagesTemplate}</span><br/>`
                        + '</div>',
                },
            }],
        });
        const languagesColumn = () => dataRows($grid).map((_, row) => [languages(row.cells[4])]).get();
        const languagesInTemplate = () => dataRows($grid).map((_, row) => [languages($(row).find('span').last()[0])]).get();
        const expected = [['English', 'Russian'], ['English', 'German']];

        expect(currentMode($grid)).toBe('desktop');
        expect(languagesColumn(), 'desktop').toEqual(expected);

        await resizeHost($grid, TABLET);
        await expect.poll(() => columnWidths($grid), { timeout: 5000 }).toEqual(['100%']);
        expect(languagesInTemplate(), 'tablet').toEqual(expected);

        await resizeHost($grid, 800);
        await expect.poll(() => dataRows($grid).first().children('td').length, { timeout: 5000 }).toBe(5);
        expect(languagesColumn(), 'desktop again').toEqual(expected);
    });
});
