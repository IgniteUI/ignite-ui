// igGridTooltips with the style "popover": the igPopover it renders, the popover below a hovered
// cell with the cell's value (also the mapped value of a column with a mapper, and the whole of a
// long text), and what it removes when it is destroyed. Also igPopover on its own, as the old page
// checked it.
import { describe, expect, it } from 'vitest';
import { createGrid, delay, fixture, hover, hoverExactly, loadIgnite, track, uniqueId, waitForEvent } from '#harness';
import { LONG_WORD, categorizedColumns, categorizedProducts, longWords, productColumns, products } from './data.js';
import { TOOLTIP_EVENTS, cellOf, expectPopoverBelow, hoverCell, tooltipHandlers, tooltipOf } from './tooltips.js';

const $ = await loadIgnite({ modules: ['igGridTooltips'] });

/** The products in a 400px grid without fixed headers, with popovers on short delays. */
function productsGrid(tooltips = {}) {
    return createGrid({
        autoGenerateColumns: false,
        width: 400,
        dataSource: products(),
        columns: productColumns(),
        fixedHeaders: false,
        features: [{ name: 'Tooltips', visibility: 'always', style: 'popover', showDelay: 20, hideDelay: 20, ...tooltips }],
    });
}

/** A 120×40 image in the fixture, from a data URI so that nothing loads from the network. */
async function image(attributes) {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="40"><rect width="120" height="40" fill="#1e88e5"/></svg>';
    const $image = $('<img>')
        .attr({ id: uniqueId('image'), src: `data:image/svg+xml,${encodeURIComponent(svg)}`, ...attributes })
        .appendTo(fixture());
    await $image[0].decode();
    return $image;
}

describe('igGridTooltips with the popover style', () => {
    it('renders an igPopover in the grid\'s container, with its popover hidden in <body> and without a close button', async () => {
        const $grid = await productsGrid();
        const { closeButton, frame, inner, popover, ruler, tooltip } = tooltipOf($grid);

        expect(tooltip().parent()[0], 'parent of the igPopover').toBe($grid.igGrid('container')[0]);
        expect(tooltip().data('igPopover') ?? tooltip().data('ui-igPopover'), 'igPopover instance').toBeTruthy();
        expect(popover().parent()[0], 'parent of the popover').toBe(document.body);
        expect([...popover()[0].classList]).toEqual(expect.arrayContaining(['ui-igpopover', 'ui-widget']));
        expect(popover().is(':visible'), 'popover visible').toBe(false);
        expect(frame().parent()[0], 'parent of the frame').toBe(popover()[0]);
        expect([...frame()[0].classList]).toEqual(expect.arrayContaining(['ui-widget-content', 'ui-corner-all']));
        expect(inner().parent()[0], 'parent of the text element').toBe(frame()[0]);
        // igGridTooltips gives the popover a close button on touch devices only.
        expect($.ig.util.isTouch, 'touch device').toBe(false);
        expect(closeButton(), 'close button').toHaveLength(0);
        expect(ruler().parent()[0], 'parent of the ruler').toBe($grid.igGrid('container')[0]);
    });

    it('shows the value of each hovered cell in a popover below it', async () => {
        const $grid = await productsGrid();

        await hoverCell($grid, cellOf($grid, 2, 'ProductDescription'));
        await expectPopoverBelow($grid, cellOf($grid, 2, 'ProductDescription'), 'Beer');

        await hoverCell($grid, cellOf($grid, 3, 'UnitsInStock'));
        await expectPopoverBelow($grid, cellOf($grid, 3, 'UnitsInStock'), '7');
    });

    it('shows the mapped value of a cell of a column with a mapper', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            dataSource: categorizedProducts(),
            columns: categorizedColumns(),
            primaryKey: 'ID',
            width: '850px',
            height: '200px',
            features: [{ name: 'Tooltips', visibility: 'always', style: 'popover', showDelay: 20, hideDelay: 20 }],
        });
        const $cell = cellOf($grid, 1, 'Category');
        expect($cell.text(), 'text of the cell').toBe('Food 1');

        const ui = await hoverCell($grid, $cell);

        expect(ui.value).toBe('Food 1');
        await expectPopoverBelow($grid, $cell, 'Food 1');
    });

    // Bug 187462: the popover cut off a long text.
    it('shows the whole of a long text in the popover', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: true,
            width: '100%',
            dataSource: longWords(),
            primaryKey: '_rowId',
            features: [{ name: 'Tooltips', style: 'popover', visibility: 'always', showDelay: 20, hideDelay: 20 }],
        });
        const { frame, inner } = tooltipOf($grid);

        await hoverCell($grid, cellOf($grid, 0, 'col1'));

        await expectPopoverBelow($grid, cellOf($grid, 0, 'col1'), LONG_WORD);
        const frameBox = frame()[0].getBoundingClientRect();
        const textBox = inner()[0].getBoundingClientRect();
        expect(textBox.bottom, 'bottom of the text').toBeLessThanOrEqual(frameBox.bottom);
        expect(textBox.right, 'right of the text').toBeLessThanOrEqual(frameBox.right);
        expect(frame()[0].scrollHeight, 'height of the frame\'s content').toBeLessThanOrEqual(frame()[0].clientHeight);
        expect(frame()[0].scrollWidth, 'width of the frame\'s content').toBeLessThanOrEqual(frame()[0].clientWidth);
    });

    it('removes the igPopover, its popover and the ruler when it is destroyed', async () => {
        const $grid = await productsGrid();
        const { frame, popover, ruler, tooltip } = tooltipOf($grid);
        await hoverCell($grid, cellOf($grid, 2, 'ProductDescription'));

        $grid.igGridTooltips('destroy');

        expect(tooltip(), 'igPopover element').toHaveLength(0);
        expect(popover(), 'popover').toHaveLength(0);
        expect(frame(), 'frame').toHaveLength(0);
        expect(ruler(), 'ruler').toHaveLength(0);
    });

    // IgniteUI/igniteui-jquery#210: destroy unbinds the mouse handlers from the grid's <tbody> and clears its timers. Left
    // behind, they kept the destroyed feature in memory and called its removed igPopover, which threw;
    // the test cancels tooltipShowing and tooltipHiding so that a regression stops before that and
    // fails on the events instead of an uncaught error.
    it('leaves no handlers on the rows and fires no events once it is destroyed', async () => {
        const $grid = await productsGrid({ showDelay: 200, hideDelay: 200 });
        await hoverCell($grid, cellOf($grid, 1, 'ProductDescription'));
        // Moving on to another cell starts the timers that hide this popover and show the next one
        // (a cell of the same row: the popover covers the row below).
        await hoverExactly(cellOf($grid, 1, 'UnitsInStock'));

        $grid.igGridTooltips('destroy');
        const fired = [];
        const cancel = (event) => {
            fired.push(event.type);
            return false;
        };
        $grid.on(TOOLTIP_EVENTS.join(' '), cancel);
        await hoverExactly(cellOf($grid, 0, 'ProductID'));
        await delay(400);
        $grid.off(TOOLTIP_EVENTS.join(' '), cancel);

        expect(tooltipHandlers($grid.children('tbody')[0]), 'handlers on the <tbody>').toEqual([]);
        expect(fired, 'events after destroy').toEqual([]);
    });
});

