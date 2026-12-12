// igValidator events: validating, validated, success and error for a field; the form events on
// submit; the events around showing and hiding a message; and cancelling the cancellable ones.
import { describe, expect, it } from 'vitest';
import { click, recordEvents } from '#harness';
import {
    enter, fields, fieldsForm, focusAndBlur, message, recordSubmits, validate, validatedInput, loadValidator,
} from './validator.js';

const $ = await loadValidator(['igTextEditor']);

const FIELD_EVENTS = ['igvalidatorvalidating', 'igvalidatorvalidated', 'igvalidatorsuccess', 'igvalidatorerror'];
const MESSAGE_EVENTS = ['errorshowing', 'errorshown', 'errorhiding', 'errorhidden', 'successshowing', 'successshown', 'successhiding', 'successhidden']
    .map((name) => `igvalidator${name}`);
const FORM_EVENTS = ['igvalidatorformvalidating', 'igvalidatorvalidated', 'igvalidatorformvalidated', 'igvalidatorformsuccess', 'igvalidatorformerror'];
const EMAIL_MESSAGE = 'A valid email address should be entered';

/** An input that has to hold an email address, with a success message in a popover. */
const emailInput = () => validatedInput({ email: true, successMessage: 'Yay', notificationOptions: { mode: 'popover' } });
const types = (events) => events.map(({ type }) => type.replace('igvalidator', ''));

describe('igValidator field events', () => {
    it('fires validating, validated and error when an invalid value is left, with their arguments', async () => {
        const $input = emailInput();
        const events = recordEvents($input, FIELD_EVENTS);

        await enter($input, 'not email');

        expect(types(events)).toEqual(['validating', 'validated', 'error']);
        const [validating, validated, error] = events.map(({ ui }) => ui);
        expect(validating.owner).toBe($input.data('igValidator'));
        expect(validating.value).toBe('not email');
        expect(validating.fieldOptions).toBeNull();
        expect(validated).toMatchObject({ valid: false, value: 'not email', message: EMAIL_MESSAGE });
        expect(error).toMatchObject({ valid: false, rule: 'email', rules: ['email'], message: EMAIL_MESSAGE });
    });

    it('fires validating, validated and success when a valid value is left', async () => {
        const $input = emailInput();
        const events = recordEvents($input, FIELD_EVENTS);

        await focusAndBlur($input);

        expect(types(events)).toEqual(['validating', 'validated', 'success']);
        expect(events[1].ui).toMatchObject({ valid: true, value: '', message: 'Yay' });
    });

    it('does not check the field when validating is cancelled', async () => {
        const $input = emailInput();
        $input.on('igvalidatorvalidating', () => false);
        const events = recordEvents($input, ['igvalidatorvalidated']);

        await enter($input, 'not email');

        expect(events).toHaveLength(0);
        expect(message($input)).toBeNull();
    });
});

describe('igValidator form submit', () => {
    // The test dispatches the submit event itself and reads it afterwards, so the result does not
    // depend on the order of the handlers. (A submit event that a script dispatches does not send
    // the form.)
    const submit = ($form) => {
        const event = new Event('submit', { bubbles: true, cancelable: true });
        $form[0].dispatchEvent(event);
        return event.defaultPrevented;
    };

    it('prevents the submit while a field is invalid, and not once every field is valid', () => {
        const $form = validate(fieldsForm(), { required: true, onsubmit: true, fields: fields() });

        expect(submit($form)).toBe(true);

        $('#grpEdit1').val('a');
        $('#igCheckboxEditor').igCheckboxEditor('option', 'checked', true);
        expect(submit($form)).toBe(false);
    });
});

describe('igValidator form events', () => {
    it('fires formValidating, validated for each field, formValidated and formError on a submit with errors', async () => {
        const $form = validate(fieldsForm(), { required: true, onsubmit: true, successMessage: 'Thanks!', fields: fields() });
        const submits = recordSubmits($form);
        const events = recordEvents($form, FORM_EVENTS);

        await click($form.find('input[type=submit]'));

        expect(types(events)).toEqual(['formvalidating', 'validated', 'validated', 'validated', 'formvalidated', 'formerror']);
        const { ui } = events.at(-1);
        expect(ui.owner).toBe($form.data('igValidator'));
        expect(ui.target[0]).toBe($form[0]);
        expect(ui.valid).toBe(false);
        expect(submits).toEqual([true]);
    });

    it('fires formSuccess and lets the form submit when every field is valid', async () => {
        const $form = validate(fieldsForm(), { required: true, onsubmit: true, successMessage: 'Thanks!', fields: fields() });
        const submits = recordSubmits($form);
        const events = recordEvents($form, ['igvalidatorformsuccess', 'igvalidatorformerror']);
        $('#grpEdit1').val('a');
        $('#igCheckboxEditor').igCheckboxEditor('option', 'checked', true);

        await click($form.find('input[type=submit]'));

        expect(types(events)).toEqual(['formsuccess']);
        expect(submits).toEqual([false]);
    });

    // Returning false from the handler also stops the submit: jQuery passes preventDefault on to the
    // submit event the validator's event was made from.
    it('does not check the form when formValidating is cancelled', async () => {
        const $form = validate(fieldsForm(), { required: true, onsubmit: true, fields: fields() });
        const submits = recordSubmits($form);
        let args;
        $form.on('igvalidatorformvalidating', (event, ui) => {
            args = ui;
            return false;
        });
        const events = recordEvents($form, FORM_EVENTS);

        await click($form.find('input[type=submit]'));

        expect(types(events)).toEqual(['formvalidating']);
        expect(args.owner).toBe($form.data('igValidator'));
        expect(args.target[0]).toBe($form[0]);
        expect(submits).toEqual([true]);
    });
});

