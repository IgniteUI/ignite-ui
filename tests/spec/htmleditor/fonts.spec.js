// igHtmlEditor fonts and paragraph formats: the font, the font size and the heading of the selected
// text, chosen in the text toolbar's combos or set with executeAction.
import { describe, expect, it } from 'vitest';
import { chooseInCombo, createHtmlEditor, htmlEditor, loadHtmlEditor, textStyle } from './htmleditor.js';

await loadHtmlEditor();

/** An editor with one paragraph, "test", selected. */
function editorWithSelectedParagraph() {
    const $editor = createHtmlEditor();
    const editor = htmlEditor($editor);
    $editor.igHtmlEditor('setContent', '<p>test</p>', 'html');
    editor.select(editor.textNode('test'));
    return { $editor, editor };
}

/**
 * For each combo: the item chosen in it, the executeAction call that does the same, the text the combo
 * then shows, and the content that results in this browser. Font sizes are the HTML sizes 1 to 7,
 * listed in points: "13.5 pt" is size 4, which this browser writes as the CSS keyword "large" (18px).
 */
const COMBOS = {
    fontFamily: {
        item: 'Helvetica', action: ['fontname', 'Helvetica'], shown: 'Helvetica',
        html: '<p><span style="font-family: Helvetica;">test</span></p>', looks: { fontFamily: 'Helvetica' },
    },
    fontSize: {
        item: '13.5 pt', action: ['fontSize', 4], shown: '13.5 pt',
        html: '<p><span style="font-size: large;">test</span></p>', looks: { fontSize: '18px' },
    },
    formatsList: {
        item: 'Heading 3', action: ['formatBlock', 'h3'], shown: 'Heading 3',
        html: '<h3>test</h3>', looks: { fontWeight: '700' },
    },
};

describe('igHtmlEditor fonts and formats', () => {
    it.each(Object.keys(COMBOS))('applies the item chosen in the %s combo to the selected text, and the combo shows it', async (name) => {
        const { editor } = editorWithSelectedParagraph();
        const { item, html, looks, shown } = COMBOS[name];

        await chooseInCombo(editor.item(name), item);

        expect(editor.html()).toBe(html);
        expect(textStyle(editor.textNode('test'))).toMatchObject(looks);
        expect(editor.item(name).igCombo('text')).toBe(shown);
    });

    it.each(Object.keys(COMBOS))('applies an item of the %s combo to the selected text with executeAction, and the combo shows it', (name) => {
        const { $editor, editor } = editorWithSelectedParagraph();
        const { action, html, looks, shown } = COMBOS[name];

        $editor.igHtmlEditor('executeAction', ...action);

        expect(editor.html()).toBe(html);
        expect(textStyle(editor.textNode('test'))).toMatchObject(looks);
        expect(editor.item(name).igCombo('text')).toBe(shown);
    });
});
