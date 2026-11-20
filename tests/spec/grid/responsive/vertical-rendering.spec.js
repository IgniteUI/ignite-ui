// igGridResponsive vertical rendering (enableVerticalRendering): when the columns get too narrow, the
// grid renders every record as one row per visible column, with the header text next to the value.
// Also how the feature keeps the grid's layout and interaction as they are without it.
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, dataRows, hoverExactly, loadIgnite, waitForEvent } from '#harness';
import { employees, productColumns, products } from './data.js';
import { createHostedGrid, responsiveHost } from './responsive.js';

const $ = await loadIgnite({ modules: ['igGridResponsive', 'igGridHiding'] });

/** The product columns with Product ID, Product Name and Reorder Point hidden. */
function threeHiddenColumns() {
    return productColumns().map((column, index) => ({ ...column, hidden: index < 3 }));
}

/** Whether the grid renders its records vertically. */
const isVertical = ($grid) => $grid.hasClass('ui-iggrid-responsive-vertical');

/** The property and value texts of the rows the grid renders for one record in the vertical layout. */
function verticalRecord($grid, index, columnCount) {
    return dataRows($grid).slice(index * columnCount, (index + 1) * columnCount)
        .map((_, row) => [[...row.cells].map((cell) => cell.textContent.trim())]).get();
}

describe('igGridResponsive vertical rendering', () => {
    // Bug 217291: the scrolling area of a grid was a different height with igGridResponsive.
    it('keeps the height of the scrolling area of a grid with initially hidden columns', async () => {
        const options = () => ({
            width: 1500, height: 600, dataSource: products(), primaryKey: 'ProductID', autoGenerateColumns: false,
            columns: threeHiddenColumns(),
        });
        const scrollAreaHeight = ($grid) => $grid.igGrid('container').find('.ui-iggrid-scrolldiv').height();
        const $plain = await createGrid(options());
        const $responsive = await createGrid({ ...options(), features: [{ name: 'Responsive', enableVerticalRendering: true }] });

        expect(isVertical($responsive)).toBe(false);
        expect(scrollAreaHeight($responsive)).toBe(scrollAreaHeight($plain));
    });

    // Bug 213940: initially hidden columns with igGridHiding threw when the grid rendered vertically.
    it('renders initially hidden columns of a grid with igGridHiding vertically without them', async () => {
        responsiveHost(300, 600);
        const $grid = await createHostedGrid({
            width: '100%', height: 600, dataSource: products(), primaryKey: 'ProductID', autoGenerateColumns: false,
            columns: threeHiddenColumns(),
            features: [{ name: 'Hiding' }, { name: 'Responsive', enableVerticalRendering: true }],
        });

        expect(isVertical($grid)).toBe(true);
        expect(dataRows($grid)).toHaveLength(products().length * 3);
        expect(verticalRecord($grid, 0, 3)).toEqual([
            ['Product Number', 'AR-5381'],
            ['Color', ''],
            ['Safety Level', '1000'],
        ]);
    });

    // Bug 241045: without a primary key every row of the vertical layout was marked as the same record,
    // so hovering one row highlighted the rows of every record.
    it('highlights only the hovered record\'s row in a grid without a primary key', async () => {
        responsiveHost(300, 600);
        const $grid = await createHostedGrid({
            width: '100%', height: '600px', dataSource: products(3), autoGenerateColumns: false, columns: productColumns(),
            features: [{ name: 'Responsive', enableVerticalRendering: true }],
        });
        expect(isVertical($grid)).toBe(true);
        const rows = dataRows($grid);
        const hovered = rows.eq(7);
        expect(hovered.children().first().text(), 'second record, second column').toBe('Product Name');

        await hoverExactly(hovered.children().last());

        expect(hovered.children('.ui-state-hover')).toHaveLength(2);
        expect(rows.slice(0, 6).find('.ui-state-hover'), 'first record').toHaveLength(0);
        expect(rows.slice(12).find('.ui-state-hover'), 'third record').toHaveLength(0);
    });

    // Bug 246308: the value cells of the vertical layout did not say which column they belong to, so
    // clicking one did not fire cellClick.
    it('fires cellClick with the record and column of a clicked value', async () => {
        responsiveHost(200, 600);
        const $grid = await createHostedGrid({
            dataSource: employees(),
            width: '100%',
            autoGenerateColumns: false,
            primaryKey: 'ID',
            columns: [
                { headerText: 'Employee ID', key: 'ID', dataType: 'number', hidden: true },
                { headerText: 'Name', key: 'Name', dataType: 'string' },
                { headerText: 'Title', key: 'Title', dataType: 'string' },
                { headerText: 'Phone', key: 'Phone', dataType: 'string' },
                { headerText: 'Hire Date', key: 'HireDate', dataType: 'date' },
            ],
            features: [{ name: 'Responsive' }],
        });
        expect(isVertical($grid)).toBe(true);
        const clicked = waitForEvent($grid, 'iggridcellclick');

        // Four rows per record: the fifth row is the second record's name.
        await clickExactly($grid.igGrid('cellAt', 1, 4));

        const { ui } = await clicked;
        expect({ rowKey: ui.rowKey, colKey: ui.colKey, text: ui.cellElement.textContent })
            .toEqual({ rowKey: 2, colKey: 'Name', text: 'Fuller, Andrew' });
    });
});
