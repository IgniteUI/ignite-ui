// The parts of the open-source controls that show texts of their language, for the locale specs:
// titles of buttons, labels, placeholders and messages, where the user sees them. Each accessor
// queries the DOM afresh. Keeping the markup here lets the specs read as behaviour.
import { userEvent } from 'vitest/browser';

/**
 * The parts of an editor (igTextEditor, igNumericEditor, igCurrencyEditor, igDateEditor, igMaskEditor,
 * igDatePicker) created on `$element`: an <input>, or a <div> or <span> it renders an input into.
 */
export function editorParts($element) {
    const container = () => $element.closest('.ui-igedit-container');
    const button = (suffix) => container().find(`[id$="_${suffix}"]`);
    return {
        container,
        spinUpButton: () => button('spinUpButton'),
        spinDownButton: () => button('spinDownButton'),
        clearButton: () => button('clearButton'),
        /** The button that opens the list of `listItems`. */
        dropDownButton: () => button('dropDownButton'),
        /** igDatePicker's button that opens the calendar. */
        calendarButton: () => button('calendarButton'),
        /** The input the user types into. */
        input: () => container().find('input.ui-igedit-input'),
    };
}

/**
 * What an editor shows of its language: the titles of the buttons it has and the label of its input
 * for screen readers, as `{ spinUpButton: 'Increment', …, label: 'Numeric Editor' }`.
 */
export function editorTexts($element) {
    const parts = editorParts($element);
    const texts = {};
    for (const name of ['spinUpButton', 'spinDownButton', 'clearButton', 'dropDownButton', 'calendarButton']) {
        const $button = parts[name]();
        if ($button.length) {
            texts[name] = $button.attr('title');
        }
    }
    texts.label = parts.input().attr('aria-label');
    return texts;
}

/** The parts of an igCombo created on `$element`. */
export function comboParts($element) {
    const wrapper = () => $element.closest('.ui-igcombo-wrapper');
    return {
        wrapper,
        dropDownButton: () => wrapper().find('.ui-igcombo-button'),
        clearButton: () => wrapper().find('.ui-igcombo-clear'),
        input: () => wrapper().find('input.ui-igcombo-field'),
        /** The drop-down, which the combo may have moved to <body>. */
        dropDown: () => $element.igCombo('dropDown'),
        /** The item the drop-down shows when no item matches the typed text. */
        noMatchItem: () => $element.igCombo('dropDown').find('.ui-igcombo-nomatchfound'),
        /** The texts of the items in the drop-down, in order. */
        itemTexts: () => $element.igCombo('dropDown').find('li.ui-igcombo-listitem').map((index, item) => window.jQuery(item).text()).get(),
    };
}

/** The buttons in the header of the igDialog created on `$element`: `close`, `minimize`, `maximize` and `pin`. */
export function dialogButton($element, name) {
    return $element.closest('.ui-igdialog').find(`.ui-igdialog-header a.ui-igdialog-button${name}`);
}

/** The titles of the header buttons of an igDialog, as `{ close, minimize, maximize, pin }`. */
export function dialogTitles($element) {
    const titles = {};
    for (const name of ['close', 'minimize', 'maximize', 'pin']) {
        titles[name] = dialogButton($element, name).attr('title');
    }
    return titles;
}

/**
 * The parts of an igUpload created on a <div> (`mode: "multiple"`). It starts with one button that
 * chooses the first file; once a file is chosen, that button hides and the upload shows its file list:
 * a button that adds files, one that clears the uploaded ones, one row per file with a cancel button,
 * and a summary with a label, a link that shows or hides the details and a button that starts the
 * upload (and reads Cancel while it runs, and Done when nothing is left to upload).
 */
export function uploadParts($element) {
    const id = $element.attr('id');
    const button = (selector) => $element.find(selector);
    return {
        startButton: () => button('button.ui-igstartupbrowsebutton'),
        addButton: () => button('button.ui-igupload-browsebutton'),
        clearAllButton: () => button('button.ui-igupload-button-clear-all'),
        cancelButtons: () => button('button.ui-igupload-cancel-button'),
        summaryLabel: () => button('.ui-igupload-summaryuploadedfiles-label'),
        detailsButton: () => button('.ui-igupload-showhidedetails-button'),
        summaryButton: () => button('.ui-igupload-summary-button'),
        /** The browse button over which the user picks files now: the start button, or the add button once the list shows. */
        browseButton() {
            return this.startButton().is(':visible') ? this.startButton() : this.addButton();
        },
        /**
         * Chooses `files` (File objects) the way the user does: in the file input the browse button
         * opens. igBrowseButton keeps that input next to the button, transparent, and moves it under
         * the pointer; Playwright sets the files on it directly.
         */
        chooseFiles(files) {
            const suffix = this.startButton().is(':visible') ? '_ibb_fp' : '_bb_fp';
            return userEvent.upload(document.getElementById(`${id}${suffix}`), files);
        },
    };
}

