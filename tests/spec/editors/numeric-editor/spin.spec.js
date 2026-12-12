// igNumericEditor: spinning its value by spinDelta with the spin buttons, the arrow keys and the
// spinUp and spinDown methods, within minValue and maxValue or around them with spinWrapAround.
//
// The editor spins on mousedown and repeats every 75 ms while the button stays down after 300 ms.
// Under load the mouseup of a click can come that late, so the tests click a spin button only where
// a repeat cannot change the result (at a limit, or on a disabled button), and spin with the arrow
// keys or the methods where they count steps.
import { describe, expect, it } from 'vitest';
import { fixture, press, recordEvents } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { disabled, MESSAGES } from './numeric-editor.js';

const $ = await loadEditors();

describe('igNumericEditor spin buttons at minValue and maxValue', () => {
    it('disable spin down at minValue and spin up at maxValue, until the value leaves the limit', async () => {
        const editor = createEditor('igNumericEditor', { minValue: 10, maxValue: 99, value: 10, buttonType: 'spin', spinWrapAround: false }, { tag: 'div' });
        expect(disabled(editor.spinDownButton())).toBe(true);
        expect(disabled(editor.spinUpButton())).toBe(false);

        await editor.spinDown();
        expect(editor.value()).toBe(10);
        expect(editor.message()).toBeNull();

        editor.call('spinUp');
        expect(editor.value()).toBe(11);
        expect(disabled(editor.spinDownButton())).toBe(false);

        editor.value(99);
        expect(disabled(editor.spinUpButton())).toBe(true);
        await editor.spinUp();
        expect(editor.value()).toBe(99);

        editor.call('spinDown');
        expect(editor.value()).toBe(98);
        expect(disabled(editor.spinUpButton())).toBe(false);
        expect(disabled(editor.spinDownButton())).toBe(false);
    });

    it('say that the value reached maxValue, unless suppressNotifications is set', async () => {
        const editor = createEditor('igNumericEditor', { minValue: 10, maxValue: 99, value: 98, buttonType: 'spin', suppressNotifications: true }, { tag: 'div' });

        await editor.spinUp();
        expect(editor.value()).toBe(99);
        expect(editor.message()).toBeNull();
        expect(editor.container().hasClass('ui-ignotify-warn')).toBe(false);

        editor.option('suppressNotifications', false);
        editor.value(98);
        await editor.spinUp();
        expect(editor.value()).toBe(99);
        expect(editor.message()).toBe(MESSAGES.maxReached(99));
        expect(editor.container().hasClass('ui-ignotify-warn')).toBe(true);
    });

    it('hide the warning they show when suppressNotifications is set at runtime', async () => {
        const editor = createEditor('igNumericEditor', { minValue: 10, maxValue: 99, value: 98, buttonType: 'spin' }, { tag: 'div' });
        await editor.spinUp();
        expect(editor.message()).toBe(MESSAGES.maxReached(99));

        editor.option('suppressNotifications', true);

        await expect.poll(editor.message).toBeNull();
        expect(editor.value()).toBe(99);
    });

    it('stop at the limits in edit mode, with another decimal separator, and say so', async () => {
        const editor = createEditor('igNumericEditor', { buttonType: 'spin', maxValue: 15, minValue: 5, value: 14.7, decimalSeparator: ',', groupSeparator: '.' });
        await editor.focus();

        await editor.spinUp();
        expect(editor.text()).toBe('15');
        expect(editor.message()).toBe(MESSAGES.maxReached(15));
        expect(disabled(editor.spinUpButton())).toBe(true);

        editor.value(5.5);
        expect(editor.text()).toBe('5,5');
        await editor.spinDown();
        expect(editor.text()).toBe('5');
        expect(editor.message()).toBe(MESSAGES.minReached(5));
        expect(disabled(editor.spinDownButton())).toBe(true);
    });

    it('disable spin down from the start at minValue, and spin up at a maxValue set to the value', () => {
        const editor = createEditor('igNumericEditor', { buttonType: 'spin', spinDelta: 1, value: 1, minValue: 1 }, { tag: 'div' });
        expect(disabled(editor.spinDownButton())).toBe(true);

        editor.call('spinUp', 3);
        expect(editor.value()).toBe(4);
        expect(disabled(editor.spinDownButton())).toBe(false);

        editor.option('maxValue', 4);
        expect(disabled(editor.spinUpButton())).toBe(true);
    });

    it('disable spin up from the start at maxValue, and spin down at a minValue set to the value', () => {
        const editor = createEditor('igNumericEditor', { buttonType: 'spin', spinDelta: 1, value: 7, maxValue: 7 }, { tag: 'div' });
        expect(disabled(editor.spinUpButton())).toBe(true);

        editor.call('spinDown', 3);
        expect(editor.value()).toBe(4);
        expect(disabled(editor.spinUpButton())).toBe(false);

        editor.option('minValue', 4);
        expect(disabled(editor.spinDownButton())).toBe(true);
    });

    // #226939: spin down stayed disabled after minValue went down below the value.
    it('enable spin down again when minValue goes below the value', () => {
        const editor = createEditor('igNumericEditor', { buttonType: 'spin', spinDelta: 1, value: 1, minValue: 1 }, { tag: 'div' });

        editor.option('minValue', 5);
        expect(editor.value()).toBe(5);
        expect(disabled(editor.spinDownButton())).toBe(true);

        editor.call('spinUp');
        expect(editor.value()).toBe(6);
        expect(disabled(editor.spinDownButton())).toBe(false);

        editor.option('minValue', 1);
        expect(disabled(editor.spinDownButton())).toBe(false);

        editor.option('maxValue', 6);
        expect(disabled(editor.spinUpButton())).toBe(true);

        editor.option('minValue', 5);
        editor.value(5);
        expect(disabled(editor.spinDownButton())).toBe(true);
    });
});

