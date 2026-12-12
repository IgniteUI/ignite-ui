// igDateEditor with an igValidator: the one its validatorOptions create validates it when it loses
// focus and when validate() is called; one the page creates on it is not run by validate().
import { describe, expect, it } from 'vitest';
import { press } from '#harness';
import { createEditor } from '../editors.js';
import { loadDateEditors, MESSAGES } from './date-editor.js';

await loadDateEditors();

describe('igDateEditor validator', () => {
    it('shows the required message of its validator when it is emptied and loses focus', async () => {
        const editor = createEditor('igDateEditor', {
            value: '10/10/2010',
            validatorOptions: { required: true, notificationOptions: { mode: 'popover' } },
        });
        await editor.focus();

        await press('{Backspace}');
        await editor.blur();

        expect(editor.value()).toBe('');
        const notifier = editor.element.igValidator('notifier');
        expect(notifier.isVisible()).toBe(true);
        expect(notifier.popover.text()).toBe(MESSAGES.required);
    });

    it('runs its validator, with the custom rule, from validate()', () => {
        const editor = createEditor('igDateEditor', {
            value: '10/10/2010',
            validatorOptions: { required: true, notificationOptions: { mode: 'popover' } },
        });
        let validated = 0;
        editor.value('10/10/2015');
        editor.element.igValidator('option', 'custom', () => {
            validated++;
            return false;
        });

        expect(editor.call('validate')).toBe(false);
        expect(validated).toBe(1);
        const notifier = editor.element.igValidator('notifier');
        expect(notifier.isVisible()).toBe(true);
        expect(notifier.popover.hasClass('ui-ignotify-error')).toBe(true);

        notifier.hide();
        editor.element.igValidator('option', 'custom', null);
        expect(editor.call('validate')).toBe(true);
        expect(notifier.isVisible()).toBe(false);
    });

    it('does not run an igValidator the page created on it from validate()', () => {
        const editor = createEditor('igDateEditor', { value: '3/1/2015' });
        let validated = 0;
        editor.element.igValidator({
            date: true,
            custom: () => {
                validated++;
                return true;
            },
        });
        try {
            expect(editor.call('validator')).toBe(editor.element.data('igValidator'));

            expect(editor.call('validate')).toBe(true);

            expect(validated).toBe(0);
        } finally {
            // Before the editor: with jQuery 1.9 the editor's destroy throws while a validator is on it (#2309).
            editor.element.igValidator('destroy');
        }
    });
});
