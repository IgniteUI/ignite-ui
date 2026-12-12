// igValidator create and destroy: on a field, through an editor's validatorOptions, on an empty
// element or form, with a fields collection, on a checkbox group; what destroy leaves, also on the
// inputs of a checkbox or radio group; and the internal check other controls call.
import { describe, expect, it } from 'vitest';
import { click, fixture, recordEvents, track } from '#harness';
import { createEditor } from '../editors/editors.js';
import {
    TARGET, clickOutside, enter, fields, fieldsForm, focusAndBlur, html, message, recordSubmits, validate, validatedInput, validatorHandlers,
    loadValidator,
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
        // Until #2421 was fixed, a blur on #check1 after the validator was destroyed threw.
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

    // #2421: until it was fixed, destroy cleaned only the element the validator was created on, so the
    // other checkboxes or radios of its group kept its handlers, its field data and its class. They
    // held the destroyed validator, and a blur on one of them threw.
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

// A validator on a checkbox or a radio checks the inputs of its name in its form (in the page, when it
// is in no form) as one group: it puts its handlers, its field data and its class on each of them.
// Taking it away clears exactly those inputs, and nothing that is not the validator's (#2421).
describe('igValidator destroy on a group of checkboxes or radios', () => {
    /** The events a validator handles on each input of a group, in the order `handlersOn` lists them. */
    const GROUP_HANDLERS = ['blur', 'change', 'cut', 'dragend', 'drop', 'keyup', 'paste'];
    const NOTHING = { handlers: [], field: false, target: false };

    /** A form with two inputs of `type` named group, #first and #second, and `more` markup after them. */
    function groupForm(type, more = '') {
        return html(`<form action=""><input type="${type}" name="group" value="1" id="first">`
            + `<input type="${type}" name="group" value="2" id="second">${more}</form>`);
    }

    /** The events a validator handles on `$input`, sorted: their order depends on what was bound there before. */
    function handlersOn($input) {
        return validatorHandlers($input[0]).sort();
    }

    /** What a validator left on `$input`: the events it handles there, whether it has field data, its class. */
    function leftOn($input) {
        return { handlers: handlersOn($input), field: $input.data('igValidatorField') !== undefined, target: $input.hasClass(TARGET) };
    }

    /** Expects `$input` to have the handlers, the field data and the class of the validator on `$validated`. */
    function expectKept($input, $validated) {
        expect(handlersOn($input)).toEqual(GROUP_HANDLERS);
        expect($input.data('igValidatorField')).toBe($validated.data('igValidator').options);
        expect($input[0]).toHaveClass(TARGET);
    }

    it.each(['checkbox', 'radio'])('clears every %s of the group of a field of its fields collection', (type) => {
        const $form = validate(groupForm(type, '<input type="text" id="text">'), {
            required: true, fields: [{ selector: '#text' }, { selector: '#second' }],
        });
        expect(handlersOn($('#first'))).toEqual(GROUP_HANDLERS);

        $form.igValidator('destroy');

        for (const selector of ['#first', '#second', '#text']) {
            expect(leftOn($(selector)), selector).toEqual(NOTHING);
        }
    });

    it('clears the group of a field that removeField takes away, and checks the other fields still', async () => {
        const $form = validate(groupForm('checkbox', '<input type="text" id="text">'), {
            required: true, fields: [{ selector: '#second' }, { selector: '#text' }],
        });

        $form.igValidator('removeField', '#second');

        expect(leftOn($('#first'))).toEqual(NOTHING);
        expect(leftOn($('#second'))).toEqual(NOTHING);
        await focusAndBlur($('#text'));
        expect(message($form, '#text')).toEqual({ state: 'error', text: 'This field is required' });
    });

    it('sets a field on a group up again with updateField, and checks it once on each blur', async () => {
        const $form = validate(groupForm('checkbox'), { fields: [{ selector: '#second', required: true }] });
        const validated = recordEvents($form, ['igvalidatorvalidated']);

        $form.igValidator('updateField', 0);
        await focusAndBlur($('#first'));

        expect(handlersOn($('#first'))).toEqual(GROUP_HANDLERS);
        expect(validated).toHaveLength(1);
    });

    // A field that updateField moves from a group to another element keeps the group in its options.
    it.each([
        ['a text input', '<input type="text" id="moved">', () => {}],
        ['an editor', '<div id="moved"></div>', () => track($('#moved'), 'igTextEditor').igTextEditor()],
        ['a selector that finds nothing', '', () => {}],
    ])('leaves the group to the validator that checks it now after updateField moved a field from it to %s', (target, markup, setUp) => {
        const $form = validate(groupForm('checkbox', markup), { fields: [{ selector: '#second', required: true }] });
        setUp();
        $form.igValidator('updateField', 0, { selector: '#moved' });
        expect(leftOn($('#first'))).toEqual(NOTHING);
        const $second = validate($('#second'), { required: true });

        $form.igValidator('destroy');

        expectKept($('#first'), $second);
        for (const moved of $('#moved').get()) {
            expect(leftOn($(moved))).toEqual(NOTHING);
        }
    });

    it('leaves the inputs of its name in another form, and the validator that checks them', async () => {
        groupForm('checkbox');
        html('<form action=""><input type="checkbox" name="group" value="1" id="other1">'
            + '<input type="checkbox" name="group" value="2" id="other2"></form>');
        const $second = validate($('#second'), { required: true });
        const $other2 = validate($('#other2'), { required: true, lengthRange: [2] });

        $second.igValidator('destroy');

        expect(leftOn($('#first'))).toEqual(NOTHING);
        expectKept($('#other1'), $other2);
        await focusAndBlur($('#other1'));
        expect($other2.igValidator('getErrorMessages')).toEqual(['At least 2 item(s) should be selected']);
    });

    it('leaves the other validator of its form, which still stops the submit', async () => {
        const $form = groupForm('checkbox', '<input type="radio" name="choice" value="1" id="yes">'
            + '<input type="radio" name="choice" value="2" id="no"><input type="submit" value="Submit">');
        const $second = validate($('#second'), { required: true });
        const $no = validate($('#no'), { required: true });
        const submits = recordSubmits($form);

        $second.igValidator('destroy');

        expect(leftOn($('#first'))).toEqual(NOTHING);
        expectKept($('#yes'), $no);
        await click($form.find('input[type=submit]'));
        expect(submits).toEqual([true]);
        expect(message($no)?.state).toBe('error');
    });

    it('leaves the handlers the page bound to the inputs of its group', async () => {
        groupForm('checkbox');
        const calls = [];
        $('#first').on('blur', () => calls.push('blur')).on('change.page', () => calls.push('change'));
        const $second = validate($('#second'), { required: true });

        $second.igValidator('destroy');
        await focusAndBlur($('#first'));

        expect(leftOn($('#first'))).toEqual(NOTHING);
        expect(calls).toEqual(['change', 'blur']);
    });

    it('clears an input of its group that was taken off the page', () => {
        groupForm('checkbox');
        const $second = validate($('#second'), { required: true });
        const $first = $('#first').detach();

        $second.igValidator('destroy');

        expect(leftOn($first)).toEqual(NOTHING);
    });

    it('clears the rest of its group when the first input of the group was removed from the page', () => {
        groupForm('checkbox', '<input type="checkbox" name="group" value="3" id="third">');
        const $third = validate($('#third'), { required: true });
        $('#first').remove();

        $third.igValidator('destroy');

        expect(leftOn($('#second'))).toEqual(NOTHING);
    });

    it('leaves an input that got the name of its group after it was created to the validator that checks it', () => {
        const $form = groupForm('checkbox');
        const $second = validate($('#second'), { required: true });
        const $added = validate($('<input type="text" name="group" id="added">').appendTo($form), { required: true });

        $second.igValidator('destroy');

        expect(validatorHandlers($added[0])).toContain('blur');
        expect($added.data('igValidatorField')).toBe($added.data('igValidator').options);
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