describe('igNumericEditor spinDelta', () => {
    it('steps by spinDelta, also after it changes at runtime, and refuses one that is negative or not a number', async () => {
        const editor = createEditor('igNumericEditor', { buttonType: 'spin', spinDelta: 3, value: 0 }, { tag: 'div' });
        await editor.focus();

        await press('{ArrowUp}');
        expect(editor.text()).toBe('3');

        editor.option('spinDelta', 2);
        await press('{ArrowUp}');
        expect(editor.text()).toBe('5');

        expect(() => editor.option('spinDelta', -2)).toThrow(MESSAGES.spinDeltaNegative);
        await press('{ArrowUp}');
        expect(editor.text()).toBe('7');

        expect(() => editor.option('spinDelta', 'alex')).toThrow(MESSAGES.spinDeltaNotNumber);
        await press('{ArrowUp}');
        expect(editor.text()).toBe('9');
        expect(editor.option('spinDelta')).toBe(2);

        await editor.blur();
        expect(editor.value()).toBe(9);
    });

    it('rounds the value a fractional spinDelta gives to maxDecimals', async () => {
        const editor = createEditor('igNumericEditor', { buttonType: 'spin', value: 9 }, { tag: 'div' });
        editor.option('maxDecimals', 2);
        editor.option('spinDelta', 2.123456789);

        editor.call('spinUp');
        expect(editor.value()).toBe(11.12);

        expect(() => editor.option('maxDecimals', '')).toThrow(MESSAGES.decimals('double', 'maxDecimals', 15));
        editor.call('spinUp');
        expect(editor.value()).toBe(13.24);
        expect(editor.text()).toBe('13.24');
    });

    it('refuses a fractional spinDelta in the int data mode', async () => {
        const editor = createEditor('igNumericEditor', { dataMode: 'int', buttonType: 'spin', value: 1 }, { tag: 'div' });

        expect(() => editor.option('spinDelta', 2.127)).toThrow(MESSAGES.spinDeltaFraction);

        editor.call('spinUp');
        expect(editor.value()).toBe(2);
    });

    it.each([
        ['a negative one', { spinDelta: -69 }, MESSAGES.spinDeltaNegative],
        ['one that is not a number', { spinDelta: 'spin' }, MESSAGES.spinDeltaNotNumber],
        ['a fractional one in the int data mode', { spinDelta: 1.5, dataMode: 'int' }, MESSAGES.spinDeltaFraction],
    ])('is refused on creation: %s', (_, options, message) => {
        const $element = $('<div></div>').appendTo(fixture());

        expect(() => $element.igNumericEditor({ buttonType: 'dropdown,spin,clear', listItems: [1, 2, 3], ...options })).toThrow(message);
    });
});

