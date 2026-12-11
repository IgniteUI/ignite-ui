// igValidator on the submit of a form: it stops the submit while a field has an error, shows the
// errors of every field by default, and with showAllErrorsOnSubmit off only the first one.
import { afterEach, describe, expect, it } from 'vitest';
import { click } from '#harness';
import { enter, focusAndBlur, html, recordSubmits, validate, loadValidator } from './validator.js';

const $ = await loadValidator();

/**
 * The sign-up form: First name and Email, each with a validator of its own, and two more inputs in
 * the fields of a validator on the form. Every one is required.
 */
function signUpForm() {
    const $form = html('<form action="" method="post"><input type="text" id="firstName"><input type="text" id="email">'
        + '<input type="text" id="target1"><input type="text" id="target2"><input type="submit" value="Sign Up"></form>');
    validate($('#firstName'), { required: true });
    validate($('#email'), { required: true });
    validate($form, { onsubmit: true, required: true, fields: [{ selector: '#target1' }, { selector: '#target2' }] });
    return { $form, submits: recordSubmits($form), submit: () => click($form.find('input[type=submit]')) };
}

const shown = (selector, field) => $(selector).igValidator('isMessageDisplayed', field);

afterEach(() => {
    $.ui.igValidator.defaults.showAllErrorsOnSubmit = true;
});

describe('igValidator on submit', () => {
    it('stops the submit and shows the error of every field', async () => {
        const { submits, submit } = signUpForm();

        await submit();

        expect(submits).toEqual([true]);
        expect(shown('#firstName')).toBe(true);
        expect(shown('#email')).toBe(true);
        expect(shown('form', 0)).toBe(true);
        expect(shown('form', 1)).toBe(true);
    });

    it('lets the form submit once every field has a value', async () => {
        const { submits, submit } = signUpForm();
        for (const id of ['firstName', 'email', 'target1', 'target2']) {
            await enter($(`#${id}`), 'a');
        }

        await submit();

        expect(submits).toEqual([false]);
        expect(shown('form')).toBe(false);
    });

    it('shows only the first error on each submit with showAllErrorsOnSubmit off', async () => {
        $.ui.igValidator.defaults.showAllErrorsOnSubmit = false;
        const { $form, submits, submit } = signUpForm();

        await submit();
        expect([shown('#firstName'), shown('#email'), shown('form')]).toEqual([true, false, false]);

        await enter($('#firstName'), 'a');
        await submit();
        expect([shown('#firstName'), shown('#email'), shown('form')]).toEqual([false, true, false]);

        // A blur still shows its error.
        await focusAndBlur($('#target1'));
        expect(shown('form', 0)).toBe(true);
        $form.igValidator('hide');

        await enter($('#email'), 'a');
        await submit();
        expect([shown('#email'), shown('form', 0), shown('form', 1)]).toEqual([false, true, false]);

        await enter($('#target1'), 'a');
        await submit();
        expect($form.igValidator('getErrorMessages')).toEqual(['This field is required']);

        await enter($('#target2'), 'a');
        await submit();
        expect(submits).toEqual([true, true, true, true, false]);
    });
});
