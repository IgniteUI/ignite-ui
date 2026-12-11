// $.ig.formatter with the checkbox format: the markup igGrid renders for a boolean cell.
import { describe, expect, it } from 'vitest';
import { loadFormatter } from './formatter.js';

const $ = await loadFormatter();

// $.ig.formatter(val, type, format, notTemplate, enableUTCDates, dateOffset, displayStyle, labelText, tabIndex)
const checkbox = (value, labelText = 'labelText') => $.ig.formatter(value, 'checkbox', 'checkbox', true, false, 0, 'block', labelText, 1);

describe('$.ig.formatter checkboxes', () => {
    it('renders a checked, read-only checkbox for true, with the display, label and tab index', () => {
        expect(checkbox(true)).toBe(
            "<span class='ui-igcheckbox-container' style='display:block;' role='checkbox' aria-disabled='true' aria-checked='true' aria-label='labelText' tabindex='1'>" +
            "<span class='' style='display:inline-block'><span style='display:block' class='ui-icon ui-icon-check ui-igcheckbox-small-on'></span></span></span>");
    });

    it('renders an unchecked, read-only checkbox for false', () => {
        expect(checkbox(false)).toBe(
            "<span class='ui-igcheckbox-container' style='display:block;' role='checkbox' aria-disabled='true' aria-checked='false' aria-label='labelText' tabindex='1'>" +
            "<span class='' style='display:inline-block'><span style='display:block' class='ui-igcheckbox-small-off ui-icon ui-icon-check ui-igcheckbox-small-on'></span></span></span>");
    });

    // Bug 238125: a header text with HTML in it broke the markup of the cells.
    it('encodes the label', () => {
        const label = "<b class='x'>Done</b>";
        const $checkbox = $(checkbox(true, label));

        expect($checkbox.attr('aria-label')).toBe(label);
        expect($checkbox.find('b')).toHaveLength(0);
    });
});
