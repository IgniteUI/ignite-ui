// igHtmlEditor's toolbars, on every jQuery line. jQuery 4 removed $.camelCase, which the editor made the
// names of its showXToolbar options with, and creates .data() objects without a prototype, which
// igToolbar read with hasOwnProperty: the editor could not be created there
// (https://github.com/IgniteUI/ignite-ui/issues/2304).
import { afterEach, beforeEach, describe, expect, inject, it } from 'vitest';
import { fixture, loadIgnite, track, uniqueId } from '#harness';

const $ = await loadIgnite({ modules: ['igHtmlEditor'] });
const jqueryLine = inject('jquery');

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

/** A custom toolbar with one button. */
function customToolbar(name) {
    return {
        name,
        items: [{
            name: 'customButton',
            type: 'button',
            handler: () => {},
            props: {
                isImage: { value: false, action: '_isSelectedAction' },
                imageButtonTooltip: { value: 'Custom button', action: '_tooltipAction' },
                imageButtonIcon: { value: 'ui-igbutton-bold', action: '_buttonIconAction' },
            },
        }],
    };
}

/** Whether the editor shows the toolbar with this name. */
function isShown($editor, name) {
    return $editor.find(`#${$editor.attr('id')}_toolbars_${name}`).is(':visible');
}

/** The names of the toolbars the editor shows. */
function shownToolbars($editor) {
    return Object.keys(TOOLBARS).filter((name) => isShown($editor, name));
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

    it('hides a custom toolbar when its show option is false, and shows it again at runtime', () => {
        const $editor = createHtmlEditor({ customToolbars: [customToolbar('customToolbar')], showCustomToolbar: false });

        expect(isShown($editor, 'customToolbar')).toBe(false);
        expect(shownToolbars($editor)).toEqual(Object.keys(TOOLBARS));

        $editor.igHtmlEditor('option', 'showCustomToolbar', true);

        expect(isShown($editor, 'customToolbar')).toBe(true);
    });

    // jQuery 1.x's $.camelCase also camel-cases an upper-case letter after a dash, jQuery 3's does not: the
    // option of a custom toolbar keeps the name its jQuery line gives it.
    it('names the show option of a custom toolbar whose name starts with a capital as $.camelCase does', () => {
        const option = jqueryLine === '1.9' ? 'showTables' : 'show-Tables';
        const $editor = createHtmlEditor({ customToolbars: [customToolbar('Tables')], [option]: false });

        expect(isShown($editor, 'Tables')).toBe(false);
    });
});

// jQuery 4 removed $.camelCase. On the jQuery 4 line every spec runs without it; these take it away on
// jQuery 3 too. jQuery 1.x calls $.camelCase itself, so it cannot be taken away there.
describe.skipIf(jqueryLine === '1.9')('igHtmlEditor toolbars without $.camelCase', () => {
    let camelCase;
    beforeEach(() => {
        camelCase = $.camelCase;
        delete $.camelCase;
    });
    afterEach(() => {
        if (camelCase) {
            $.camelCase = camelCase;
        }
    });

    it.each(Object.entries(TOOLBARS))('hides the %s, and only it, when %s is false', (name, option) => {
        const $editor = createHtmlEditor({ [option]: false });

        expect(shownToolbars($editor)).toEqual(Object.keys(TOOLBARS).filter((other) => other !== name));
    });

    it('names the show option of a custom toolbar as jQuery 3\'s $.camelCase does', () => {
        const $editor = createHtmlEditor({
            customToolbars: [customToolbar('customToolbar'), customToolbar('Tables')],
            showCustomToolbar: false,
            'show-Tables': false,
        });

        expect(isShown($editor, 'customToolbar')).toBe(false);
        expect(isShown($editor, 'Tables')).toBe(false);
        expect(shownToolbars($editor)).toEqual(Object.keys(TOOLBARS));
    });
});
