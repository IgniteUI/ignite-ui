// igMaskEditor bound with Knockout, for the specs of its binding. They bind views and clean them up with
// the helper of the numeric editors' binding specs (../numeric-editor/numeric-editor.js: `bindView`,
// `cleanViews`, `boundEditor`, `enterIntoInput`, and the view the old pages share, `bindSharedNumber`
// with `widget: 'igMaskEditor'`, checked with `expectAllToHold`); this file adds loading, the old page's
// shared view with its mask, and entering text into a mask editor.
//
// The igMaskEditor binding creates the editor from its options and writes the editor's value into the
// view model (into the observable, or into the plain property its `data-bind` names) when the value
// changes, that is when the field loses the focus. It supports only that updateMode ("onChange"):
// "immediate" throws `$.ig.Editor.locale.updateModeNotSupported`, any other updateMode
// `$.ig.Editor.locale.updateModeUnsupportedValue`; both after the editor was created. When the
// observable changes, it sets the editor's value to it.
//
// While it has the focus, a mask editor's field shows the edit text: the mask (`inputMask`) with a
// prompt ("_") in every position the user has not filled and its literals. The default mask,
// "CCCCCCCCCC", is ten optional positions for any character, so an editor without `inputMask` shows
// "8a6d______" for "8a6d". Without the focus, the field shows what is filled. The editor's value
// depends on `dataMode`: with the default, "allText", it is that text, so for the masks and texts of
// these specs (no literals, no space, every required position filled) it is the text the user typed.
import { KNOCKOUT_EDITORS_MODULE, bindSharedNumber } from '../numeric-editor/numeric-editor.js';
import { loadEditors } from '../../editors/editors.js';

export const WIDGET = 'igMaskEditor';

/** Loads the editors, Knockout and the editors' Knockout extension. Returns the page's jQuery and Knockout. */
export async function loadKnockoutMaskEditor() {
    const $ = await loadEditors({ modules: [KNOCKOUT_EDITORS_MODULE] });
    return { $, ko: window.ko };
}

/**
 * The mask of the old page's editors: a digit or nothing (9), then any character but a space (&),
 * twice. The texts of these specs fill all four positions.
 */
export const MASK = '9&9&';

/** The options of the old page's three editors, by tag: the mask. */
export const SHARED_OPTIONS = {
    input: `, inputMask: '${MASK}'`,
    div: `, inputMask: '${MASK}'`,
    span: `, inputMask: '${MASK}'`,
};

/**
 * The shared view of the numeric editors' specs (`bindSharedNumber`) with igMaskEditor and the old
 * page's options: the observable `numberValue` (the old page's `maskValue`) starts at "8a6d", and the
 * reset button sets "9f2s", as the old page did. `options` replaces the options of an editor by tag
 * (`{ input: ", updateMode: 'onchange'" }`: that editor has the default mask).
 */
export function bindSharedMask(options = {}) {
    return bindSharedNumber({ widget: WIDGET, value: '8a6d', defaultValue: '9f2s', options: { ...SHARED_OPTIONS, ...options } });
}

/**
 * Replaces the text of the field, which must have focus: selects all of it and types `text`. The
 * editor clears the selected positions and fills one position per key.
 */
export async function retypeMask(editor, text) {
    editor.setCaret(0, editor.text().length);
    await editor.type(text);
}

/** Enters `text` the way a user does: clicks into the field, replaces its text and clicks outside. */
export async function enterMask(editor, text) {
    await editor.focus();
    await retypeMask(editor, text);
    await editor.blur();
}
