// igDateEditor: language and regional changed at runtime. The regional patterns ("date", "dateTime",
// "dateLong") follow the regional settings, with and without focus, and so do the names of months and
// of AM and PM in a pattern of the editor's own.
import { describe, expect, it } from 'vitest';
import { createEditor } from '../editors.js';
import { loadDateEditors } from './date-editor.js';

await loadDateEditors({ modules: ['modules/i18n/infragistics.ui.editors-ja'], regional: ['ja', 'de'] });

describe('igDateEditor language and regional at runtime', () => {
    it('titles its buttons in the language, and shows the regional patterns of the regional settings, set at runtime', async () => {
        const value = new Date(2017, 7, 18, 18, 6);
        const editor = createEditor('igDateEditor', { buttonType: 'spin', dateInputFormat: 'dateTime', value });
        expect(editor.displayValue()).toBe('8/18/2017 6:06 PM');
        expect(editor.spinUpButton().attr('title')).toBe('Increment');

        editor.option('language', 'ja');
        expect(editor.spinUpButton().attr('title')).toBe('増やす');

        editor.option('regional', 'ja');
        expect(editor.displayValue()).toBe('2017/08/18 18:06');

        await editor.focus();
        expect(editor.text()).toBe('2017/08/18 18:06');

        editor.option('regional', 'en-US');
        expect(editor.text()).toBe('08/18/2017 06:06 PM');

        await editor.blur();
        expect(editor.text()).toBe('8/18/2017 6:06 PM');
        expect(editor.value()).toEqual(value);
    });

    it('shows the regional date pattern of the regional settings set at runtime when it has no formats', async () => {
        const editor = createEditor('igDateEditor', { value: new Date(2017, 7, 18, 18, 6) });
        expect(editor.displayValue()).toBe('8/18/2017');

        editor.option('regional', 'ja');
        expect(editor.displayValue()).toBe('2017/08/18');

        await editor.focus();
        expect(editor.text()).toBe('2017/08/18');

        editor.option('regional', 'en-US');
        expect(editor.text()).toBe('08/18/2017');
    });

    it('keeps a display format of its own, with the names of the regional settings, when regional changes', async () => {
        const value = new Date(2017, 3, 13, 10, 12, 43);
        const editor = createEditor('igDateEditor', { regional: 'en-US', dateInputFormat: 'dateTime', value });

        editor.option('dateDisplayFormat', 'dd MMM yy h:mm:ss tt');
        editor.option('regional', 'ja');
        expect(editor.text()).toBe('13 4月 17 10:12:43 午前');

        await editor.focus();
        expect(editor.text()).toBe('2017/04/13 10:12');

        editor.option('dateDisplayFormat', 'dateLong');
        editor.option('regional', 'de');
        expect(editor.text()).toBe('13.04.2017 10:12');

        await editor.blur();
        expect(editor.text()).toBe('Donnerstag, 13. April 2017');
        expect(editor.value()).toEqual(value);
    });
});
