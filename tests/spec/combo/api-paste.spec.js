// igCombo: text pasted into its field with Ctrl+V, and a disabled combo, which neither takes the paste
// nor loses its text.
import { describe, expect, it } from 'vitest';
import { click, clickExactly, copyText, loadIgnite, paste, press } from '#harness';
import { comboParts, createCombo, dropDownSettled, inputProcessed } from './combo.js';
import { codes } from './data.js';
import { outsideButton, pasteText } from './api.js';

await loadIgnite({ modules: ['igCombo'] });

// A paste from the context menu comes with no key events, so the combo handles the paste event itself
// (on a timer of 0 ms). Ctrl+V also has a key up, which processes the text delayInputChangeProcessing
// later; with that delay at 10 s, what the combo does within the tests' waits is its paste handling.
const KEY_UP_DELAY = 10000;

/** The combo of the old page: codes "001" … "011" with the texts "0000001" … "00000011". */
function codesCombo() {
    return createCombo({ mode: 'editable', dataSource: codes(), textKey: 'cdName', valueKey: 'cd', delayInputChangeProcessing: KEY_UP_DELAY });
}

/** Pastes `text` into the combo's field and waits until the combo has processed it, well before the key up would. */
async function pasteInto($combo, text) {
    await pasteText(comboParts($combo).input()[0], text);
    await expect.poll(() => inputProcessed($combo) && comboParts($combo).text() === text, { timeout: KEY_UP_DELAY / 4 }).toBe(true);
}

describe('igCombo paste', () => {
    it('filters the list by the pasted text and opens it', async () => {
        const $combo = await codesCombo();
        const p = comboParts($combo);

        await pasteInto($combo, '00000010');
        await dropDownSettled($combo, true);

        expect(p.text()).toBe('00000010');
        expect(p.itemTexts()).toEqual(['00000010']);
    });

    it('keeps pasted text that matches no item while the field has the focus', async () => {
        const $combo = await codesCombo();
        const p = comboParts($combo);

        await pasteInto($combo, 'test val');
        await dropDownSettled($combo, true);

        expect($combo.igCombo('text')).toBe('test val');
        expect(p.itemTexts()).toEqual([]);
        expect(p.noMatchItem()[0]).toBeVisible();
    });

    it('keeps its text when disabled: neither a click, keys nor the focus leaving change it', async () => {
        const $combo = await codesCombo();
        const p = comboParts($combo);
        const outside = outsideButton();
        await pasteInto($combo, 'test val');
        await dropDownSettled($combo, true);

        $combo.igCombo('option', 'disabled', true);
        // An enabled combo clears text that matches no item when its field loses the focus.
        await click(outside);
        expect($combo.igCombo('text')).toBe('test val');

        await copyText('pasted');
        // A disabled input is not clickable to Playwright; click its holder, which it fills.
        await clickExactly(p.fieldHolder());
        await press('v');
        await paste();

        expect(document.activeElement).not.toBe(p.input()[0]);
        expect($combo.igCombo('text')).toBe('test val');
        expect(p.value()).toBe('');
    });

    it('clears pasted text that matches no item when the field loses the focus', async () => {
        const $combo = await codesCombo();
        const outside = outsideButton();
        await pasteInto($combo, 'test val');
        await dropDownSettled($combo, true);

        await click(outside);

        expect($combo.igCombo('text')).toBe('');
    });
});
