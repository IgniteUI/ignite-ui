// igValidator create and destroy: on a field, through an editor's validatorOptions, on an empty
// element or form, with a fields collection, on a checkbox group; what destroy leaves; and the
// internal check other controls call.
import { describe, expect, it } from 'vitest';
import { click, fixture, track } from '#harness';
import { createEditor } from '../editors/editors.js';
import {
    TARGET, clickOutside, enter, fields, fieldsForm, html, message, recordSubmits, validate, validatedInput, validatorHandlers, loadValidator,
} from './validator.js';

const $ = await loadValidator(['igTextEditor']);

describe('igValidator create', () => {
    it('checks the text input it is created on, on blur', async () => {
        const $input = validatedInput({ email: true, successMessage: 'Yay', notificationOptions: { mode: 'popover' } });

        expect($input[0]).toHaveClass(TARGET);
        expect($input.igValidator('getErrorMessages')).toEqual([]);
        await enter($input, 'not email');

        expect(message($input)).toEqual({ state: 'error', text: 'A valid email address should be entered' });
    });

    it('is created on the outer element of an editor through its validatorOptions, with the required indication after it', () => {
        const editor = createEditor('igTextEditor', {
            inputName: 'pass', textMode: 'password',
            validatorOptions: { required: true, onblur: true, lengthRange: { min: 6 }, requiredIndication: true },
        }, { tag: 'div' });

        expect(editor.container().data('igValidator')).toBeDefined();
        expect(editor.call('validator').getErrorMessages()).toEqual([]);
        const $indication = editor.container().next();
        expect($indication[0]).toHaveClass('ui-igvalidator-required-indication');
        expect($indication.text()).toBe('*');
    });

    it.each(['div', 'form'])('checks nothing on an empty <%s>', (tag) => {
        const $element = validate(html(`<${tag}></${tag}>`), { required: true });

        expect($element.data('igValidator')).toBeDefined();
        expect($element[0]).not.toHaveClass(TARGET);
        expect($element.igValidator('isValid')).toBe(true);
    });

    it('checks each field of its fields collection', () => {
        const $form = validate(fieldsForm(), { required: true, onsubmit: true, successMessage: 'Thanks!', fields: fields() });

        for (const selector of ['#grpEdit1', '#grpEdit2', '#igCheckboxEditor']) {
            const $field = $form.find(selector);
            expect($field[0], selector).toHaveClass(TARGET);
            expect($field.data('igValidatorField'), selector).toBeDefined();
        }
        expect($form.igValidator('getErrorMessages')).toEqual([]);
    });

    it('checks the checkboxes that share a name with its checkbox as one group', async () => {
        html('<form action=""><input type="checkbox" name="checkboxname" value="check1" id="check1">'
            + '<input type="checkbox" name="checkboxname" value="check2" id="check2"></form>');
        const $check2 = validate($('#check2'), { required: true, onchange: true, lengthRange: [2] });

        expect($('#check1')[0]).toHaveClass(TARGET);
        expect($check2[0]).toHaveClass(TARGET);
        await click($('#check1'));

        expect($check2.igValidator('getErrorMessages')).toEqual(['At least 2 item(s) should be selected']);
        // A blur on #check1 after the validator is destroyed throws (VALIDATOR-GROUP-DESTROY below).
        await clickOutside();
    });

    it('takes an input and a label of a fields collection, and checks nothing before a validation', () => {
        const $form = html('<form action=""><input type="text" class="test"><input type="number" id="msgInput" value="2">'
            + '<label id="msgLabel"> message target </label></form>');
        validate($form, {
            required: true,
            fields: [{ selector: '.test' }, { selector: '#msgInput', number: true, valueRange: [-315, -15], messageTarget: '#msgLabel' }],
        });

        expect($form.igValidator('getErrorMessages')).toEqual([]);
        expect($('#msgLabel')[0]).not.toBeVisible();
    });
});

describe('igValidator destroy', () => {
    it('leaves an empty <div> as it was', () => {
        const $div = validate(html('<div></div>'), {});

        $div.igValidator('destroy');

        expect($div.data('igValidator')).toBeUndefined();
        expect($div[0]).not.toHaveClass(TARGET);
    });

    it('clears its fields, and checks them no more', async () => {
        const $form = validate(fieldsForm(), { required: true, onsubmit: true, successMessage: 'Thanks!', fields: fields() });

        $form.igValidator('destroy');

        expect($form.data('igValidator')).toBeUndefined();
        for (const selector of ['#grpEdit1', '#grpEdit2', '#igCheckboxEditor']) {
            expect($form.find(selector)[0], selector).not.toHaveClass(TARGET);
            expect($form.find(selector).data('igValidatorField'), selector).toBeUndefined();
        }
        await enter($('#grpEdit2'), 'not a date');
        expect($('#grpEdit2').data('igNotifier')).toBeUndefined();
    });

    it('lets its form submit once it is destroyed', async () => {
        const $form = validate(fieldsForm(), { required: true, onsubmit: true, fields: fields() });
        const submits = recordSubmits($form);
        await click($form.find('input[type=submit]'));

        $form.igValidator('destroy');
        expect(validatorHandlers($form[0])).toEqual([]);
        await click($form.find('input[type=submit]'));

        expect(submits).toEqual([true, false]);
    });

    it('removes its handlers from its input', () => {
        const $input = validatedInput({ required: true });
        expect(validatorHandlers($input[0])).toContain('blur');

        $input.igValidator('destroy');

        expect(validatorHandlers($input[0])).toEqual([]);
    });

    // Known bug VALIDATOR-GROUP-DESTROY, #2421 (tests/README.md): destroy cleans only the element the
    // validator was created on, so the other checkboxes or radios of its group keep its handlers, its
    // field data and its class. They hold the destroyed validator, and a blur on one of them throws.
    it.each(['checkbox', 'radio'])('clears every %s of its group', (type) => {
        html(`<form action=""><input type="${type}" name="group" value="1" id="first">`
            + `<input type="${type}" name="group" value="2" id="second"></form>`);
        const $second = validate($('#second'), { required: true });
        const $first = $('#first');
        expect(validatorHandlers($first[0])).toContain('blur');

        $second.igValidator('destroy');

        expect(validatorHandlers($first[0])).toEqual([]);
        expect($first.data('igValidatorField')).toBeUndefined();
        expect($first[0]).not.toHaveClass(TARGET);
    });

    it('removes the required indication it added', () => {
        const $input = validatedInput({ required: true, requiredIndication: true });
        expect($input.next('.ui-igvalidator-required-indication')).toHaveLength(1);

        $input.igValidator('destroy');

        expect(fixture().querySelectorAll('.ui-igvalidator-required-indication')).toHaveLength(0);
    });
});

// Other controls (the editors, igCombo) call _validateInternal to have their value checked, also
// after they render their element anew and it has lost the validator's field data.
describe('igValidator _validateInternal', () => {
    it('passes a form with no rules, also for an event on another element', () => {
        const validator = validate(html('<form></form>'), {}).data('igValidator');

        expect(validator._validateInternal()).toBe(true);
        expect(validator._validateInternal(null, $.Event('blur', { target: '#randomSelector' }))).toBe(true);
    });

    it('checks a value it is given when its input has lost its field data', () => {
        const $input = validatedInput({ required: true });
        track($input, 'igValidator');
        $input.data('igValidatorField', null);
        const validator = $input.data('igValidator');

        expect(validator._validateInternal(null, null, true, '')).toBe(false);
        expect(validator._validateInternal(null, null, true, 'value')).toBe(true);
    });
});
