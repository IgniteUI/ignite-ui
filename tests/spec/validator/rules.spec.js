// igValidator's rules: required, number, date, lengthRange, valueRange (also with null ends), the
// control's own check, equalTo, creditCard, pattern and custom; and executeAllRules, which reports
// every rule that fails instead of the first.
import { describe, expect, it } from 'vitest';
import { press, recordEvents, type } from '#harness';
import { createEditor } from '../editors/editors.js';
import { html, validate, validatedInput, loadValidator } from './validator.js';

const $ = await loadValidator(['igTextEditor']);

/** Whether the validator on `$input` passes each of `values`. */
function results($input, values) {
    return values.map((value) => [value, $input.val(value).igValidator('isValid')]);
}

describe('igValidator rules on an input', () => {
    it('passes an empty input with no rules', () => {
        expect(validatedInput({}).igValidator('isValid')).toBe(true);
    });

    it('requires a value, of which a space is one', () => {
        expect(results(validatedInput({ required: true }), ['', ' ', 'w'])).toEqual([['', false], [' ', true], ['w', true]]);
    });

    it('requires a number, with the decimal separator it is given', () => {
        const $input = validatedInput({ number: true });
        expect(results($input, ['w', '27.5'])).toEqual([['w', false], ['27.5', true]]);

        $input.igValidator('option', 'number', { decimalSeparator: ',' });
        expect(results($input, ['27,5'])).toEqual([['27,5', true]]);
    });

    it('requires a date', () => {
        expect(results(validatedInput({ date: true }), ['27,5', '2207-10-25'])).toEqual([['27,5', false], ['2207-10-25', true]]);
    });

    it('requires a date in its valueRange', () => {
        const $input = validatedInput({ date: true, valueRange: { min: null, max: new Date(2015, 11, 31) } });
        expect(results($input, ['2016-10-25'])).toEqual([['2016-10-25', false]]);

        $input.igValidator('option', 'valueRange', { min: new Date(2015, 9, 1), max: new Date(2015, 11, 31) });
        expect(results($input, ['2015-09-25', '2015-11-25'])).toEqual([['2015-09-25', false], ['2015-11-25', true]]);
    });

    it('requires a valid payment card number', () => {
        const $input = validatedInput({ creditCard: true });

        // Generated with https://gist.github.com/B-Con/4988902: Visa, then Mastercard with spaces, then
        // American Express with spaces and dashes.
        expect(results($input, ['2015-11-25', '79927398713', '4280361754636370', '5126 071821403 390', '3404 - 52757150 - 877']))
            .toEqual([['2015-11-25', false], ['79927398713', true], ['4280361754636370', true], ['5126 071821403 390', true], ['3404 - 52757150 - 877', true]]);
    });

    // Bug 211530: the option was spelled "expresion"; both spellings are kept.
    it.each([
        ['a RegExp', /^test$/, [[' test', false], ['test', true]]],
        ['a string', '\\d\\d', [['22', true], ['2', false]]],
        ['expresion', { expresion: '^nomatch$' }, [['22', false]]],
        ['expresion', { expresion: '\\d\\d' }, [['22', true]]],
        ['expression', { expression: '^nomatch$' }, [['22', false]]],
        ['expression', { expression: '\\d\\d' }, [['22', true]]],
    ])('requires a match of a pattern given as %s', (name, pattern, expected) => {
        const $input = validatedInput({ pattern });

        expect(results($input, expected.map(([value]) => value))).toEqual(expected);
    });

    it('calls a custom function with the value, on the validator, and takes its answer', () => {
        const calls = [];
        const $input = validatedInput({
            custom(value, fieldOptions) {
                calls.push({ context: this, value, fieldOptions });
                return false;
            },
        });

        expect($input.val('66').igValidator('isValid')).toBe(false);
        expect(calls).toEqual([{ context: $input.data('igValidator'), value: '66', fieldOptions: null }]);
    });

    it('calls a custom function named by a string, with the options of the field', () => {
        const $form = html('<form action=""><input type="text" class="test"><input type="number" id="msgInput" value="2"></form>');
        const calls = [];
        window.customValidationFunc = (value, fieldOptions) => {
            calls.push(fieldOptions.selector);
            return true;
        };
        try {
            validate($form, { required: true, fields: [{ selector: '.test' }, { selector: '#msgInput', number: true }], custom: 'customValidationFunc' });

            expect($form.igValidator('isValid', '#msgInput')).toBe(true);
            expect(calls).toEqual(['#msgInput']);
        } finally {
            delete window.customValidationFunc;
        }
    });
});

// #1102: a null end of valueRange threw.
describe('igValidator valueRange with an open end', () => {
    it.each([
        [{ min: 10, max: null }, [['5', false], ['10', true]]],
        [{ min: null, max: 50 }, [['-44', true], ['55', false]]],
        [{ min: null, max: undefined }, [['555', true]]],
        [[null, null], [['555', true]]],
        [{ min: '50', max: undefined }, [['10', false]]],
    ])('checks the end it has of %o', (valueRange, expected) => {
        const $input = validatedInput({ valueRange });

        expect(results($input, expected.map(([value]) => value))).toEqual(expected);
    });
});

