// igGrid caption: where it is rendered, that it is as wide as the grid with any combination of
// width, height, fixed headers and virtualization, and its events.
import { describe, expect, it } from 'vitest';
import { fixture, loadIgnite, track } from '#harness';
import { height, parts, stockGrid, threeColumns, width } from './framework.js';

const $ = await loadIgnite({ modules: ['igGrid'] });

const CAPTION = '<div>Products</div>';

function captionGrid(options, createOptions) {
    return stockGrid({ caption: CAPTION, columns: threeColumns(), ...options }, createOptions);
}

/** Checks that the caption is the first thing in the grid, holds the caption HTML and is as wide as the grid. */
function expectCaptionOnTop($grid) {
    const p = parts($grid);
    expect(p.container().children().first().attr('id')).toBe(`${p.id}_caption`);
    expect(p.caption().html()).toBe(CAPTION);
    expect(width(p.caption())).toBeCloseTo(width(p.container()), 0);
}

// `null` width: the grid is as wide as its three 150px columns. `null` height: as high as its rows.
// A grid without a height cannot fix its headers, whatever fixedHeaders says.
const WITHOUT_HEIGHT = [
    { width: '450px', height: null, expectedWidth: 450 },
    { width: null, height: null, expectedWidth: 450 },
    { width: '500px', height: null, expectedWidth: 500 },
    { width: '400px', height: null, expectedWidth: 400 },
];
const withHeight = ({ fixedHeaders }) => [
    { width: null, height: '400px', expectedHeight: 400 },
    // A height the rows do not fill: no vertical scrollbar. Without fixed headers the grid keeps the
    // room for one all the same (bug 99024: so that the last column can still be resized).
    { width: null, height: '3400px', expectedWidth: 450 + (fixedHeaders ? 0 : $.ig.util.getScrollWidth()), expectedHeight: 3400 },
    { width: '400px', height: '400px', expectedWidth: 400, expectedHeight: 400 },
];

/** A test that the caption is above a grid of the given size, as wide as the grid. */
function captionSizeTest(fixedHeaders) {
    return async ({ width: w, height: h, expectedWidth, expectedHeight }) => {
        const $grid = await captionGrid({ fixedHeaders, width: w, height: h });
        const p = parts($grid);

        expectCaptionOnTop($grid);
        if (expectedWidth) {
            expect(width(p.caption())).toBeCloseTo(expectedWidth, 0);
        }
        if (expectedHeight) {
            expect(height(p.container())).toBeCloseTo(expectedHeight, 0);
        }
    };
}

const SIZE_TEST = 'renders above the grid, as wide as it, with width $width and height $height';

describe('igGrid caption', () => {
    describe('with fixedHeaders: true', () => {
        it.each([...WITHOUT_HEIGHT, ...withHeight({ fixedHeaders: true }), { width: '450px', height: '300px', expectedWidth: 450, expectedHeight: 300 }])(SIZE_TEST, captionSizeTest(true));
    });

    describe('with fixedHeaders: false', () => {
        it.each(WITHOUT_HEIGHT)(SIZE_TEST, captionSizeTest(false));

        it.each(withHeight({ fixedHeaders: false }))(SIZE_TEST, captionSizeTest(false));
    });

    it.each([
        { virtualization: true, virtualizationMode: 'fixed' },
        { rowVirtualization: true, virtualizationMode: 'fixed' },
        { columnVirtualization: true, virtualizationMode: 'fixed' },
        { virtualization: true, virtualizationMode: 'continuous' },
    ])('renders above a grid with %o, as wide as it', async (virtualization) => {
        const $grid = await captionGrid({ fixedHeaders: true, width: 300, height: 300, ...virtualization });
        const p = parts($grid);

        expectCaptionOnTop($grid);
        expect(width(p.caption())).toBeCloseTo(300, 0);
        expect(height(p.container())).toBeCloseTo(300, 0);
    });

    it('renders above a grid without headers', async () => {
        const $grid = await captionGrid({ showHeader: false, width: '400px', height: '400px' });
        const p = parts($grid);

        expectCaptionOnTop($grid);
        expect(p.headersTable()).toHaveLength(0);
        expect(width(p.caption())).toBeCloseTo(400, 0);
        expect(height(p.container())).toBeCloseTo(400, 0);
    });

    it('follows the width of a grid 100% wide when its container is resized', async () => {
        const $dialog = track($('<div></div>').appendTo(fixture()), 'dialog');
        $dialog.dialog({ width: 700 });
        const $grid = await captionGrid({ fixedHeaders: true, width: '100%', height: '400px' }, { parent: $dialog[0] });
        const p = parts($grid);
        expectCaptionOnTop($grid);
        expect(height(p.container())).toBeCloseTo(400, 0);
        const wide = width(p.caption());
        expect(wide).toBeGreaterThan(600);

        $dialog.dialog('option', 'width', 400);

        expectCaptionOnTop($grid);
        expect(width(p.caption())).toBeLessThanOrEqual(400);
        expect(height(p.container())).toBeCloseTo(400, 0);
    });

    it('follows the width of the grid when the width option changes', async () => {
        const $grid = await captionGrid({ showHeader: false, width: '400px', height: '400px' });
        const p = parts($grid);

        $grid.igGrid('option', 'width', '500px');

        expectCaptionOnTop($grid);
        expect(width(p.caption())).toBeCloseTo(500, 0);
        expect(height(p.container())).toBeCloseTo(400, 0);
    });

    it('shows the HTML of the caption option when it is set at runtime', async () => {
        const $grid = await captionGrid({ caption: 'Northwind OData', width: null, height: null });
        const p = parts($grid);
        expect(p.caption().text()).toBe('Northwind OData');

        $grid.igGrid('option', 'caption', '<div>Northwind <b>OData</b></div>');

        expect(p.caption().html()).toBe('<div>Northwind <b>OData</b></div>');
    });

    it('is removed with its content when the grid is destroyed', async () => {
        const $grid = await captionGrid({ caption: "<div id='captionContent'>Products</div>", fixedHeaders: true });
        const p = parts($grid);
        expect(p.caption()).toHaveLength(1);

        $grid.igGrid('destroy');

        expect(p.caption()).toHaveLength(0);
        expect($('#captionContent')).toHaveLength(0);
    });

    describe('events', () => {
        it('fires captionRendering and then captionRendered with the caption container', async () => {
            const fired = [];
            const $grid = await captionGrid({
                width: null,
                height: null,
                captionRendering: (event, ui) => fired.push({ type: event.type, ui }),
                captionRendered: (event, ui) => fired.push({ type: event.type, ui }),
            });

            expect(fired.map(({ type }) => type)).toEqual(['iggridcaptionrendering', 'iggridcaptionrendered']);
            expect(fired[1].ui.captionContainer[0]).toBe(parts($grid).caption()[0]);
        });

        it('renders no caption and does not fire captionRendered when captionRendering is cancelled', async () => {
            const fired = [];
            const $grid = await captionGrid({
                width: null,
                height: null,
                captionRendering: (event) => {
                    fired.push(event.type);
                    event.preventDefault();
                },
                captionRendered: (event) => fired.push(event.type),
            });

            // captionRendering fires again each time the grid finds it has no caption yet.
            expect(fired).toContain('iggridcaptionrendering');
            expect(fired).not.toContain('iggridcaptionrendered');
            expect(parts($grid).caption()).toHaveLength(0);
            expect(parts($grid).container().children().first().attr('id')).not.toBe(`${parts($grid).id}_caption`);
        });
    });
});
