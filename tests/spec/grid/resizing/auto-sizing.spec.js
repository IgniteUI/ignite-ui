// Sizing a column to fit its content: by double-clicking the resize handle in its header, and for a
// column whose width is "*". The content is the header (its text and the indicators of other
// features) and the cells.
import { describe, expect, it } from 'vitest';
import { createGrid, fixture, loadIgnite } from '#harness';
import { colStyleWidths, doubleClickResizeHandle, headerCell } from './resizing.js';
import { products } from './data.js';

const $ = await loadIgnite({ modules: ['igGridResizing', 'igGridFiltering', 'igGridSummaries', 'igGridColumnFixing'] });

/** The width (px) of an element's text on one line, whether or not the element shows all of it. */
function textWidth(element) {
    const range = document.createRange();
    range.selectNodeContents(element);
    return range.getBoundingClientRect().width;
}

/** The horizontal padding and border (px) of an element. */
function horizontalFrame(element) {
    const style = getComputedStyle(element);
    return ['paddingLeft', 'paddingRight', 'borderLeftWidth', 'borderRightWidth'].reduce((sum, name) => sum + parseFloat(style[name]), 0);
}

/** The text of the column's header, and the container of the indicators of other features (if any). */
function headerParts($grid, key) {
    const $header = headerCell($grid, key);
    return {
        header: $header[0],
        text: $header.children('.ui-iggrid-headertext')[0],
        indicators: $header.children('.ui-iggrid-indicatorcontainer').filter(':visible')[0],
    };
}

/**
 * The width (px) the column's header needs to show its text on one line and the indicators of other
 * features beside it: what an auto-sized column is as wide as when its header is its widest content.
 */
function headerContentWidth($grid, key) {
    const { header, text, indicators } = headerParts($grid, key);
    return Math.ceil(textWidth(text)) + (indicators ? indicators.offsetWidth : 0) + horizontalFrame(header);
}

/** Whether the header text is shown whole: it ends before the indicators, or else before the padding. */
function headerTextFits($grid, key) {
    const { header, text, indicators } = headerParts($grid, key);
    const box = header.getBoundingClientRect();
    const end = indicators ? indicators.getBoundingClientRect().left : box.right - parseFloat(getComputedStyle(header).paddingRight);
    return text.getBoundingClientRect().left + textWidth(text) <= end + 0.5;
}

/** The width of the column's header cell (px). */
const headerWidth = ($grid, key) => headerCell($grid, key)[0].offsetWidth;

