// igGridTooltips with its default style, "tooltip": the tooltip it renders, which cells show one
// (the visibility option and the column settings), the values it shows, and what it removes when
// it is destroyed.
import { describe, expect, it } from 'vitest';
import { createGrid, delay, fixture, hoverExactly, loadIgnite, recordEvents } from '#harness';
import { LONG_WORD, ages, longWords, productColumns, products } from './data.js';
import {
    TOOLTIP_EVENTS, cellOf, expectTooltipNextTo, hoverCell, hoverCellWithoutTooltip, tooltipHandlers, tooltipOf,
} from './tooltips.js';

const $ = await loadIgnite({ modules: ['igGridTooltips', 'igGridPaging'] });

/**
 * The products in a 400px grid without fixed headers, like the grids of the old page, inside an
 * element whose text does not wrap (the old page's style), so the long descriptions are cut off.
 * The tooltips use short delays.
 */
function productsGrid(tooltips = {}) {
    const parent = $('<div></div>').css('white-space', 'nowrap').appendTo(fixture())[0];
    return createGrid({
        autoGenerateColumns: false,
        width: 400,
        dataSource: products(),
        columns: productColumns(),
        fixedHeaders: false,
        features: [{ name: 'Tooltips', showDelay: 20, hideDelay: 20, ...tooltips }],
    }, { parent });
}

/** Whether the text of a cell is cut off (wider than the cell). */
function cutOff($cell) {
    return $cell[0].scrollWidth > $cell[0].clientWidth;
}

