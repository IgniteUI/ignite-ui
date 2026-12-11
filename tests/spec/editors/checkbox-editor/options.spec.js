// igCheckboxEditor read-only and disabled: the user cannot change it, the page still can, and a
// disabled one is not submitted.
import { describe, expect, it } from 'vitest';
import { click } from '#harness';
import { createCheckbox, loadCheckboxEditor } from './checkbox-editor.js';

await loadCheckboxEditor();

describe('igCheckboxEditor read-only', () => {
    it('stays as it is when it is clicked', async () => {
        const cb = createCheckbox({ checked: true, value: 'Agree', inputName: 'agree' }, { tag: 'div', form: true });

        cb.option('readOnly', true);
        await cb.click();

        expect(cb.state()).toBe('checked');
        expect(cb.value()).toBe('Agree');
        expect(cb.formData()).toEqual([['agree', 'Agree']]);
    });

    it('still changes through its methods', () => {
        const cb = createCheckbox({ readOnly: true });

        cb.call('toggle');
        expect(cb.state()).toBe('checked');

        cb.value(false);
        expect(cb.state()).toBe('unchecked');
    });

    it('can be changed by the user again once readOnly is set back to false', async () => {
        const cb = createCheckbox({ readOnly: true });

        cb.option('readOnly', false);
        await cb.click();

        expect(cb.state()).toBe('checked');
    });
});

describe('igCheckboxEditor disabled', () => {
    it('shows as disabled, stays as it is when it or its label is clicked, and is not submitted', async () => {
        const cb = createCheckbox({ checked: true, inputName: 'agree' }, { form: true });
        const label = cb.addLabel('I agree');

        cb.option('disabled', true);
        expect(cb.option('disabled')).toBe(true);
        expect(cb.states()).toContain('disabled');
        expect(cb.formData()).toEqual([]);

        await cb.click();
        // Playwright takes the label of a disabled input for disabled and waits for it to be enabled;
        // a user can click it all the same.
        await click(label, { force: true });

        expect(cb.state()).toBe('checked');
        expect(cb.formData()).toEqual([]);
    });

    // The old QUnit test gave checked and disabled as the strings of their attributes.
    it('can be changed by the user and is submitted again once disabled is set back to false', async () => {
        const cb = createCheckbox({ checked: 'checked', disabled: 'disabled', inputName: 'agree' }, { tag: 'span', form: true });
        expect(cb.state()).toBe('checked');
        expect(cb.states()).toContain('disabled');

        cb.option('disabled', false);
        expect(cb.option('disabled')).toBe(false);
        expect(cb.states()).not.toContain('disabled');
        expect(cb.formData()).toEqual([['agree', 'true']]);

        await cb.click();

        expect(cb.state()).toBe('unchecked');
        expect(cb.formData()).toEqual([['agree', 'false']]);
    });
});

describe('igCheckboxEditor read-only or disabled, with the keyboard', () => {
    // Known bug CHECKBOX-SPACE-HANDLER, #2321 (tests/README.md): readOnly and disabled unbind the
    // checkbox's handlers but not its keyup handler, which toggles it on Space.
    it.each(['readOnly', 'disabled'])('stays as it is when Space is pressed on it while %s', async (option) => {
        const cb = createCheckbox({ [option]: true });

        await cb.focusWithKeyboard();
        await cb.pressSpace();

        expect(cb.state()).toBe('unchecked');
        expect(cb.value()).toBe(false);
    });

    // Known bug CHECKBOX-SPACE-HANDLER, #2321 (tests/README.md): setting readOnly or disabled back to
    // false binds the keyup handler again, next to the one that was never unbound, so Space toggles
    // the checkbox twice.
    it.each(['readOnly', 'disabled'])('toggles once on each Space once %s is set back to false', async (option) => {
        const cb = createCheckbox({ [option]: true });
        cb.option(option, false);

        await cb.focusWithKeyboard();
        await cb.pressSpace();

        expect(cb.state()).toBe('checked');
        expect(cb.value()).toBe(true);
    });
});

describe('igCheckboxEditor read-only, with a label', () => {
    // Known bug CHECKBOX-READONLY-LABEL, #2364 (tests/README.md): the browser toggles the value input
    // when its label is clicked, and a read-only checkbox does not put it back, so its form submits
    // what the checkbox does not show.
    it.each([
        { with: 'without a value option', options: {}, submitted: [['agree', 'false']] },
        { with: 'with a value option', options: { value: 'acceptedRules' }, submitted: [] },
    ])('stays as it is, and so does what it submits, when the label of its input is clicked, $with', async ({ options, submitted }) => {
        const cb = createCheckbox({ ...options, readOnly: true, inputName: 'agree' }, { form: true });
        const label = cb.addLabel('I agree');

        await click(label);

        expect(cb.state()).toBe('unchecked');
        expect(cb.formData()).toEqual(submitted);
    });
});
