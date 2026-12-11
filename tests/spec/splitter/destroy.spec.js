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

    // Known bug SPLITTER-REGISTRY, #2372 (tests/README.md): destroy finds its entry in the page's
    // list of splitters by the element's id. Without an id it takes the first entry that has none,
    // so the list keeps the destroyed element and loses a splitter that is still there.
    it('leaves the page\'s list of splitters when its element has no id', () => {
        const $first = createSplitter({ width: 600, height: 100 }, { id: false });
        const $second = createSplitter({ width: 600, height: 100 }, { id: false });

        $second.igSplitter('destroy');

        expect(registered()).toContain($first[0]);
        expect(registered()).not.toContain($second[0]);
    });

    // Known bug SPLITTER-REGISTRY, #2372 (tests/README.md): a resize lays out the other splitters
    // in the list (resizeOtherSplitters), and the destroyed one there has no instance.
    it('resizes a splitter without an id after another one without an id is destroyed', () => {
        const $first = createSplitter({ width: 600, height: 100 }, { id: false });
        const $second = createSplitter({ width: 600, height: 100 }, { id: false });
        $second.igSplitter('destroy');

        expect(() => $first.igSplitter('setFirstPanelSize', 100)).not.toThrow();
        expect($first.igSplitter('firstPanel').width()).toBe(100);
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