describe('igGridTooltips with the tooltip style', () => {
    it('renders a hidden tooltip with a content element, and a hidden ruler, in the grid\'s container', async () => {
        const $grid = await productsGrid({ visibility: 'always' });
        const { content, ruler, tooltip } = tooltipOf($grid);
        const container = $grid.igGrid('container')[0];

        expect(tooltip().parent()[0], 'parent of the tooltip').toBe(container);
        expect(tooltip().attr('role')).toBe('tooltip');
        expect([...tooltip()[0].classList])
            .toEqual(expect.arrayContaining(['ui-tooltip', 'ui-widget', 'ui-corner-all', 'ui-widget-content', 'ui-iggrid-tooltip']));
        expect(tooltip().is(':visible'), 'tooltip visible').toBe(false);
        expect(content().parent()[0], 'parent of the content element').toBe(tooltip()[0]);
        expect([...content()[0].classList]).toEqual(expect.arrayContaining(['ui-tooltip-content', 'ui-iggrid-tooltip-content']));
        expect(ruler().parent()[0], 'parent of the ruler').toBe(container);
        expect(ruler().css('visibility')).toBe('hidden');
        expect(ruler().css('position')).toBe('absolute');
    });

    it('shows the value of each hovered cell next to the pointer with visibility "always"', async () => {
        const $grid = await productsGrid({ visibility: 'always' });

        for (const [row, key, text] of [[1, 'UnitsInStock', '15'], [2, 'UnitsInStock', '4.356'], [2, 'ProductID', '3']]) {
            const ui = await hoverCell($grid, cellOf($grid, row, key));
            expect(ui.columnKey).toBe(key);
            await expectTooltipNextTo($grid, cellOf($grid, row, key), text);
        }
    });

    it('shows no tooltip with visibility "never", and shows one once visibility is set to "always"', async () => {
        const $grid = await productsGrid({ visibility: 'never' });

        await hoverCellWithoutTooltip($grid, cellOf($grid, 0, 'ProductDescription'));
        await hoverCellWithoutTooltip($grid, cellOf($grid, 0, 'UnitsInStock'));

        $grid.igGridTooltips('option', 'visibility', 'always');
        await hoverCell($grid, cellOf($grid, 1, 'UnitsInStock'));
        await expectTooltipNextTo($grid, cellOf($grid, 1, 'UnitsInStock'), '15');
    });

    it('shows a tooltip only for a cell whose text is cut off with the default visibility, "overflow"', async () => {
        const $grid = await productsGrid();
        expect($grid.igGridTooltips('option', 'visibility')).toBe('overflow');
        expect(cutOff(cellOf($grid, 0, 'UnitsInStock')), '"100" cut off').toBe(false);
        expect(cutOff(cellOf($grid, 1, 'ProductDescription')), '"Hamburger" cut off').toBe(false);
        expect(cutOff(cellOf($grid, 0, 'ProductDescription')), 'long description cut off').toBe(true);

        await hoverCellWithoutTooltip($grid, cellOf($grid, 0, 'UnitsInStock'));
        await hoverCellWithoutTooltip($grid, cellOf($grid, 1, 'ProductDescription'));
        await hoverCell($grid, cellOf($grid, 0, 'ProductDescription'));

        await expectTooltipNextTo($grid, cellOf($grid, 0, 'ProductDescription'), products()[0].ProductDescription);
    });

    // Bug 215732.
    it('shows a tooltip for a cell whose text is cut off with an ellipsis, with row virtualization', async () => {
        const $grid = await createGrid({
            dataSource: ages(),
            height: 500,
            rowVirtualization: true,
            columns: [
                { headerText: 'i', key: 'i', dataType: 'number', width: 200 },
                { headerText: 'Age', key: 'Age', dataType: 'number', width: 45, formatter: (age) => age.toFixed(3) },
                { headerText: 'Name', key: 'Name', dataType: 'string', width: 80 },
            ],
            features: [{
                name: 'Tooltips',
                columnSettings: [{ columnKey: 'Age', allowTooltips: true }, { columnKey: 'Name', allowTooltips: true }],
                cursorLeftOffset: 10,
                cursorTopOffset: 15,
                fadeTimespan: 150,
                hideDelay: 20,
                inherit: false,
                showDelay: 0,
                style: 'tooltip',
                visibility: 'overflow',
            }],
        });
        const $cell = cellOf($grid, 1, 'Age');
        expect($cell.text()).toBe('32.235');
        expect($cell.css('text-overflow')).toBe('ellipsis');
        expect(cutOff($cell), '"32.235" cut off').toBe(true);

        const ui = await hoverCell($grid, $cell);

        expect(ui.columnKey).toBe('Age');
        expect(ui.value).toBe(32.2353442);
        await expectTooltipNextTo($grid, $cell, ui.tooltip);
    });

    // Bug 217827: the pager moved when a tooltip showed.
    it('does not change the height of the grid or move its pager when a tooltip shows', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: true,
            width: '100%',
            showFooter: true,
            dataSource: longWords(),
            primaryKey: '_rowId',
            features: [
                { name: 'Tooltips', visibility: 'overflow', showDelay: 20, hideDelay: 20 },
                { name: 'Paging', pageSize: 3 },
            ],
        });
        const $container = $grid.igGrid('container');
        const $pager = $(`#${$grid.attr('id')}_pager`);
        const height = $container[0].getBoundingClientRect().height;
        const pager = $pager[0].getBoundingClientRect();

        await hoverCell($grid, cellOf($grid, 0, 'col1'));
        await expectTooltipNextTo($grid, cellOf($grid, 0, 'col1'), LONG_WORD);

        expect($container[0].getBoundingClientRect().height, 'height of the grid').toBe(height);
        expect($pager[0].getBoundingClientRect().top, 'top of the pager').toBe(pager.top);
        expect($pager[0].getBoundingClientRect().height, 'height of the pager').toBe(pager.height);
    });

    it('shows no tooltips for a column whose column setting has allowTooltips: false, once the setting changes', async () => {
        const $grid = await productsGrid({
            visibility: 'always',
            columnSettings: productColumns().map(({ key }) => ({ columnKey: key, allowTooltips: true })),
        });
        await hoverCell($grid, cellOf($grid, 1, 'ProductDescription'));
        await expectTooltipNextTo($grid, cellOf($grid, 1, 'ProductDescription'), 'Hamburger');

        const settings = $grid.igGridTooltips('option', 'columnSettings');
        settings.find(({ columnKey }) => columnKey === 'ProductDescription').allowTooltips = false;
        $grid.igGridTooltips('option', 'columnSettings', settings);

        await hoverCellWithoutTooltip($grid, cellOf($grid, 2, 'ProductDescription'));
        await hoverCell($grid, cellOf($grid, 2, 'UnitsInStock'));
        await expectTooltipNextTo($grid, cellOf($grid, 2, 'UnitsInStock'), '4.356');
    });

    it('removes the tooltip and the ruler when it is destroyed', async () => {
        const $grid = await productsGrid({ visibility: 'always' });
        const { content, ruler, tooltip } = tooltipOf($grid);
        await hoverCell($grid, cellOf($grid, 1, 'UnitsInStock'));

        $grid.igGridTooltips('destroy');

        expect(tooltip(), 'tooltip').toHaveLength(0);
        expect(content(), 'content element').toHaveLength(0);
        expect(ruler(), 'ruler').toHaveLength(0);
    });

    // Known bug TOOLTIPS-DESTROY-LEAK, #210 (Tests/README.md): destroy unbinds the mouse handlers
    // from the grid's <table>, but igGridTooltips binds them on its <tbody>, and it does not clear its
    // timers. The handlers keep the destroyed feature in memory, and its events keep firing.
    it('leaves no handlers on the rows and fires no events once it is destroyed', async () => {
        const $grid = await productsGrid({ visibility: 'always', showDelay: 200, hideDelay: 200 });
        await hoverCell($grid, cellOf($grid, 1, 'UnitsInStock'));
        // Moving on to another cell starts the timers that hide this tooltip and show the next one.
        await hoverExactly(cellOf($grid, 2, 'UnitsInStock'));

        $grid.igGridTooltips('destroy');
        const fired = recordEvents($grid, TOOLTIP_EVENTS);
        await hoverExactly(cellOf($grid, 3, 'UnitsInStock'));
        await delay(400);
        fired.stop();

        expect(tooltipHandlers($grid.children('tbody')[0]), 'handlers on the <tbody>').toEqual([]);
        expect(fired.map(({ type }) => type), 'events after destroy').toEqual([]);
    });
});
