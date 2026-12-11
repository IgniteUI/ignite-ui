// igSplitter destroy: the element gets its markup back, and nothing of the splitter stays behind in
// the page (handlers on document and window, its entry in the page's list of splitters, elements
// it added to <body>).
import { describe, expect, it } from 'vitest';
import { fixture, loadIgnite, track } from '#harness';
import { LOREM, barCopies, createSplitter, dragBar } from './splitter.js';

const $ = await loadIgnite({ modules: ['igSplitter'] });

/** The handlers jQuery holds for `type` on `target` (document, window). */
const handlers = (target, type) => ($._data(target, 'events')?.[type] ?? []).length;
/** The splitters the page keeps a list of, to lay out the others when one changes. */
const registered = () => ($.data(document.body, 'ig-splitters') ?? []).map(($element) => $element[0]);

describe('igSplitter destroy', () => {
    it('gives its element back its own markup, without the classes, the bar or the instance', () => {
        const $splitter = createSplitter({
            width: 600, height: 400, orientation: 'horizontal', panels: [{ size: 100, collapsible: true }, { size: 300, collapsible: true }],
        });

        $splitter.igSplitter('destroy');

        expect($splitter.html()).toBe(`<div>${LOREM}</div><div>${LOREM}</div>`);
        expect($splitter.attr('class') ?? '').toBe('');
        expect($splitter.data('igSplitter')).toBeUndefined();
    });

    it('removes its handlers from document and window', () => {
        const before = { mouseup: handlers(document, 'mouseup'), mousemove: handlers(document, 'mousemove'), resize: handlers(window, 'resize') };
        const $splitter = createSplitter({ width: 600, height: 400 });
        expect(handlers(document, 'mousemove')).toBe(before.mousemove + 1);

        $splitter.igSplitter('destroy');

        expect({ mouseup: handlers(document, 'mouseup'), mousemove: handlers(document, 'mousemove'), resize: handlers(window, 'resize') }).toEqual(before);
    });

    it('leaves the page\'s list of splitters', () => {
        const $splitter = createSplitter({ width: 600, height: 400 });
        expect(registered()).toContain($splitter[0]);

        $splitter.igSplitter('destroy');

        expect(registered()).not.toContain($splitter[0]);
    });

    // #2372: until it was fixed, destroy found its entry in the page's list of splitters by the
    // element's id. Without an id it took the first entry that had none, so the list kept the
    // destroyed element and lost a splitter that was still there.
    it('leaves the page\'s list of splitters when its element has no id', () => {
        const $first = createSplitter({ width: 600, height: 100 }, { id: false });
        const $second = createSplitter({ width: 600, height: 100 }, { id: false });

        $second.igSplitter('destroy');

        expect(registered()).toContain($first[0]);
        expect(registered()).not.toContain($second[0]);
    });

    // #2372: until it was fixed, a resize laid out the other splitters in the list
    // (resizeOtherSplitters) and threw on the destroyed one left there, which had no instance.
    it('resizes a splitter without an id after another one without an id is destroyed', () => {
        const $first = createSplitter({ width: 600, height: 100 }, { id: false });
        const $second = createSplitter({ width: 600, height: 100 }, { id: false });
        $second.igSplitter('destroy');

        expect(() => $first.igSplitter('setFirstPanelSize', 100)).not.toThrow();
        // The box: the 100px-high panel scrolls its text, and jQuery 3 and 4 leave the scrollbar out
        // of .width() (1.9 does not).
        expect($first.igSplitter('firstPanel').outerWidth()).toBe(100);
    });

    // #2372: until it was fixed, destroy took the first entry out of the page's list of splitters
    // when it did not find its own, as for a splitter whose creation threw before it was listed.
    it('leaves the page\'s list of splitters as it is when a splitter that could not be created is destroyed', () => {
        const $splitter = createSplitter({ width: 600, height: 100 });
        const $element = track($('<div></div>').append('<div></div><div></div><div></div>').appendTo(fixture()), 'igSplitter');
        expect(() => $element.igSplitter({})).toThrowError(new Error($.ig.Splitter.locale.errorPanels));
        const before = registered();
        expect(before).toContain($splitter[0]);

        $element.igSplitter('destroy');

        expect(registered()).toEqual(before);
    });

    it('leaves nothing in <body> after a drag', async () => {
        const $splitter = createSplitter({ width: '100%', height: 300, panels: [{ size: '50%' }, { size: '50%' }] });
        await dragBar($splitter, 40);
        const outside = () => [...document.body.children].filter((element) => !element.contains(fixture()) && element.matches('[class*="igsplitter"], .calc-size-clone'));

        $splitter.igSplitter('destroy');

        expect(barCopies()).toHaveLength(0);
        expect(outside()).toEqual([]);
    });

    it('can be created again on the same element', () => {
        const $splitter = createSplitter({ width: 600, height: 400 });
        $splitter.igSplitter('destroy');

        track($splitter, 'igSplitter');
        $splitter.igSplitter({ width: 600, height: 400, orientation: 'horizontal' });

        expect($splitter.children()).toHaveLength(3);
        expect($splitter.children().eq(1)[0]).toHaveClass('ui-igsplitter-splitbar-horizontal');
    });
});
