// igLayoutManager border layout: a header, a footer, and between them left, center and right
// regions, sized with leftWidth and rightWidth (in percent or pixels) or hidden; and destroy.
import { describe, expect, it } from 'vitest';
import { childrenHeight, createLayoutManager, loadLayoutManager } from './layoutmanager.js';

await loadLayoutManager();

const REGIONS = ['header', 'footer', 'left', 'center', 'right'];
const width = ($layout, region) => $layout.find(`.ig-layout-border-${region}`).outerWidth();
const widths = ($layout) => ['left', 'center', 'right'].map((region) => width($layout, region));

describe('igLayoutManager border layout', () => {
    it('renders a header, a footer, and a container with the left, center and right regions, with itemRendered for each', () => {
        const rendered = [];
        const $layout = createLayoutManager({
            layoutMode: 'border',
            itemRendered: (event, ui) => rendered.push(ui.region),
        }, { css: { width: '600px' } });

        expect($layout[0]).toHaveClass('ig-layout');
        expect($layout.children()).toHaveLength(3);
        expect($layout.children('.ig-layout-border-container').children()).toHaveLength(3);
        for (const region of REGIONS) {
            const $region = $layout.find(`.ig-layout-border-${region}`);
            expect($region, region).toHaveLength(1);
            expect($region[0], region).toHaveClass('ig-layout-border-item');
        }
        expect(rendered).toEqual(expect.arrayContaining(REGIONS));
    });

    it('stretches the header and the footer, and gives left, center and right 20%, 70% and 10% by default', () => {
        // A border on each region, as the old test had: the regions' outer sizes still add up.
        const $layout = createLayoutManager({
            layoutMode: 'border',
            itemRendered: (event, ui) => ui.element.css('border', '1px solid #000'),
        }, { css: { width: '600px' } });

        expect($layout.outerWidth()).toBe(600);
        expect(width($layout, 'header')).toBe(600);
        expect(width($layout, 'footer')).toBe(600);
        expect($layout.find('.ig-layout-border-container').outerWidth()).toBe(600);
        expect(widths($layout)).toEqual([120, 420, 60]);
    });

    it('takes away what it rendered, and its class, on destroy', () => {
        const $layout = createLayoutManager({ layoutMode: 'border' });

        $layout.igLayoutManager('destroy');

        expect($layout.children()).toHaveLength(0);
        expect($layout[0]).not.toHaveClass('ig-layout');
    });

    it('takes width, height, and leftWidth and rightWidth in percent, and fills its height', () => {
        const $layout = createLayoutManager({ layoutMode: 'border', height: 500, width: 1000, borderLayout: { leftWidth: '20%', rightWidth: '30%' } });

        expect(widths($layout)).toEqual([200, 500, 300]);
        expect($layout.outerWidth()).toBe(1000);
        expect($layout.outerHeight()).toBe(500);
        expect(childrenHeight($layout)).toBe(500);
    });

    it('sizes the regions again when borderLayout is set', () => {
        const $layout = createLayoutManager({ layoutMode: 'border', height: 500, width: 1000, borderLayout: { leftWidth: '20%', rightWidth: '30%' } });

        $layout.igLayoutManager('option', 'borderLayout', { leftWidth: '30%', rightWidth: '20%' });

        expect(widths($layout)).toEqual([300, 500, 200]);
        expect($layout.outerWidth()).toBe(1000);
        expect($layout.outerHeight()).toBe(500);
    });

    it('uses a header and a footer of its markup, and gives them back as they were on destroy', () => {
        const $layout = createLayoutManager(
            { layoutMode: 'border', height: 350, borderLayout: { leftWidth: '20%', rightWidth: '30%' } },
            { markup: '<div class="header"></div><div class="footer"></div>', css: { width: '1000px' } },
        );

        expect(widths($layout)).toEqual([200, 500, 300]);
        expect($layout.outerHeight()).toBe(350);
        expect(childrenHeight($layout)).toBe(350);

        $layout.igLayoutManager('destroy');
        expect($layout.children().toArray().map((child) => child.className)).toEqual(['header', 'footer']);
    });

    it.each([
        [{ leftWidth: 200, rightWidth: 250 }, 1000, [200, 550, 250]],
        [{ leftWidth: 200, rightWidth: '15%' }, 225, [200, 650, 150]],
        [{ leftWidth: '30%', rightWidth: 150 }, 100, [300, 550, 150]],
    ])('takes leftWidth and rightWidth in pixels and percent: %o', (borderLayout, height, expected) => {
        const $layout = createLayoutManager({ layoutMode: 'border', height, borderLayout }, { css: { width: '1000px' } });

        expect(widths($layout)).toEqual(expected);
        expect($layout.outerHeight()).toBe(height);
        expect(childrenHeight($layout)).toBe(height);
    });

    it.each([
        ['right', { leftWidth: '30%', showRight: false }, ['left', 300], 'right'],
        ['left', { rightWidth: '30%', showLeft: false }, ['right', 300], 'left'],
    ])('hides the %s region, and gives the center its room', (name, borderLayout, [shown, shownWidth], hidden) => {
        const $layout = createLayoutManager({ layoutMode: 'border', height: 100, borderLayout }, { css: { width: '1000px' } });

        expect(width($layout, shown)).toBe(shownWidth);
        expect(width($layout, 'center')).toBe(700);
        expect($layout.find(`.ig-layout-border-${hidden}`)[0]).toHaveClass('ig-layout-border-item-hidden');
        expect(childrenHeight($layout)).toBe(100);
    });
});
