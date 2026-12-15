// igLayoutManager as the layout manager specs use it: created on a <div> in the fixture (with
// markup of its own or empty), and measured. It lays out its children in one of four modes:
// border (header, footer and left, center and right regions), flow, vertical, or grid (absolutely
// positioned items in rows and columns, which it moves again when the window is resized).
import { fixture, loadIgnite, track, uniqueId } from '#harness';

export function loadLayoutManager() {
    return loadIgnite({ modules: ['igLayoutManager'] });
}

/**
 * Creates igLayoutManager with `options` on a new <div> with `markup` inside in the fixture, styled
 * with `css`. The harness destroys it after the test.
 */
export function createLayoutManager(options, { markup = '', css = {} } = {}) {
    const $element = window.jQuery(`<div>${markup}</div>`).attr('id', uniqueId('layout')).css(css).appendTo(fixture());
    track($element, 'igLayoutManager');
    return $element.igLayoutManager(options);
}

/** The window resize handlers jQuery holds. */
export function windowResizeHandlers() {
    return (window.jQuery._data(window, 'events')?.resize ?? []).length;
}

/** The sum of the heights of the children of `$element`. */
export function childrenHeight($element) {
    return $element.children().toArray().reduce((sum, child) => sum + child.offsetHeight, 0);
}
