// igCheckboxEditor with the keyboard: Space toggles the box that has the focus.
import { describe, expect, it } from 'vitest';
import { recordEvents } from '#harness';
import { createCheckbox, loadCheckboxEditor } from './checkbox-editor.js';

await loadCheckboxEditor();

describe('igCheckboxEditor with the keyboard', () => {
    it.each(['input', 'div', 'span'])('takes the focus with Tab and toggles with Space (on <%s>)', async (tag) => {
        const cb = createCheckbox({}, { tag });

        await cb.focusWithKeyboard();
        expect(cb.states()).toEqual(['default', 'focus']);

        await cb.pressSpace();
        expect(cb.state()).toBe('checked');
        expect(cb.value()).toBe(true);

        await cb.pressSpace();
        expect(cb.state()).toBe('unchecked');
        expect(cb.value()).toBe(false);
    });

    it('fires keydown, keypress and keyup with the key code of Space, then the change events', async () => {
        const cb = createCheckbox();
        await cb.focusWithKeyboard();
        const fired = recordEvents(cb.element, ['keydown', 'keypress', 'keyup', 'valuechanging', 'valuechanged']
            .map((name) => `igcheckboxeditor${name}`));

        await cb.pressSpace();

        expect(fired.map((event) => event.type.replace('igcheckboxeditor', ''))).toEqual(['keydown', 'keypress', 'keyup', 'valuechanging', 'valuechanged']);
        expect(fired.slice(0, 3).map((event) => event.ui.key)).toEqual([32, 32, 32]);
        expect(fired[4].ui).toMatchObject({ newState: true, newValue: true });
    });

    it('stays as it is when valueChanging cancels the change', async () => {
        const cb = createCheckbox({ valueChanging: () => false });
        await cb.focusWithKeyboard();

        await cb.pressSpace();

        expect(cb.state()).toBe('unchecked');
    });
});

describe('igCheckboxEditor setFocus', () => {
    it('takes the focus', () => {
        const cb = createCheckbox({ iconClass: 'ui-icon-close', checked: true }, { tag: 'span' });

        cb.call('setFocus');

        expect(cb.focused()).toBe(true);
        expect(cb.states()).toEqual(['checkbox-checked', 'default', 'focus']);
    });

    it('takes the focus from another checkbox', () => {
        const first = createCheckbox({}, { tag: 'span' });
        const second = createCheckbox();
        first.call('setFocus');

        second.call('setFocus');

        expect(second.focused()).toBe(true);
        expect(second.states()).toContain('focus');
        expect(first.states()).not.toContain('focus');
    });

    it('takes the focus after the delay it is given, and not before', async () => {
        const cb = createCheckbox();
        cb.call('setFocus');
        await cb.blur();
        expect(cb.states()).not.toContain('focus');

        const start = performance.now();
        cb.call('setFocus', 300);

        expect(cb.focused()).toBe(false);
        expect(cb.states()).not.toContain('focus');
        // The product's timer; the poll allows for a busy machine, which can only make it later.
        await expect.poll(cb.focused, { timeout: 5000 }).toBe(true);
        expect(performance.now() - start).toBeGreaterThanOrEqual(300);
        expect(cb.states()).toContain('focus');
    });
});
