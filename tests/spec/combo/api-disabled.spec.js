// igCombo disabled through its option, at creation or at runtime: how it looks, and that the mouse and
// the keyboard no longer reach it. What a disabled combo submits is in api-form.spec.js.
import { describe, expect, it } from 'vitest';
import { click, clickExactly, loadIgnite, press } from '#harness';
import { comboParts, createCombo, dropDownSettled, openWithButton } from './combo.js';
import { products } from './data.js';
import { outsideButton } from './api.js';

await loadIgnite({ modules: ['igCombo'] });

function productsCombo(options = {}) {
    return createCombo({ dataSource: products(), textKey: 'ProductName', valueKey: 'ID', width: 200, height: 30, ...options });
}

function expectDisabled(p) {
    expect(p.wrapper()[0]).toHaveClass('ui-state-disabled', 'ui-igCombo-disabled');
    // The attribute's value differs by jQuery line ("disabled", or "true" on jQuery 4); its presence disables.
    expect(p.input()[0]).toBeDisabled();
    expect(p.valueInput()[0]).toBeDisabled();
}

function expectEnabled(p) {
    expect(p.wrapper()[0]).not.toHaveClass('ui-state-disabled');
    expect(p.wrapper()[0]).not.toHaveClass('ui-igCombo-disabled');
    expect(p.input()[0]).toBeEnabled();
    expect(p.input().prop('readOnly')).toBe(false);
    expect(p.valueInput()[0]).toBeEnabled();
}

describe('igCombo disabled', () => {
    it('is disabled, enabled and disabled again as the option changes', async () => {
        const $combo = await productsCombo({ disabled: true });
        const p = comboParts($combo);
        expectDisabled(p);

        $combo.igCombo('option', 'disabled', false);
        expectEnabled(p);

        $combo.igCombo('option', 'disabled', true);
        expectDisabled(p);
    });

    it('does not open its list on a click on the drop-down button while disabled', async () => {
        const $combo = await productsCombo();
        const p = comboParts($combo);
        await openWithButton($combo);
        $combo.igCombo('closeDropDown');
        await dropDownSettled($combo, false);

        $combo.igCombo('option', 'disabled', true);
        await clickExactly(p.button());

        // The click would mark the list open at once, before its animation starts.
        expect($combo.igCombo('dropDownOpened')).toBe(false);
        expect(p.dropDown().outerHeight()).toBe(0);
    });

    it('takes the focus on a click in its field, and not while disabled', async () => {
        const $combo = await productsCombo({ initialSelectedItems: [{ index: 1 }] });
        const p = comboParts($combo);
        const outside = outsideButton();
        expect(document.activeElement).not.toBe(p.input()[0]);

        await click(p.input());
        expect(document.activeElement).toBe(p.input()[0]);

        await click(outside);
        $combo.igCombo('option', 'disabled', true);
        // A disabled input is not clickable to Playwright; click its holder, which it fills.
        await clickExactly(p.fieldHolder());

        expect(document.activeElement).not.toBe(p.input()[0]);
        await press('x');
        expect(p.text()).toBe('Chang');
    });
});
