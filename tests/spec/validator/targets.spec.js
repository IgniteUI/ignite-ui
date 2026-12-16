// What igValidator checks on each kind of field: a checkbox, a group of checkboxes, radios, a
// select, a multiple select, a textarea and a text input; when it checks a text input as the user
// types (threshold), and after a cut, a paste, a drop and a dragend.
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { click, press, recordEvents, trigger, type } from '#harness';
import { clickOutside, focusAndBlur, html, validate, loadValidator } from './validator.js';

const $ = await loadValidator();

const validatedArgs = ($element) => recordEvents($element, ['igvalidatorvalidated']);
const values = (events) => events.map(({ ui }) => ui.value);

describe('igValidator checkboxes and radios', () => {
    it('requires a checkbox to be checked', async () => {
        const $checkbox = validate(html('<input type="checkbox" id="singleCheck">'), { required: true });

        expect($checkbox.igValidator('isValid')).toBe(false);
        await click($checkbox);

        expect($checkbox.igValidator('isValid')).toBe(true);
    });

    it('counts the checked boxes of a group, ignores Tab, and checks again on Space', async () => {
        html('<form action=""><input type="checkbox" name="checkboxname" value="check1" id="check1">'
            + '<input type="checkbox" name="checkboxname" value="check2" id="check2"></form>');
        const $check2 = validate($('#check2'), { required: true, onchange: true, lengthRange: [2] });

        await click($('#check1'));
        expect($check2.igValidator('getErrorMessages')).toEqual(['At least 2 item(s) should be selected']);
        await press('{Tab}');
        expect(document.activeElement).toBe($check2[0]);
        expect($check2.igValidator('getErrorMessages')).toHaveLength(1);
        await press(' ');

        expect($check2[0].checked).toBe(true);
        expect($check2.igValidator('getErrorMessages')).toEqual([]);
        await clickOutside();
    });

    // The second box is checked without an event between the keydown of Tab, which moves the focus to
    // it, and the keyup, which it gets: a check on that keyup would find two boxes and clear the error.
    it('does not check a group of checkboxes on the keyup of Tab', async () => {
        html('<form action=""><input type="checkbox" name="checkboxname" value="check1" id="check1">'
            + '<input type="checkbox" name="checkboxname" value="check2" id="check2"></form>');
        const $check2 = validate($('#check2'), { required: true, onchange: true, lengthRange: [2] });
        await click($('#check1'));
        expect($check2.igValidator('getErrorMessages')).toHaveLength(1);

        await press('{Tab>}');
        expect(document.activeElement).toBe($check2[0]);
        $check2[0].checked = true;
        await press('{/Tab}');

        expect($check2.igValidator('getErrorMessages')).toHaveLength(1);
        await clickOutside();
        expect($check2.igValidator('getErrorMessages')).toEqual([]);
    });

    it('takes the value of the checked radio of the group', async () => {
        html('<div><input type="radio" id="radioOption1" name="options" value="Option 1">'
            + '<input type="radio" id="radioOption2" name="options" value="Option 2"></div>');
        const $radio1 = validate($('#radioOption1'), { required: true, onchange: true });
        const events = validatedArgs($radio1);
        expect($radio1.igValidator('isValid')).toBe(false);

        await click($('#radioOption2'));

        expect(events.at(-1).ui).toMatchObject({ valid: true, value: ['Option 2'] });
        await clickOutside();
    });

    // ASP.NET MVC names the inputs of a model's properties and collections like the first two.
    it.each(['Order.Tags', 'Order.Items[0].Tags', 'it\'s "quoted"'])('finds the group of checkboxes named %s', async (name) => {
        const $form = html('<form action=""></form>');
        for (const value of ['1', '2']) {
            $('<input type="checkbox">').attr({ name, value, id: `box${value}` }).appendTo($form);
        }
        const $box2 = validate($('#box2'), { required: true, onchange: true, lengthRange: [2] });

        await click($('#box1'));
        expect($box2.igValidator('getErrorMessages')).toEqual(['At least 2 item(s) should be selected']);
        await click($box2);

        expect($box2.igValidator('getErrorMessages')).toEqual([]);
        await clickOutside();
    });
});