describe('igGridResizing: auto-sizing', () => {
    // Bug 216219: double-clicking the handle did not take the header text into account. Bug 225666:
    // with igGridFiltering, double-clicking the handle did not auto-size at all.
    it('double-clicking the handle sizes the column to fit its header, as "*" does, with filtering and summaries', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            fixedHeaders: false,
            width: '100%',
            height: '500px',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '150px' },
                { headerText: 'Product Name', key: 'Name', dataType: 'string', width: '150px' },
                { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string', width: '*' },
                { headerText: 'Make Flag', key: 'MakeFlag', dataType: 'bool', width: '150px' },
            ],
            dataSource: products(),
            features: [{ name: 'Resizing' }, { name: 'Filtering' }, { name: 'Summaries' }],
        });
        const autoWidth = colStyleWidths($grid)[2];
        // The header text is wider than the product numbers, so it decides the width.
        expect(headerTextFits($grid, 'ProductNumber'), 'header text fits with "*"').toBe(true);
        expect(Math.abs(headerWidth($grid, 'ProductNumber') - headerContentWidth($grid, 'ProductNumber')), 'snug with "*"').toBeLessThanOrEqual(1);

        $grid.igGridResizing('resize', 'ProductNumber', 300);
        await doubleClickResizeHandle($grid, 'ProductNumber');

        expect(colStyleWidths($grid)[2]).toBe(autoWidth);
        expect(headerTextFits($grid, 'ProductNumber'), 'header text fits after double-clicking').toBe(true);
        expect(Math.abs(headerWidth($grid, 'ProductNumber') - headerContentWidth($grid, 'ProductNumber')), 'snug').toBeLessThanOrEqual(1);
    });

    // Bug 221461: auto-sizing by double-clicking did not work when the widths were in %.
    it('double-clicking the handle sizes a column with a width in % to fit its header, in %', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            width: '800px',
            height: '500px',
            primaryKey: 'ProductID',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '10%' },
                { headerText: 'Product Name', key: 'Name', dataType: 'string', width: '20%' },
                { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string', width: '20%' },
                { headerText: 'Make Flag', key: 'MakeFlag', dataType: 'bool', width: '20%' },
                { headerText: 'Finished Goods', key: 'FinishedGoodsFlag', dataType: 'bool', width: '20%' },
                { headerText: 'Safety Stock Level', key: 'SafetyStockLevel', dataType: 'number', width: '10%' },
            ],
            dataSource: products(),
            features: [{ name: 'Resizing' }],
        });
        const headers = $grid.igGrid('headersTable');

        for (const [index, key] of [[2, 'ProductNumber'], [3, 'MakeFlag']]) {
            const before = headerWidth($grid, key);

            await doubleClickResizeHandle($grid, key);

            const width = colStyleWidths(headers)[index];
            expect(width, `${key}: width`).toMatch(/%$/);
            expect(headerWidth($grid, key), `${key}: narrower`).toBeLessThan(before);
            // The header text is wider than the values, so it decides the width.
            expect(Math.abs(headerWidth($grid, key) - headerContentWidth($grid, key)), `${key}: as wide as its header text`).toBeLessThanOrEqual(1);
            expect(parseFloat(width), `${key}: width in %`).toBeCloseTo((100 * headerWidth($grid, key)) / headers.width(), 0);
        }
    });

    // Bug 227583: auto-sizing measured the text with the page's font instead of the grid's.
    it('double-clicking the handle measures the content with the font of the grid', async () => {
        const parent = $('<div style="font-size: 35px"></div>').appendTo(fixture())[0];
        const longName = `${'a'.repeat(300)}[end]`;
        const $grid = await createGrid({
            autoGenerateColumns: false,
            width: '500px',
            height: '500px',
            primaryKey: 'ProductID',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '100px' },
                { headerText: 'Product Name', key: 'Name', dataType: 'string', width: '150px' },
                { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string', width: '100px' },
                { headerText: 'Make Flag', key: 'MakeFlag', dataType: 'bool', width: '100px' },
            ],
            dataSource: [{ ProductID: 1, Name: longName, ProductNumber: 'AR-5381', MakeFlag: false }],
            features: [{ name: 'Resizing' }],
        }, { parent });
        const nameCell = $grid.children('tbody').children('tr').first().children('td').eq(1)[0];
        expect(parseFloat(getComputedStyle(nameCell).fontSize), 'font size of the cells').toBeGreaterThanOrEqual(35);
        const needed = textWidth(nameCell) + horizontalFrame(nameCell);

        await doubleClickResizeHandle($grid, 'Name');

        const width = parseFloat(colStyleWidths($grid.igGrid('headersTable'))[1]);
        expect(width).toBeGreaterThanOrEqual(Math.floor(needed));
        expect(width).toBeLessThanOrEqual(Math.ceil(needed) + 1);
    });

    // Bug 243768: a "*" column was not sized to fit its header with the indicators of other features.
    it('sizes a "*" column to fit its header text and the indicators of other features', async () => {
        const $grid = await createGrid({
            dataSource: products(),
            autoGenerateColumns: false,
            fixedHeaders: false,
            width: '100%',
            height: '500px',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '150px' },
                { headerText: 'Product Name', key: 'Name', dataType: 'string', width: '150px' },
                { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string', width: '*' },
                { headerText: 'Make Flag', key: 'MakeFlag', dataType: 'bool', width: '150px' },
            ],
            features: [{ name: 'Resizing' }, { name: 'ColumnFixing' }, { name: 'Summaries' }],
        });
        const { indicators } = headerParts($grid, 'ProductNumber');

        expect(indicators, 'indicators').toBeDefined();
        expect(headerTextFits($grid, 'ProductNumber'), 'header text fits').toBe(true);
        expect(Math.abs(headerWidth($grid, 'ProductNumber') - headerContentWidth($grid, 'ProductNumber')), 'snug').toBeLessThanOrEqual(1);
    });
});
