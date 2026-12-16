// The clipboard. The spec files of a run are open in one browser at the same time and share its
// clipboard, so what one file copies can land between the copy and the paste of another, which then
// pastes the wrong text. Spec files therefore take turns: `copyText` and `cut` wait for the clipboard
// and take it, `paste` gives it back, and the harness gives it back for a test that ends before its paste
// (setup.js). The test server keeps the turns (server/plugin.mjs).
//
// Use the clipboard only through these helpers. A spec that copies, cuts or pastes on its own, also with
// `press('{Control>}v{/Control}')`, takes no turn, and spoils the pastes of the other spec files as well
// as its own.
import { commands, userEvent } from 'vitest/browser';
import { delay } from './events.js';

/** This spec file, among those that are open at the same time. */
const FILE = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;

/** Counts the tests of this file: the turn of each test has a name of its own. */
let tests = 0;

/** Whether the running test has the clipboard. */
let held = false;

/** The text `copyText` or `cut` put on the clipboard in this turn. */
let copied;

const turn = () => `${FILE}:${tests}`;

/** Line breaks as the page has them: the clipboard of some systems holds them as CR LF. */
const plain = (text) => text.replace(/\r\n?/g, '\n');

/** Ends the turn `owner` and fails if its test is over: it timed out while this waited for the clipboard. */
async function sameTest(owner) {
    if (owner !== turn()) {
        await commands.igClipboardGive(owner);
        throw new Error('The test ended while it waited for the clipboard.');
    }
}

/** Waits until no other spec file has the clipboard, and takes it for the running test. */
async function takeClipboard() {
    const owner = turn();
    while (!held) {
        const taken = await commands.igClipboardTake(owner);
        await sameTest(owner);
        if (taken) {
            held = true;
        } else {
            // The server tells a turn that has to wait no; it serves the turns in the order they asked.
            await delay(10);
            await sameTest(owner);
        }
    }
}

/** Gives the clipboard back to the other spec files. */
async function giveClipboard() {
    if (held) {
        held = false;
        copied = undefined;
        await commands.igClipboardGive(turn());
    }
}

/** Ends the turn of the test that has just run, whether or not it got to its paste. For setup.js. */
export async function endClipboardTurn() {
    await giveClipboard();
    tests++;
}

/**
 * Puts `text` on the clipboard the way a user does: selects it in a text box of its own and presses
 * Ctrl+C (Cmd+C on macOS). That moves the focus, so copy before you focus what you paste into.
 *
 * It waits until no other spec file uses the clipboard and keeps it until `paste`, or the end of the
 * test: follow it with the paste soon, and call it again before every further paste.
 */
export async function copyText(text) {
    await takeClipboard();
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
    copied = text;
}

/**
 * Cuts the selected text of the text field that has the focus with Ctrl+X (Cmd+X on macOS). It takes the
 * clipboard like `copyText`, until the `paste` or the end of the test.
 */
export async function cut() {
    await takeClipboard();
    const { value, selectionStart, selectionEnd } = document.activeElement;
    const text = value?.slice(selectionStart, selectionEnd);
    if (!text) {
        throw new Error('cut() needs selected text in the text field that has the focus.');
    }
    await userEvent.cut();
    copied = text;
}

/**
 * Pastes the text of the `copyText` or `cut` before it into what has the focus with Ctrl+V (Cmd+V on macOS),
 * and lets the other spec files have the clipboard again. It resolves when the browser has fired the
 * paste event and put the text in; a widget that handles a paste on a timer needs a wait after it.
 */
export async function paste() {
    if (!held) {
        throw new Error('paste() needs a copyText() or cut() before it, in the same test: after a paste, and between '
            + 'tests, the other spec files use the clipboard.');
    }
    const expected = copied;
    let pasted = null;
    const listener = (event) => {
        pasted = event.clipboardData.getData('text/plain');
    };
    document.addEventListener('paste', listener, true);
    try {
        await userEvent.paste();
    } finally {
        document.removeEventListener('paste', listener, true);
        await giveClipboard();
    }
    if (pasted === null) {
        throw new Error('Ctrl+V fired no paste event.');
    }
    if (plain(pasted) !== plain(expected)) {
        throw new Error(`The paste brought ${JSON.stringify(pasted)}, not the ${JSON.stringify(expected)} that `
            + 'this test copied: something used the clipboard without taking its turn (tests/harness/clipboard.js).');
    }
}
