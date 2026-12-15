// igCheckboxEditor read-only and disabled: the user cannot change it, the page still can, and a
// disabled one is not submitted.
import { describe, expect, it } from 'vitest';
import { click, fixture, trigger } from '#harness';
import { createCheckbox, loadCheckboxEditor } from './checkbox-editor.js';

const $ = await loadCheckboxEditor();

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
    // #2321: until it was fixed, readOnly and disabled unbound the checkbox's handlers but not its
    // keyup handler, which toggled it on Space.
    it.each(['readOnly', 'disabled'])('stays as it is when Space is pressed on it while %s', async (option) => {
        const cb = createCheckbox({ [option]: true });

        await cb.focusWithKeyboard();
        await cb.pressSpace();

        expect(cb.state()).toBe('unchecked');
        expect(cb.value()).toBe(false);
    });

    // #2321: until it was fixed, setting readOnly or disabled back to false bound the keyup handler
    // again, next to the one that was never unbound, so Space toggled the checkbox twice.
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
    // #2364: until it was fixed, the browser toggled the value input when its label was clicked, and a
    // read-only checkbox did not put it back, so its form submitted what the checkbox did not show.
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

    // A <label> around the checkbox labels the value input in the box, whatever element the checkbox
    // was created on, and the browser passes a click anywhere in the label on to it: on its text, and
    // on the box too.
    it.each(['input', 'div', 'span'])('stays as it is, and so does what it submits, when a label around it is clicked, on its text or on its box (on <%s>)', async (tag) => {
        const label = $('<label></label>').appendTo($('<form></form>').appendTo(fixture()));
        const cb = createCheckbox({ checked: true, readOnly: true, inputName: 'agree' }, { tag, parent: label });
        const text = $('<span>I agree</span>').appendTo(label);

        await click(text);
        expect(cb.state()).toBe('checked');
        expect(cb.formData()).toEqual([['agree', 'true']]);

        await cb.click();
        expect(cb.state()).toBe('checked');
        expect(cb.formData()).toEqual([['agree', 'true']]);
    });

    it('stays as it is, and so does what it submits, when the label of its input is clicked after readOnly was set', async () => {
        const cb = createCheckbox({ checked: true, value: 'acceptedRules', inputName: 'agree' }, { form: true });
        const label = cb.addLabel('I agree');

        cb.option('readOnly', true);
        await click(label);

        expect(cb.state()).toBe('checked');
        expect(cb.formData()).toEqual([['agree', 'acceptedRules']]);
    });

    it('toggles, and so does what it submits, when the label of its input is clicked once readOnly is set back to false', async () => {
        const cb = createCheckbox({ readOnly: true, value: 'acceptedRules', inputName: 'agree' }, { form: true });
        const label = cb.addLabel('I agree');

        cb.option('readOnly', false);
        await click(label);

        expect(cb.state()).toBe('checked');
        expect(cb.formData()).toEqual([['agree', 'acceptedRules']]);
    });

    it('stays as it is, and so does what it submits, when the label of its input is clicked once disabled is set back to false and it is still read-only', async () => {
        const cb = createCheckbox({ readOnly: true, disabled: true, inputName: 'agree' }, { form: true });
        const label = cb.addLabel('I agree');

        cb.option('disabled', false);
        await click(label);

        expect(cb.state()).toBe('unchecked');
        expect(cb.formData()).toEqual([['agree', 'false']]);
    });

    it('fires no input or change event when the label of its input is clicked', async () => {
        const cb = createCheckbox({ readOnly: true, inputName: 'agree' }, { form: true });
        const label = cb.addLabel('I agree');
        const fired = [];
        for (const type of ['click', 'input', 'change']) {
            cb.box().closest('form')[0].addEventListener(type, (event) => {
                if (event.target === cb.valueInput()[0]) {
                    fired.push(type);
                }
            });
        }

        await click(label);

        // The browser passed the click on to the value input, and nothing reported a change.
        expect(fired).toEqual(['click']);
    });

    // A script can click the input too, with jQuery's .trigger("click") or the DOM's click(), which is
    // what this test is about, so it does not use real input. jQuery 3.4 and later run the handlers of
    // .trigger("click") with a copy of the click they make the browser dispatch.
    it.each([
        { with: 'without a value option', options: {}, submitted: [['agree', 'false']] },
        { with: 'with a value option', options: { value: 'acceptedRules' }, submitted: [] },
    ])('stays as it is, and so does what it submits, when a script clicks its input, $with', ({ options, submitted }) => {
        const cb = createCheckbox({ ...options, readOnly: true, inputName: 'agree' }, { form: true });

        trigger(cb.element, 'click');
        expect(cb.state()).toBe('unchecked');
        expect(cb.formData()).toEqual(submitted);

        cb.element[0].click();
        expect(cb.state()).toBe('unchecked');
        expect(cb.formData()).toEqual(submitted);
    });
});
