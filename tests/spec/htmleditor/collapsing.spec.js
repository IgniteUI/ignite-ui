// igHtmlEditor's toolbars collapse to their collapse button when it is clicked and expand again when it
// is clicked once more; the editor fires its toolbar events and sizes the workspace to fit.
import { describe, expect, it } from 'vitest';
import { clickExactly, recordEvents, waitForEvent } from '#harness';
import { TOOLBARS, createHtmlEditor, htmlEditor, loadHtmlEditor } from './htmleditor.js';

await loadHtmlEditor();

const EVENTS = ['ightmleditortoolbarcollapsing', 'ightmleditortoolbarcollapsed', 'ightmleditortoolbarexpanding', 'ightmleditortoolbarexpanded'];

/** Clicks the collapse button of a toolbar and resolves when the editor fires `event` for it. */
async function clickCollapseButton($editor, name, event) {
    const done = waitForEvent($editor, event);
    await clickExactly(htmlEditor($editor).collapseButton(name));
    await done;
}

/** The heights the editor's parts take one below the other: toolbars, workspace, View Source button. */
function stackedHeights(editor) {
    return editor.toolbarsHolder().outerHeight(true) + editor.iframe().outerHeight(true) + editor.viewSourceButton().outerHeight(true);
}

describe('igHtmlEditor toolbar collapsing', () => {
    // The collapse button animates the toolbar's width for 300ms; collapsed fires at the end.
    it.each(TOOLBARS)('collapses the %s to the square of its collapse button when the button is clicked', async (name) => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        const fired = recordEvents($editor, EVENTS);

        await clickCollapseButton($editor, name, 'ightmleditortoolbarcollapsed');

        const $toolbar = editor.toolbar(name);
        expect($toolbar.width()).toBe($toolbar.height());
        expect(editor.toolbarItems(name).first().is(':visible')).toBe(false);
        expect(fired.map((event) => event.type)).toEqual(['ightmleditortoolbarcollapsing', 'ightmleditortoolbarcollapsed']);
        expect(stackedHeights(editor)).toBeCloseTo($editor.height(), 0);
    });

    it.each(TOOLBARS)('expands the %s to its width again when its collapse button is clicked twice', async (name) => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        const $toolbar = editor.toolbar(name);
        const width = $toolbar.outerWidth();
        await clickCollapseButton($editor, name, 'ightmleditortoolbarcollapsed');
        const fired = recordEvents($editor, EVENTS);

        await clickCollapseButton($editor, name, 'ightmleditortoolbarexpanded');

        expect($toolbar.outerWidth()).toBe(width);
        expect(editor.toolbarItems(name).first().is(':visible')).toBe(true);
        expect(fired.map((event) => event.type)).toEqual(['ightmleditortoolbarexpanding', 'ightmleditortoolbarexpanded']);
        expect(stackedHeights(editor)).toBeCloseTo($editor.height(), 0);
    });
});
