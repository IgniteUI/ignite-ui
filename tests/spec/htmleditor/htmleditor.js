// igHtmlEditor in the specs: creating one, finding its parts, and working with it the way a user does.
//
// The markup, with `<id>` the id of the element the editor is created on:
//
//   div#<id>.ui-ightmleditor
//     div#<id>_toolbars.ui-igtoolbars-holder       the toolbars, each an igToolbar on a <span>
//       span#<id>_toolbars_<toolbar>               (see TOOLBAR_ITEMS); its collapse button is
//                                                  #<id>_toolbars_<toolbar>_collapseButton and each item
//                                                  #<id>_toolbars_<toolbar>_item_<name>, an igToolbarButton,
//                                                  igCombo or igColorPickerSplitButton (../toolbar/toolbar.js)
//     div#<id>_content.ui-ightmleditor-content
//       iframe#<id>_editor                         the design view: its <body> is the content, editable
//       textarea#<id>_source                       the source view, hidden until View Source is clicked
//     div.ui-igbutton-viewsource                   the View Source button, an igButton
//     div#<id>_domPathToolbar.ui-igPathFinder      the DOM path: a button per element from <html> to the
//                                                  selected one, after "..." when they do not fit
//     div#<id>_linkDialog, _imageDialog, _tableDialog   created on first use: each an igPopover, whose
//                                                  popover (#<id>_linkDialog_popover, …) is in <body>
//
// The content is a document of its own. Real input reaches it through Playwright's frame locator
// (`page.frameLocator`): `clickIn` clicks an element of the content, and the keyboard then types where
// the caret is. The editor keeps the Range it last read from the content's selection (its `range`
// method returns it) and takes the selected element from it for links, images and tables; it reads
// the selection again on mouseup and keydown in the content and after each command. `select` sets
// up a selection through that Range, the way the editor's own selection wrapper does.
//
// Formatting goes through the browser's execCommand, with styleWithCSS on: in this browser (Chromium)
// a command wraps the text in a <span> with an inline style, or styles the block.
import { expect } from 'vitest';
import { page } from 'vitest/browser';
import { clickExactly, fixture, loadIgnite, track, uniqueId } from '#harness';
import { clickItem, dropDownSettled } from '../combo/combo.js';
import { colorPickerSplitButton } from '../colorpickersplitbutton/colorpickersplitbutton.js';
import { swatchColor } from '../colorpicker/colorpicker.js';

/** Loads igHtmlEditor with its toolbars, combos, colour pickers and popovers. */
export function loadHtmlEditor() {
    return loadIgnite({ modules: ['igHtmlEditor'] });
}

/** The items of the default toolbars, in order. */
export const TOOLBAR_ITEMS = {
    textToolbar: ['Bold', 'Italic', 'Underline', 'Strikethrough', 'fontFamily', 'fontSize', 'formatsList'],
    formattingToolbar: [
        'justifyleft', 'justifycenter', 'justifyright', 'justifyfull', 'InsertUnorderedList', 'InsertOrderedList',
        'outdent', 'indent', 'textColor', 'backgroundTextColor',
    ],
    insertObjectToolbar: ['image', 'link', 'table', 'addRow', 'addColumn', 'removeRow', 'removeColumn'],
    copyPasteToolbar: ['copy', 'cut', 'paste', 'undo', 'redo'],
};

/** The names of the default toolbars, in order. */
export const TOOLBARS = Object.keys(TOOLBAR_ITEMS);

/**
 * Creates an igHtmlEditor on a `<div>` with a unique id in the fixture, with `html` inside it (the
 * editor takes markup it finds there as its initial content). Destroyed after the test.
 */
export function createHtmlEditor(options = {}, { html = '', parent = fixture() } = {}) {
    const $ = window.jQuery;
    const $element = $('<div></div>').attr('id', uniqueId('htmleditor')).append(html).appendTo(parent);
    track($element, 'igHtmlEditor');
    return $element.igHtmlEditor(options);
}

/** A CSS selector of `element` from the <html> of its document, for a locator inside the content. */
function pathInDocument(element) {
    const steps = [];
    for (let node = element; node.parentElement; node = node.parentElement) {
        steps.unshift(`${node.localName}:nth-child(${[...node.parentElement.children].indexOf(node) + 1})`);
    }
    return `css=html > ${steps.join(' > ')}`;
}

