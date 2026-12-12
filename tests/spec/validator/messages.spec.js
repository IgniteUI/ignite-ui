// igValidator's messages and options after it is created: successMessage, onblur and onchange,
// validate, isValid, hide, isMessageDisplayed, getErrorMessages and notifier; the messages of a date
// range; and a message target (a label) instead of the notifier.
import { describe, expect, it } from 'vitest';
import { click, press, recordEvents } from '#harness';
import {
    enter, fields, fieldsForm, focusAndBlur, html, message, validate, validatedInput, loadValidator,
} from './validator.js';

const $ = await loadValidator(['igTextEditor']);

const EMAIL_MESSAGE = 'A valid email address should be entered';
const emailInput = (attributes) => validatedInput({ email: true, successMessage: 'Yay', notificationOptions: { mode: 'popover' } }, attributes);

/** The form with a required text input and a number input (-315 to -15) whose messages go to a label. */
function numbersForm() {
    const $form = html('<form action=""><input type="text" class="test"><input type="number" id="msgInput" value="2">'
        + '<label id="msgLabel"> message target </label></form>');
    return validate($form, {
        required: true,
        fields: [{ selector: '.test' }, { selector: '#msgInput', number: true, valueRange: [-315, -15], messageTarget: '#msgLabel' }],
    });
}

describe('igValidator options after create', () => {
    it('shows a successMessage set after it is created', async () => {
        const $input = emailInput();

        $input.igValidator('option', 'successMessage', 'Success');
        await focusAndBlur($input);

        expect(message($input)).toEqual({ state: 'success', text: 'Success' });
    });

    it('checks nothing on blur once onblur is off, and checks on each key once onchange is on', async () => {
        const $input = emailInput();
        const events = recordEvents($input, ['igvalidatorvalidated']);

        $input.igValidator('option', 'onblur', false);
        await focusAndBlur($input);
        expect(events).toHaveLength(0);

        $input.igValidator('option', 'onchange', true);
        await click($input);
        await press('i');
        expect(events).toHaveLength(1);
    });

    it('checks nothing on Shift, Control and Alt', async () => {
        const $input = validatedInput({ email: true, onchange: true });
        await click($input);
        const events = recordEvents($input, ['igvalidatorvalidated']);

        await press('{Shift}');
        await press('{Control}');
        await press('{Alt}');

        expect(events).toHaveLength(0);
    });
});

describe('igValidator messages of a field', () => {
    it('shows its message on validate, not on isValid, and hides it on hide', () => {
        const $input = emailInput();
        $input.igValidator('validate');
        expect(message($input)).toEqual({ state: 'success', text: 'Yay' });
        expect($input.igValidator('getErrorMessages')).toEqual([]);

        $input.igValidator('hide');
        expect($input.igValidator('isMessageDisplayed')).toBe(false);
        $input.igValidator('isValid');
        expect($input.igValidator('isMessageDisplayed')).toBe(false);
        $input.igValidator('validate');
        expect($input.igValidator('isMessageDisplayed')).toBe(true);
    });

    // Bug 217826: isValid hid the current message, so there was no chance to react to it.
    it('leaves the message shown as it is on isValid', () => {
        const $input = emailInput();
        $input.igValidator('validate');

        $input.val('wrong').igValidator('isValid');
        expect(message($input)).toEqual({ state: 'success', text: 'Yay' });

        $input.igValidator('validate');
        $input.val('').igValidator('isValid');
        expect(message($input)).toEqual({ state: 'error', text: EMAIL_MESSAGE });
    });

    describe('with a date range', () => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const nextYear = new Date(today.getFullYear() + 1, today.getMonth(), today.getDate());
        const { locale } = $.ig.Validator;

        it.each([
            ['a minimum', [today], today.getFullYear() - 1, locale.minValueMessage.replace('{0}', today.toLocaleString())],
            ['a maximum', [null, today], today.getFullYear() + 1, locale.maxValueMessage.replace('{0}', today.toLocaleString())],
            ['both', [today, nextYear], today.getFullYear() + 2,
                locale.rangeValueMessage.replace('{0}', today.toLocaleString()).replace('{1}', nextYear.toLocaleString())],
        ])('says what the range is when a date is outside one with %s', async (name, valueRange, year, expected) => {
            const $input = validatedInput({ date: true });
            $input.igValidator('option', 'valueRange', valueRange);

            await enter($input, String(year));

            expect($input.igValidator('getErrorMessages')).toEqual([expected]);
        });
    });
});

