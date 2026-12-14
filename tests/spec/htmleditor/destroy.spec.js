// igHtmlEditor's destroy: it takes away what it rendered, with the popovers its dialogs and colour
// pickers put into <body>, and its handlers.
import { describe, expect, it } from 'vitest';
import { clickExactly, fixture } from '#harness';
import { createHtmlEditor, htmlEditor, loadHtmlEditor } from './htmleditor.js';

const $ = await loadHtmlEditor();

/**
 * The handlers bound on the document, the window and `element`, as `on type.namespace`. jQuery 3.4
 * and later keep focus and blur handlers of their own (namespace false); they are left out.
 */
function boundHandlers(element) {
    const targets = { document, window, element };
    return Object.entries(targets).flatMap(([on, target]) => Object.entries($._data(target, 'events') ?? {})
        .flatMap(([type, handlers]) => handlers.filter((handler) => handler.namespace !== false)
            .map((handler) => `${on} ${type}${handler.namespace ? `.${handler.namespace}` : ''}`)));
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

    // Known bug HTMLEDITOR-DESTROY-LEAK, #2523 (tests/README.md): the editor binds a click handler on the
    // document, a resize handler on the window and an actionExecuted handler on its element without
    // its event namespace (_bindWorkspaceEvents), and destroy does not unbind them. Each holds the
    // destroyed editor.
    it('leaves no handler of its own on the document, the window or its element', () => {
        const $element = $('<div></div>');
        const before = boundHandlers($element[0]);
        const $editor = createHtmlEditor();
        const during = added(before, boundHandlers($editor[0]));
        expect(during).toEqual(expect.arrayContaining(['document click', 'window resize', 'element ightmleditoractionexecuted']));

        $editor.igHtmlEditor('destroy');

        expect(added(before, boundHandlers($editor[0]))).toEqual([]);
    });
});
