// What only the igCombo filtering specs need: typing a character the test keyboard does not have, a
// service whose answers a test releases, and the requests remote filtering sends.
//
//   typeKey($combo, TURKISH_DOTLESS_I)   types ı with the full key sequence a Turkish keyboard sends
//   heldOrdersService()                  ordersService that answers only once the test releases it
//   filterParams(url)                    $filter, $skip and $top of a request
import { vi } from 'vitest';
import { cdp } from 'vitest/browser';
import { click } from '#harness';
import { comboParts, inputProcessed } from './combo.js';
import { ordersService } from './remote.js';

/** The ı of a Turkish Q keyboard: the key where a US keyboard has I. */
export const TURKISH_DOTLESS_I = { key: 'ı', code: 'KeyI', keyCode: 73 };

/**
 * Types one character with a key of another keyboard layout, and resolves once the combo has
 * processed it.
 *
 * Vitest's keyboard (Playwright) knows the keys of the US layout only. It inserts any other
 * character with an `input` event and no key events, and the combo processes typed text on key up,
 * so it never sees such a character. This sends the key through the Chrome DevTools Protocol
 * instead, the way the browser receives it from a keyboard that has the key: keydown, keypress,
 * input and keyup, all trusted.
 *
 * @param {JQuery} $combo The element the combo was created on.
 * @param {{ key: string, code: string, keyCode: number }} keyDef The character, the physical key
 *   (`KeyboardEvent.code`) and its virtual key code.
 */
export async function typeKey($combo, { key, code, keyCode }) {
    const field = comboParts($combo).input()[0];
    if (document.activeElement !== field) {
        await click(field);
    }
    const session = cdp();
    await session.send('Input.dispatchKeyEvent', {
        type: 'keyDown', key, code, text: key, unmodifiedText: key, windowsVirtualKeyCode: keyCode,
    });
    await session.send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: keyCode });
    await vi.waitFor(() => {
        if (!inputProcessed($combo)) {
            throw new Error(`The combo did not process the text "${field.value}".`);
        }
    }, { timeout: 5000 });
}

/**
 * `ordersService` (same settings) that holds every response back until `release()` is called, so a
 * test can act while remote data is loading. Register it after the combo has loaded its first data:
 * handlers added later take precedence.
 *
 * @returns {{ handler: object, release: () => void }}
 */
export function heldOrdersService(settings = {}) {
    let release;
    const until = new Promise((resolve) => {
        release = resolve;
    });
    return { handler: ordersService({ ...settings, until }), release };
}

/** The OData parameters remote filtering and load on demand send, from a request's URL. */
export function filterParams(url) {
    const params = url.searchParams;
    return { filter: params.get('$filter'), skip: params.get('$skip'), top: params.get('$top') };
}
