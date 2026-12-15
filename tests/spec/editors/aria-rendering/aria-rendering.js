// What the ARIA specs of the igEditors share: the editors of the old QUnit page (AriaRendering), each
// created on a <div> with the id and the options it had there, and the locale strings the editors take
// the titles of their buttons and the labels of their fields from.
//
// Two of the old ids begin with "#": "#igTextEditor" and "#igCurrencyEditor". The "#" is part of the id,
// and the editor names its parts after it ("#igTextEditor_list", "#igTextEditorEditingInput"). A selector
// built from such an id without escaping is not valid, so the specs find the parts through the page
// object (../editors.js).
import { createEditor } from '../editors.js';

/** The items of the old text editor's drop-down list. */
export const TEXT_EDITOR_ITEMS = ['item1', 'item2', 'item3', 'item4', 'item5', 'item6', 'item7'];

const OLD_EDITORS = {
    igTextEditor: { id: '#igTextEditor', options: () => ({ buttonType: 'dropdown, spin, clear', listItems: [...TEXT_EDITOR_ITEMS] }) },
    igCurrencyEditor: { id: '#igCurrencyEditor', options: () => ({ buttonType: 'dropdown,spin,clear', tabIndex: -1, listItems: ['item1', 'item2'] }) },
    igDateEditor: { id: 'igDateEditorId', options: () => ({ buttonType: 'spin,clear' }) },
    igDatePicker: { id: 'igDatePickerId', options: () => ({ buttonType: 'dropdown,spin,clear' }) },
    igMaskEditor: { id: 'igMaskEditorId', options: () => ({ buttonType: 'clear' }) },
    igNumericEditor: { id: 'igNumericEditorId', options: () => ({ buttonType: 'dropdown,spin,clear', listItems: [1, 2, 3] }) },
};

/**
 * Creates the editor `widget` (`'igTextEditor'`) as the old page did, on a <div> with its old id and
 * options, and returns its page object.
 */
export function createOldEditor(widget) {
    const { id, options } = OLD_EDITORS[widget];
    return createEditor(widget, options(), { tag: 'div', id });
}

/** The editors' locale strings in the page's language (English), `$.ig.Editor.locale`. */
export function locale() {
    return window.jQuery.ig.Editor.locale;
}
