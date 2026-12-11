// igBaseEditor: the warnings an editor shows with an igNotifier on its container.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igBaseEditor messages', () => {
    // #207198: the warning stayed when a valid value was set through the value method.
    it.each([
        ['igTextEditor', { value: 'input value', maxLength: 15 }, "I'm very long long long long long message", "I'm short",
            'Entry is too long and was trimmed to 15 symbols'],
        ['igNumericEditor', { value: 4, minValue: 0, maxValue: 5 }, 6, 3,
            'Entry exceeded the maximum value of 5 and was set to the maximum value'],
        ['igDateEditor', { minValue: '12/12/2014', maxValue: '12/12/2016' }, new Date(2018, 1, 1), new Date(2015, 1, 1),
            'Entry exceeded the maximum value of 12/12/2016 and was set to the maximum value'],
    ])('%s hides its warning when the value method sets a valid value', (widget, options, invalid, valid, message) => {
        const editor = createEditor(widget, options, { tag: 'div' });

        editor.value(invalid);
        expect(editor.message()).toBe(message);

        editor.value(valid);
        expect(editor.message()).toBeNull();
    });

    it('shows its warnings with an igNotifier the page created on its container', () => {
        const editor = createEditor('igTextEditor', { value: 'div value', maxLength: 10 }, { tag: 'div' });
        editor.element.igNotifier({ direction: 'right', showIcon: true });
        const notifier = editor.element.data('igNotifier');

        editor.value('a value longer than ten');

        expect(editor.notifier()).toBe(notifier);
        expect(notifier.isVisible()).toBe(true);
        expect(notifier.options.state).toBe('warning');
        // The page's options apply: the icon is shown, the popover is to the right of the editor.
        expect(notifier.popover.find('.ui-ignotify-icon-container .ui-icon-alert')).toHaveLength(1);
        expect(notifier.popover.offset().left).toBeGreaterThanOrEqual(editor.container().offset().left + editor.container().outerWidth());
    });
});
