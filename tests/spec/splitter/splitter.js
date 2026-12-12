// Page object for igSplitter: a container with two panels and the split bar between them. The bar
// holds two collapse buttons (one per panel, each with an arrow icon) and a resize handle.
//
// The split bar is 4px wide (or high) with a 1px transparent border on each side, so it takes 6px:
// a 600px splitter with a 400px first panel leaves 194px for the second.
import { expect } from 'vitest';
import { dragAndDrop, fixture, track, uniqueId } from '#harness';

const jq = () => window.jQuery;

export const LOREM = 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.';

/** The room the split bar takes, border included. */
export const BAR_SIZE = 6;

/**
 * Creates an igSplitter with `options` on a `<div>` in the fixture. The `<div>` holds `panels`
 * panels of Lorem Ipsum (2 by default), or the elements in `content` (HTML strings), as a page
 * writes them before it creates the splitter, and a unique id unless `id` is false. Returns the jQuery
 * object; it is destroyed after the test.
 */
export function createSplitter(options = {}, { panels = 2, content, parent = fixture(), id = uniqueId('splitter') } = {}) {
    const $ = jq();
    const $splitter = $('<div></div>').attr('id', id || null).appendTo(parent);
    for (const html of content ?? Array.from({ length: panels }, () => `<div>${LOREM}</div>`)) {
        $(html).appendTo($splitter);
    }
    track($splitter, 'igSplitter');
    $splitter.igSplitter(options);
    return $splitter;
}

export const firstPanel = ($splitter) => $splitter.igSplitter('firstPanel');
export const secondPanel = ($splitter) => $splitter.igSplitter('secondPanel');

/** The split bar: the element between the panels. */
export const bar = ($splitter) => $splitter.children().eq(1);

/** The collapse button of the first (`0`) or the second (`1`) panel. */
export const collapseButton = ($splitter, index) => bar($splitter).children().eq(index);

/** The arrow icon of a collapse button. */
export const arrow = ($splitter, index) => collapseButton($splitter, index).children('span');

/** The sizes of the two panels along the splitter: widths when vertical, heights when horizontal. */
export function panelSizes($splitter) {
    const size = isVertical($splitter) ? 'width' : 'height';
    return [firstPanel($splitter)[size](), secondPanel($splitter)[size]()];
}

/** The copies of a split bar that a drag shows under the pointer; they are appended to <body>. */
export function barCopies() {
    return jq()('body > .ui-igsplitter-splitbar-vertical, body > .ui-igsplitter-splitbar-horizontal');
}

/**
 * Checks that the split bar spans the splitter: its length across, border included, is `size` (the
 * splitter's height when vertical, its width when horizontal). It is 2px longer (its border comes on
 * top of the splitter's size; noticed, not logged), so up to 2px more passes, as the old page allowed.
 */
export function expectBarAcross($splitter, size) {
    const length = isVertical($splitter) ? bar($splitter).outerHeight() : bar($splitter).outerWidth();
    expect(length, 'the bar is shorter than the splitter').toBeGreaterThanOrEqual(size);
    expect(length, 'the bar is longer than the splitter').toBeLessThanOrEqual(size + 2);
}

function isVertical($splitter) {
    return $splitter.igSplitter('option', 'orientation') !== 'horizontal';
}

/**
 * Drags the split bar by `by` pixels along the splitter (right or down when positive), with the
 * mouse. The bar is grabbed 20px from its start, away from the collapse buttons in its middle.
 * During the drag a copy of the bar follows the pointer and the pointer is over that copy, so
 * `force` skips Playwright's check of what is under the pointer.
 */
export function dragBar($splitter, by) {
    const $bar = bar($splitter);
    const box = $bar[0].getBoundingClientRect();
    const vertical = isVertical($splitter);
    // Playwright measures positions inside the border (tests/README.md).
    const grab = vertical ? { x: $bar[0].clientWidth / 2, y: 20 } : { x: 20, y: $bar[0].clientHeight / 2 };
    const start = { x: box.left + $bar[0].clientLeft + grab.x, y: box.top + $bar[0].clientTop + grab.y };
    const body = document.body.getBoundingClientRect();
    return dragAndDrop($bar, document.body, {
        sourcePosition: grab,
        targetPosition: {
            x: start.x + (vertical ? by : 0) - body.left,
            y: start.y + (vertical ? 0 : by) - body.top,
        },
        steps: 5,
        force: true,
    });
}
