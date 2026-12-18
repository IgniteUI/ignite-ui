// Checks the clipboard helpers of the harness (harness/clipboard.js) and the turns the test server
// keeps for them (igClipboardTake and igClipboardGive in harness/server/plugin.mjs). The spec files of
// a run share one clipboard, and only one of them may use it at a time. Other spec files can have the
// clipboard while these tests run, so a test waits for its turn where it needs one.
import { describe, expect, it } from 'vitest';
import { commands, userEvent } from 'vitest/browser';
import { copyText, cut, delay, paste } from '#harness';

/** A text field with the focus. The harness removes it after the test. */
function focusedField() {
    const field = document.body.appendChild(document.createElement('input'));
    field.focus();
    return field;
}

/** A turn of its own, as another spec file would have. */
const otherTurn = (name) => `clipboard.spec:${name}:${Math.random().toString(36).slice(2)}`;

/**
 * Asks for the clipboard as each of the turns `owners`, in that order, again and again as waiting spec
 * files do (the server forgets a turn that stops asking), and resolves with the turn that gets it.
 */
async function served(...owners) {
    // Well before the server would take the clipboard away from a spec file that is gone (20 s).
    const end = Date.now() + 10000;
    while (Date.now() < end) {
        for (const owner of owners) {
            if (await commands.igClipboardTake(owner)) {
                return owner;
            }
        }
        await delay(10);
    }
    throw new Error('None of the turns got the clipboard in 10 s.');
}

describe('clipboard helpers', () => {
    it('paste the copied text into what has the focus', async () => {
        await copyText('copied, then pasted');
        const field = focusedField();

        await paste();

        expect(field.value).toBe('copied, then pasted');
    });

    it('cut the selected text and paste it again', async () => {
        const field = focusedField();
        field.value = 'kept, cut';
        field.setSelectionRange(4, 9);

        await cut();
        expect(field.value).toBe('kept');
        field.setSelectionRange(0, 0);
        await paste();

        expect(field.value).toBe(', cutkept');
    });

    it('refuse to cut where no text is selected', async () => {
        focusedField().value = 'not selected';
        await expect(cut()).rejects.toThrow('cut() needs selected text');

        document.activeElement.blur();
        await expect(cut()).rejects.toThrow('cut() needs selected text');
    });

    it('refuse a paste that has no copy of its own before it', async () => {
        await expect(paste()).rejects.toThrow('paste() needs a copyText() or cut() before it');

        await copyText('once');
        const field = focusedField();
        await paste();
        // The paste gave the clipboard back: another spec file may have copied since.
        await expect(paste()).rejects.toThrow('paste() needs a copyText() or cut() before it');
        expect(field.value).toBe('once');
    });

    it('say so when something copied without taking its turn', async () => {
        await copyText('mine');
        // What a spec that does not use the helpers does. This file has the clipboard now, so the
        // other spec files do not see it.
        const box = document.body.appendChild(document.createElement('textarea'));
        box.value = 'theirs';
        box.select();
        await userEvent.copy();
        focusedField();

        await expect(paste()).rejects.toThrow('The paste brought "theirs", not the "mine" that this test copied');
    });
});

describe('clipboard turns', () => {
    it('let one turn have the clipboard at a time, in the order they asked', async () => {
        const [first, second, third] = ['first', 'second', 'third'].map(otherTurn);
        try {
            await served(first);
            expect(await commands.igClipboardTake(second)).toBe(false);
            expect(await commands.igClipboardTake(third)).toBe(false);
            expect(await commands.igClipboardTake(first)).toBe(true);

            // The second asked before the third, and before the first asks again: it is next, whoever
            // asks first from here on.
            await commands.igClipboardGive(first);
            expect(await served(first, third, second)).toBe(second);

            await commands.igClipboardGive(second);
            expect(await served(first, third)).toBe(third);

            await commands.igClipboardGive(third);
            expect(await served(first)).toBe(first);
        } finally {
            await Promise.all([first, second, third].map((owner) => commands.igClipboardGive(owner)));
        }
    });

    // The two tests below go together: the first ends with the clipboard still taken.
    it('keep the clipboard from a copy on', async () => {
        const other = otherTurn('other');
        try {
            await copyText('never pasted');

            expect(await commands.igClipboardTake(other)).toBe(false);
        } finally {
            await commands.igClipboardGive(other);
        }
    });

    it('end with the test, when it did not get to its paste', async () => {
        const other = otherTurn('other');
        try {
            expect(await served(other)).toBe(other);
        } finally {
            await commands.igClipboardGive(other);
        }
    });
});
