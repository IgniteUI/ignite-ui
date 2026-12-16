// igPopover rendering: the popover it puts into <body>, its parts, its content and its size.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { createPopover, popoverOf } from './popover.js';

await loadIgnite({ modules: ['igPopover'] });

const WITH_HEADER = { direction: 'right', contentTemplate: 'The logo', headerTemplate: { closeButton: true, title: 'No title' } };

describe('igPopover rendering', () => {
    it('renders its popover hidden into <body>, with ids made from the id of its element', () => {
        const $target = createPopover(WITH_HEADER, { html: 'Logo' });
        const id = $target.attr('id');
        const p = popoverOf($target);

        expect(p.popover().parent()[0]).toBe(document.body);
        expect(p.shown()).toBe(false);
        expect(p.popover().attr('id')).toBe(`${id}_popover`);
        expect([...p.popover()[0].classList]).toEqual(expect.arrayContaining(['ui-widget', 'ui-igpopover']));
        expect(p.arrow().attr('id')).toBe(`${id}_popover_arrow`);
        expect(p.frame().attr('id')).toBe(`${id}_popover_contentFrame`);
        expect([...p.frame()[0].classList]).toEqual(expect.arrayContaining(['ui-widget-content', 'ui-corner-all']));
        expect(p.closeButton().attr('id')).toBe(`${id}_popover_closeBtn`);
        expect(p.title().attr('id')).toBe(`${id}_popover_title`);
        expect(p.content().attr('id')).toBe(`${id}_popover_contentInner`);
        expect($target.children()).toHaveLength(0);
    });

    it('shows its title, its close button, its content and an arrow pointing at its element', () => {
        const $target = createPopover(WITH_HEADER, { html: 'Logo', style: 'margin: 100px; width: 160px; height: 100px' });
        const p = popoverOf($target);

        $target.igPopover('show');

        expect(p.shown()).toBe(true);
        for (const [name, $part] of [['frame', p.frame()], ['arrow', p.arrow()], ['title', p.title()], ['close button', p.closeButton()], ['content', p.content()]]) {
            expect($part.is(':visible'), `${name} visible`).toBe(true);
        }
        expect(p.title().text()).toBe('No title');
        expect(p.content().text()).toBe('The logo');
        expect(p.arrowDirection()).toBe('right');
    });

    it('renders no title and no close button by default', () => {
        const $target = createPopover({ contentTemplate: 'The logo' });
        const p = popoverOf($target);

        $target.igPopover('show');

        expect(p.title()).toHaveLength(0);
        expect(p.closeButton()).toHaveLength(0);
        expect(p.content().text()).toBe('The logo');
    });

    it.each([
        ['the contentTemplate string', { contentTemplate: '<b>Bold</b> text' }, {}, () => 'Bold text'],
        [
            'what the contentTemplate function returns, called on its element',
            { contentTemplate() { return `For ${this.id}`; } }, {}, ($target) => `For ${$target.attr('id')}`,
        ],
        ['the title of its element without a contentTemplate', {}, { attrs: { title: 'From the title' } }, () => 'From the title'],
        // A title is text: the browser's own tooltip shows "<b>" in it as it is.
        ['the title of its element as text, "<" and "&" included', {}, { attrs: { title: 'Fish & <b>chips</b>' } }, () => 'Fish & <b>chips</b>'],
    ])('shows %s', (_, options, element, expected) => {
        const $target = createPopover(options, element);
        const p = popoverOf($target);

        $target.igPopover('show');

        expect(p.content().text()).toBe(expected($target));
    });

    // The replacement the changelog gives to pages that put markup in titles they trust.
    it('shows the markup of its element\'s title with a contentTemplate that returns the title', () => {
        const $target = createPopover({ contentTemplate() { return this.getAttribute('title'); } }, { attrs: { title: 'Line 1<br/><b>Line 2</b>' } });
        const p = popoverOf($target);

        $target.igPopover('show');

        expect(p.content().find('br')).toHaveLength(1);
        expect(p.content().find('b').text()).toBe('Line 2');
    });

    it.each([
        ['width and height', { width: 400, height: 300, maxWidth: '450px', maxHeight: '450px' }, [400, 300]],
        ['maxWidth and maxHeight over a larger width and height', { width: 600, height: 500, maxWidth: 450, maxHeight: '350px' }, [450, 350]],
        ['minWidth for a short content', { minWidth: 120, contentTemplate: 'Hi' }, [120, null]],
    ])('sizes its frame by %s', (_, options, [width, height]) => {
        const $target = createPopover({ contentTemplate: 'The logo', ...options });
        const p = popoverOf($target);

        $target.igPopover('show');

        expect(p.frame().width()).toBe(width);
        if (height !== null) {
            expect(p.frame().height()).toBe(height);
        }
    });
});
