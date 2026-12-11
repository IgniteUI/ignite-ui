// igPopover destroy: takes the popover out of the page and its handlers off its targets and the
// window.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { createPopover, popoverOf } from './popover.js';

const $ = await loadIgnite({ modules: ['igPopover'] });

/** The jQuery handlers bound on an element (or the window) in igPopover's namespace, as `type.namespace`. */
function popoverHandlers(element) {
    return Object.values($._data(element, 'events') ?? {}).flat()
        .filter(({ namespace }) => typeof namespace === 'string' && namespace.split('.').includes('popover'))
        .map(({ type, namespace }) => `${type}.${namespace}`);
}

describe('igPopover destroy', () => {
    it('removes the popover with its frame, arrow, close button and title from the page', () => {
        const $target = createPopover({
            direction: 'right',
            contentTemplate: 'The logo',
            headerTemplate: { closeButton: true, title: 'No title' },
        }, { html: 'Logo' });
        const p = popoverOf($target);
        $target.igPopover('show');
        const parts = [p.popover(), p.frame(), p.arrow(), p.closeButton(), p.title(), p.content()].map(($part) => $part[0]);
        expect(parts.every((part) => document.documentElement.contains(part))).toBe(true);

        $target.igPopover('destroy');

        expect(parts.filter((part) => document.documentElement.contains(part))).toEqual([]);
        expect($target.data('igPopover')).toBeUndefined();
        expect(document.documentElement.contains($target[0])).toBe(true);
    });

    it.each([
        ['its element', {}, '', ($element) => [$element[0]]],
        ['the elements its selectors match', { selectors: 'span' }, '<span title="One">One</span><span title="Two">Two</span>', ($element) => $element.children('span').toArray()],
    ])('removes its handlers from %s', (_, options, html, targetsOf) => {
        const $element = createPopover({ showOn: 'click', ...options }, { html });
        const targets = targetsOf($element);
        expect(targets.map(popoverHandlers).flat()).not.toEqual([]);

        $element.igPopover('destroy');

        expect(targets.map(popoverHandlers).flat()).toEqual([]);
    });

    // Known bug POPOVER-RESIZE-LEAK, #2308 (tests/README.md): destroy unbinds a different function
    // from the one _create bound, so the window keeps a resize handler, and with it the popover.
    it('removes its window resize handler', () => {
        const before = popoverHandlers(window).length;
        const $target = createPopover({ contentTemplate: 'The logo' });
        expect(popoverHandlers(window)).toHaveLength(before + 1);

        $target.igPopover('destroy');

        expect(popoverHandlers(window)).toHaveLength(before);
    });
});
