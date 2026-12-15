// igHtmlEditor's destroy: it takes away what it rendered, with the popovers its dialogs and colour
// pickers put into <body>, and its handlers.
import { describe, expect, it } from 'vitest';
import { clickExactly, fixture, recordEvents } from '#harness';
import { createHtmlEditor, htmlEditor, loadHtmlEditor } from './htmleditor.js';

const $ = await loadHtmlEditor();

/**
 * The handlers bound on `targets` ({ name: target }), as `name type.namespace`. jQuery 3.4 and later
 * keep focus and blur handlers of their own (namespace false); they are left out.
 */
function handlersOn(targets) {
    return Object.entries(targets).flatMap(([on, target]) => Object.entries($._data(target, 'events') ?? {})
        .flatMap(([type, handlers]) => handlers.filter((handler) => handler.namespace !== false)
            .map((handler) => `${on} ${type}${handler.namespace ? `.${handler.namespace}` : ''}`)));
}

/** The handlers bound on the document, the window and `element`. */
function boundHandlers(element) {
    return handlersOn({ document, window, element });
}

/** The handlers bound on the document of an editor's content and on its <html>. */
function contentHandlers(contentDocument) {
    return handlersOn({ 'content document': contentDocument, 'content html': contentDocument.documentElement });
}

/** The handlers in `after` that are not in `before`, counting duplicates. */
function added(before, after) {
    const left = [...before];
    return after.filter((handler) => {
        const index = left.indexOf(handler);
        if (index === -1) {
            return true;
        }
        left.splice(index, 1);
        return false;
    });
}

describe('igHtmlEditor destroy', () => {
    it('takes away what it rendered, the popovers of its dialogs and colour pickers, and its classes', async () => {
        const before = [fixture(), ...document.body.children];
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        await clickExactly(editor.item('link'));
        await expect.poll(() => editor.linkDialog.shown()).toBe(true);
        await clickExactly(editor.colorButton('textColor').arrow());
        expect([...document.body.children].filter((element) => !before.includes(element)).length).toBeGreaterThan(0);

        $editor.igHtmlEditor('destroy');

        expect($editor.children()).toHaveLength(0);
        expect($editor.hasClass('ui-ightmleditor')).toBe(false);
        expect($editor.igHtmlEditor('instance')).toBeUndefined();
        expect([...document.body.children].filter((element) => !before.includes(element))).toEqual([]);
    });

    it('leaves no handler of its own on the document, the window or its element', () => {
        const $element = $('<div></div>');
        const before = boundHandlers($element[0]);
        const $editor = createHtmlEditor();
        const during = added(before, boundHandlers($editor[0]));
        expect(during).toEqual(expect.arrayContaining(['document click', 'window resize', 'element ightmleditoractionexecuted']));

        $editor.igHtmlEditor('destroy');

        expect(added(before, boundHandlers($editor[0]))).toEqual([]);
    });

    // Calling the widget again with options runs its init again, which binds the handlers again.
    it('leaves no handler of its own after it was initialized again', () => {
        const $element = $('<div></div>');
        const before = boundHandlers($element[0]);
        const $editor = createHtmlEditor();
        const content = $editor.igHtmlEditor('contentDocument');
        $editor.igHtmlEditor({});

        $editor.igHtmlEditor('destroy');

        expect(added(before, boundHandlers($editor[0]))).toEqual([]);
        expect(contentHandlers(content)).toEqual([]);
    });

    // The content is a document of its own, in a frame that destroy removes with the editor. jQuery 1.9
    // keeps the handlers bound there in jQuery.cache, which the page holds, so destroy unbinds them.
    it('leaves no handler on the document and the <html> of its content', () => {
        const $editor = createHtmlEditor();
        const content = $editor.igHtmlEditor('contentDocument');
        expect(contentHandlers(content)).toEqual(expect.arrayContaining([
            'content document keydown', 'content document cut', 'content document copy', 'content document paste',
            'content html click', 'content html mouseup',
        ]));

        $editor.igHtmlEditor('destroy');

        expect(contentHandlers(content)).toEqual([]);
    });

    // The document and the window are shared, and the page may handle the editor's events on its element:
    // destroy takes away the handlers of the destroyed editor only.
    it('leaves the page its own handlers, and another editor resizing with the window and closing its dialog on a click outside', async () => {
        const $other = createHtmlEditor();
        const other = htmlEditor($other);
        const resized = recordEvents($other, ['ightmleditorworkspaceresized']);
        const $editor = createHtmlEditor();
        const executed = recordEvents($editor, ['ightmleditoractionexecuted']);
        $editor.igHtmlEditor('destroy');

        $editor.trigger('ightmleditoractionexecuted', { actionName: 'bold' });
        expect(executed).toHaveLength(1);
        window.dispatchEvent(new Event('resize'));
        expect(resized).toHaveLength(1);

        await clickExactly(other.item('link'));
        await expect.poll(() => other.linkDialog.shown()).toBe(true);
        await clickExactly($('<button type="button">Outside</button>').appendTo(fixture()));
        await expect.poll(() => other.linkDialog.hidden()).toBe(true);
    });
});