/** The parts of the igHtmlEditor on `$editor`. Each accessor queries afresh. */
export function htmlEditor($editor) {
    const $ = window.jQuery;
    const id = $editor.attr('id');
    const byId = (suffix) => $(`#${id}${suffix}`);
    const toolbarOf = (name) => TOOLBARS.find((toolbar) => TOOLBAR_ITEMS[toolbar].includes(name));
    const iframe = () => byId('_editor');
    const contentDocument = () => $editor.igHtmlEditor('contentDocument');
    const domPath = () => byId('_domPathToolbar');

    /** The parts of a dialog: its popover, its fields and its buttons by their id suffix. */
    const dialog = (name, parts) => {
        const popover = () => byId(`_${name}_popover`);
        return {
            /** The element the dialog widget is on (inside the editor), once it was created. */
            element: () => byId(`_${name}`),
            popover,
            /** Whether the dialog shows and has finished fading in or out. */
            shown: () => popover().is(':visible') && !popover().is(':animated'),
            hidden: () => !popover().is(':visible'),
            ...Object.fromEntries(Object.entries(parts).map(([part, suffix]) => [part, () => byId(`_${name}_${suffix}`)])),
        };
    };

    return {
        id,
        /** The toolbars' holder. */
        toolbarsHolder: () => byId('_toolbars'),
        /** The toolbar's element (the igToolbar), by name. */
        toolbar: (name) => byId(`_toolbars_${name}`),
        /** The holder of a toolbar's items. */
        toolbarItems: (name) => byId(`_toolbars_${name}_toolbar_buttons`).children(),
        collapseButton: (name) => byId(`_toolbars_${name}_collapseButton`),
        /** A toolbar item by name (`Bold`, `fontFamily`, `textColor`, …), whichever toolbar holds it. */
        item: (name) => byId(`_toolbars_${toolbarOf(name)}_item_${name}`),
        /** Whether a toolbar button shows as selected. */
        isSelected(name) {
            return this.item(name).igToolbarButton('option', 'isSelected');
        },
        /** Whether a toolbar button is disabled. */
        isDisabled(name) {
            return this.item(name).igToolbarButton('option', 'disabled');
        },
        /** The parts of a colour split button (`textColor`, `backgroundTextColor`). */
        colorButton(name) {
            return colorPickerSplitButton(this.item(name));
        },

        /** The design view. */
        iframe,
        contentWindow: () => $editor.igHtmlEditor('contentWindow'),
        contentDocument,
        /** The editable <body> of the content. */
        body: () => contentDocument().body,
        /** The content as HTML. */
        html: () => $editor.igHtmlEditor('getContent', 'html'),
        /** The source view. */
        sourceView: () => byId('_source'),
        viewSourceButton: () => $editor.children('.ui-igbutton-viewsource'),

        /** The DOM path toolbar. */
        domPath,
        /** The buttons of the DOM path, without the overflow marker. */
        pathButtons: () => domPath().children().not('.ui-igpathfinder-overflowMarker'),
        /** The texts of the DOM path's children, the overflow marker ("...") included. */
        pathTexts: () => domPath().children().get().map((element) => element.textContent),
        /** The DOM path button with the text `nodeName` (`TABLE`). */
        pathButton(nodeName) {
            return this.pathButtons().filter((_, element) => element.textContent === nodeName);
        },
        overflowMarker: () => domPath().children('.ui-igpathfinder-overflowMarker'),

        linkDialog: dialog('linkDialog', { href: 'linkHref', displayText: 'linkDisplayText', openIn: 'cmbOpenIn', apply: 'btnApply', cancel: 'btnCancel' }),
        imageDialog: dialog('imageDialog', { src: 'imgSrc', alt: 'imgAlt', apply: 'btnApply', cancel: 'btnCancel' }),
        tableDialog: {
            ...dialog('tableDialog', {}),
            /** The sample table (8 rows of 6 cells; its rows are not in a <tbody>). */
            sampleTable: () => byId('_tableDialog_popover').find('.ui-igtablepropertiesdialog-sample-table'),
            /** The cell of the sample table at `row` and `column`, counted from 1. */
            cell(row, column) {
                return this.sampleTable().find('tr').eq(row - 1).children('td').eq(column - 1);
            },
            /** The number of cells of the sample table drawn as hovered. */
            hoveredCells() {
                return this.sampleTable().find('td.ui-state-hover').length;
            },
        },

        /** A locator of an element of the content, for real input inside the frame. */
        locate: (element) => page.frameLocator(page.elementLocator(iframe()[0])).locator(pathInDocument(element)),
        /** Clicks an element of the content (its centre, unless `options.position` says otherwise). */
        clickIn(element, options) {
            return this.locate(element).click(options);
        },
        /**
         * Selects the contents of `node` (an element or a text node of the content) through the Range
         * the editor keeps, as its own selection wrapper does. Set-up, not input: no event fires, and
         * the editor's toolbars do not update until the next input or command. Do not click into the
         * content right after it: the editor reads the selection on that click's mouseup, and in this
         * browser it still gets the Range set here (the same after a click on a DOM path button, which
         * selects this way); it sees the click after that one.
         */
        select(node) {
            const range = $editor.igHtmlEditor('range');
            range.selectNodeContents(node);
            const selection = $editor.igHtmlEditor('selection');
            selection.removeAllRanges();
            selection.addRange(range);
        },
        /** The first text node of the content that holds `text`. */
        textNode(text) {
            const walker = contentDocument().createTreeWalker(contentDocument().body, NodeFilter.SHOW_TEXT);
            for (let node = walker.nextNode(); node; node = walker.nextNode()) {
                if (node.data.includes(text)) {
                    return node;
                }
            }
            throw new Error(`No text "${text}" in the content: ${contentDocument().body.innerHTML}`);
        },
    };
}

