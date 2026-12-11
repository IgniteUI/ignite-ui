// igPercentEditor: the insert method. While the editor has focus it puts text into the field at the
// caret, like a paste; without focus it takes the text as the number shown, which it divides by the
// display factor for the value. The method's documentation shows it in a blur handler.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { LIMIT_WARNINGS } from './percent-editor.js';

await loadEditors();

describe('igPercentEditor insert', () => {
    it('puts maxValue in the units of the text into the field for an insert above it while it has focus, and says so', async () => {
        const editor = createEditor('igPercentEditor', { buttonType: 'spin', value: 3, maxValue: 3, spinWrapAround: true });
        await editor.focus();
        expect(editor.text()).toBe('300');

        editor.call('insert', '301');

        expect(editor.text()).toBe('300');
        expect(editor.message()).toMatch(LIMIT_WARNINGS.maxExceededSet);
        expect(editor.container().hasClass('ui-ignotify-warn')).toBe(true);
        await editor.blur();
        expect(editor.value()).toBe(3);
    });

    // #2402: until it was fixed, the field got the inserted number with a dot, which the editor then
    // took for the group separator: 12,5 became 125%.
    it('puts a number inserted while it has focus into the field with its decimal separator, and takes it', async () => {
        const editor = createEditor('igPercentEditor', { decimalSeparator: ',', groupSeparator: '.', value: 0.5 });
        await editor.focus();
        editor.setCaret(0, editor.text().length);

        editor.call('insert', '12,5');
        expect(editor.text()).toBe('12,5');

        await editor.blur();
        expect(editor.value()).toBe(0.125);
        expect(editor.text()).toBe('12,50%');
    });

    // #2402: the text the field goes back to is its own and stays as it is: put through the format of
    // the edit text as a number, "1,25e1" would become "NaN".
    it('keeps the text of its field for a number not in the list inserted while it has focus, in E-notation with a decimal comma', async () => {
        const editor = createEditor('igPercentEditor', {
            decimalSeparator: ',', groupSeparator: '.', scientificFormat: 'e', listItems: [0.125, 0.5], isLimitedToListValues: true, value: 0.125,
        });
        await editor.focus();
        expect(editor.text()).toBe('1,25e1');
        editor.setCaret(0, editor.text().length);

        editor.call('insert', '7');
        expect(editor.text()).toBe('1,25e1');

        await editor.blur();
        expect(editor.value()).toBe(0.125);
    });

    // #287: insert did nothing without focus when the editor had a value.
    it('takes the inserted text as the number shown while it does not have focus (#287)', () => {
        const editor = createEditor('igPercentEditor', { buttonType: 'spin', value: 3, maxValue: 3, spinWrapAround: true });

        editor.call('insert', '2');

        expect(editor.text()).toBe('2.00%');
        expect(editor.value()).toBe(0.02);
    });

    it('takes minValue for an inserted number below it, and says so', () => {
        const editor = createEditor('igPercentEditor', { minValue: 10 });

        editor.call('insert', '9');

        expect(editor.value()).toBe(10);
        expect(editor.text()).toBe('1,000.00%');
        expect(editor.message()).toMatch(LIMIT_WARNINGS.minExceededSet);
    });

    // #2403: until it was fixed, the limit multiplied by the display factor in floating point
    // (28.499999999999996 for 0.285) was divided back with the remainder, which roundDecimals false then
    // cut: 0.285 became 0.2849.
    it.each([
        // options, inserted, value, text
        [{ maxValue: 0.285 }, '900', 0.285, '28.50%'],
        [{ maxValue: 0.58 }, '900', 0.58, '58.00%'],
        [{ maxValue: 1.15 }, '900', 1.15, '115.00%'],
        [{ minValue: -1.15 }, '-900', -1.15, '-115.00%'],
    ])('with %j, takes the limit exactly for %j inserted without focus, without roundDecimals', (options, inserted, value, text) => {
        const editor = createEditor('igPercentEditor', { roundDecimals: false, ...options });

        editor.call('insert', inserted);

        expect(editor.value()).toBe(value);
        expect(editor.text()).toBe(text);
    });

    // #2403: until it was fixed, maxValue multiplied in floating point (56.99999999999999) was no item of
    // the list, so the editor went back to its text instead.
    it('puts maxValue into the field for an insert above it while it has focus, when maxValue is an item of the list', async () => {
        const editor = createEditor('igPercentEditor', { listItems: [0.1, 0.57], isLimitedToListValues: true, maxValue: 0.57, value: 0.1 });
        await editor.focus();
        editor.setCaret(0, editor.text().length);

        editor.call('insert', '900');
        expect(editor.text()).toBe('57');
        expect(editor.message()).toMatch(LIMIT_WARNINGS.maxExceededSet);

        await editor.blur();
        expect(editor.value()).toBe(0.57);
    });

    it.each([
        // case, options, inserted, value, text
        ['keeps its value for text that is not a number, with revertIfNotValid', { value: 12, revertIfNotValid: true }, 'abc', 12, '1,200.00%'],
        ['keeps its value for a number not in the list, with isLimitedToListValues', { revertIfNotValid: true, displayFactor: 1, listItems: [10, 20, 30], value: 10, isLimitedToListValues: true }, 15, 10, '10.00%'],
        ['becomes 0 for text that is not a number, without revertIfNotValid and allowNullValue', { revertIfNotValid: false }, 'null', 0, '0.00%'],
    ])('%s, when a blur handler inserts it', async (_, options, inserted, value, text) => {
        const editor = createEditor('igPercentEditor', { ...options, blur: (event, ui) => ui.owner.insert(inserted) });
        await editor.focus();

        await editor.blur();

        expect(editor.value()).toBe(value);
        expect(editor.text()).toBe(text);
    });

    it('keeps its value for a number not in the list without focus, with isLimitedToListValues', () => {
        const editor = createEditor('igPercentEditor', { listItems: [0.1, 0.5], isLimitedToListValues: true, value: 0.5 });

        editor.call('insert', '15');

        expect(editor.value()).toBe(0.5);
        expect(editor.text()).toBe('50.00%');
    });

    // #2404: until it was fixed, insert without focus divided by the display factor whatever it ended up
    // with, also the previous value it keeps (12 became 0.12, then 0.0012) and the empty value of text
    // that is not a number (null became 0).
    it.each([
        // case, options, value, text
        ['keeps its value, with revertIfNotValid', { value: 12, revertIfNotValid: true }, 12, '1,200.00%'],
        ['keeps its value within minValue, with revertIfNotValid', { value: 0.5, minValue: 0.1 }, 0.5, '50.00%'],
        ['becomes null, with allowNullValue', { value: 0.5, allowNullValue: true, revertIfNotValid: false }, null, ''],
    ])('%s, when text that is not a number is inserted without focus', (_, options, value, text) => {
        const editor = createEditor('igPercentEditor', options);

        editor.call('insert', 'abc');
        expect(editor.value()).toBe(value);
        expect(editor.text()).toBe(text);
        expect(editor.message()).toBeNull();

        editor.call('insert', 'abc');
        expect(editor.value()).toBe(value);
    });

    // #2404: the other values it keeps. Until the fix, null threw a TypeError, the empty value became 0,
    // and the rest was divided by the display factor (-0.5 became -0.005), but for the factor 1.
    it.each([
        // case, options, value, text
        ['keeps null, with allowNullValue', { allowNullValue: true }, null, ''],
        ['keeps its empty value', {}, '', ''],
        ['keeps a negative value', { value: -0.5 }, -0.5, '-50.00%'],
        ['keeps its value in the int data mode', { dataMode: 'int', spinDelta: 1, value: 0.5 }, 0.5, '50%'],
        ['keeps its value with the display factor 1', { displayFactor: 1, value: 12 }, 12, '12.00%'],
    ])('%s, with revertIfNotValid, when text that is not a number is inserted without focus', (_, options, value, text) => {
        const editor = createEditor('igPercentEditor', options);

        editor.call('insert', 'abc');
        expect(editor.value()).toBe(value);
        expect(editor.text()).toBe(text);
        expect(editor.message()).toBeNull();

        editor.call('insert', 'abc');
        expect(editor.value()).toBe(value);
    });

    // #2404: until it was fixed, the value it went back to, divided by the display factor (0.005), was no
    // item of the list either, so the editor went back once more, to the hidden input's "0.5", which it
    // read with "." as the group separator: 5.
    it('keeps its value for a number not in the list inserted without focus, with "." as the group separator', () => {
        const editor = createEditor('igPercentEditor', {
            decimalSeparator: ',', groupSeparator: '.', listItems: [0.1, 0.5], isLimitedToListValues: true, value: 0.5,
        });

        editor.call('insert', '15');

        expect(editor.value()).toBe(0.5);
        expect(editor.hiddenInput().val()).toBe('0.5');
        expect(editor.text()).toBe('50,00%');
    });

    // #2404: without revertIfNotValid, text that is not a number empties it: to null with allowNullValue,
    // also with isLimitedToListValues (where "" is no item of the list), and to 0, or the limit next to
    // it, without allowNullValue, as an emptied field does.
    it.each([
        // case, options, value, text
        ['becomes null with isLimitedToListValues, with allowNullValue', { allowNullValue: true, listItems: [0.1, 0.5], isLimitedToListValues: true, value: 0.5 }, null, ''],
        ['becomes 0, without allowNullValue', { value: 0.5 }, 0, '0.00%'],
        ['becomes minValue 0.2, without allowNullValue', { value: 0.5, minValue: 0.2 }, 0.2, '20.00%'],
    ])('%s, when text that is not a number is inserted without focus or revertIfNotValid', (_, options, value, text) => {
        const editor = createEditor('igPercentEditor', { revertIfNotValid: false, ...options });

        editor.call('insert', 'abc');

        expect(editor.value()).toBe(value);
        expect(editor.text()).toBe(text);
    });
});
