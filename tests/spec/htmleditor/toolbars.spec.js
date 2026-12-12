// igHtmlEditor's toolbars, on every jQuery line. jQuery 4 removed $.camelCase, which the editor made the
// names of its showXToolbar options with, and creates .data() objects without a prototype, which
// igToolbar read with hasOwnProperty: the editor could not be created there
// (https://github.com/IgniteUI/ignite-ui/issues/2304).
import { describe, expect, it } from 'vitest';
import { fixture, loadIgnite, track, uniqueId } from '#harness';

const $ = await loadIgnite({ modules: ['igHtmlEditor'] });

/** The editor's toolbars, by name, and the option that shows or hides each. */
const TOOLBARS = {
    textToolbar: 'showTextToolbar',
    formattingToolbar: 'showFormattingToolbar',
    insertObjectToolbar: 'showInsertObjectToolbar',
    copyPasteToolbar: 'showCopyPasteToolbar',
};

function createHtmlEditor(options = {}) {
    const $element = $('<div></div>').attr('id', uniqueId('htmleditor')).appendTo(fixture());
    $element.igHtmlEditor(options);
    return track($element, 'igHtmlEditor');
}

/** The names of the toolbars the editor shows. */
function shownToolbars($editor) {
    const id = $editor.attr('id');
    return Object.keys(TOOLBARS).filter((name) => $editor.find(`#${id}_toolbars_${name}`).is(':visible'));
}

describe('igHtmlEditor toolbars', () => {
    it('creates and shows its four toolbars, each an igToolbar', () => {
        const $editor = createHtmlEditor();
        const id = $editor.attr('id');

        expect(shownToolbars($editor)).toEqual(Object.keys(TOOLBARS));
        for (const name of Object.keys(TOOLBARS)) {
            expect($editor.find(`#${id}_toolbars_${name}`).igToolbar('instance'), name).toBeTruthy();
        }
    });

    it.each(Object.entries(TOOLBARS))('hides the %s, and only it, when %s is false', (name, option) => {
        const $editor = createHtmlEditor({ [option]: false });

        expect(shownToolbars($editor)).toEqual(Object.keys(TOOLBARS).filter((other) => other !== name));
    });

    it.each(Object.entries(TOOLBARS))('shows the %s again when %s is set to true at runtime', (name, option) => {
        const $editor = createHtmlEditor({ [option]: false });

        $editor.igHtmlEditor('option', option, true);

        expect(shownToolbars($editor)).toEqual(Object.keys(TOOLBARS));
    });
});