/**
 * How a text node looks: the computed style of the element that holds it, with the text decorations
 * of that element and every element around it up to <body> (a decoration is drawn over the text
 * inside it, but is not inherited in the computed style).
 */
export function textStyle(textNode) {
    const element = textNode.parentElement;
    const view = element.ownerDocument.defaultView;
    const style = view.getComputedStyle(element);
    const decorations = new Set();
    for (let node = element; node && node.localName !== 'html'; node = node.parentElement) {
        for (const line of view.getComputedStyle(node).textDecorationLine.split(' ')) {
            if (line !== 'none') {
                decorations.add(line);
            }
        }
    }
    let background = 'rgba(0, 0, 0, 0)';
    for (let node = element; node && background === 'rgba(0, 0, 0, 0)'; node = node.parentElement) {
        background = view.getComputedStyle(node).backgroundColor;
    }
    return {
        fontWeight: style.fontWeight,
        fontStyle: style.fontStyle,
        decorations: [...decorations].sort(),
        color: style.color,
        backgroundColor: background,
        fontFamily: style.fontFamily,
        fontSize: style.fontSize,
    };
}

/** Resolves once the element shows (or is hidden, with `shown` false) and no longer fades. */
export async function settled($element, shown = true) {
    await expect.poll(() => $element.is(':visible') === shown && !$element.is(':animated')).toBe(true);
}

/**
 * Opens a combo of the text toolbar with its drop-down button, clicks the item with the text `text`
 * and resolves once the drop-down has closed again.
 */
export async function chooseInCombo($combo, text) {
    await dropDownSettled($combo, false);
    await clickExactly($combo.find('.ui-igcombo-button'));
    await dropDownSettled($combo, true);
    await clickItem($combo, text);
    await dropDownSettled($combo, false);
}

/**
 * Opens the drop-down of a colour split button with its arrow, clicks the swatch of `color`
 * (`#rrggbb`) and resolves once the drop-down has closed.
 */
export async function pickColor(button, color) {
    await clickExactly(button.arrow());
    await settled(button.dropDown());
    const palette = button.palette();
    const swatch = [...palette.customSwatches().get(), ...palette.standardSwatches().get()]
        .find((element) => swatchColor(element) === color);
    if (!swatch) {
        throw new Error(`No swatch of ${color} in the colour picker.`);
    }
    await clickExactly(swatch);
    await settled(button.dropDown(), false);
}