describe('igValidator message events', () => {
    it('fires errorShowing and errorShown as it shows an error, with the message and its target', async () => {
        const $input = emailInput();
        const events = recordEvents($input, MESSAGE_EVENTS);

        await enter($input, 'not email');

        expect(types(events)).toEqual(['errorshowing', 'errorshown']);
        for (const { ui } of events) {
            expect(Object.keys(ui).sort()).toEqual(['fieldOptions', 'message', 'owner', 'target']);
            expect(ui.owner).toBe($input.data('igValidator'));
            expect(ui.target[0]).toBe($input[0]);
            expect(ui.message).toBe(EMAIL_MESSAGE);
        }
        expect(message($input)).toEqual({ state: 'error', text: EMAIL_MESSAGE });
    });

    it('shows no error when errorShowing is cancelled', async () => {
        const $input = emailInput();
        $input.on('igvalidatorerrorshowing', () => false);
        const events = recordEvents($input, ['igvalidatorerrorshown']);

        await enter($input, 'not email');

        expect(message($input)).toBeNull();
        expect(events).toHaveLength(0);
    });

    it('fires errorHiding and errorHidden when the error is closed with its close button', async () => {
        const $input = emailInput();
        await enter($input, 'not email');
        const notifier = $input.data('igNotifier');
        await expect.poll(() => notifier.popover.is(':animated')).toBe(false);
        const events = recordEvents($input, MESSAGE_EVENTS);

        await click(notifier.popover.find('.ui-igpopover-close-button'));

        // errorHidden fires once the popover has faded out.
        await expect.poll(() => types(events)).toEqual(['errorhiding', 'errorhidden']);
        expect(message($input)).toBeNull();
        expect(events[0].ui.message).toBe(EMAIL_MESSAGE);
    });

    it('keeps the error, and shows no success, when errorHiding and successShowing are cancelled', async () => {
        const $input = emailInput();
        await enter($input, 'not email');
        $input.on('igvalidatorerrorhiding igvalidatorsuccessshowing', () => false);
        const events = recordEvents($input, MESSAGE_EVENTS);

        await enter($input, 'email@email');

        expect(types(events)).toEqual(['errorhiding', 'successshowing']);
        expect(message($input)).toEqual({ state: 'error', text: EMAIL_MESSAGE });
    });

    it('hides the error and shows the success when the value turns valid', async () => {
        const $input = emailInput();
        await enter($input, 'not email');
        const events = recordEvents($input, MESSAGE_EVENTS);

        await enter($input, 'email@email');

        expect(types(events)).toEqual(['errorhiding', 'errorhidden', 'successshowing', 'successshown']);
        expect(message($input)).toEqual({ state: 'success', text: 'Yay' });
    });

    it('hides the success and shows the error when the value turns invalid', async () => {
        const $input = emailInput();
        await enter($input, 'email@email');
        const events = recordEvents($input, MESSAGE_EVENTS);

        await enter($input, 'not email');

        expect(types(events)).toEqual(['successhiding', 'successhidden', 'errorshowing', 'errorshown']);
        expect(message($input)).toEqual({ state: 'error', text: EMAIL_MESSAGE });
    });

    it('gives each of the eight message events the validator, the field options, the message and the target, and nothing else', async () => {
        const $input = emailInput();
        const events = recordEvents($input, MESSAGE_EVENTS);

        await enter($input, 'not email');
        await enter($input, 'email@email');
        await enter($input, 'not email');

        expect(types(events)).toEqual(['errorshowing', 'errorshown', 'errorhiding', 'errorhidden', 'successshowing', 'successshown',
            'successhiding', 'successhidden', 'errorshowing', 'errorshown']);
        for (const { type, ui } of events) {
            expect(Object.keys(ui).sort(), type).toEqual(['fieldOptions', 'message', 'owner', 'target']);
            expect(ui.owner, type).toBe($input.data('igValidator'));
            // A validator on one field has no field options.
            expect(ui.fieldOptions, type).toBeNull();
            expect(ui.target[0], type).toBe($input[0]);
            expect(ui.message, type).toBe(type.includes('success') ? 'Yay' : EMAIL_MESSAGE);
        }
    });

    // Bug 216717: successShowing fired even when there was no success message.
    it('fires no successShowing, and shows nothing, without a successMessage', async () => {
        const $input = validatedInput({ email: true });
        const events = recordEvents($input, ['igvalidatorsuccessshowing']);

        await enter($input, 'email@email');

        expect(events).toHaveLength(0);
        expect($input.igValidator('isMessageDisplayed')).toBe(false);
    });
});