/** A small file to choose in an igUpload. */
export function textFile(name = 'notes.txt') {
    return new File(['Some notes.'], name, { type: 'text/plain' });
}

/** The label of an igButton (igUpload's buttons are igButtons): its text and its title. */
export function buttonLabel($button) {
    return { text: $button.text().trim(), title: $button.attr('title') };
}

/**
 * The parts of an igVideoPlayer created on a <div> with its own controls (`browserControls: false`).
 * Without a video it can play, it shows a message over the video.
 */
export function playerParts($element) {
    const id = $element.attr('id');
    const byId = (suffix) => $element.find(`#${id}${suffix}`);
    return {
        /** The play button of the control bar (titled "Paused" or "Playing", as the product has it). */
        playButton: () => byId('_ctrls_play'),
        volumeButton: () => byId('_ctrls_vc_btn'),
        fullscreenButton: () => byId('_ctrls_fs_btn'),
        /** The play icon of the bar over the video before it starts (titled "Play"). */
        titlePlayIcon: () => byId('_title_ctrls_play').find('.ui-igplayer-playbutton-icon'),
        /** The message shown when no source can be played: its title says why, its text what is wrong. */
        sourceMessage: () => byId('_detectError'),
    };
}

/**
 * The buttons of the igHtmlEditor toolbars that have a title of their own, by toolbar and item name,
 * with the key of their text in `$.ig.locale.<language>.HtmlEditor`.
 */
export const HTML_EDITOR_BUTTONS = {
    textToolbar: {
        Bold: 'boldButtonTitle',
        Italic: 'italicButtonTitle',
        Underline: 'underlineButtonTitle',
        Strikethrough: 'strikethroughButtonTitle',
    },
    formattingToolbar: {
        justifyleft: 'alignTextLeftButtonTitle',
        justifycenter: 'alignTextCenterButtonTitle',
        justifyright: 'alignTextRightButtonTitle',
        justifyfull: 'justifyButtonTitle',
        InsertUnorderedList: 'bulletsButtonTitle',
        InsertOrderedList: 'numberingButtonTitle',
        outdent: 'decreaseIndentButtonTitle',
        indent: 'increaseIndentButtonTitle',
        // Split buttons with a colour picker: the title is on the split button.
        textColor: 'fontColorButtonTitle',
        backgroundTextColor: 'textHighlightButtonTitle',
    },
    insertObjectToolbar: {
        image: 'insertPictureButtonTitle',
        link: 'insertLinkButtonTitle',
        table: 'insertTableButtonTitle',
        addRow: 'addRowButtonTitle',
        addColumn: 'addColumnButtonTitle',
        removeRow: 'removeRowButtonTitle',
        removeColumn: 'removeColumnButtonTitle',
    },
    copyPasteToolbar: {
        copy: 'copyButtonTitle',
        cut: 'cutButtonTitle',
        paste: 'pasteButtonTitle',
        undo: 'undoButtonTitle',
        redo: 'redoButtonTitle',
    },
};

/** The drop-downs (igCombo) of the igHtmlEditor's text toolbar. */
export const HTML_EDITOR_DROP_DOWNS = ['fontFamily', 'fontSize', 'formatsList'];

/** The parts of an igHtmlEditor created on `$element`. */
export function htmlEditorParts($element) {
    const id = $element.attr('id');
    const toolbar = (name) => $element.find(`#${id}_toolbars_${name}`);
    return {
        toolbar,
        /** The button that collapses or expands a toolbar. */
        collapseButton: (name) => $element.find(`#${id}_toolbars_${name}_collapseButton`),
        /** An item of a toolbar (a button, or the element of a drop-down). */
        item: (toolbarName, itemName) => $element.find(`#${id}_toolbars_${toolbarName}_item_${itemName}`),
        /** A drop-down of the text toolbar (see HTML_EDITOR_DROP_DOWNS). */
        dropDown: (name) => $element.find(`#${id}_toolbars_textToolbar_item_${name}`),
        viewSourceButton: () => $element.find('.ui-igbutton-viewsource'),
    };
}
