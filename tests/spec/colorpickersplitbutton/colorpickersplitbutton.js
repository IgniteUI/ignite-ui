// The parts of an igColorPickerSplitButton the specs look at.
//
// igColorPickerSplitButton is an igSplitButton (see ../splitbutton/splitbutton.js for its default
// button and its arrow) that opens a drop-down instead of a list: an igPopover created on a
// `<div id="<id>_popover">` in its element, which puts the drop-down `<div id="<id>_popover_popover">`
// into <body>, with an igColorPicker in it (see ../colorpicker/colorpicker.js). The drop-down fades in
// and out. The button shows its colour as the bottom border of the default button's first child: the
// icon, or the label when the item has no icon.
import { mount } from '#harness';
import { colorPicker } from '../colorpicker/colorpicker.js';
import { splitButton } from '../splitbutton/splitbutton.js';

/** The prefix of the widget's events. */
export const PREFIX = 'igcolorpickersplitbutton';

/**
 * Creates an igColorPickerSplitButton with one item, `textColor`, the way the toolbar of igHtmlEditor
 * has it. `options` are added to these. Destroyed after the test.
 */
export function createColorPickerSplitButton(options = {}) {
    return mount('igColorPickerSplitButton', {
        items: [{ name: 'textColor', label: 'Font Color', iconClass: 'ui-igbutton-forecolor' }],
        defaultItemName: 'textColor',
        ...options,
    });
}

/** The parts of the igColorPickerSplitButton on `$element`. Each accessor queries the DOM afresh. */
export function colorPickerSplitButton($element) {
    const $ = window.jQuery;
    const { defaultButton, arrow } = splitButton($element);
    const dropDown = () => $(`#${$element.attr('id')}_popover_popover`);
    const picker = () => dropDown().find('.ui-igColorPicker');
    return {
        /** The button that applies the colour. */
        defaultButton,
        /** The arrow that opens and closes the drop-down. */
        arrow,
        /** The drop-down. */
        dropDown,
        /** The element of the igColorPicker in the drop-down. */
        picker,
        /** The parts of that igColorPicker. */
        palette: () => colorPicker(picker()),
        /** The colour the button shows, as `rgb(…)`. */
        shownColor: () => defaultButton().children().first().css('border-bottom-color'),
        /** Whether the drop-down shows, and whether the element is drawn active: both, while it is open. */
        state: () => ({ dropDownShown: dropDown().is(':visible'), active: $element.hasClass('ui-state-active') }),
    };
}
