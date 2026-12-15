// The dialogs of igHtmlEditor on their own: igHtmlEditorPopover, on which igLinkPropertiesDialog,
// igTablePropertiesDialog and igImagePropertiesDialog are built. Each creates an igPopover on its
// element, whose popover <id>_popover goes into <body>, with its form, and shows it at once.
import { describe, expect, it } from 'vitest';
import { fixture, track, uniqueId } from '#harness';
import { loadHtmlEditor } from './htmleditor.js';

const $ = await loadHtmlEditor();

/** Creates the dialog widget `widget` on a new <div> in the fixture, with itself as item and target. */
function createDialog(widget) {
    const $element = $('<div></div>').attr('id', uniqueId('dialog')).appendTo(fixture());
    track($element, widget);
    return $element[widget]({ item: $element, target: $element });
}

/** The popover of a dialog created on `$element`. */
function popoverOf($element) {
    return $(`#${$element.attr('id')}_popover`);
}

describe('igHtmlEditor dialogs', () => {
    it('shows an igHtmlEditorPopover when it is created, and keeps isHidden set at runtime', () => {
        const $target = $('<div></div>').appendTo(fixture());
        const $element = $('<div></div>').attr('id', uniqueId('popover')).appendTo(fixture());
        track($element, 'igHtmlEditorPopover');

        $element.igHtmlEditorPopover({ target: $target });

        expect($element.igHtmlEditorPopover('option', 'isHidden')).toBe(false);
        expect(popoverOf($element).is(':visible')).toBe(true);
        $element.igHtmlEditorPopover('option', 'isHidden', true);
        expect($element.igHtmlEditorPopover('option', 'isHidden')).toBe(true);
    });

    it('shows an igLinkPropertiesDialog with its URL and text fields, its target combo, and Apply and Cancel', () => {
        const $element = createDialog('igLinkPropertiesDialog');
        const id = $element.attr('id');
        const $popover = popoverOf($element);

        expect($popover.is(':visible')).toBe(true);
        expect($popover.find(`#${id}_linkHref, #${id}_linkDisplayText`).get().map((input) => input.value)).toEqual(['', '']);
        expect($popover.find(`#${id}_cmbOpenIn`).igCombo('value')).toBe('_blank');
        expect($popover.find('button').get().map((button) => button.id)).toEqual([`${id}_btnApply`, `${id}_btnCancel`]);
    });

    it('shows an igTablePropertiesDialog with its sample table of 8 rows of 6 cells', () => {
        const $element = createDialog('igTablePropertiesDialog');
        const $popover = popoverOf($element);

        expect($popover.is(':visible')).toBe(true);
        const $rows = $popover.find('.ui-igtablepropertiesdialog-sample-table tr');
        expect($rows.get().map((row) => row.cells.length)).toEqual([6, 6, 6, 6, 6, 6, 6, 6]);
    });

    it('shows an igImagePropertiesDialog with its URL and alternative text fields, and Apply and Cancel', () => {
        const $element = createDialog('igImagePropertiesDialog');
        const id = $element.attr('id');
        const $popover = popoverOf($element);

        expect($popover.is(':visible')).toBe(true);
        expect($popover.find(`#${id}_imgSrc, #${id}_imgAlt`).get().map((input) => input.value)).toEqual(['', '']);
        expect($popover.find('button').get().map((button) => button.id)).toEqual([`${id}_btnApply`, `${id}_btnCancel`]);
    });
});