describe('igValidator selects', () => {
    const OPTIONS = '<option value="1">one</option><option value="2">two</option><option value="3">three</option><option value="4">four</option>';

    it('requires a value to be selected', async () => {
        const $select = validate(html(`<select id="singleSelect"><option value="" selected>select..</option>${OPTIONS}</select>`), { onblur: true, required: true });
        const events = validatedArgs($select);
        expect($select.igValidator('isValid')).toBe(false);

        await click($select);
        await userEvent.selectOptions($select[0], '3');
        await clickOutside();

        expect(events.at(-1).ui).toMatchObject({ valid: true, value: '3' });
    });

    it('counts the selected values of a multiple select', async () => {
        const $select = validate(html(`<select id="multipleSelect" multiple>${OPTIONS}</select>`), { onblur: true, lengthRange: [2, 3] });
        const events = validatedArgs($select);

        await click($select);
        await userEvent.selectOptions($select[0], ['2', '3']);
        await clickOutside();
        expect(events.at(-1).ui).toMatchObject({ valid: true, value: ['2', '3'] });

        await click($select);
        await userEvent.selectOptions($select[0], ['1', '2', '3', '4']);
        await clickOutside();
        expect(events.at(-1).ui.valid).toBe(false);
    });
});

describe('igValidator text fields', () => {
    it('takes the lines of a textarea with \\r\\n between them', async () => {
        const $container = validate(html('<div><textarea id="areaInput">line,\nline2</textarea></div>'), {
            required: true, fields: [{ selector: '#iDontExist' }, { selector: '#areaInput' }],
        });
        const events = validatedArgs($container);

        await focusAndBlur($('#areaInput'));

        expect(values(events)).toEqual(['line,\r\nline2']);
    });

    it('checks the text typed into an input on each key and on blur with onchange', async () => {
        const $input = validate(html('<input type="text" id="textEditor">'), { lengthRange: [2, 3], onchange: true });
        const events = recordEvents($input, ['igvalidatorvalidating']);

        await type($input, '2');
        await clickOutside();

        expect(values(events)).toEqual(['2', '2', '2']);
    });

    it('checks only once the text is longer than threshold', async () => {
        const $input = validate(html('<input type="text">'), { threshold: 2, onchange: true, lengthRange: { min: 10, max: null } });
        const events = validatedArgs($input);

        await type($input, 'abc');
        expect(events.map(({ ui }) => [ui.value, ui.valid])).toEqual([['abc', false]]);

        $input.igValidator('option', 'threshold', -1);
        await press('b');
        expect(values(events)).toEqual(['abc', 'abcb']);

        $input.igValidator('option', 'threshold', 5);
        await press('c');
        expect(values(events)).toEqual(['abc', 'abcb']);
        await press('d');
        expect(values(events)).toEqual(['abc', 'abcb', 'abcbcd']);
    });

    // The keyup of X and of V is checked too: each value is checked twice, on the keyup and 10 ms
    // after the cut or paste.
    it('checks the text left after a cut, and the text after a paste', async () => {
        const $input = validate(html('<input type="text">'), { lengthRange: [2, 3], onchange: false });
        await type($input, '3333333333');
        await press('{Control>}a{/Control}');
        $input.igValidator('option', 'onchange', true);
        const events = recordEvents($input, ['igvalidatorvalidating']);

        await press('{Control>}x{/Control}');
        await expect.poll(() => values(events)).toEqual(['', '']);
        await press('{Control>}v{/Control}');

        await expect.poll(() => values(events)).toEqual(['', '', '3333333333', '3333333333']);
    });

    // No real input moves text out of or into a field by dragging here, so the drop and dragend
    // events are triggered; the validator reads the value 10 ms after them.
    it.each([['drop', 'dropped'], ['dragend', '']])('checks the text after a %s', async (eventName, value) => {
        const $input = validate(html('<input type="text">'), { lengthRange: [2, 3], onchange: true });
        const events = recordEvents($input, ['igvalidatorvalidating']);

        $input.val(value);
        trigger($input, eventName);

        await expect.poll(() => values(events)).toEqual([value]);
    });
});