describe('igPopover on an image', () => {
    it('shows a popover with a title, a close button and its content to the right of the image on mouseenter', async () => {
        const $image = await image({ title: 'Default title', alt: 'Logo' });
        const id = $image.attr('id');
        track($image, 'igPopover').igPopover({
            direction: 'right',
            position: 'start',
            animationDuration: 100,
            width: 400,
            height: 300,
            maxHeight: '450px',
            maxWidth: '450px',
            contentTemplate: 'The logo',
            headerTemplate: { closeButton: true, title: 'No title' },
            showOn: 'mouseenter',
        });
        const shown = waitForEvent($image, 'igpopovershown');

        await hover($image);
        await shown;

        const $popover = $(`#${id}_popover`);
        expect([...$popover[0].classList]).toEqual(expect.arrayContaining(['ui-igpopover', 'ui-widget']));
        expect($popover.is(':visible'), 'popover visible').toBe(true);
        expect([...$(`#${id}_popover_contentFrame`)[0].classList]).toEqual(expect.arrayContaining(['ui-widget-content', 'ui-corner-all']));
        expect([...$(`#${id}_popover_closeBtn`)[0].classList]).toEqual(expect.arrayContaining(['ui-icon', 'ui-icon-closethick']));
        expect($(`#${id}_popover_title`).hasClass('ui-igpopover-title')).toBe(true);
        expect($(`#${id}_popover_title`).text()).toBe('No title');
        expect($(`#${id}_popover_contentInner`).text()).toBe('The logo');
        expect($(`#${id}_popover_arrow`).hasClass('ui-igpopover-arrow-left'), 'arrow on the left, pointing left').toBe(true);
        const box = $popover[0].getBoundingClientRect();
        const imageBox = $image[0].getBoundingClientRect();
        expect(Math.abs(box.left - imageBox.right), 'left of the popover from the right of the image').toBeLessThanOrEqual(1);
        expect(Math.abs(box.top - imageBox.top), 'top of the popover from the top of the image').toBeLessThanOrEqual(1);
    });
});
