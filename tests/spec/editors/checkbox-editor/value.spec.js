// igCheckboxEditor: its checked state, its value and what a form submits for it, through the options
// and the methods. Without a `value` option its value is its checked state; with one, its value is
// what a form submits while it is checked.
import { describe, expect, it } from 'vitest';
import { createCheckbox, loadCheckboxEditor } from './checkbox-editor.js';

await loadCheckboxEditor();

const NOT_BOOLEAN = 'igCheckboxEditor requires a different value. A boolean value should be provided.';

describe('igCheckboxEditor state', () => {
    it('starts unchecked, with false as its value', () => {
        const cb = createCheckbox();

        expect(cb.state()).toBe('unchecked');
        expect(cb.value()).toBe(false);
    });

    it('starts checked with checked: true, and its value is the value option when it has one', () => {
        const cb = createCheckbox({ checked: true, value: 'Agree' }, { tag: 'div' });

        expect(cb.state()).toBe('checked');
        expect(cb.value()).toBe('Agree');
        expect(cb.option('value')).toBe('Agree');
    });

    it('is checked and unchecked by the checked option', () => {
        const cb = createCheckbox({}, { tag: 'span' });

        cb.option('checked', true);
        expect(cb.state()).toBe('checked');
        expect(cb.value()).toBe(true);

        cb.option('checked', false);
        expect(cb.state()).toBe('unchecked');
        expect(cb.value()).toBe(false);
    });

    it('toggles with the toggle method', () => {
        const cb = createCheckbox();

        cb.call('toggle');
        expect(cb.state()).toBe('checked');
        expect(cb.value()).toBe(true);

        cb.call('toggle');
        expect(cb.state()).toBe('unchecked');
        expect(cb.value()).toBe(false);
    });
});

describe('igCheckboxEditor value method without a value option', () => {
    it.each([
        { value: true, as: 'true', state: 'checked' },
        { value: false, as: 'false', state: 'unchecked' },
        { value: 'true', as: 'the string "true"', state: 'checked' },
        { value: 'False', as: 'the string "False"', state: 'unchecked' },
    ])('takes $as as its state', ({ value, state }) => {
        const cb = createCheckbox({ checked: state === 'unchecked' });

        cb.value(value);

        expect(cb.state()).toBe(state);
        expect(cb.value()).toBe(state === 'checked');
    });

    // #73: null used to throw an error that did not say what was wrong.
    it.each([
        { value: 'fail', as: 'the string "fail"' },
        { value: null, as: 'null' },
    ])('throws for $as, and keeps its state', ({ value }) => {
        const cb = createCheckbox();
        cb.value(true);

        expect(() => cb.value(value)).toThrow(NOT_BOOLEAN);

        expect(cb.state()).toBe('checked');
        expect(cb.value()).toBe(true);
    });
});

describe('igCheckboxEditor value with a value option', () => {
    it('takes a new value from the value option, and keeps its state', () => {
        const cb = createCheckbox({ checked: true, value: 'Agree', inputName: 'agree' }, { tag: 'div', form: true });

        cb.option('value', "Don't agree");

        expect(cb.value()).toBe("Don't agree");
        expect(cb.option('value')).toBe("Don't agree");
        expect(cb.state()).toBe('checked');
        expect(cb.formData()).toEqual([['agree', "Don't agree"]]);
    });

    it('takes from the value method what it submits, and keeps its state', () => {
        const cb = createCheckbox({ checked: true, value: 'Agree', inputName: 'agree' }, { tag: 'div', form: true });

        cb.value(false);
        expect(cb.option('value')).toBe(false);
        expect(cb.state()).toBe('checked');
        expect(cb.formData()).toEqual([['agree', 'false']]);

        cb.value('true');
        expect(cb.option('value')).toBe('true');
        expect(cb.value()).toBe('true');
        expect(cb.state()).toBe('checked');
        expect(cb.formData()).toEqual([['agree', 'true']]);
    });
});

describe('igCheckboxEditor in a form', () => {
    it('submits "true" or "false" under inputName without a value option', () => {
        const cb = createCheckbox({ inputName: 'agree' }, { form: true });
        expect(cb.valueInput().attr('name')).toBe('agree');
        expect(cb.formData()).toEqual([['agree', 'false']]);

        cb.call('toggle');

        expect(cb.formData()).toEqual([['agree', 'true']]);
    });

    it('submits its value under inputName only while it is checked, with a value option', () => {
        const cb = createCheckbox({ inputName: 'agree', value: 'Agree' }, { tag: 'div', form: true });
        expect(cb.formData()).toEqual([]);

        cb.call('toggle');
        expect(cb.formData()).toEqual([['agree', 'Agree']]);

        cb.call('toggle');
        expect(cb.formData()).toEqual([]);
    });

    it('submits under the name the inputName method gives it, which the method also returns', () => {
        const cb = createCheckbox({ checked: true, value: 'Agree', inputName: 'agree' }, { tag: 'div', form: true });
        expect(cb.call('inputName')).toBe('agree');

        cb.call('inputName', 'notagree');

        expect(cb.call('inputName')).toBe('notagree');
        expect(cb.formData()).toEqual([['notagree', 'Agree']]);
    });
});
