// igDatePicker created again: a picker destroyed with its calendar open leaves jQuery UI's calendar in the
// page, which every picker shares, and the calendar of a picker created after it highlights the day under
// the pointer.
import { describe, expect, it } from 'vitest';
import { hoverExactly } from '#harness';
import { createEditor } from '../editors.js';
import { TODAY } from '../date-editor/date-editor.js';
import { calendar, calendarHidden, loadDatePickers, openCalendar } from './date-picker.js';

await loadDatePickers({ today: TODAY });

describe('igDatePicker created again', () => {
    // #1921: the days of the calendar were not highlighted under the pointer after a picker was created
    // again.
    it('leaves the calendar in the page when it is destroyed with the calendar open, and a picker created then highlights the day under the pointer', async () => {
        const first = createEditor('igDatePicker', {}, { tag: 'div' });
        await openCalendar(first);
        const element = calendar()[0];

        first.call('destroy');

        expect(element.parentNode).toBe(document.body);
        expect(calendar().find('.ui-datepicker-calendar')).toHaveLength(1);
        // destroy hides the calendar, which fades out.
        await expect.poll(calendarHidden).toBe(true);

        const second = createEditor('igDatePicker', {}, { tag: 'div' });
        await openCalendar(second);
        expect(calendar()[0]).toBe(element);
        // The second day of the second week, as in the old test.
        const day = calendar().find('.ui-datepicker-calendar > tbody > tr').eq(1).children().eq(1).find('a');
        expect(day).toHaveLength(1);
        expect(day.hasClass('ui-state-hover')).toBe(false);

        await hoverExactly(day);

        expect(day.hasClass('ui-state-hover')).toBe(true);
    });
});
