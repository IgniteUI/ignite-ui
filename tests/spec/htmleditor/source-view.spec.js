// igHtmlEditor's source view: the View Source button switches between the design view and a text area
// with the content's HTML, and back, applying the HTML edited there; the toolbars are disabled
// meanwhile. Also without $.trim, which jQuery 4 removed.
import { describe, expect, it, onTestFinished } from 'vitest';
import { clickExactly, fill } from '#harness';
import { createHtmlEditor, htmlEditor, loadHtmlEditor } from './htmleditor.js';

const $ = await loadHtmlEditor();

const TABLE = "<table border='1'><tr><td>&nbsp;</td><td>&nbsp;</td></tr><tr><td>&nbsp;</td><td>&nbsp;</td></tr></table>";

/** Which of the two views shows. */
function views(editor) {
    return { design: editor.iframe().is(':visible'), source: editor.sourceView().is(':visible') };
}

/** Which of these toolbar items are disabled (buttons and combos). */
function disabledItems(editor, names) {
    return names.filter((name) => {
        const $item = editor.item(name);
        return $item.is(':ui-igCombo') ? $item.igCombo('option', 'disabled') : $item.igToolbarButton('option', 'disabled');
    });
}

describe('igHtmlEditor source view', () => {
    it('switches to the source view and back with the View Source button, and disables the toolbars and the DOM path meanwhile', async () => {
        const $editor = createHtmlEditor({ value: TABLE });
        const editor = htmlEditor($editor);
        const items = ['Bold', 'fontFamily', 'justifycenter', 'image', 'undo'];
        // The parser puts the rows into a <tbody>.
        const html = TABLE.replace("'1'><tr>", '"1"><tbody><tr>').replace('</table>', '</tbody></table>');
        expect(disabledItems(editor, items)).toEqual([]);

        await clickExactly(editor.viewSourceButton());

        expect(views(editor)).toEqual({ design: false, source: true });
        expect(editor.sourceView().val()).toBe(html);
        expect(disabledItems(editor, items)).toEqual(items);
        expect(editor.domPath().hasClass('ui-state-disabled')).toBe(true);

        await clickExactly(editor.viewSourceButton());

        expect(views(editor)).toEqual({ design: true, source: false });
        expect(editor.html()).toBe(html);
        expect(disabledItems(editor, items)).toEqual([]);
        expect(editor.domPath().hasClass('ui-state-disabled')).toBe(false);
        // Bug 130480: the table buttons stay disabled outside a table, and cut, copy and paste, which
        // work in Internet Explorer only, stay disabled (bug 113713).
        expect(disabledItems(editor, ['addRow', 'addColumn', 'removeRow', 'removeColumn', 'cut', 'copy', 'paste']))
            .toEqual(['addRow', 'addColumn', 'removeRow', 'removeColumn', 'cut', 'copy', 'paste']);
    });
});

// jQuery 4 removed $.trim (https://github.com/IgniteUI/ignite-ui/issues/2302); the editor trims the
// HTML of the source view without it. For the test, $.trim throws as jQuery 4's missing function would
// for any caller but jQuery itself: jQuery 1.9 calls jQuery.trim in addClass and removeClass.
describe('igHtmlEditor source view without $.trim', () => {
    /** Takes $.trim away from everything but jQuery until the end of the test. */
    function withoutTrim() {
        const had = Object.prototype.hasOwnProperty.call($, 'trim');
        const trim = $.trim;
        $.trim = function (text) {
            const caller = new Error().stack.split('\n')[2] ?? '';
            if (!/\/node_modules\/jquery-[\d.]+\//.test(caller)) {
                throw new TypeError('$.trim is not a function');
            }
            return trim.call(this, text);
        };
        onTestFinished(() => {
            if (had) {
                $.trim = trim;
            } else {
                delete $.trim;
            }
        });
    }

    it('switches to the source view and back, and applies the edited HTML without the whitespace around it', async () => {
        withoutTrim();
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        $editor.igHtmlEditor('setContent', '<p>test</p>', 'html');

        await clickExactly(editor.viewSourceButton());
        expect(views(editor)).toEqual({ design: false, source: true });
        expect(editor.sourceView().val()).toBe('<p>test</p>');

        await fill(editor.sourceView(), '  <p>changed</p>  ');
        await clickExactly(editor.viewSourceButton());

        expect(views(editor)).toEqual({ design: true, source: false });
        expect(editor.html()).toBe('<p>changed</p>');
    });
});
