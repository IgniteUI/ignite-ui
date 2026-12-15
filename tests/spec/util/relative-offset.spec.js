// $.ig.util.getRelativeOffset: where the closest positioned ancestor of an element is (less its
// scroll), which drop-downs use to place themselves next to an element inside a positioned container.
import { describe, expect, it } from 'vitest';
import { fixture, loadIgnite } from '#harness';

const $ = await loadIgnite({ modules: ['infragistics.util.jquery'], theme: false });

const render = (html) => $(html).appendTo(fixture());
const absolute = 'position: absolute; left: 300px; top: 200px;';

describe('$.ig.util.getRelativeOffset', () => {
    it('gives the offset of a relatively positioned parent', () => {
        const $container = render('<div style="position: relative; padding: 15px 25px;"><span>Span</span></div>');
        const $span = $container.find('span');

        expect($.ig.util.getRelativeOffset($span)).toEqual($container.offset());
        // The padding keeps the span away from the corner of its parent.
        expect($span.offset()).not.toEqual($container.offset());
    });

    it('gives the offset of an absolutely positioned parent', () => {
        const $container = render(`<div style="${absolute}"><table><tr><td>Cell</td></tr></table></div>`);

        expect($.ig.util.getRelativeOffset($container.find('table'))).toEqual({ left: 300, top: 200 });
    });

    it('skips static ancestors up to the closest positioned one', () => {
        const $container = render(
            `<div style="${absolute} height: 500px; padding: 20px;">` +
            '<div style="position: static; padding: 10px;"><span style="position: static;">Span</span></div></div>');
        const $span = $container.find('span');

        expect($.ig.util.getRelativeOffset($span)).toEqual({ left: 300, top: 200 });
        // The padding keeps the static parent away from the corner of the positioned ancestor.
        expect($span.parent().offset()).toEqual({ left: 320, top: 220 });
    });

    it('takes the scroll of the positioned ancestor off its offset', () => {
        const $container = render(
            `<div style="${absolute} width: 100px; height: 100px; overflow: auto;">` +
            '<div style="width: 400px; height: 400px;"><span>Span</span></div></div>');
        $container.scrollLeft(40).scrollTop(30);

        expect($.ig.util.getRelativeOffset($container.find('span'))).toEqual({ left: 300 - 40, top: 200 - 30 });
    });

    it('gives 0, 0 when no ancestor is positioned', () => {
        const $span = render('<div><span>Span</span></div>').find('span');

        expect($.ig.util.getRelativeOffset($span)).toEqual({ left: 0, top: 0 });
    });
});
