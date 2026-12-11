// igCheckboxEditor with the mouse: a click on the box or on the label of its input toggles it, and the
// box shows the pointer over it and the button held down on it.
import { describe, expect, it } from 'vitest';
import { click, recordEvents } from '#harness';
import { createCheckbox, loadCheckboxEditor } from './checkbox-editor.js';

await loadCheckboxEditor();

const TAGS = ['input', 'div', 'span'];

describe('igCheckboxEditor with the mouse', () => {
    it.each(TAGS)('toggles on each click, also after it has lost the focus (on <%s>)', async (tag) => {
        const cb = createCheckbox({}, { tag });

        await cb.click();
        expect(cb.state()).toBe('checked');
        expect(cb.value()).toBe(true);

        await cb.click();
        expect(cb.state()).toBe('unchecked');

        await cb.blur();
        expect(cb.focused()).toBe(false);
        await cb.click();
        expect(cb.state()).toBe('checked');
        expect(cb.value()).toBe(true);
    });

    it.each(TAGS)('shows the pointer over it, and the button held down on it, with the focus (on <%s>)', async (tag) => {
        const cb = createCheckbox({ checked: true }, { tag });

        await cb.hover();
        expect(cb.states()).toEqual(['checkbox-checked', 'default', 'hover']);

        await cb.mouseDown();
        expect(cb.states()).toEqual(['active', 'checkbox-checked', 'default', 'focus', 'hover']);
        expect(cb.focused()).toBe(true);
        expect(cb.state()).toBe('checked');

        await cb.mouseUp();
        expect(cb.states()).toEqual(['default', 'focus', 'hover']);
        expect(cb.state()).toBe('unchecked');

        await cb.unhover();
        expect(cb.states()).toEqual(['default', 'focus']);
    });

    it('fires valueChanging and valueChanged with the old and the new state and value', async () => {
        const cb = createCheckbox({ value: 'Agree' }, { tag: 'div' });
        const fired = recordEvents(cb.element, ['igcheckboxeditorvaluechanging', 'igcheckboxeditorvaluechanged']);

        await cb.click();

        expect(fired.map((event) => event.type)).toEqual(['igcheckboxeditorvaluechanging', 'igcheckboxeditorvaluechanged']);
        expect(fired[0].ui).toMatchObject({ oldState: false, newState: true, oldValue: 'Agree', newValue: 'Agree' });
        expect(fired[1].ui).toMatchObject({ newState: true, newValue: 'Agree' });
        expect(fired[0].ui.owner).toBe(cb.element.igCheckboxEditor('instance'));
    });

    it('stays as it is when valueChanging cancels the change', async () => {
        const cb = createCheckbox({ valueChanging: () => false }, { tag: 'span' });
        const changed = recordEvents(cb.element, ['igcheckboxeditorvaluechanged']);

        await cb.click();

        expect(cb.state()).toBe('unchecked');
        expect(cb.value()).toBe(false);
        expect(changed).toHaveLength(0);
    });
});

describe('igCheckboxEditor label', () => {
    // The browser toggles the value input itself when its label is clicked, before the editor handles
    // the click; the editor puts it back and toggles as for a click on the box.
    it.each([
        {
            with: 'without a value option', options: {},
            checked: [['agree', 'true']], unchecked: [['agree', 'false']], values: [true, false],
        },
        {
            with: 'with a value option', options: { value: 'acceptedRules' },
            checked: [['agree', 'acceptedRules']], unchecked: [], values: ['acceptedRules', 'acceptedRules'],
        },
    ])('toggles when the label of its input is clicked, $with', async ({ options, checked, unchecked, values }) => {
        const cb = createCheckbox({ ...options, inputName: 'agree' }, { form: true });
        const label = cb.addLabel('I agree');
        expect(cb.formData()).toEqual(unchecked);

        await click(label);
        expect(cb.state()).toBe('checked');
        expect(cb.value()).toBe(values[0]);
        expect(cb.formData()).toEqual(checked);

        await click(label);
        expect(cb.state()).toBe('unchecked');
        expect(cb.value()).toBe(values[1]);
        expect(cb.formData()).toEqual(unchecked);
    });
});
