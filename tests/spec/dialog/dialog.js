// igDialog turns its target element into the dialog: the element gets the classes `ui-igdialog
// ui-dialog …`, its children move into a content `<div class="ui-igdialog-content">`, a header
// (`.ui-igdialog-header`: image, caption, then the buttons close, maximize, minimize and pin, floated
// right) is put before the content and an optional footer (`.ui-igdialog-footer`) after it. jQuery UI
// adds the resize handles (`.ui-resizable-<direction>`). A modal dialog puts an overlay `<div
// class="ui-igdialog-overlay">` right before itself, and before that an invisible `<iframe>` shim that
// all igDialogs share.
//
// This file knows that markup and drives the header and the resize handles with real input, so the
// specs read as behaviour.
import { dragAndDrop, fixture, track, trigger, uniqueId } from '#harness';

/**
 * Creates an igDialog on a `<div>` with a unique id and the given content (HTML or elements), in
 * `parent` (the fixture by default). The dialog is destroyed after the test.
 */
export function createDialog(options = {}, { content = '', parent = fixture() } = {}) {
    const $element = window.jQuery('<div></div>').attr('id', uniqueId('dialog')).append(content).appendTo(parent);
    track($element, 'igDialog');
    return $element.igDialog(options);
}

/** The header. */
export function header($dialog) {
    return $dialog.children('.ui-igdialog-header');
}

/** The caption in the header. */
export function headerText($dialog) {
    return header($dialog).children('.ui-igdialog-headertext');
}

/** The image in the header, shown with `imageClass`. */
export function headerImage($dialog) {
    return header($dialog).children('.ui-igdialog-headerimage');
}

/** A header button by name: `close`, `minimize`, `maximize` or `pin`. */
export function headerButton($dialog, name) {
    return header($dialog).children(`a.ui-igdialog-button${name}`);
}

/** The area that holds what the target element held. */
export function content($dialog) {
    return $dialog.children('.ui-igdialog-content');
}

/** The footer, shown with `showFooter`. */
export function footer($dialog) {
    return $dialog.children('.ui-igdialog-footer');
}

/** The resize handles, or the one for a direction (`se`, `n`, …). */
export function resizeHandles($dialog, direction) {
    return $dialog.children(direction ? `.ui-resizable-${direction}` : '.ui-resizable-handle');
}

/** The overlay of a modal dialog, right before it. */
export function overlay($dialog) {
    return $dialog.prev('.ui-igdialog-overlay');
}

/** The `<iframe>` shim before the overlay of a modal dialog. */
export function overlayShim($dialog) {
    return overlay($dialog).prev('iframe');
}

/** The box of the dialog in viewport coordinates. */
export function box($dialog) {
    return $dialog[0].getBoundingClientRect();
}

/**
 * Drags the header with the mouse by `dx`, `dy` pixels. The header is grabbed 20 px from its left
 * edge, on the caption and away from the buttons, and moved in five steps.
 */
export function dragHeaderBy($dialog, dx, dy) {
    const $header = header($dialog);
    return dragBy($header, { x: 20, y: Math.floor($header[0].clientHeight / 2) }, dx, dy);
}

/** Drags a resize handle (`se`, `n`, …) with the mouse by `dx`, `dy` pixels, from its middle. */
export function dragResizeHandleBy($dialog, direction, dx, dy) {
    const $handle = resizeHandles($dialog, direction);
    return dragBy($handle, { x: Math.floor($handle[0].clientWidth / 2), y: Math.floor($handle[0].clientHeight / 2) }, dx, dy);
}

/**
 * Drags the header with one finger by `dx`, `dy` pixels: touchstart, a touchmove where the finger
 * went down (igDialog starts dragging there), a touchmove to the end point, touchend.
 *
 * Synthetic events: the test browser has no touch screen and Vitest's userEvent has no touch
 * gestures. igDialog reads the touch points from `originalEvent.touches` and drives jQuery UI's
 * draggable itself, so the events carry just that.
 */
export function touchDragHeaderBy($dialog, dx, dy) {
    const $header = header($dialog);
    const area = $header[0].getBoundingClientRect();
    const x = area.left + 20 + window.scrollX;
    const y = area.top + area.height / 2 + window.scrollY;
    const touches = (points) => ({ originalEvent: { touches: points.map(([pageX, pageY]) => ({ pageX, pageY })) } });
    trigger($header, 'touchstart', touches([[x, y]]));
    trigger($header, 'touchmove', touches([[x, y]]));
    trigger($header, 'touchmove', touches([[x + dx, y + dy]]));
    trigger($header, 'touchend', touches([]));
}

/**
 * Presses the mouse on `$element` at `grab`, moves it by `dx`, `dy` and releases it. Playwright
 * measures `grab` from the top left corner inside the element's border. The drop point is given
 * relative to <body> (which has no border): the element follows the pointer, so `force` skips
 * Playwright's check of what is under the pointer there.
 */
function dragBy($element, grab, dx, dy) {
    const element = $element[0];
    const area = element.getBoundingClientRect();
    const body = document.body.getBoundingClientRect();
    const from = { x: area.left + element.clientLeft + grab.x, y: area.top + element.clientTop + grab.y };
    return dragAndDrop($element, document.body, {
        sourcePosition: grab,
        targetPosition: { x: from.x + dx - body.left, y: from.y + dy - body.top },
        steps: 5,
        force: true,
    });
}
