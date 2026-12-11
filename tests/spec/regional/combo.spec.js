// igCombo's regional option: the regional settings the combo formats its items with (the `format`
// option names a date or number format), set when the combo is created or changed later, and the
// global regional settings, which reach a combo that does not name its own.
import { afterEach, describe, expect, it } from 'vitest';
import { loadIgnite, mount } from '#harness';
import { currencyText, dateText } from './regional.js';

const $ = await loadIgnite({ modules: ['igCombo'], regional: ['i18n'] });

// Loading regional settings can make them the global ones; the specs expect en-US there.
$.ig.util.changeGlobalRegional('en-US');

afterEach(() => {
    $.ig.util.changeGlobalRegional('en-US');
});

/** Hire dates, local midnight; the first is a Tuesday. */
const hireDates = () => [new Date(2017, 7, 1), new Date(2017, 7, 15), new Date(2013, 11, 23), new Date(2010, 3, 14)];

/** Salaries, with thousands to group. */
const salaries = () => [2600, 600, 1500.5, 12345];

/** An igCombo on an `<input>` over `values`, which formats its items with `format`. */
function formattedCombo(values, format, options = {}) {
    return mount('igCombo', {
        dataSource: values.map((value, index) => ({ ID: index + 1, Value: value })),
        textKey: 'Value',
        valueKey: 'ID',
        format,
        ...options,
    }, { tag: 'input' });
}

/** The texts of the combo's items, in data order. */
const itemTexts = ($combo) => $combo.igCombo('items').map((item) => item.element.text());

const dateTexts = (name) => hireDates().map((date) => dateText(name, date, 'dateLong'));
const salaryTexts = (name) => salaries().map((salary) => currencyText(name, salary));

describe('igCombo regional option', () => {
    it('formats dates with the regional settings it names, and again when the option changes', () => {
        const $combo = formattedCombo(hireDates(), 'dateLong', { regional: 'de' });
        // "Dienstag, 1. August 2017"
        expect(itemTexts($combo)).toEqual(dateTexts('de'));

        $combo.igCombo('option', 'regional', 'bg');
        expect(itemTexts($combo)).toEqual(dateTexts('bg'));

        $combo.igCombo('option', 'regional', 'ja');
        expect(itemTexts($combo)).toEqual(dateTexts('ja'));
    });

    it('formats currencies with the global regional settings by default, and with the ones the option names', () => {
        const $combo = formattedCombo(salaries(), 'currency');
        // "$2,600.00"
        expect(itemTexts($combo)).toEqual(salaryTexts('en-US'));

        $combo.igCombo('option', 'regional', 'bg');
        expect(itemTexts($combo)).toEqual(salaryTexts('bg'));

        // Japanese yen have no decimals: "¥2,600".
        $combo.igCombo('option', 'regional', 'ja');
        expect(itemTexts($combo)).toEqual(salaryTexts('ja'));
    });
});

describe('igCombo and the global regional settings', () => {
    it('formats its items again when the global regional settings change, unless it names its own', () => {
        const $dates = formattedCombo(hireDates(), 'dateLong');
        const $salaries = formattedCombo(salaries(), 'currency');
        const $ownDates = formattedCombo(hireDates(), 'dateLong', { regional: 'de' });

        $.ig.util.changeGlobalRegional('fr');

        // "Mardi 1 Août 2017", "2 600,00 €"
        expect(itemTexts($dates)).toEqual(dateTexts('fr'));
        expect(itemTexts($salaries)).toEqual(salaryTexts('fr'));
        expect(itemTexts($ownDates)).toEqual(dateTexts('de'));
    });
});
