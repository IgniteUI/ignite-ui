// igCombo selection through the API: initialSelectedItems, select/index/value and their deselect
// counterparts (which fire no events), multiple selection on a <select multiple>, and validating that
// something is selected (validatorOptions).
import { describe, expect, it } from 'vitest';
import { loadIgnite, press } from '#harness';
import { comboParts, createCombo, dropDownSettled, selectedValues } from './combo.js';
import { people } from './data.js';
import { comboEvents, shownSelection } from './selection.js';

await loadIgnite({ modules: ['igCombo'] });

/** John Smith (1), Mary Johnson (2) and Bob Ferguson (3), with Mary Johnson selected. */
async function peopleCombo() {
    const $combo = await createCombo({
        dataSource: people(), textKey: 'Name', valueKey: 'ID', initialSelectedItems: [{ index: 1 }],
    });
    return { $combo, p: comboParts($combo), events: comboEvents($combo) };
}

const WAYS = [
    {
        select: 'select', deselect: 'deselect',
        selectFirst: ($combo) => $combo.igCombo('select', comboParts($combo).items().first()),
        // With one item selected, deselect needs no argument.
        deselectFirst: ($combo) => $combo.igCombo('deselect'),
    },
    {
        select: 'index', deselect: 'deselectByIndex',
        selectFirst: ($combo) => $combo.igCombo('index', 0),
        deselectFirst: ($combo) => $combo.igCombo('deselectByIndex', 0),
    },
    {
        select: 'value', deselect: 'deselectByValue',
        selectFirst: ($combo) => $combo.igCombo('value', 1),
        deselectFirst: ($combo) => $combo.igCombo('deselectByValue', 1),
    },
];

describe('igCombo selection through the API', () => {
    it('selects the items in initialSelectedItems', async () => {
        const { $combo, p } = await peopleCombo();

        expect(p.text()).toBe('Mary Johnson');
        expect(p.value()).toBe('2');
        expect(selectedValues($combo)).toEqual([2]);
        expect(shownSelection($combo)).toEqual(['Mary Johnson']);
    });

    it.each(WAYS)('selects with $select and deselects with $deselect, firing no events', async ({ selectFirst, deselectFirst }) => {
        const { $combo, p, events } = await peopleCombo();

        selectFirst($combo);

        expect(p.text()).toBe('John Smith');
        expect(p.value()).toBe('1');
        const selected = $combo.igCombo('selectedItems');
        expect(selected).toHaveLength(1);
        expect(selected[0].data.ID).toBe(1);
        expect($combo.igCombo('isIndexSelected', 0)).toBe(true);
        expect($combo.igCombo('isValueSelected', 1)).toBe(true);
        expect($combo.igCombo('isValueSelected', 2)).toBe(false);
        expect(shownSelection($combo)).toEqual(['John Smith']);

        deselectFirst($combo);

        expect(p.text()).toBe('');
        expect(p.value()).toBe('');
        expect($combo.igCombo('selectedItems')).toBeNull();
        expect($combo.igCombo('isIndexSelected', 0)).toBe(false);
        expect($combo.igCombo('isValueSelected', 1)).toBe(false);
        expect(shownSelection($combo)).toEqual([]);
        expect(events.take()).toEqual([]);
    });

    it('keeps the selection when deselectByValue is given a value that is not selected', async () => {
        const { $combo, p } = await peopleCombo();
        $combo.igCombo('value', 1);

        $combo.igCombo('deselectByValue', 3);

        expect(p.text()).toBe('John Smith');
        expect(p.value()).toBe('1');
        expect(selectedValues($combo)).toEqual([1]);
    });

    it('returns the value and the index of the selected item', async () => {
        const { $combo } = await peopleCombo();
        expect($combo.igCombo('value')).toBe(2);
        expect($combo.igCombo('index')).toBe(1);

        $combo.igCombo('value', 1);

        expect($combo.igCombo('value')).toBe(1);
        expect($combo.igCombo('index')).toBe(0);
    });
});

describe('igCombo on a <select multiple>', () => {
    /** A combo of three people on a <select multiple>, with the extra options. */
    function selectCombo(options = {}) {
        return createCombo({ dataSource: people(), textKey: 'Name', valueKey: 'ID', ...options }, { html: '<select multiple></select>' });
    }

    // Known bug COMBO-SELECT-MULTIPLE-JQ4, #2304 (tests/README.md): jQuery 4 gives the attribute's value
    // ("") for .attr("multiple"), and the combo compares it with "multiple".
    it('turns multiple selection on', async () => {
        const $select = await selectCombo();

        expect($select.igCombo('option', 'multiSelection').enabled).toBe(true);
        $select.igCombo('value', [1, 2]);
        expect(selectedValues($select)).toEqual([1, 2]);
    });

    it.each([
        { enabled: false, selected: [1] },
        { enabled: true, selected: [1, 2] },
    ])('leaves multiSelection.enabled $enabled as the options set it', async ({ enabled, selected }) => {
        const $select = await selectCombo({ multiSelection: { enabled } });

        expect($select.igCombo('option', 'multiSelection').enabled).toBe(enabled);
        $select.igCombo('value', [1, 2]);
        expect(selectedValues($select)).toEqual(selected);
    });
});

describe('igCombo selection and validation', () => {
    /** Three people that must have a selection. */
    function requiredCombo() {
        return createCombo({ dataSource: people(), textKey: 'Name', validatorOptions: { required: true } });
    }

    it('validates with an igValidator that fails while nothing is selected', async () => {
        const $combo = await requiredCombo();

        const validator = $combo.igCombo('validator');

        expect(validator).toBeTypeOf('object');
        expect(validator.widgetName).toBe('igValidator');
        expect(validator).toBe($combo.igValidator('instance'));
        expect($combo.igCombo('validate')).toBe(false);
    });

    // Bug #209248: closing the drop-down through the API with validatorOptions threw.
    it('passes once an item is selected with the keyboard and the drop-down is closed through the API', async () => {
        const $combo = await requiredCombo();
        const validator = $combo.igCombo('validator');
        $combo.igCombo('openDropDown');
        await dropDownSettled($combo, true);
        await press('{ArrowDown}');
        expect(comboParts($combo).text()).toBe('John Smith');

        $combo.igCombo('closeDropDown');
        await dropDownSettled($combo, false);

        expect(validator.isValid()).toBe(true);
        expect($combo.igCombo('validate')).toBe(true);
    });

    it('destroys the validator when asked, after which validate returns null', async () => {
        const $combo = await requiredCombo();
        expect($combo.igCombo('validator')).not.toBeNull();

        expect($combo.igCombo('validator', true)).toBeNull();

        expect($combo.igValidator('instance')).toBeUndefined();
        expect($combo.igCombo('validate')).toBeNull();
    });
});
