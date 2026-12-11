// igValidator on the submit of a form: it stops the submit while a field has an error, shows the
// errors of every field by default, and with showAllErrorsOnSubmit off only the first one; and the
// submit handler the validators of a form share, as they are created and destroyed.
import { afterEach, describe, expect, it } from 'vitest';
import { click, recordEvents, track } from '#harness';
import { enter, focusAndBlur, html, recordSubmits, validate, validatorHandlers, loadValidator } from './validator.js';

const $ = await loadValidator(['igTextEditor']);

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

// Every validator of a form that checks on submit is in a list on the form, and the first one binds
// a submit handler that all of them share; the last one to go removes it. Destroying a validator
// on the form itself (or setting its onblur or onchange) used to remove that handler with its own
// handlers, so the form's other validators no longer stopped its submit (#2470).
describe('igValidator on submit as the validators of the form come and go', () => {
    /** A form with two text inputs, #a and #b, and a submit button. */
    function twoInputForm() {
        const $form = html('<form action=""><input type="text" id="a"><input type="text" id="b"><input type="submit" value="Submit"></form>');
        return { $form, submits: recordSubmits($form), submit: () => click($form.find('input[type=submit]')) };
    }

    /** What is on `form` that a validator could have left: its jQuery handlers and data, and its `_ig…` properties. */
    function formState(form) {
        const events = Object.entries($._data(form, 'events') ?? {});
        return {
            events: Object.fromEntries(events.map(([type, handlers]) => [type, handlers.map((handler) => [handler.namespace, handler.handler])])),
            data: { ...$.data(form) },
            properties: Object.keys(form).filter((key) => key.startsWith('_ig')),
        };
    }

    it.each([
        ['with no fields', {}],
        ['with fields', { fields: [{ selector: '#b' }] }],
    ])('stops an invalid submit with the validator of an input, and lets a valid one through, once the validator on the form %s is destroyed', async (fields, options) => {
        const { $form, submits, submit } = twoInputForm();
        validate($('#a'), { required: true });
        validate($form, options).igValidator('destroy');

        await submit();
        await enter($('#a'), 'a');
        await submit();

        expect(submits).toEqual([true, false]);
    });

    it('stops an invalid submit with the validator of an editor in the form once the validator on the form is destroyed', async () => {
        const { $form, submits, submit } = twoInputForm();
        const $editor = track($('<div id="editor"></div>').appendTo($form), 'igTextEditor');
        $editor.igTextEditor({ validatorOptions: { required: true } });
        validate($form, {}).igValidator('destroy');

        await submit();
        $editor.igTextEditor('value', 'a');
        await submit();

        expect(submits).toEqual([true, false]);
    });

    it('stops an invalid submit with the fields of the validator on the form, and lets a valid one through, once the validator of an input is destroyed', async () => {
        const { $form, submits, submit } = twoInputForm();
        const $a = validate($('#a'), { required: true });
        validate($form, { fields: [{ selector: '#b', required: true }] });
        $a.igValidator('destroy');

        await submit();
        await enter($('#b'), 'b');
        await submit();

        expect(submits).toEqual([true, false]);
    });

    it('fires the form events of the validator on the form with no fields on submit once the validator of an input is destroyed', async () => {
        const { $form, submits, submit } = twoInputForm();
        const $a = validate($('#a'), { required: true });
        validate($form, {});
        const validated = recordEvents($form, ['igvalidatorformvalidated']);
        $a.igValidator('destroy');

        await submit();

        expect(validated).toHaveLength(1);
        expect(submits).toEqual([false]);
    });

    it('stops the submit with a validator created in the form after the validator on the form was destroyed', async () => {
        const { $form, submits, submit } = twoInputForm();
        validate($('#a').val('a'), { required: true });
        validate($form, {}).igValidator('destroy');

        validate($('#b'), { required: true });
        await submit();

        expect(submits).toEqual([true]);
    });

    it.each([
        ['the validator on the form', ['form', '#a']],
        ['the validator of the input', ['#a', 'form']],
    ])('leaves the form as it was before its validators once the last one is destroyed, %s first', async (first, order) => {
        const { $form, submits, submit } = twoInputForm();
        $form.on('submit', () => {}).on('submit.page', () => {});
        const before = formState($form[0]);
        validate($('#a'), { required: true });
        validate($form, {});

        for (const selector of order) {
            $(selector).igValidator('destroy');
        }

        expect(formState($form[0])).toEqual(before);
        await submit();
        expect(submits).toEqual([false]);
    });

    it('stops an invalid submit with the validator of an input once a validator on the form with onsubmit false is destroyed', async () => {
        const { $form, submits, submit } = twoInputForm();
        validate($('#a'), { required: true });
        validate($form, { onsubmit: false }).igValidator('destroy');

        await submit();

        expect(submits).toEqual([true]);
    });

    it('takes its submit handler away with the last validator that checks on submit, though one with onsubmit false is left', async () => {
        const { $form, submits, submit } = twoInputForm();
        const before = formState($form[0]);
        validate($('#a'), { required: true, onsubmit: false });
        validate($form, {}).igValidator('destroy');

        await submit();

        expect(submits).toEqual([false]);
        expect(formState($form[0]).events).toEqual(before.events);
    });

    it.each(['onblur', 'onchange'])('stops an invalid submit with the validator of an input once %s is set on the validator on the form', async (option) => {
        const { $form, submits, submit } = twoInputForm();
        validate($('#a'), { required: true });
        validate($form, {}).igValidator('option', option, true);

        await submit();

        expect(submits).toEqual([true]);
    });

    it('removes the handlers that setting onchange put on the form with the validator on the form', () => {
        const { $form } = twoInputForm();
        validate($form, {}).igValidator('option', 'onchange', true);
        expect(validatorHandlers($form[0])).toContain('change');

        $form.igValidator('destroy');

        expect(validatorHandlers($form[0])).toEqual([]);
    });

    it('destroys the validators of a form removed from the page, and leaves nothing of them on it', () => {
        const { $form } = twoInputForm();
        const $a = validate($('#a'), { required: true });
        validate($form, {});

        $form.remove();

        expect($form.data('igValidator')).toBeUndefined();
        expect($a.data('igValidator')).toBeUndefined();
        expect(formState($form[0]).properties).toEqual([]);
    });
});
