// igBaseEditor: boolean attributes of the element the editor is created on, written in the markup
// without a value (`<input disabled>`), become its options. jQuery 4's .attr() returns the value of such
// an attribute, an empty string, where jQuery 3 and 1.9 return its name.
import { describe, expect, it } from 'vitest';
import { fixture, track, uniqueId } from '#harness';
import { editorOf, loadEditors } from '../editors.js';

const $ = await loadEditors();

/** Creates `widget` on an element parsed from `markup`, with its attributes as the markup has them. */
function createFromMarkup(markup, widget) {
    const $element = $(markup).attr('id', uniqueId('input')).appendTo(fixture());
    track($element, widget);
    $element[widget]();
    return editorOf($element, widget);
}

describe('igBaseEditor boolean attributes in the markup', () => {
    it.each([
        ['<input disabled/>', 'disabled', 'igTextEditor', 'disabled'],
        ['<input readonly/>', 'readonly', 'igTextEditor', 'readOnly'],
        ['<input type="checkbox" checked/>', 'checked', 'igCheckboxEditor', 'checked'],
    ])('%s, with the attribute %s, makes %s %s', (markup, attribute, widget, option) => {
        expect($(markup)[0].getAttribute(attribute)).toBe('');

        const editor = createFromMarkup(markup, widget);

        expect(editor.option(option)).toBe(true);
    });
});
