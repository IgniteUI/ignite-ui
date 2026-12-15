// The state of an igToolbarButton as the specs look at it, and the mouse button held down on it.
//
// igToolbarButton is an igButton (infragistics.ui.shared.js) that stays pressed: a click selects it
// (its `isSelected` option, shown with the class `ui-state-active`) and the next click deselects it.
// With `allowToggling` false it is a plain button, which shows `ui-state-active` only while the mouse
// button is down on it. It renders into the element it is created on. igToolbar makes its collapse
// button and its button items of it, so the toolbar's specs use this page object too.
import { userEvent } from 'vitest/browser';

/** The state of the igToolbarButton on `$element`. Each accessor reads the DOM afresh. */
export function toolbarButton($element) {
    return {
        /** Whether it shows as selected or pressed. */
        active: () => $element.hasClass('ui-state-active'),
        /** Whether it shows the hover state. */
        hovered: () => $element.hasClass('ui-state-hover'),
        /** Its `isSelected` option. */
        selected: () => $element.igToolbarButton('option', 'isSelected'),
        /** The <span> of its primary icon (`icons.primary`). */
        icon: () => $element.children('.ui-button-icon-primary'),
    };
}

/** The centre of the element in viewport coordinates. */
function centre($element) {
    const box = $element[0].getBoundingClientRect();
    return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
}

/**
 * Moves the mouse to the centre of the element and presses the left button without releasing it: a
 * real `mousedown` with no `click` yet. The point is given in viewport coordinates, so Vitest does not
 * have to find the element again by its role and text, which every toolbar button without a label
 * shares (see `clickExactly` in the harness).
 */
export function mouseDown($element) {
    return userEvent.pointer({ coords: centre($element), keys: '[MouseLeft>]' });
}

/** Releases the left mouse button over the centre of the element (`mouseup`, then `click`). */
export function mouseUp($element) {
    return userEvent.pointer({ coords: centre($element), keys: '[/MouseLeft]' });
}
