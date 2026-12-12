// What the igCombo API specs need on top of combo.js, data.js and remote.js: the form the combo submits
// in, where its parts are on the screen, a place to move the focus to, a guarded paste, the message of
// its validator, and the data sets only these specs use.
//
//   formOf($combo), submitted($combo)  the form the combo is in (moved into one if it is not), and what
//                                      that form would submit: [name, value] pairs
//   rectOf($element)                   where an element is in the window (top, bottom, left, right, height)
//   placeAt($combo, top)               fixes the combo at `top` pixels from the top of the window
//   outsideButton()                    a button outside the combo, to move the focus away with a click
//   pasteText(field, text)             copies `text` and pastes it into `field` with Ctrl+V
//   validatorMessage($combo)           what the combo's igValidator shows: { state, text } or null
//   languages(), members()             the programming languages and the people with countries of the
//                                      old page
import { expect } from 'vitest';
import { userEvent } from 'vitest/browser';
import { fixture } from '#harness';
import { comboParts } from './combo.js';

/**
 * The `<form>` the combo is in. A combo that is in none is moved into a new form in the fixture, with
 * the `<select>` it was created on, if any (the combo is rendered before the select).
 */
export function formOf($combo) {
    const $ = window.jQuery;
    const $wrapper = comboParts($combo).wrapper();
    let $form = $wrapper.closest('form');
    if (!$form.length) {
        $form = $('<form></form>').appendTo(fixture());
        $form.append($wrapper);
        if ($combo.is('select')) {
            $form.append($combo);
        }
    }
    return $form[0];
}

/** What the combo's form would submit, as [name, value] pairs in document order. */
export function submitted($combo) {
    return [...new FormData(formOf($combo)).entries()];
}

/** Where `$element` is in the window: { top, bottom, left, right, height } of its bounding rectangle. */
export function rectOf($element) {
    const { top, bottom, left, right, height } = $element[0].getBoundingClientRect();
    return { top, bottom, left, right, height };
}

/**
 * Fixes the combo at `top` pixels from the top of the window (and 250 from the left), as the old pages
 * did with an absolutely positioned container. The window is 1280×1024; nothing else on the page moves
 * the combo, and the page does not scroll.
 */
export function placeAt($combo, top) {
    comboParts($combo).wrapper().css({ position: 'fixed', top: `${top}px`, left: '250px' });
}

/** A button after the combos in the fixture; clicking it takes the focus away from a combo. */
export function outsideButton() {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Outside';
    fixture().appendChild(button);
    return button;
}

/** Puts `text` on the clipboard with a real copy (Ctrl+C) from a temporary text area. */
async function copyText(text) {
    const box = document.createElement('textarea');
    box.value = text;
    Object.assign(box.style, { position: 'fixed', left: '0', top: '0' });
    document.body.appendChild(box);
    try {
        box.focus();
        box.select();
        await userEvent.copy();
    } finally {
        box.remove();
    }
}

/**
 * Copies `text` and pastes it with Ctrl+V into `field`, which is focused first. The combo reads the
 * field on a timer after the paste event; wait for what it does with the text.
 *
 * Spec files run side by side and share the browser's clipboard, so another file's copy can come
 * between this copy and this paste (seen with the editors' paste specs). A paste of anything but `text`
 * is stopped before the browser and the combo see it, and the copy and the paste are done again.
 */
export async function pasteText(field, text, attempts = 5) {
    for (let attempt = 1; attempt <= attempts; attempt++) {
        await copyText(text);
        field.focus();
        let pasted = null;
        const listener = (event) => {
            pasted = event.clipboardData.getData('text/plain');
            if (pasted !== text) {
                event.preventDefault();
                event.stopImmediatePropagation();
            }
        };
        document.addEventListener('paste', listener, true);
        try {
            await userEvent.paste();
        } finally {
            document.removeEventListener('paste', listener, true);
        }
        expect(pasted, 'Ctrl+V fired no paste event').not.toBeNull();
        if (pasted === text) {
            return;
        }
    }
    throw new Error(`another spec took the clipboard before each of ${attempts} pastes of ${JSON.stringify(text)}`);
}

/**
 * The message the combo's igValidator shows (an igNotifier on the combo): `{ state: 'error' | 'success',
 * text }`, or null when it shows none.
 */
export function validatorMessage($combo) {
    const notifier = $combo.igValidator('notifier');
    return notifier?.isVisible() ? { state: notifier.options.state, text: notifier.container().text() } : null;
}

const LANGUAGES = [
    [1, 'C#', 'Compiled', 'Multi'],
    [2, 'C++', 'Compiled', 'Multi'],
    [3, 'Javascript', 'Scripting', 'Multi'],
    [4, 'Python', 'Scripting', 'Multi'],
    [5, 'F#', 'Compiled', 'Functional'],
    [6, 'Haskell', 'Compiled', 'Functional'],
];

/** Six programming languages `{ ID, Name, Type, Paradigm }`, of the types "Compiled" and "Scripting". */
export function languages() {
    return LANGUAGES.map(([ID, Name, Type, Paradigm]) => ({ ID, Name, Type, Paradigm }));
}

const MEMBERS = [
    [0, '', 0, ''],
    [1, 'John Doe', 23, 'US'],
    [2, 'Jane Doe', 21, 'US'],
    [3, 'Mark Plier', 31, 'CA'],
    [4, 'Donny Hall', 33, 'CA'],
    [5, 'Guido Van Rosum', 45, 'NL'],
    [6, 'Sarah Sharp', 19, 'UK'],
];

/**
 * Seven people `{ ID, Name, Age, Country, SEQ }` with ids 0…6 and SEQ 100…106. The first has an empty
 * name and an empty country, as the old page's placeholder record had.
 */
export function members() {
    return MEMBERS.map(([ID, Name, Age, Country]) => ({ ID, Name, Age, Country, SEQ: 100 + ID }));
}
