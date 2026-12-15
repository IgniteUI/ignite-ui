// The igComboDisable and igComboVisible bindings: an observable of the view model disables and hides
// the combo, here an observable that a check box with Knockout's `checked` binding sets as the user
// clicks it. A value that is not an observable is ignored.
import { afterEach, describe, expect, it } from 'vitest';
import { click } from '#harness';
import { comboParts } from '../../combo/combo.js';
import { bindView, cleanViews, loadKnockoutCombo } from './combo.js';
import { plainRecords } from './data.js';

const { $, ko } = await loadKnockoutCombo();

afterEach(cleanViews);

const DISABLED_CLASS = () => $.ui.igCombo.prototype.css.disabled;

/** Expects the combo to be disabled (`disabled` true) or enabled, in its option, its inputs and its wrapper. */
function expectDisabled($combo, disabled) {
    const p = comboParts($combo);
    expect($combo.igCombo('option', 'disabled'), 'the disabled option').toBe(disabled);
    if (disabled) {
        expect(p.valueInput()[0], 'the value input').toBeDisabled();
        expect(p.input()[0], 'the field').toBeDisabled();
        expect(p.wrapper()[0], 'the wrapper').toHaveClass(DISABLED_CLASS());
    } else {
        expect(p.valueInput()[0], 'the value input').toBeEnabled();
        expect(p.input()[0], 'the field').toBeEnabled();
        expect(p.wrapper()[0], 'the wrapper').not.toHaveClass(DISABLED_CLASS());
    }
}

describe('igComboDisable binding', () => {
    it('disables and enables the combo as its observable changes', async () => {
        const model = { data: plainRecords(3), isDisabled: ko.observable(false) };
        const { combo: $combo, checkbox: $checkbox } = bindView(model, `
            <input data-ref="combo" data-bind="igCombo: { dataSource: data, textKey: 'name', valueKey: 'value', width: '200' }, igComboDisable: isDisabled">
            <input data-ref="checkbox" type="checkbox" data-bind="checked: isDisabled">`);
        expectDisabled($combo, false);

        await click($checkbox);

        expect(model.isDisabled()).toBe(true);
        expectDisabled($combo, true);

        await click($checkbox);
        expectDisabled($combo, false);
        await click($checkbox);
        expectDisabled($combo, true);
        await click($checkbox);

        expect(model.isDisabled()).toBe(false);
        expectDisabled($combo, false);
    });

    it('leaves the combo enabled when its value is not an observable', () => {
        const model = { data: plainRecords(3), isDisabled: true };

        const { combo: $combo } = bindView(model, `<input data-ref="combo"
            data-bind="igCombo: { dataSource: data, textKey: 'name', valueKey: 'value', width: '200' }, igComboDisable: isDisabled">`);

        expectDisabled($combo, false);
    });
});

describe('igComboVisible binding', () => {
    it.each(['input', 'div', 'span'])('hides and shows a combo on a <%s> as its observable changes', async (tag) => {
        const model = { data: plainRecords(6), isVisible: ko.observable(true) };
        const { combo: $combo, checkbox: $checkbox } = bindView(model, `
            <${tag} data-ref="combo" data-bind="igCombo: { dataSource: data, textKey: 'name', valueKey: 'value', width: '150' }, igComboVisible: isVisible"></${tag}>
            <input data-ref="checkbox" type="checkbox" data-bind="checked: isVisible">`);
        const wrapper = () => comboParts($combo).wrapper();
        expect(wrapper().css('display')).toBe('inline-block');
        expect(wrapper()[0]).toBeVisible();

        await click($checkbox);

        expect(model.isVisible()).toBe(false);
        expect(wrapper().css('display')).toBe('none');
        expect(wrapper()[0]).not.toBeVisible();

        await click($checkbox);

        expect(model.isVisible()).toBe(true);
        expect(wrapper().css('display')).toBe('inline-block');
        expect(wrapper()[0]).toBeVisible();
    });

    it('leaves the combo visible when its value is not an observable', () => {
        const model = { data: plainRecords(6), isVisible: false };

        const { combo: $combo } = bindView(model, `<div data-ref="combo"
            data-bind="igCombo: { dataSource: data, textKey: 'name', valueKey: 'value', width: '150' }, igComboVisible: isVisible"></div>`);

        expect(comboParts($combo).wrapper().css('display')).toBe('inline-block');
        expect(comboParts($combo).wrapper()[0]).toBeVisible();
    });
});