describe('igValidator message target', () => {
    it('shows its message in the label for its input, then in another target, and in its notifier without one', () => {
        html('<label data-valmsg-for="input1"></label><label id="msgLabel2"> message target2 </label>');
        const $input = emailInput();
        $input.igValidator('validate');
        const $forInput = $('[data-valmsg-for="input1"]');

        $input.igValidator('option', 'messageTarget', 'input1');
        expect($forInput[0]).toHaveClass('field-validation-valid');
        expect($forInput.text()).toBe('Yay');

        $input.val('wrong');
        $input.igValidator('option', 'messageTarget', '#msgLabel2').igValidator('validate');
        expect($forInput[0].className).toBe('');
        expect($forInput.text()).toBe('');
        expect($('#msgLabel2')[0]).toHaveClass('field-validation-error');
        expect($('#msgLabel2').text()).toBe(EMAIL_MESSAGE);

        $input.igValidator('option', 'messageTarget', '');
        expect(message($input)).toEqual({ state: 'error', text: EMAIL_MESSAGE });
    });

    it('shows the error of a field in its target, hides it once the value is valid, and shows a success message there', () => {
        const $form = numbersForm();
        const $label = $('#msgLabel');
        $form.igValidator('validate');

        expect($label.text()).toBe($form.igValidator('getErrorMessages', '#msgInput')[0]);
        expect($label.text()).toBe('A value between -315 and -15 should be entered');
        expect($label[0]).toHaveClass('field-validation-error');

        $('#msgInput').val(-33);
        $form.igValidator('validate', '#msgInput');
        expect($form.igValidator('isMessageDisplayed', '#msgInput')).toBe(false);

        $form.igValidator('updateField', '#msgInput', { successMessage: 'Success' });
        $form.igValidator('validate', '#msgInput');
        expect($form.igValidator('isMessageDisplayed', '#msgInput')).toBe(true);
        expect($label[0]).toHaveClass('field-validation-valid');
        expect($label.text()).toBe('Success');
    });
});

describe('igValidator messages of its fields', () => {
    it('says which fields show a message', () => {
        const $form = numbersForm();
        $form.igValidator('validate');

        expect($form.igValidator('isMessageDisplayed', 0)).toBe(true);
        expect($form.igValidator('isMessageDisplayed', '#msgInput')).toBe(true);
        expect($form.igValidator('isMessageDisplayed', 2)).toBe(false);
        expect($form.igValidator('isMessageDisplayed')).toBe(true);
    });

    // Bug 216715: hide with a field hid the messages of the other fields too.
    it('hides the message of the field it is given, ignores a field it does not have, and hides every message without one', () => {
        const $form = numbersForm();
        $form.igValidator('validate');

        $form.igValidator('hide', $form.igValidator('option', 'fields')[1]);
        expect($form.igValidator('isMessageDisplayed', 1)).toBe(false);
        expect($form.igValidator('isMessageDisplayed', 0)).toBe(true);

        $form.igValidator('hide', 5);
        expect($form.igValidator('isMessageDisplayed', 0)).toBe(true);

        $form.igValidator('hide');
        expect($form.igValidator('isMessageDisplayed')).toBe(false);
    });

    it('gives the error messages of every invalid field after isValid, and shows none', () => {
        const $form = validate(fieldsForm(), { required: true, onsubmit: true, successMessage: 'Thanks!', fields: fields() });

        $form.igValidator('isValid');

        expect($form.igValidator('getErrorMessages')).toEqual(['This field is required', 'This field is required']);
        expect($form.igValidator('isMessageDisplayed', 0)).toBe(false);
        expect($form.igValidator('isMessageDisplayed', 1)).toBe(false);
    });

    it('gives the notifier of a field, also with a message target, and null for a field it does not have', () => {
        const $form = validate(fieldsForm(), { required: true, fields: fields() });

        expect($form.igValidator('notifier', 0).widgetName).toBe('igNotifier');
        expect($form.igValidator('notifier', 3)).toBeNull();
        expect(numbersForm().igValidator('notifier', '#msgInput').widgetName).toBe('igNotifier');
    });

    it('takes the notificationOptions of a field over its own', () => {
        const $form = validate(fieldsForm(), { required: true, fields: fields() });

        $form.igValidator('updateField', 0, { notificationOptions: { mode: 'popover' } });
        expect($form.igValidator('notifier', 0).options.mode).toBe('popover');
        $form.igValidator('option', 'notificationOptions', { mode: 'inline' });

        expect($form.igValidator('notifier', 1).options.mode).toBe('inline');
        expect($form.igValidator('notifier', 0).options.mode).toBe('popover');
    });
});
