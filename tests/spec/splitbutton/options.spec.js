// igSplitButton: changing options after it has rendered.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite } from '#harness';
import { createSplitButton, icon, recordSplitButtonEvents, splitButton } from './splitbutton.js';

await loadIgnite({ modules: ['igSplitButton'] });

describe('igSplitButton options after initialization', () => {
    it('makes another item the default when defaultItemName is set, and puts the old default in its place', async () => {
        const $button = createSplitButton();
        const sb = splitButton($button);
        const fired = recordSplitButtonEvents($button);

        $button.igSplitButton('option', 'defaultItemName', 'underline');

        expect($button.igSplitButton('option', 'defaultItemName')).toBe('underline');
        expect(sb.defaultButton().attr('title')).toBe('Underline');
        expect(icon(sb.defaultButton())[0]).toHaveClass('ui-icon-tag');
        expect(sb.itemNames()).toEqual(['italic', 'bold']);
        expect(sb.item('bold').attr('title')).toBe('Bold');

        await clickExactly(sb.defaultButton());

        expect(fired.names()).toEqual(['click']);
        expect(fired[0].ui.name).toBe('underline');
    });
});
