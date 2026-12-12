// Which scrollbars igScroll renders: a custom one (scrollbarType "custom", the default) for each way
// its content is larger than the element, native ones (scrollbarType "native"), or none; and where
// it puts them.
import { describe, expect, it } from 'vitest';
import { fixture, loadIgnite } from '#harness';
import { content } from './data.js';
import { mountScroll, parts } from './scroll.js';

const $ = await loadIgnite({ modules: ['igScroll'] });

describe('igScroll rendering', () => {
    it('creates an igScroll on the element and moves what the element held into its container', () => {
        const $scroll = mountScroll();
        const p = parts($scroll);

        expect($scroll.igScroll('instance')).toBeInstanceOf($.ui.igScroll);
        expect(p.container().parent()[0]).toBe($scroll[0]);
        expect(p.content().parent()[0]).toBe(p.container()[0]);
        expect(p.content().children('table')).toHaveLength(1);
        expect($scroll.children('table')).toHaveLength(0);
    });

    // The content is 600 × 75 (none), 600 × 875 (vertical), 800 × 75 (horizontal) or 800 × 1375
    // (both) px, in a 600 × 400 px element.
    it.each([
        { scrollbars: 'no scrollbars', what: 'smaller than the element', content: 'none', type: 'custom', vBar: null, hBar: null },
        { scrollbars: 'only a vertical custom scrollbar', what: 'taller than the element', content: 'vertical', type: 'custom', vBar: 'igscroll-vcontainer', hBar: null },
        { scrollbars: 'only a horizontal custom scrollbar', what: 'wider than the element', content: 'horizontal', type: 'custom', vBar: null, hBar: 'igscroll-hcontainer' },
        { scrollbars: 'both custom scrollbars', what: 'larger than the element both ways', content: 'both', type: 'custom', vBar: 'igscroll-vcontainer', hBar: 'igscroll-hcontainer' },
        { scrollbars: 'no scrollbars', what: 'larger than the element both ways', content: 'both', type: 'none', vBar: null, hBar: null },
        { scrollbars: 'both native scrollbars', what: 'larger than the element both ways', content: 'both', type: 'native', vBar: 'igscroll-vnative-outer', hBar: 'igscroll-hnative-outer' },
    ])('renders $scrollbars for content $what with scrollbarType $type', ({ content: size, type, vBar, hBar }) => {
        const $scroll = mountScroll({ scrollbarType: type }, { content: content[size]() });
        const p = parts($scroll);

        for (const [$bar, css] of [[p.vBar(), vBar], [p.hBar(), hBar]]) {
            if (css) {
                expect($bar).toHaveLength(1);
                expect($bar[0]).toHaveClass(css);
                expect($bar.parent()[0]).toBe($scroll[0]);
            } else {
                expect($bar).toHaveLength(0);
            }
        }
    });

    it('puts its native scrollbars into the elements given as scrollbarVParent and scrollbarHParent', () => {
        const $vParent = $('<div style="float: left;"></div>').appendTo(fixture());
        const $hParent = $('<div style="float: left;"></div>').appendTo(fixture());

        const $scroll = mountScroll({ scrollbarType: 'native', scrollbarVParent: $vParent, scrollbarHParent: $hParent });

        const p = parts($scroll);
        expect(p.vBar().parent()[0]).toBe($vParent[0]);
        expect(p.hBar().parent()[0]).toBe($hParent[0]);
        expect($scroll.find('.igscroll-vnative-outer, .igscroll-hnative-outer')).toHaveLength(0);
    });
});
