// igCombo in a form: the name it submits its value under (inputName, or the name of the <input> or
// <select> it is created on), and that a disabled combo submits nothing.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { comboParts, createCombo } from './combo.js';
import { people } from './data.js';
import { submitted } from './api.js';

await loadIgnite({ modules: ['igCombo'] });

function peopleOptions(options = {}) {
    return { dataSource: people(), textKey: 'Name', valueKey: 'ID', ...options };
}

describe('igCombo inputName', () => {
    it('submits the value of the selection under inputName', async () => {
        const $combo = await createCombo(peopleOptions({ inputName: 'combo-hidden-name' }));

        $combo.igCombo('value', 2);

        expect(comboParts($combo).valueInput().attr('name')).toBe('combo-hidden-name');
        // The field with the text has no name, so only the value is submitted.
        expect(submitted($combo)).toEqual([['combo-hidden-name', '2']]);
    });

    it.each([
        { element: 'input', html: '<input name="element-name">' },
        { element: 'select', html: '<select name="element-name"><option value="1">John Smith</option><option value="2">Mary Johnson</option></select>' },
    ])('submits under inputName rather than the name of the <$element> it is created on', async ({ html }) => {
        const options = html.startsWith('<select') ? { inputName: 'new-input-name' } : peopleOptions({ inputName: 'new-input-name' });
        const $combo = await createCombo(options, { html });

        $combo.igCombo('value', 2);

        expect($combo.igCombo('option', 'inputName')).toBe('new-input-name');
        expect(submitted($combo)).toEqual([['new-input-name', '2']]);
    });

    it('submits under the name of the <input> it is created on when inputName is not set', async () => {
        const $combo = await createCombo(peopleOptions(), { html: '<input name="element-name">' });

        $combo.igCombo('value', 3);

        expect($combo.igCombo('option', 'inputName')).toBe('element-name');
        expect(submitted($combo)).toEqual([['element-name', '3']]);
    });

    it('submits nothing when inputName is null', async () => {
        const $combo = await createCombo(peopleOptions({ inputName: null }));

        $combo.igCombo('value', 2);

        expect($combo.igCombo('option', 'inputName')).toBeNull();
        expect(comboParts($combo).valueInput().attr('name')).toBeUndefined();
        expect(comboParts($combo).value()).toBe('2');
        expect(submitted($combo)).toEqual([]);
    });

    it('submits under the name inputName is changed to', async () => {
        const $combo = await createCombo(peopleOptions({ inputName: 'person' }));
        $combo.igCombo('value', 1);

        $combo.igCombo('option', 'inputName', 'newHiddenInputName');

        expect($combo.igCombo('option', 'inputName')).toBe('newHiddenInputName');
        expect(submitted($combo)).toEqual([['newHiddenInputName', '1']]);
    });
});

describe('igCombo disabled in a form', () => {
    it('submits nothing while disabled, and its value again once enabled', async () => {
        const $combo = await createCombo(peopleOptions({ inputName: 'person' }));
        $combo.igCombo('value', 2);
        expect(submitted($combo)).toEqual([['person', '2']]);

        $combo.igCombo('option', 'disabled', true);
        expect(submitted($combo)).toEqual([]);

        $combo.igCombo('option', 'disabled', false);
        expect(submitted($combo)).toEqual([['person', '2']]);
    });
});