describe('igValidator rules on editors', () => {
    /** A password editor that has to be 6 characters at least. */
    const passwordEditor = () => createEditor('igTextEditor', {
        inputName: 'pass', textMode: 'password',
        validatorOptions: { required: true, onblur: true, lengthRange: { min: 6 }, requiredIndication: true },
    }, { tag: 'div' });
    const validOn = (editor, values) => values.map((value) => [value, (editor.value(value), editor.element.igValidator('isValid'))]);

    it('requires the length of lengthRange', () => {
        const editor = passwordEditor();
        expect(validOn(editor, ['four', 'itsenough'])).toEqual([['four', false], ['itsenough', true]]);

        editor.element.igValidator('option', 'lengthRange', [2, 5]);
        expect(validOn(editor, ['itsenough', '22'])).toEqual([['itsenough', false], ['22', true]]);
    });

    it('requires a value in valueRange', () => {
        const editor = createEditor('igTextEditor', { placeHolder: 'Place Holder', revertIfNotValid: false, maxLength: 2 }, { tag: 'div' });
        validate(editor.element, { valueRange: [0, 2] });

        expect(validOn(editor, ['-1', '2', '22'])).toEqual([['-1', false], ['2', true], ['22', false]]);
    });

    it('requires an editor limited to its list to have one of its values', () => {
        const editor = createEditor('igNumericEditor', { listItems: [1, 2, 22], buttonType: 'spin', isLimitedToListValues: true }, { tag: 'div' });
        validate(editor.element, {});

        expect(validOn(editor, ['7'])).toEqual([['7', false]]);
    });

    it('requires the value of the editor equalTo names', () => {
        const password = passwordEditor();
        const editor = createEditor('igNumericEditor', { listItems: [1, 2, 22] }, { tag: 'div' });
        validate(editor.element, { equalTo: password.element });

        password.value('2');
        expect(validOn(editor, ['22'])).toEqual([['22', false]]);
        password.value('22');
        expect(editor.element.igValidator('isValid')).toBe(true);
    });

    // Bug 211119: equalTo did not work with HTML inputs.
    it('requires the value of the input equalTo names, and fails with a target that has no value', () => {
        html('<input type="text" id="rulesInput" value="2015-11-25">');
        const password = passwordEditor();
        password.element.igValidator('option', 'lengthRange', null);
        password.element.igValidator('option', 'equalTo', '#rulesInput');

        expect(validOn(password, ['22', '2015-11-25'])).toEqual([['22', false], ['2015-11-25', true]]);

        html('<form></form>');
        password.element.igValidator('option', 'equalTo', 'form');
        expect(password.element.igValidator('isValid')).toBe(false);
        password.element.igValidator('option', 'equalTo', '#notFound');
        expect(password.element.igValidator('isValid')).toBe(false);
    });
});

describe('igValidator executeAllRules', () => {
    const PATTERN = { expression: /\d/, errorMessage: 'Must contain at least one number' };
    const LENGTH = 'Entry should be at least 2 character(s) long';
    const ATTENTION = 'This field needs attention';
    const messages = ($input) => $input.igValidator('notifier').container().find('ul > li').map((i, li) => $(li).text().trim()).get();

    it('reports every rule that fails, with all their messages', async () => {
        const $input = validatedInput({ onchange: true, required: false, lengthRange: { min: 2, max: null }, pattern: PATTERN, custom: () => false });
        expect($input.igValidator('isValid')).toBe(true);
        expect($input.igValidator('getErrorMessages')).toEqual([]);

        $input.igValidator('option', 'executeAllRules', true);
        expect($input.igValidator('isValid')).toBe(false);
        expect($input.igValidator('getErrorMessages')).toEqual([ATTENTION]);

        const events = recordEvents($input, ['igvalidatorvalidated']);
        await type($input, 'a');
        await press('b');
        expect(events.map(({ ui }) => [ui.valid, ui.messages, ui.rules])).toEqual([
            [false, [LENGTH, PATTERN.errorMessage, ATTENTION], ['lengthRange', 'pattern', 'custom']],
            [false, [PATTERN.errorMessage, ATTENTION], ['pattern', 'custom']],
        ]);
    });

    it('lists every message in the notifier, the required one for an empty field', async () => {
        const $input = validatedInput({ onchange: true, required: true, executeAllRules: true, lengthRange: { min: 2, max: null }, pattern: PATTERN, custom: () => false });

        await type($input, 'a');
        expect(messages($input)).toEqual([LENGTH, PATTERN.errorMessage, ATTENTION]);
        await press('{Backspace}');
        expect(messages($input)).toEqual(['This field is required', ATTENTION]);
        await press('343');
        expect(messages($input)).toEqual([ATTENTION]);

        $input.igValidator('option', 'custom', null);
        expect($input.igValidator('isValid')).toBe(true);
    });

    it('takes executeAllRules from the validator for each field, unless the field has its own', () => {
        const $inputs = validate(html('<div><input id="password"><input id="repeatPassword"></div>'), {
            executeAllRules: true,
            fields: [
                { selector: '#password', required: true, lengthRange: { min: 8 }, pattern: PATTERN },
                { selector: '#repeatPassword', required: true, equalTo: '#password', lengthRange: { min: 8 }, executeAllRules: false },
            ],
        });
        const errors = (selector, value) => {
            $(selector).val(value);
            $inputs.igValidator('isValid', selector);
            return $inputs.igValidator('getErrorMessages', selector);
        };

        expect(errors('#password', 'pass')).toEqual(['Entry should be at least 8 character(s) long', PATTERN.errorMessage]);
        expect(errors('#password', 'pass2')).toEqual(['Entry should be at least 8 character(s) long']);

        expect(errors('#repeatPassword', '')).toEqual(['This field is required']);
        expect(errors('#repeatPassword', 'pass')).toEqual(['Entry should be at least 8 character(s) long']);
        expect(errors('#repeatPassword', 'passpass')).toEqual(['The two values do not match']);

        $inputs.igValidator('updateField', '#repeatPassword', { executeAllRules: true });
        expect(errors('#repeatPassword', 'p')).toEqual(['Entry should be at least 8 character(s) long', 'The two values do not match']);
    });
});
