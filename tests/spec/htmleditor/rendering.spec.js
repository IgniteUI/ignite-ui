// igHtmlEditor rendering: its four toolbars and their items with the classes of their widgets, and the
// workspace (the design view, or the source view in its place) sized to fill the editor below the
// toolbars, also when the editor is hidden while it is sized.
import { describe, expect, it } from 'vitest';
import { fixture } from '#harness';
import { TOOLBAR_ITEMS, TOOLBARS, createHtmlEditor, htmlEditor, loadHtmlEditor } from './htmleditor.js';

const $ = await loadHtmlEditor();

const TOOLBAR_CLASSES = ['ui-widget', 'ui-widget-content', 'ui-igtoolbar', 'ui-corner-all'];
const BUTTON_CLASSES = ['ui-button-icon-only', 'ui-button', 'ui-igbutton', 'ui-widget', 'ui-widget-content', 'ui-corner-all', 'ui-state-default'];
const COMBO_CLASSES = ['ui-igcombo-wrapper'];
const SPLIT_BUTTON_CLASSES = ['ui-splitbutton', 'ui-widget'];

/** The classes each item of the default toolbars has: by its widget, and the font combo one more. */
function itemClasses(name) {
    if (name === 'fontFamily') {
        return [...COMBO_CLASSES, 'ui-combo-fontfamily'];
    }
    if (['fontSize', 'formatsList'].includes(name)) {
        return COMBO_CLASSES;
    }
    if (['textColor', 'backgroundTextColor'].includes(name)) {
        return SPLIT_BUTTON_CLASSES;
    }
    return BUTTON_CLASSES;
}

/** The classes of `classes` the element lacks. */
function missingClasses($element, classes) {
    return classes.filter((name) => !$element.hasClass(name));
}

/** The heights the editor's parts take one below the other: toolbars, workspace, View Source button. */
function stackedHeights(editor) {
    return editor.toolbarsHolder().outerHeight(true) + editor.iframe().outerHeight(true) + editor.viewSourceButton().outerHeight(true);
}

describe('igHtmlEditor rendering', () => {
    it('renders its four toolbars as igToolbars with the classes of the widget', () => {
        const editor = htmlEditor(createHtmlEditor());

        const toolbars = editor.toolbarsHolder().children();

        expect(toolbars.get().map((element) => element.id)).toEqual(TOOLBARS.map((name) => `${editor.id}_toolbars_${name}`));
        for (const element of toolbars.get()) {
            expect(missingClasses($(element), TOOLBAR_CLASSES), element.id).toEqual([]);
        }
    });

    it.each(TOOLBARS)('renders the items of the %s with the classes of their widgets', (name) => {
        const editor = htmlEditor(createHtmlEditor());

        const items = editor.toolbarItems(name);

        expect(items.get().map((element) => element.id)).toEqual(TOOLBAR_ITEMS[name].map((item) => `${editor.id}_toolbars_${name}_item_${item}`));
        for (const item of TOOLBAR_ITEMS[name]) {
            expect(missingClasses(editor.item(item), itemClasses(item)), item).toEqual([]);
        }
    });

    it('fills the editor with the toolbars, the design view and the View Source button, and sizes the hidden source view as the design view', () => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        const width = $editor.igHtmlEditor('option', 'width');
        const height = $editor.igHtmlEditor('option', 'height');
        expect([$editor.width(), $editor.height()]).toEqual([width, height]);

        expect(editor.iframe().is(':visible')).toBe(true);
        expect(editor.iframe().outerHeight()).toBeLessThan(height);
        expect(editor.iframe().outerWidth()).toBeGreaterThan(0);
        expect(editor.iframe().outerWidth()).toBeLessThanOrEqual(width);
        expect(stackedHeights(editor)).toBeCloseTo(height, 0);

        expect(editor.sourceView().is(':visible')).toBe(false);
        expect(editor.sourceView().width()).toBe(width);
        expect(editor.sourceView().height()).toBe(editor.iframe().height());
        expect(editor.sourceView().attr('name')).toBe('source');
    });

    // Bug 210366: with its toolbars hidden, the editor measures a copy of them in <body> instead. The copy
    // is not laid out quite like the toolbars, so the design view comes out a few pixels off, by how
    // much depends on the fonts (0.2px on Windows, 3.2px on Linux); without the copy it would be as
    // much too high as the toolbars are.
    it('sizes the design view to fill the editor when resizeWorkspace is called while the editor is hidden', () => {
        const $container = $('<div></div>').appendTo(fixture());
        const $editor = createHtmlEditor({}, { parent: $container });
        const editor = htmlEditor($editor);
        const height = $editor.igHtmlEditor('option', 'height');
        $container.hide();
        editor.iframe().height(100);

        $editor.igHtmlEditor('resizeWorkspace');
        $container.show();

        expect(editor.toolbarsHolder().is(':visible')).toBe(true);
        expect(Math.abs(stackedHeights(editor) - height)).toBeLessThan(5);
        expect(editor.sourceView().height()).toBe(editor.iframe().height());
    });
});
