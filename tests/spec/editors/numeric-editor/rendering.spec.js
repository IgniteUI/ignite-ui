// igNumericEditor: what it renders when it is created: on an input or a div, its size, the class of a
// negative value, and its value grouped for display.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igNumericEditor rendering', () => {
    it.each(['input', 'div'])('is created on <%s> and shows its value', (tag) => {
        const editor = createEditor('igNumericEditor', { value: 30, minDecimals: 3, maxDecimals: 6 }, { tag });

        expect(editor.element.data('igNumericEditor')).toBeDefined();
        expect(editor.container().hasClass('ui-igedit-container')).toBe(true);
        expect(editor.value()).toBe(30);
        expect(editor.text()).toBe('30.000');
    });

    it('takes the size of the theme by default, and the width and height the options set', () => {
        const editor = createEditor('igNumericEditor', { value: 1, buttonType: 'clear', listItems: [111, 222, 333], dropDownAttachedToBody: true }, { tag: 'div' });
        expect(editor.container().css('width')).toBe('200px');
        expect(editor.container().css('height')).toBe('32px');

        editor.option('width', 100);
        editor.option('height', 100);
        expect(editor.container().css('width')).toBe('100px');
        expect(editor.container().css('height')).toBe('100px');

        const sized = createEditor('igNumericEditor', { buttonType: 'clear,spin', dataMode: 'int', width: 300, height: 70 });
        expect(sized.container().css('width')).toBe('300px');
        expect(sized.container().css('height')).toBe('70px');
    });

    it('has the outer size the options set with a drop-down, spin and clear buttons', () => {
        const editor = createEditor('igNumericEditor', {
            buttonType: 'dropdown,spin,clear',
            width: 200,
            listWidth: 200,
            height: 20,
            listItems: [1, 2, 3],
        }, { tag: 'div' });

        expect(editor.container().outerWidth()).toBe(200);
        expect(editor.container().outerHeight()).toBe(20);
    });

    it('marks a negative value with the negative class while it does not have focus', async () => {
        const editor = createEditor('igNumericEditor', { value: 1 });
        expect(editor.field().hasClass('ui-igedit-negative')).toBe(false);

        editor.option('value', '-214');
        expect(editor.value()).toBe(-214);
        expect(editor.field().hasClass('ui-igedit-negative')).toBe(true);

        await editor.focus();
        expect(editor.text()).toBe('-214');
        expect(editor.field().hasClass('ui-igedit-negative')).toBe(false);

        await editor.blur();
        expect(editor.field().hasClass('ui-igedit-negative')).toBe(true);

        editor.value(5);
        expect(editor.field().hasClass('ui-igedit-negative')).toBe(false);
    });

    it('marks a negative initial value in scientific format with the negative class', () => {
        const editor = createEditor('igNumericEditor', { scientificFormat: 'E', spinDelta: 2, value: -10 }, { tag: 'div' });

        expect(editor.value()).toBe(-10);
        expect(editor.text()).toBe('-1E1');
        expect(editor.field().hasClass('ui-igedit-negative')).toBe(true);
    });

    // #771: with a 0 in groups, the value was shown without groups.
    it.each([
        [[0, 2, 10], '1112223334,44'],
        [[0, 2, 0, 1, 9], '111222333,4,44'],
        [[2, 1, 9], '111222333,4,44'],
    ])('groups the digits by %j, leaving out the zeros', (groups, text) => {
        const editor = createEditor('igNumericEditor', { groups, value: 111222333444 });

        expect(editor.displayValue()).toBe(text);
        expect(editor.text()).toBe(text);
    });

    it('groups the digits in threes by default, and repeats the last group of groups', () => {
        const editor = createEditor('igNumericEditor', { value: 1234567.5, numericGroups: [3, 2, 1], numericMaxDecimals: 15, numericMinDecimals: 3 });
        expect(editor.text()).toBe('1,2,34,567.500');

        expect(createEditor('igNumericEditor', { value: 1234567 }).text()).toBe('1,234,567');
    });
});
