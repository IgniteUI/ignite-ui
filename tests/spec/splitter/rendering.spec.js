// What igSplitter renders: its classes, the panels and the split bar between them, in either
// orientation, nested splitters, missing panels, and sizes taken from a border-box container.
import { describe, expect, it } from 'vitest';
import { fixture, loadIgnite, track, uniqueId } from '#harness';
import { BAR_SIZE, LOREM, arrow, bar, collapseButton, createSplitter, expectBarAcross, firstPanel, panelSizes, secondPanel } from './splitter.js';

const $ = await loadIgnite({ modules: ['igSplitter'] });

const SPLITTER_CLASSES = ['ui-igsplitter', 'ui-widget', 'ui-widget-content'];

describe('igSplitter rendering', () => {
    it('is a jQuery plugin', () => {
        expect($.fn.igSplitter).toBeTypeOf('function');
    });

    it('renders a vertical splitter: two panels side by side and a bar between them', () => {
        const $splitter = createSplitter({ width: 600, height: 480, panels: [{ size: 400 }, { size: 100, collapsible: true }] });
        const $bar = bar($splitter);

        expect($splitter[0]).toHaveClass(...SPLITTER_CLASSES);
        expect([$splitter.width(), $splitter.height()]).toEqual([600, 480]);
        expect($splitter.children()).toHaveLength(3);
        for (const $panel of [firstPanel($splitter), secondPanel($splitter)]) {
            expect($panel[0]).toHaveClass('ui-igsplitter-panel-vertical', 'ui-widget-content');
            expect($panel.css('float')).toBe('left');
            expect($panel.height()).toBe(480);
        }
        // The first panel keeps its size; the second gets the rest, less the bar.
        expect(panelSizes($splitter)).toEqual([400, 600 - 400 - BAR_SIZE]);
        expect($bar[0]).toHaveClass('ui-igsplitter-splitbar-vertical', 'ui-igsplitter-splitbar-default');
        expect($bar.css('float')).toBe('left');
        // The bar spans the splitter. (It is 2px taller than the splitter: its height is the splitter's
        // and its border comes on top. Noticed, not logged.)
        expect($bar.width()).toBe(4);
        expectBarAcross($splitter, 480);
        expect($bar.attr('tabindex')).toBe('0');
    });

    it('renders the collapse buttons of a vertical splitter with arrows to the left and to the right', () => {
        const $splitter = createSplitter({ width: 600, height: 480, panels: [{ collapsible: true }, { collapsible: true }] });

        expect(collapseButton($splitter, 0)[0]).toHaveClass('ui-igsplitter-collapse-button-vertical-left', 'ui-state-default');
        expect(arrow($splitter, 0)[0]).toHaveClass('ui-icon', 'ui-icon-triangle-1-w');
        expect(collapseButton($splitter, 1)[0]).toHaveClass('ui-igsplitter-collapse-button-vertical-right', 'ui-state-default');
        expect(arrow($splitter, 1)[0]).toHaveClass('ui-icon', 'ui-icon-triangle-1-e');
        for (const index of [0, 1]) {
            expect(collapseButton($splitter, index).css('position')).toBe('relative');
            expect(collapseButton($splitter, index)[0]).toBeVisible();
        }
    });

    it('renders a horizontal splitter: two panels one above the other and a bar between them', () => {
        const $splitter = createSplitter({
            width: 600, height: 400, orientation: 'horizontal', panels: [{ size: 100, collapsible: true }, { size: 300, collapsible: true }],
        });
        const $bar = bar($splitter);

        expect($splitter[0]).toHaveClass(...SPLITTER_CLASSES);
        expect([$splitter.width(), $splitter.height()]).toEqual([600, 400]);
        for (const $panel of [firstPanel($splitter), secondPanel($splitter)]) {
            expect($panel[0]).toHaveClass('ui-igsplitter-panel-horizontal', 'ui-widget-content');
            expect($panel.css('float')).toBe('none');
            expect($panel.width()).toBe(600);
        }
        expect(panelSizes($splitter)).toEqual([100, 400 - 100 - BAR_SIZE]);
        expect($bar[0]).toHaveClass('ui-igsplitter-splitbar-horizontal', 'ui-igsplitter-splitbar-default');
        expect($bar.css('float')).toBe('none');
        expect($bar.height()).toBe(4);
        expectBarAcross($splitter, 600);
        expect(collapseButton($splitter, 0)[0]).toHaveClass('ui-igsplitter-collapse-button-horizontal-left');
        expect(arrow($splitter, 0)[0]).toHaveClass('ui-icon', 'ui-icon-triangle-1-n');
        expect(collapseButton($splitter, 1)[0]).toHaveClass('ui-igsplitter-collapse-button-horizontal-right');
        expect(arrow($splitter, 1)[0]).toHaveClass('ui-icon', 'ui-icon-triangle-1-s');
        for (const index of [0, 1]) {
            expect(collapseButton($splitter, index).css('position')).toBe('relative');
        }
    });

    it.each([
        ['the second', [{ size: 400 }, { size: 100, collapsible: true }], 1],
        ['the first', [{ size: 400, collapsible: true }, { size: 100 }], 0],
    ])('shows the collapse button of a collapsible panel only (%s)', (which, panels, shown) => {
        const $splitter = createSplitter({ width: 600, height: 480, panels });

        expect(collapseButton($splitter, 1 - shown)[0]).not.toBeVisible();
        expect(collapseButton($splitter, shown)[0]).toBeVisible();
        expect(collapseButton($splitter, shown)[0]).toHaveClass('ui-igsplitter-collapse-single-button');
    });

    it('renders splitters nested in the panels of another', () => {
        const $outer = $('<div></div>').attr('id', uniqueId('splitter')).appendTo(fixture());
        const $vertical = createSplitter({ width: 400, height: 680 }, { parent: $outer });
        const $horizontal = createSplitter(
            { width: 400, height: 680, orientation: 'horizontal', panels: [{ collapsible: false }, { collapsible: true }] }, { parent: $outer });
        track($outer, 'igSplitter');
        $outer.igSplitter({ width: 800, height: 680, panels: [{ size: 400, collapsible: true }, { size: 400, collapsible: true }] });

        expect($outer[0]).toHaveClass(...SPLITTER_CLASSES);
        expect(bar($outer)[0]).toHaveClass('ui-igsplitter-splitbar-vertical');
        expect(firstPanel($outer)[0]).toBe($vertical[0]);
        expect(secondPanel($outer)[0]).toBe($horizontal[0]);
        for (const [$inner, orientation] of [[$vertical, 'vertical'], [$horizontal, 'horizontal']]) {
            expect($inner[0]).toHaveClass(...SPLITTER_CLASSES, 'ui-igsplitter-panel-vertical');
            expect(bar($inner)[0]).toHaveClass(`ui-igsplitter-splitbar-${orientation}`, 'ui-igsplitter-splitbar-default');
            expect(firstPanel($inner)[0]).toHaveClass(`ui-igsplitter-panel-${orientation}`, 'ui-widget-content');
            expect(secondPanel($inner)[0]).toHaveClass(`ui-igsplitter-panel-${orientation}`, 'ui-widget-content');
        }
        expect(collapseButton($horizontal, 0)[0]).not.toBeVisible();
        // The collapse buttons and their arrows on the outer bar and on the inner ones.
        for (const [$splitter, orientation, arrows] of [[$outer, 'vertical', 'we'], [$vertical, 'vertical', 'we'], [$horizontal, 'horizontal', 'ns']]) {
            expect(collapseButton($splitter, 0)[0]).toHaveClass(`ui-igsplitter-collapse-button-${orientation}-left`);
            expect(arrow($splitter, 0)[0]).toHaveClass('ui-icon', `ui-icon-triangle-1-${arrows[0]}`);
            expect(collapseButton($splitter, 1)[0]).toHaveClass(`ui-igsplitter-collapse-button-${orientation}-right`);
            expect(arrow($splitter, 1)[0]).toHaveClass('ui-icon', `ui-icon-triangle-1-${arrows[1]}`);
        }
    });

    it('adds the second panel when its element has one child', () => {
        const $splitter = createSplitter({ width: 600, height: 480, panels: [{ size: 400 }, { size: 100, collapsible: true }] }, { panels: 1 });

        expect($splitter.children('.ui-igsplitter-panel-vertical')).toHaveLength(2);
        expect(firstPanel($splitter).text()).toBe(LOREM);
        expect(secondPanel($splitter).text()).toBe('');
    });

    it('adds both panels when its element is empty', () => {
        const $splitter = createSplitter({ width: 600, height: 480, disabled: true, panels: [{ size: 400 }, { size: 100, collapsible: true }] }, { panels: 0 });

        expect($splitter.children('.ui-igsplitter-panel-vertical')).toHaveLength(2);
    });

    it('lays out a horizontal splitter whose first panel has no size', () => {
        const $splitter = createSplitter({ width: 200, height: 400, orientation: 'horizontal', panels: [{}, { size: 200 }] });

        expect(panelSizes($splitter)).toEqual([200, 400 - 200 - BAR_SIZE]);
    });

    it('lays out a vertical splitter whose first panel has no size', () => {
        const $splitter = createSplitter({ width: 400, height: 200, panels: [{}, { size: 200 }] });

        expect(panelSizes($splitter)).toEqual([200, 400 - 200 - BAR_SIZE]);
    });

    // R.K. #278: the size of a border-box container included its border.
    it.each([
        ['vertical', 600 - 2 * 2],
        ['horizontal', 100 - 2 * 2],
    ])('fills the inside of a border-box container (%s)', (orientation, inside) => {
        const $container = $('<div></div>').attr('id', uniqueId('splitter'))
            .attr('style', 'width: 600px; height: 100px; border: solid 2px #ccc; box-sizing: border-box')
            .append(`<div>${LOREM}</div>`, `<div>${LOREM}</div>`)
            .appendTo(fixture());
        track($container, 'igSplitter');
        $container.igSplitter({ orientation, panels: [{ size: '300px', max: '300px' }, { size: '300px', max: '300px' }] });
        const sizes = panelSizes($container);

        expect(sizes[0] + BAR_SIZE + sizes[1]).toBe(inside);
    });
});
