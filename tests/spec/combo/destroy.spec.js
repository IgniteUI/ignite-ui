// igCombo: what destroy gives back (the <input> or <select> it was created on) and what it leaves behind.
import { describe, expect, it, vi } from 'vitest';
import { click, loadIgnite, press } from '#harness';
import { comboParts, createCombo } from './combo.js';
import { people } from './data.js';

const $ = await loadIgnite({ modules: ['igCombo'] });

function peopleOptions() {
    return { dataSource: people(), textKey: 'Name', valueKey: 'ID' };
}

describe('igCombo destroy', () => {
    it('unwraps the <input> it was created on and gives its name back', async () => {
        const $input = await createCombo(peopleOptions(), { html: '<input name="input-combo">' });
        const $wrapper = comboParts($input).wrapper();

        $input.igCombo('destroy');

        expect($wrapper[0].isConnected).toBe(false);
        expect($input[0].isConnected).toBe(true);
        expect($input.closest('.ui-igcombo-wrapper')).toHaveLength(0);
        expect($input.attr('class') || '').not.toContain('ui-igcombo');
        expect($input.attr('name')).toBe('input-combo');
    });

    it('removes the handlers it bound to the <input> it was created on', async () => {
        const $input = await createCombo(peopleOptions(), { html: '<input name="input-combo">' });

        $input.igCombo('destroy');

        // jQuery 3.4 and later keep a focus and a blur handler of their own (namespace false) on an
        // element that once had focus or blur handlers; anything else would be the combo's.
        const left = Object.values($._data($input[0], 'events') || {}).flat().filter((handler) => handler.namespace !== false);
        expect(left.map((handler) => handler.type)).toEqual([]);
    });

    it('removes the combo before the <select> it was created on and shows the select with its name again', async () => {
        const $select = await createCombo({}, {
            html: '<select name="select-combo"><option value="1">John Smith</option><option value="2">Mary Johnson</option></select>',
        });
        const $wrapper = comboParts($select).wrapper();

        $select.igCombo('destroy');

        expect($wrapper[0].isConnected).toBe(false);
        expect($select[0]).toBeVisible();
        expect($select.attr('name')).toBe('select-combo');
    });

    // Known bug COMBO-DESTROY-TIMER-LEAK, #2329 (tests/README.md): the combo processes typed text on a
    // timer (delayInputChangeProcessing) that destroy does not clear. When it fires after destroy, it
    // opens the removed drop-down and starts a reposition interval that never stops.
    it('leaves no timer running when destroyed right after typing', async () => {
        const $combo = await createCombo(peopleOptions());
        const processingDelay = $combo.igCombo('option', 'delayInputChangeProcessing');
        await click(comboParts($combo).input());
        // Fake timers keep the product's timer from firing before destroy, however slow the machine.
        vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] });
        try {
            await press('j');
            $combo.igCombo('destroy');
            vi.advanceTimersByTime(processingDelay + 1000);

            expect(vi.getTimerCount(), 'timers still running after destroy').toBe(0);
        } finally {
            vi.clearAllTimers();
            vi.useRealTimers();
        }
    });
});