describe('igNumericEditor arrow keys', () => {
    it('spin by spinDelta and fire no keypress', async () => {
        const editor = createEditor('igNumericEditor', { buttonType: 'spin', spinDelta: 3, value: 0 }, { tag: 'div' });
        editor.option('spinDelta', 2);
        const events = recordEvents(editor.element, ['ignumericeditorkeypress']);
        await editor.focus();

        await press('{ArrowUp}');
        expect(editor.text()).toBe('2');
        await editor.blur();
        expect(editor.value()).toBe(2);

        await editor.focus();
        await press('{ArrowDown}');
        expect(editor.text()).toBe('0');
        await editor.blur();
        expect(editor.value()).toBe(0);
        expect(events).toHaveLength(0);
    });

    it.each([
        // options, key, edit text after the spin, value, display text
        [{ value: 10, numericMaxDecimals: 4, numericMinDecimals: 2, decimalSeparator: ',', groupSeparator: ' ' }, 'ArrowUp', '11', 11, '11,00'],
        [{ value: 10, numericMaxDecimals: 4, numericMinDecimals: 2, decimalSeparator: ',', groupSeparator: ' ' }, 'ArrowDown', '9', 9, '9,00'],
        [{ value: 0.1, numericMaxDecimals: 8, numericMinDecimals: 8, spinDelta: 0.1, dataMode: 'double' }, 'ArrowUp', '0.2', 0.2, '0.20000000'],
        [{ value: 0.1, numericMaxDecimals: 8, numericMinDecimals: 8, spinDelta: 0.1, dataMode: 'double' }, 'ArrowDown', '0', 0, '0.00000000'],
        [{ value: 0.123, numericMaxDecimals: 8, numericMinDecimals: 8, spinDelta: 0.1, dataMode: 'double' }, 'ArrowDown', '0.023', 0.023, '0.02300000'],
    ])('with %j, spin with %s to %s and select it', async (options, key, text, value, display) => {
        const editor = createEditor('igNumericEditor', { buttonType: 'spin', selectionOnFocus: 'atStart', ...options });
        await editor.focus();
        editor.setCaret(1, 2);

        await press(`{${key}}`);
        expect(editor.text()).toBe(text);
        expect(editor.selection()).toEqual({ start: 0, end: text.length });

        await editor.blur();
        expect(editor.value()).toBe(value);
        expect(editor.text()).toBe(display);
    });

    it.each([['ArrowUp', 11], ['ArrowDown', 9]])('spin with %s to %i after the data mode changes to int', async (key, value) => {
        const editor = createEditor('igNumericEditor', { value: 10, numericMaxDecimals: 4, numericMinDecimals: 2, decimalSeparator: ',', groupSeparator: ' ', spinDelta: 1 });
        editor.option('dataMode', 'int');
        editor.option('value', 10);
        await editor.focus();

        await press(`{${key}}`);
        await editor.blur();

        expect(editor.value()).toBe(value);
        expect(editor.displayValue()).toBe(String(value));
    });
});

describe('igNumericEditor spinUp and spinDown methods', () => {
    it('spin by the delta they are given, and wrap around with spinWrapAround', () => {
        const editor = createEditor('igNumericEditor', { value: 2, maxValue: 6, minValue: 0, spinWrapAround: true }, { tag: 'div' });

        editor.call('spinUp', 3);
        expect(editor.value()).toBe(5);

        editor.call('spinUp', 3);
        expect(editor.value()).toBe(0);
        expect(editor.message()).toBe(MESSAGES.maxExceededWrapped(6));

        editor.call('spinUp', 5);
        editor.call('spinDown', 3);
        expect(editor.value()).toBe(2);

        editor.call('spinDown', 3);
        expect(editor.value()).toBe(6);
        expect(editor.message()).toBe(MESSAGES.minExceededWrapped(0));
    });

    // #896: spinWrapAround did not spin to minValue without a maxValue.
    it('wrap around between minValue and the maximum of the data mode without a maxValue', () => {
        const editor = createEditor('igNumericEditor', { dataMode: 'double', minValue: 5, spinWrapAround: true, buttonType: 'spin', value: 5 });
        expect(editor.spinUpButton().is(':visible')).toBe(true);
        expect(disabled(editor.spinDownButton())).toBe(false);

        editor.call('spinDown');
        expect(editor.value()).toBe(Number.MAX_VALUE);
        expect(editor.message()).toBe(MESSAGES.minExceededWrapped(5));

        editor.call('spinUp');
        expect(editor.value()).toBe(5);
        expect(editor.message()).toBe(MESSAGES.maxExceededWrapped(Number.MAX_VALUE));
    });

    it('also spin with the deprecated selectListIndexUp and selectListIndexDown', async () => {
        const editor = createEditor('igNumericEditor', {
            buttonType: 'dropdown,spin,clear',
            width: 200,
            listWidth: 200,
            height: 20,
            listItems: [1, 2, 3, 4, 5],
            dropDownAnimationDuration: -1,
            revertIfNotValid: false,
            spinDelta: 1,
        }, { tag: 'div' });
        await editor.openDropDown();
        await editor.chooseItem(0);
        expect(editor.text()).toBe('1');

        editor.call('selectListIndexUp');
        expect(editor.text()).toBe('2');
        await editor.blur();
        expect(editor.value()).toBe(2);
        expect(editor.hiddenInput().val()).toBe('2');

        editor.call('selectListIndexDown');
        expect(editor.value()).toBe(1);
        expect(editor.hiddenInput().val()).toBe('1');
    });
});
