// igSplitter options and sizes: width and height changed at runtime in either orientation, sizes
// and limits in percentages, setFirstPanelSize and setSecondPanelSize, disabled, the layout after a
// window resize, and the options that cannot be set.
import { afterEach, describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { fixture, loadIgnite, recordEvents } from '#harness';
import { BAR_SIZE, LOREM, bar, createSplitter, expectBarAcross, firstPanel, secondPanel } from './splitter.js';

const $ = await loadIgnite({ modules: ['igSplitter'] });

/** Sizes are fractions of a pixel after a resize; the old page allowed 3px either way, these 1px. */
function expectNear(actual, expected) {
    expect(actual.length).toBe(expected.length);
    actual.forEach((value, i) => expect(Math.abs(value - expected[i]), `${actual} near ${expected}`).toBeLessThanOrEqual(1));
}

/** The splitter's option and the box sizes of its panels along `dimension` (width or height). */
function sizes($splitter, dimension) {
    const outer = dimension === 'width' ? 'outerWidth' : 'outerHeight';
    return [$splitter.igSplitter('option', dimension), firstPanel($splitter)[outer](), secondPanel($splitter)[outer]()];
}

describe('igSplitter width and height at runtime', () => {
    // A 500×500 splitter, its first panel 400px. Changing the size along the splitter (width when
    // vertical, height when horizontal) keeps the second panel's share of it (94 of 500); changing
    // the size across makes both panels as wide or as high as the splitter.
    // [orientation, [option, value, [first, second]] in order]
    const along = (size) => [size - (size * 94 / 500), size * 94 / 500 - BAR_SIZE];
    it.each([
        ['horizontal', [['width', 300, [300, 300]]]],
        ['horizontal', [['width', 800, [800, 800]]]],
        ['horizontal', [['height', 300, along(300)]]],
        ['horizontal', [['height', 800, along(800)]]],
        ['vertical', [['width', 300, along(300)]]],
        ['vertical', [['width', 800, along(800)]]],
        ['vertical', [['height', 300, [300, 300]]]],
        ['vertical', [['height', 800, [800, 800]]]],
        ['horizontal', [['width', 800, [800, 800]], ['height', 800, along(800)]]],
        ['vertical', [['width', 800, along(800)], ['height', 800, [800, 800]]]],
        ['horizontal', [['width', 300, [300, 300]], ['height', 300, along(300)]]],
        ['vertical', [['width', 300, along(300)], ['height', 300, [300, 300]]]],
        ['horizontal', [['height', 800, along(800)], ['width', 300, [300, 300]]]],
        ['vertical', [['height', 800, [800, 800]], ['width', 300, along(300)]]],
        ['horizontal', [['height', 300, along(300)], ['width', 800, [800, 800]]]],
        ['vertical', [['height', 300, [300, 300]], ['width', 800, along(800)]]],
        ['horizontal', [['width', 300, [300, 300]], ['width', 800, [800, 800]]]],
        ['vertical', [['height', 300, [300, 300]], ['height', 800, [800, 800]]]],
    ])('resizes the panels of a %s splitter when %j is set', (orientation, steps) => {
        const $splitter = createSplitter({ width: 500, height: 500, orientation, panels: [{ size: 400 }, { size: 100 }] });

        for (const [option, value, panels] of steps) {
            $splitter.igSplitter('option', option, value);

            expectNear(sizes($splitter, option), [value, ...panels]);
        }
    });

    it('keeps the panels as high as the splitter when the height of a vertical splitter changes after its width', () => {
        // The old page expected 283px for the second panel here: it measured inside the scrollbar
        // that the 50px wide panel shows.
        const $splitter = createSplitter({ width: 500, height: 500, panels: [{ size: 400 }, { size: 200 }] });

        $splitter.igSplitter('option', 'width', 300);
        expectNear(sizes($splitter, 'width'), [300, ...along(300)]);
        $splitter.igSplitter('option', 'height', 300);

        expectNear(sizes($splitter, 'height'), [300, 300, 300]);
    });
});

describe('igSplitter sizes in percentages', () => {
    it('sizes itself and its panels in percentages of their containers', () => {
        const $splitter = createSplitter({ width: '90%', height: 400, panels: [{ size: '30%' }, { size: '70%' }] });
        const width = $splitter.width();

        expectNear([width], [$(fixture()).width() * 0.9]);
        expect($splitter.height()).toBe(400);
        expectNear([firstPanel($splitter).width()], [width * 0.3]);
        expectNear([secondPanel($splitter).width()], [width * 0.7 - BAR_SIZE]);
        expect(bar($splitter).width()).toBe(4);
        expectBarAcross($splitter, 400);
        for (const $part of [firstPanel($splitter), secondPanel($splitter)]) {
            expect($part.outerHeight()).toBe(400);
        }
    });

    it('sets the size of the first panel in percentages with setFirstPanelSize', () => {
        const $splitter = createSplitter({ width: '90%', height: 400, panels: [{ size: '30%' }, { size: '70%' }] });
        const width = $splitter.width();

        $splitter.igSplitter('setFirstPanelSize', '10%');

        expectNear([firstPanel($splitter).width(), secondPanel($splitter).width()], [width * 0.1, width * 0.9 - BAR_SIZE]);
        expectNear([$splitter.width()], [width]);
        expect(bar($splitter).width()).toBe(4);
        expectBarAcross($splitter, 400);
    });

    it('sets the size of the second panel in percentages with setSecondPanelSize', () => {
        const $splitter = createSplitter({ width: '90%', height: 400, panels: [{ size: '30%' }, { size: '70%' }] });
        const width = $splitter.width();

        $splitter.igSplitter('setSecondPanelSize', '20%');

        expectNear([firstPanel($splitter).width(), secondPanel($splitter).width()], [width * 0.8, width * 0.2 - BAR_SIZE]);
        expect(bar($splitter).width()).toBe(4);
        expectBarAcross($splitter, 400);
    });

    it('sets the size of a panel in pixels with setFirstPanelSize', () => {
        const $splitter = createSplitter({ width: 600, height: 400 });

        $splitter.igSplitter('setFirstPanelSize', '150px');

        expect([firstPanel($splitter).width(), secondPanel($splitter).width()]).toEqual([150, 600 - 150 - BAR_SIZE]);
    });

    // [panels, [[panel, limit, percent of the splitter's width or pixels]]]
    it.each([
        ['min and max in pixels and percentages', [{ size: '550px', min: '200px', max: '75%' }, { max: '30%', min: '40%' }],
            [[0, 'min', '200px'], [0, 'max', '75%'], [1, 'min', '40%'], [1, 'max', '30%']]],
        ['min in percentages, with a first panel larger than the splitter', [{ size: '2000px', min: '80%' }, { min: '30%' }],
            [[0, 'min', '80%'], [1, 'min', '30%']]],
        ['max in percentages and as a number of pixels', [{ size: '60%', min: '200px', max: '75%' }, { max: 60, min: '20%' }],
            [[0, 'max', '75%'], [1, 'max', '60px']]],
    ])('turns %s into pixels of its width', (what, panels, limits) => {
        const $splitter = createSplitter({ height: '300px', width: '100%', panels }, { content: [`<div style="overflow: auto">${LOREM}</div>`, `<div>${LOREM}</div>`] });
        const width = $splitter.width();

        expectNear([width], [$(fixture()).width()]);
        expect($splitter.height()).toBe(300);
        for (const [index, limit, value] of limits) {
            const pixels = value.endsWith('%') ? width * parseFloat(value) / 100 : parseFloat(value);
            expectNear([$splitter.igSplitter('option', 'panels')[index][limit]], [pixels]);
        }
    });
});

describe('igSplitter disabled option', () => {
    it('keeps the disabled option it is created with', () => {
        const $splitter = createSplitter({ width: 600, height: 480, disabled: true, panels: [{ size: 400 }, { size: 100, collapsible: true }] }, { panels: 0 });

        expect($splitter.igSplitter('option', 'disabled')).toBe(true);
    });
});

describe('igSplitter window resize', () => {
    afterEach(async () => {
        await page.viewport(1280, 1024);
    });

    // Bug 201856: panels in percentages did not follow a window resize.
    it('lays out again when the window is resized, with layoutRefreshing and layoutRefreshed', async () => {
        const $splitter = createSplitter({ width: '100%', height: 300, panels: [{ size: '30%' }, { size: '70%' }] });
        const events = recordEvents($splitter, ['igsplitterlayoutrefreshing', 'igsplitterlayoutrefreshed']);

        await page.viewport(800, 1024);
        await expect.poll(() => events.length).toBeGreaterThan(0);

        expect(events.map(({ type }) => type).slice(0, 2)).toEqual(['igsplitterlayoutrefreshing', 'igsplitterlayoutrefreshed']);
        expect(events.every(({ ui }) => ui.owner === $splitter.data('igSplitter'))).toBe(true);
        const width = $splitter.width();
        expect(width).toBe($(fixture()).width());
        expect(width).toBeLessThanOrEqual(800);
        expectNear([firstPanel($splitter).width(), secondPanel($splitter).width()], [width * 0.3, width * 0.7 - BAR_SIZE]);
    });
});

describe('igSplitter errors', () => {
    it('refuses more than two panels', () => {
        const $element = $('<div></div>').appendTo(fixture());

        expect(() => $element.igSplitter({ panels: [{ collapsible: true }, { collapsible: false }, { collapsible: true }] }))
            .toThrowError(new Error($.ig.Splitter.locale.errorPanels));
        expect($.ig.Splitter.locale.errorPanels).toBe('The number of panels have to be no more than two.');
        $element.igSplitter('destroy');
    });

    it('refuses an element with more than two children', () => {
        const $element = $('<div></div>').append('<div></div><div></div><div></div>').appendTo(fixture());

        expect(() => $element.igSplitter({})).toThrowError(new Error($.ig.Splitter.locale.errorPanels));
        $element.igSplitter('destroy');
    });

    it.each([
        ['orientation', 'vertical'],
        ['panels', []],
    ])('refuses to change %s after it is created', (option, value) => {
        const $splitter = createSplitter({
            orientation: 'horizontal', panels: [{ size: '50%', min: '40%', max: '55%', collapsed: true, collapsible: true }, { collapsible: true }],
        });

        expect(() => $splitter.igSplitter('option', option, value)).toThrowError(new Error($.ig.Splitter.locale.errorSettingOption));
    });
});
