// igCombo: the clear button (enableClearButton), its default in each mode, turning it on and off at
// runtime, and what a click on it clears.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { clickClearButton, comboParts, createCombo, selectedTexts } from './combo.js';
import { mixedRecords, people, products } from './data.js';

await loadIgnite({ modules: ['igCombo'] });

describe('igCombo enableClearButton', () => {
    // Off by default where the user cannot clear the selection: in the read-only modes, and in mode
    // "dropdown" with single selection, which always keeps an item selected.
    it.each([
        { mode: 'editable', multiSelection: false, enabled: true },
        { mode: 'dropdown', multiSelection: false, enabled: false },
        { mode: 'dropdown', multiSelection: true, enabled: true },
        { mode: 'readonly', multiSelection: false, enabled: false },
        { mode: 'readonlylist', multiSelection: false, enabled: false },
    ])('is $enabled by default in mode $mode with multiSelection $multiSelection, and the clear button shows after a selection accordingly', async ({ mode, multiSelection, enabled }) => {
        const $combo = await createCombo({
            dataSource: people(), textKey: 'Name', valueKey: 'ID', mode, multiSelection: { enabled: multiSelection },
        });

        $combo.igCombo('value', 2);

        expect($combo.igCombo('option', 'enableClearButton')).toBe(enabled);
        expect(comboParts($combo).text()).toBe('Mary Johnson');
        if (enabled) {
            expect(comboParts($combo).clearButton()[0]).toBeVisible();
        } else {
            expect(comboParts($combo).clearButton()[0]).not.toBeVisible();
        }
    });

    it('clears the selection of a combo in mode "dropdown" with multiple selection when its clear button is clicked', async () => {
        const $combo = await createCombo({
            dataSource: people(), textKey: 'Name', valueKey: 'ID', mode: 'dropdown', multiSelection: { enabled: true },
        });
        const p = comboParts($combo);
        $combo.igCombo('value', [1, 3]);

        await clickClearButton($combo);

        expect($combo.igCombo('selectedItems')).toBeNull();
        expect(p.text()).toBe('');
        expect(p.value()).toBe('');
        expect(p.clearButton()[0]).not.toBeVisible();
    });

    it('shows the clear button when turned on at runtime with items selected, and a click on it clears them', async () => {
        const $combo = await createCombo({
            dataSource: products(), textKey: 'ProductName', valueKey: 'ID', enableClearButton: false,
            multiSelection: { enabled: true }, initialSelectedItems: [{ index: 0 }, { index: 1 }, { index: 2 }],
        });
        const p = comboParts($combo);
        expect(selectedTexts($combo)).toEqual(['Chai', 'Chang', 'Aniseed Syrup']);
        expect(p.clearButton()[0]).not.toBeVisible();

        $combo.igCombo('option', 'enableClearButton', true);
        expect(p.clearButton()[0]).toBeVisible();

        await clickClearButton($combo);

        expect($combo.igCombo('selectedItems')).toBeNull();
        expect(p.selectedItems()).toHaveLength(0);
        expect(p.text()).toBe('');
        expect(p.value()).toBe('');
        expect(p.clearButton()[0]).not.toBeVisible();
    });

    it('shows nothing to clear when turned on at runtime while nothing is selected', async () => {
        const $combo = await createCombo({ dataSource: mixedRecords(), textKey: 'Name', valueKey: 'ID', enableClearButton: false });

        $combo.igCombo('option', 'enableClearButton', true);

        expect($combo.igCombo('option', 'enableClearButton')).toBe(true);
        expect(comboParts($combo).clearButton()[0]).not.toBeVisible();
    });

    // Known bug COMBO-CLEAR-BUTTON-OPTION, #2444 (tests/README.md): since 17.2 _setOption hides the button
    // only after the option is already false, and _hideClearButton does nothing when the option is false.
    it('hides the clear button when turned off at runtime', async () => {
        const $combo = await createCombo({ dataSource: mixedRecords(), textKey: 'Name', valueKey: 'ID', enableClearButton: false });
        const p = comboParts($combo);
        $combo.igCombo('select', $combo.igCombo('items')[0].element);
        $combo.igCombo('option', 'enableClearButton', true);
        expect(p.clearButton()[0]).toBeVisible();

        $combo.igCombo('option', 'enableClearButton', false);

        expect($combo.igCombo('option', 'enableClearButton')).toBe(false);
        expect(p.text()).toBe('John');
        expect(p.clearButton()[0]).not.toBeVisible();
    });
});
