// igPercentEditor bound with Knockout, for the specs of its binding. The binding is a copy of the
// igNumericEditor binding, so the specs use the helper of that binding's specs
// (../numeric-editor/numeric-editor.js) with `widget: 'igPercentEditor'`; this file adds the old page's
// shared view with the options of its percent editors, and a check of what their fields show.
//
// An igPercentEditor shows its value multiplied by its displayFactor (100 by default): the plain number
// while it has the focus ("3200" for 32), formatted with the percent sign while it does not
// ("3,200.00%"). The number the user types is divided by the displayFactor ("15.3" gives 0.153); the
// items of its drop-down list are values, which the list shows multiplied by the displayFactor.
import { expect } from 'vitest';
import { TAGS, bindSharedNumber } from '../numeric-editor/numeric-editor.js';

export const WIDGET = 'igPercentEditor';

/**
 * The options of the old page's three editors: displayFactor 1 and minDecimals 3 on the <input> and the
 * <span>, the default displayFactor (100) on the <div>, and dataMode "double" on all three.
 */
export const SHARED_OPTIONS = {
    input: ", dataMode: 'double', displayFactor: 1, minDecimals: 3",
    div: ", dataMode: 'double'",
    span: ", dataMode: 'double', displayFactor: 1, minDecimals: 3",
};

/** What the fields of the three editors of `bindSharedPercent` show for 32, without the focus. */
export const SHARED_TEXTS_OF_32 = ['32.000%', '3,200.00%', '32.000%'];

/**
 * The shared view of the numeric editors' specs (`bindSharedNumber`) with igPercentEditor and the
 * options of the old page (`SHARED_OPTIONS`), starting at 32, with a reset button that sets 32, as the
 * old page did. `options` replaces the options of an editor by tag (`{ input: ", updateMode: 'immediate'" }`).
 */
export function bindSharedPercent(options = {}) {
    return bindSharedNumber({ widget: WIDGET, value: 32, defaultValue: 32, options: { ...SHARED_OPTIONS, ...options } });
}

/** Expects the fields of the three editors of a shared view to show `texts`, in the order of `TAGS`. */
export function expectTexts({ editors }, texts, message) {
    expect(editors.map((editor) => editor.text()), `${message}: the fields of the editors on ${TAGS.map((tag) => `<${tag}>`).join(', ')}`)
        .toEqual(texts);
}
