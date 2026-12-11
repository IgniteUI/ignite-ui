// igCombo selection in the specs: what the selection specs read and do on top of combo.js.
//
//   comboEvents($combo)          records the selection and drop-down events; take() gives the names
//                                fired since the last take, in order
//   shownSelection($combo)       the texts of the items shown as selected (ui-state-active)
//   activeItems($combo)          the texts of the items keyboard navigation marks (item-in-focus)
//   focusField($combo)           focuses the field the way a user does, without opening the list
//   outsideButton()              a button outside the combo, to move the focus away with a click
//   stubTouchDevice()            makes the combo believe it runs on a touch device, for one test
//
// Selected items carry ui-state-active. The item keyboard navigation is on (several of them while
// Shift is held with multiple selection) carries ui-igcombo-item-in-focus. With single selection the
// keys move the selection itself; with multiple selection they move only the active item, and Enter
// or Shift's release selects.
import { onTestFinished, vi } from 'vitest';
import { click, fixture, recordEvents } from '#harness';
import { comboParts } from './combo.js';

const EVENTS = ['selectionChanging', 'selectionChanged', 'dropDownOpening', 'dropDownOpened', 'dropDownClosing', 'dropDownClosed'];

/**
 * Records the combo's selection and drop-down events. `take()` returns the names (`selectionChanging`,
 * `dropDownOpened`, …) fired since the previous `take()`, in the order they fired.
 */
export function comboEvents($combo) {
    const names = new Map(EVENTS.map((name) => [`igcombo${name.toLowerCase()}`, name]));
    const fired = recordEvents($combo, [...names.keys()]);
    let taken = 0;
    return {
        take() {
            const since = fired.slice(taken).map((event) => names.get(event.type));
            taken = fired.length;
            return since;
        },
    };
}

function textsOf($items) {
    return $items.map((_, item) => item.textContent).get();
}

/** The texts of the items the list shows as selected, in list order. */
export function shownSelection($combo) {
    return textsOf(comboParts($combo).selectedItems());
}

/** The texts of the items keyboard navigation marks as active (item-in-focus), in list order. */
export function activeItems($combo) {
    return textsOf(comboParts($combo).focusedItems());
}

/**
 * Focuses the combo's field without opening its list. In the editable mode that is a click in the
 * field (the list opens on focus only with dropDownOnFocus). In the other modes a click in the field
 * toggles the list, so the field is focused directly, as Tab would.
 */
export async function focusField($combo) {
    const field = comboParts($combo).input()[0];
    if ($combo.igCombo('option', 'mode') === 'editable') {
        await click(field);
    } else {
        field.focus();
    }
    if (document.activeElement !== field) {
        throw new Error('The combo\'s field did not get the focus.');
    }
}

/** A button after the combos in the fixture; clicking it takes the focus away from a combo. */
export function outsideButton() {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Outside';
    fixture().appendChild(button);
    return button;
}

/**
 * Makes `$.ig.util.isTouchDevice` return true until the test ends. The test browser is a desktop
 * Chromium, and the combo checks the function each time it decides whether to focus its field.
 */
export function stubTouchDevice() {
    const spy = vi.spyOn(window.jQuery.ig.util, 'isTouchDevice').mockReturnValue(true);
    onTestFinished(() => spy.mockRestore());
}
