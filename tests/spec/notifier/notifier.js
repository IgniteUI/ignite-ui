// igNotifier as the notifier specs use it: created on a target element in the fixture, and read
// through what it shows. The editors show their warnings with it, and igValidator its messages.
import { expect } from 'vitest';
import { fixture, track, uniqueId } from '#harness';

/**
 * Creates an igNotifier with `options` on a new `<tag>` with `text` in the fixture and returns its
 * page object. `css` styles the target (a margin gives a popover room around it). The notifier is
 * destroyed after the test.
 */
export function createNotifier(options = {}, { tag = 'div', text = 'The notifier target', css = {} } = {}) {
    const $ = window.jQuery;
    const $target = $(`<${tag}></${tag}>`).attr('id', uniqueId(tag)).text(text)
        .css({ width: '200px', ...css })
        .appendTo(fixture());
    track($target, 'igNotifier');
    $target.igNotifier(options);
    return notifierOf($target);
}

/** The page object of the igNotifier on `$target`. Each accessor reads the widget afresh. */
export function notifierOf($target) {
    const call = (...args) => $target.igNotifier(...args);
    // The popover element changes when the mode changes, so it is never kept.
    const popover = () => $target.data('igNotifier').popover;
    const notifier = {
        target: $target,
        call,
        option: (...args) => call('option', ...args),
        /** Whether the notifier says it is shown. */
        visible: () => call('isVisible'),
        /** The popover (or, inline, the block after the target) with the message. */
        popover,
        /** The HTML of the message. */
        content: () => call('getContent'),
        /** The text of the message. */
        text: () => call('container').text(),
        /** The title from `headerTemplate`. */
        title: () => popover().find('.ui-igpopover-title'),
        /** The popover's position in pixels, as `getCoordinates` gives it. */
        coordinates() {
            const { top, left } = call('getCoordinates');
            return { top: parseFloat(top), left: parseFloat(left) };
        },
        /** Resolves once the popover has finished fading and sliding. */
        async settled() {
            await expect.poll(() => popover().is(':animated'), { message: 'the notifier is still animating' }).toBe(false);
        },
    };
    return notifier;
}
