// igHtmlEditor's DOM path toolbar: a button for each element from <html> to the selected one, which
// selects that element's content when clicked, and "..." before the path when it does not fit beside
// the View Source button.
import { describe, expect, it } from 'vitest';
import { clickExactly, hover } from '#harness';
import { createHtmlEditor, htmlEditor, loadHtmlEditor } from './htmleditor.js';

await loadHtmlEditor();

/** Whether the content's selection spans the whole content of <body>. */
function wholeBodySelected(editor) {
    const range = editor.contentDocument().getSelection().getRangeAt(0);
    const body = editor.body();
    return range.startContainer === body && range.startOffset === 0 &&
        range.endContainer === body && range.endOffset === body.childNodes.length;
}

describe('igHtmlEditor DOM path', () => {
    it('shows HTML and BODY after the source view, and selects the whole content with either', async () => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        $editor.igHtmlEditor('setContent', "<table border='1'><tbody><tr><td>asd</td><td>&nbsp;</td></tr></tbody></table><br><br>", 'html');
        await editor.clickIn(editor.body().querySelector('td'));
        expect(editor.pathTexts()).toEqual(['HTML', 'BODY', 'TABLE', 'TBODY', 'TR', 'TD']);
        expect(wholeBodySelected(editor)).toBe(false);

        // The content is written again on the way back from the source view; the path starts over.
        await clickExactly(editor.viewSourceButton());
        await clickExactly(editor.viewSourceButton());
        expect(editor.pathTexts()).toEqual(['HTML', 'BODY']);

        await clickExactly(editor.pathButton('HTML'));
        expect(wholeBodySelected(editor)).toBe(true);
        expect(editor.pathButton('HTML').hasClass('ui-state-active')).toBe(true);

        editor.contentDocument().getSelection().collapse(editor.body().querySelector('td'), 0);
        await clickExactly(editor.pathButton('BODY'));
        expect(wholeBodySelected(editor)).toBe(true);
        expect(editor.pathButton('BODY').hasClass('ui-state-active')).toBe(true);
        expect(editor.pathButton('HTML').hasClass('ui-state-active')).toBe(false);
    });

    it('shows the end of a long path after "..." when it does not fit beside the View Source button', async () => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        const nested = (depth, html) => '<div>'.repeat(depth) + html + '</div>'.repeat(depth);
        $editor.igHtmlEditor('setContent', nested(9, `Lorem ipsum <b>dolor ${nested(6, '<i>sit amet</i>')}</b>`), 'html');
        $editor.igHtmlEditor('option', 'width', 670);

        await editor.clickIn(editor.body().querySelector('i'));

        // The path is <html>, <body>, nine <div>, <b>, six <div> and <i>: its start is cut off.
        const texts = editor.pathTexts();
        expect(texts[0]).toBe('...');
        expect(texts).not.toContain('HTML');
        expect(texts.slice(-8)).toEqual(['B', 'DIV', 'DIV', 'DIV', 'DIV', 'DIV', 'DIV', 'I']);
        expect(editor.overflowMarker()).toHaveLength(1);
        // What is shown fits on the line of the View Source button, inside the editor.
        const viewSource = editor.viewSourceButton()[0].getBoundingClientRect();
        const tops = editor.domPath().children().get().map((element) => element.getBoundingClientRect().top);
        expect(new Set(tops)).toEqual(new Set([viewSource.top]));
        expect(editor.domPath()[0].getBoundingClientRect().right).toBeLessThanOrEqual($editor[0].getBoundingClientRect().right);

        const button = editor.pathButtons().eq(0);
        await hover(button);
        expect(button.hasClass('ui-state-hover')).toBe(true);
        await hover(editor.viewSourceButton());
        expect(button.hasClass('ui-state-hover')).toBe(false);
    });
});
