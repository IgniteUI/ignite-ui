// igTimePicker: its drop-down list of times: what it lists (itemsDelta, minValue, maxValue), how many
// items it shows at once, the item that matches the value, and choosing an item with the mouse.
import { describe, expect, it } from 'vitest';
import { click } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { itemTexts, messageCloseButton, otherOffsetDay, rowsShown, selectedItems, timeTexts, today } from './time-picker.js';

await loadEditors();

describe('igTimePicker drop-down list', () => {
    it('opens on its button with every half hour of the day, five at a time', async () => {
        const editor = createEditor('igTimePicker', { timeInputFormat: 'hh:mm tt', buttonType: 'dropdown' }, { tag: 'div' });
        expect(editor.option('itemsDelta')).toEqual({ hours: 0, minutes: 30 });
        expect(editor.option('visibleItemsCount')).toBe(5);
        expect(editor.option('minValue')).toBeNull();
        expect(editor.option('maxValue')).toBeNull();
        expect(editor.call('dropDownVisible')).toBe(false);

        await editor.openDropDown();

        expect(editor.call('dropDownVisible')).toBe(true);
        expect(editor.listItems()).toHaveLength(48);
        expect(itemTexts(editor)).toEqual(timeTexts('00:00', '23:30', 30));
        expect(itemTexts(editor).slice(0, 3)).toEqual(['12:00 AM', '12:30 AM', '01:00 AM']);
        expect(rowsShown(editor)).toBe(5);
    });

    it.each([
        { itemsDelta: { hours: 2, minutes: 0 }, step: 120, count: 12 },
        { itemsDelta: { hours: 7, minutes: 30 }, step: 450, count: 4 },
        { itemsDelta: { hours: 1, minutes: 0 }, step: 60, count: 24 },
        { itemsDelta: { hours: 0, minutes: 180 }, step: 180, count: 8 },
    ])('lists a time every $itemsDelta.hours h $itemsDelta.minutes min from midnight with itemsDelta', async ({ itemsDelta, step, count }) => {
        const editor = createEditor('igTimePicker', { timeInputFormat: 'hh:mm tt', buttonType: 'dropdown', itemsDelta }, { tag: 'div' });

        await editor.openDropDown();

        expect(editor.option('itemsDelta')).toEqual(itemsDelta);
        expect(editor.listItems()).toHaveLength(count);
        expect(itemTexts(editor)).toEqual(timeTexts('00:00', '23:59', step));
    });

    it.each([
        {
            itemsDelta: { hours: 2, minutes: 0 }, minValue: '06:00 AM', maxValue: '06:00 PM',
            items: ['06:00 AM', '08:00 AM', '10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM'],
        },
        {
            itemsDelta: { hours: 1, minutes: 0 }, minValue: '11:00 AM', maxValue: '04:00 PM',
            items: ['11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'],
        },
    ])('lists only the times from minValue $minValue to maxValue $maxValue', async ({ itemsDelta, minValue, maxValue, items }) => {
        const editor = createEditor('igTimePicker', { timeInputFormat: 'hh:mm tt', buttonType: 'dropdown', itemsDelta, minValue, maxValue }, { tag: 'div' });

        await editor.openDropDown();

        expect(itemTexts(editor)).toEqual(items);
    });

    it.each([
        ['HH:mm tt', '1000p', '22:00 PM', '10:00 PM'],
        ['H:mm t', '0700a', '7:00 A', '07:00 AM'],
    ])('selects the item of a typed time when it opens, with timeDisplayFormat %s', async (format, keys, shown, item) => {
        const editor = createEditor('igTimePicker', {
            itemsDelta: { hours: 1, minutes: 0 },
            visibleItemsCount: 10,
            buttonType: 'dropdown',
            timeInputFormat: 'hh:mm tt',
        }, { tag: 'div' });
        editor.option('timeDisplayFormat', format);
        await editor.focus();
        await editor.type(keys);
        await editor.blur();
        expect(editor.text()).toBe(shown);

        await editor.openDropDown();

        expect(selectedItems(editor)).toEqual([item]);
        const selected = editor.call('getSelectedListItem');
        expect(selected.text()).toBe(item);
        expect(selected.hasClass('ui-state-highlight')).toBe(true);
        expect(editor.option('visibleItemsCount')).toBe(10);
        expect(rowsShown(editor)).toBe(10);
    });

    // The list items are times of today. A value on another day is in the list when its time of day is.
    // Known bug TIMEPICKER-LIST-OFFSET, #2394 (tests/README.md): the picker looks a value up in its list
    // by Date#toTimeString, which includes the offset from UTC, so a value on a day with another offset
    // than today's is never found: the list selects no item, and with isLimitedToListValues the value is
    // refused and cleared. Red in a time zone with daylight saving time (Europe/Sofia, America/New_York);
    // green in UTC, where CI runs and the offset never changes.
    it('selects the item of a value on a day whose offset from UTC is not today\'s', async () => {
        const value = otherOffsetDay('05:00');
        const editor = createEditor('igTimePicker', { value, itemsDelta: { hours: 1, minutes: 0 }, timeInputFormat: 'HH:mm' }, { tag: 'div' });

        await editor.openDropDown();

        expect(selectedItems(editor)).toEqual(['05:00']);
        expect(editor.call('selectedListIndex')).toBe(5);
    });

    // Known bug TIMEPICKER-LIST-OFFSET, #2394 (tests/README.md): see the test above; this is the lost value.
    it('with isLimitedToListValues, keeps a value on a day whose offset from UTC is not today\'s when its time is in the list', () => {
        const value = otherOffsetDay('05:00');
        const editor = createEditor('igTimePicker', {
            value,
            itemsDelta: { hours: 1, minutes: 0 },
            isLimitedToListValues: true,
            timeInputFormat: 'HH:mm',
        }, { tag: 'div' });

        expect(editor.message()).toBeNull();
        expect(editor.value()).toEqual(value);
        expect(editor.text()).toBe('05:00');
    });

    it('with isLimitedToListValues, clears a typed time the list does not have and warns, and takes a clicked item', async () => {
        const editor = createEditor('igTimePicker', {
            itemsDelta: { hours: 1, minutes: 30 },
            visibleItemsCount: 7,
            isLimitedToListValues: true,
            buttonType: 'dropdown, clear',
            timeDisplayFormat: 'HH:mm',
            timeInputFormat: 'hh:mm tt',
        }, { tag: 'div' });
        await editor.focus();
        await editor.type('1133a');
        await editor.blur();

        expect(editor.message()).toBe('Pick a value from the drop-down list');
        expect(editor.container().hasClass('ui-ignotify-warn')).toBe(true);
        expect(editor.text()).toBe('');
        expect(editor.value()).toBe('');

        await click(messageCloseButton(editor));

        await expect.poll(editor.message).toBeNull();
        expect(editor.container().hasClass('ui-ignotify-warn')).toBe(false);

        await editor.openDropDown();
        await editor.chooseItem(1);

        expect(editor.text()).toBe('01:30 AM');
        expect(editor.call('getSelectedListItem').text()).toBe('01:30 AM');
        expect(selectedItems(editor)).toEqual(['01:30 AM']);

        await editor.blur();

        expect(editor.text()).toBe('01:30');
        expect(editor.value()).toEqual(today('01:30'));
        expect(selectedItems(editor)).toEqual(['01:30 AM']);
    });
});
