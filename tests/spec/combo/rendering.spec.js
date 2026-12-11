// igCombo: the markup it renders on a <div>, a <span>, an <input> and a <select>, where its parts
// sit, how it looks disabled, and the extra markup of virtualization. What destroy gives back is in
// destroy.spec.js.
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { comboParts, createCombo, dropDownSettled } from './combo.js';
import { loremItems } from './data.js';

const $ = await loadIgnite({ modules: ['igCombo'] });

// Item heights follow the line height. A whole number of pixels keeps "n items tall" exact on every
// platform's default font and with jQuery 1.9, which measures in whole pixels.
beforeAll(() => {
    document.documentElement.style.fontSize = '16px';
    document.documentElement.style.lineHeight = '20px';
});

afterAll(() => {
    document.documentElement.style.fontSize = '';
    document.documentElement.style.lineHeight = '';
});

/** The classes of `$element`, sorted. */
function classesOf($element) {
    return ($element.attr('class') || '').split(/\s+/).filter(Boolean).sort();
}

/** The outer size of `$element` and its position relative to `$origin`. */
function boxOf($element, $origin) {
    const offset = $element.offset();
    const origin = $origin.offset();
    return {
        width: $element.outerWidth(),
        height: $element.outerHeight(),
        top: offset.top - origin.top,
        left: offset.left - origin.left,
    };
}

/** Expects the children of `$parent` to be exactly `elements`, in order (the same elements, not equal ones). */
function expectChildren($parent, elements) {
    const children = $parent.children().get();
    expect(children).toHaveLength(elements.length);
    children.forEach((child, index) => expect(child).toBe(elements[index]));
}

function namesOf(names) {
    return names.map((name, index) => ({ id: String(index + 1), name }));
}

const ICON = 16;
const PADDING = 5;
// The drop-down button has a 1px border on its left and padding on either side of its icon; the
// clear button has no border.
const BUTTON_WIDTH = 1 + PADDING + ICON + PADDING;
const CLEAR_WIDTH = PADDING + ICON + PADDING;
const BORDER = 1;

// One case per element the combo can be created on, with the sizes and items of the old pages. The
// <select> has its first option selected, as every single <select> has, and the combo selects it
// too, so it shows the clear button.
const CASES = [
    {
        element: 'div', html: '<div></div>', wrapperTag: 'DIV', width: 200, height: 30,
        texts: ['Tom', 'Jerry'],
    },
    {
        element: 'span', html: '<span></span>', wrapperTag: 'SPAN', width: 166, height: 32,
        texts: ['Tom', 'Jerry', 'Spiky'],
    },
    {
        element: 'input', html: '<input name="input-combo">', wrapperTag: 'DIV', width: 333, height: 40,
        texts: ['Tom', 'Jerry', 'Spiky', 'Bendji'],
    },
    {
        // No width or height: the style sheet's 200 × 32.
        element: 'select', wrapperTag: 'DIV', width: 200, height: 32, sized: false, selected: 'John Smith',
        html: '<select name="select-combo"><option value="1">John Smith</option><option value="2">Mary Johnson</option>' +
            '<option value="3">Bob Ferguson</option></select>',
        texts: ['John Smith', 'Mary Johnson', 'Bob Ferguson'],
    },
];

/** Creates the combo of `testCase` and opens its drop-down below it, the way the old pages did. */
async function openedCombo(testCase) {
    const options = { animationShowDuration: 0, dropDownAttachedToBody: false, dropDownOrientation: 'bottom' };
    if (testCase.sized !== false) {
        Object.assign(options, {
            width: testCase.width, height: testCase.height,
            valueKey: 'id', textKey: 'name', dataSource: namesOf(testCase.texts),
        });
    }
    const $combo = await createCombo(options, { html: testCase.html });
    $combo.igCombo('openDropDown');
    await dropDownSettled($combo, true);
    return $combo;
}

describe('igCombo', () => {
    it('is a jQuery UI widget', () => {
        expect($.fn.igCombo).toBeTypeOf('function');
        expect($.ui.igCombo).toBeTypeOf('function');
    });
});

describe.each(CASES)('igCombo rendered on a <$element>', (testCase) => {
    const { width, height, texts } = testCase;

    it('wraps a box with the drop-down button, the clear button, the field and the value input', async () => {
        const p = comboParts(await openedCombo(testCase));

        expect(p.wrapper().prop('tagName')).toBe(testCase.wrapperTag);
        expect(classesOf(p.wrapper())).toEqual(['ui-igcombo-wrapper']);
        expectChildren(p.wrapper(), [p.box()[0], p.dropDown()[0]]);

        // openDropDown focuses the field, and the box shows that as active.
        expect(document.activeElement).toBe(p.input()[0]);
        expect(classesOf(p.box())).toEqual(['ui-corner-all', 'ui-igcombo', 'ui-state-active', 'ui-state-default', 'ui-unselectable', 'ui-widget']);
        expectChildren(p.box(), [p.button()[0], p.clearButton()[0], p.fieldHolder()[0], p.valueInput()[0]]);

        expect(p.button().prop('tagName')).toBe('DIV');
        expect(classesOf(p.button())).toEqual(['ui-corner-right', 'ui-igcombo-button', 'ui-igcombo-button-ltr', 'ui-state-default', 'ui-unselectable']);
        expectChildren(p.button(), [p.buttonIcon()[0]]);
        expect(p.buttonIcon().prop('tagName')).toBe('DIV');
        expect(classesOf(p.buttonIcon())).toEqual(['ui-icon', 'ui-icon-triangle-1-s', 'ui-igcombo-buttonicon']);
        expect(p.buttonIcon().children()).toHaveLength(0);

        expect(classesOf(p.clearButton())).toEqual(['ui-igcombo-clear', 'ui-unselectable']);
        expectChildren(p.clearButton(), [p.clearIcon()[0]]);
        expect(classesOf(p.clearIcon())).toEqual(['ui-icon', 'ui-icon-circle-close', 'ui-igcombo-clearicon']);
        if (testCase.selected) {
            expect(p.text()).toBe(testCase.selected);
            expect(p.clearButton()[0]).toBeVisible();
        } else {
            // Nothing typed and nothing selected: nothing to clear.
            expect(p.text()).toBe('');
            expect(p.clearButton()[0]).not.toBeVisible();
        }

        expect(classesOf(p.fieldHolder())).toEqual(['ui-corner-left', 'ui-igcombo-fieldholder', 'ui-igcombo-fieldholder-ltr']);
        expectChildren(p.fieldHolder(), [p.input()[0]]);
        expect(p.input().prop('tagName')).toBe('INPUT');
        expect(classesOf(p.input())).toEqual(['ui-corner-all', 'ui-igcombo-field']);
        expect(p.input().children()).toHaveLength(0);

        expect(p.valueInput().prop('tagName')).toBe('INPUT');
        expect(p.valueInput().attr('type')).toBe('hidden');
        expect(classesOf(p.valueInput())).toEqual(['ui-igcombo-hidden-field']);
    });

    it('sizes the box to width and height, with the buttons on the right and the field filling the rest', async () => {
        const p = comboParts(await openedCombo(testCase));
        const $wrapper = p.wrapper();

        expect(boxOf($wrapper, $wrapper.parent())).toEqual({ width, height, top: 0, left: 0 });
        expect(boxOf(p.box(), $wrapper)).toEqual({ width, height, top: 0, left: 0 });

        const inner = height - 2 * BORDER;
        expect(boxOf(p.button(), $wrapper)).toEqual({ width: BUTTON_WIDTH, height: inner, top: BORDER, left: width - BORDER - BUTTON_WIDTH });
        const iconTop = BORDER + (inner - ICON) / 2;
        expect(boxOf(p.buttonIcon(), $wrapper)).toEqual({ width: ICON, height: ICON, top: iconTop, left: width - BUTTON_WIDTH + PADDING });

        // The clear button, when shown, sits left of the drop-down button and takes its room from the field.
        let fieldWidth = width - 2 * BORDER - BUTTON_WIDTH;
        if (testCase.selected) {
            const left = width - BORDER - BUTTON_WIDTH - CLEAR_WIDTH;
            expect(boxOf(p.clearButton(), $wrapper)).toEqual({ width: CLEAR_WIDTH, height: inner, top: BORDER, left });
            expect(boxOf(p.clearIcon(), $wrapper)).toEqual({ width: ICON, height: ICON, top: iconTop, left: left + PADDING });
            fieldWidth -= CLEAR_WIDTH;
        }
        const field = { width: fieldWidth, height: inner, top: BORDER, left: BORDER };
        expect(boxOf(p.fieldHolder(), $wrapper)).toEqual(field);
        expect(boxOf(p.input(), $wrapper)).toEqual(field);

        expect(p.valueInput().outerWidth()).toBe(0);
        expect(p.valueInput().outerHeight()).toBe(0);
    });

    it('opens the drop-down below the box, as wide as the combo and as tall as its items', async () => {
        const p = comboParts(await openedCombo(testCase));
        const $wrapper = p.wrapper();
        const itemHeight = p.items().first().outerHeight();

        expect(itemHeight).toBeGreaterThan(0);
        expect(p.items().map((_, li) => $(li).outerHeight()).get()).toEqual(texts.map(() => itemHeight));

        expect(classesOf(p.dropDown())).toEqual(['ui-corner-all', 'ui-igcombo-dropdown', 'ui-igcombo-orientation-bottom', 'ui-widget', 'ui-widget-content']);
        expectChildren(p.dropDown(), [p.list()[0]]);
        // Below the box, with a bottom border and none at the top.
        expect(boxOf(p.dropDown(), $wrapper)).toEqual({ width, height: texts.length * itemHeight + BORDER, top: height, left: 0 });

        expect(classesOf(p.list())).toEqual(['ui-igcombo-list']);
        expectChildren(p.list(), [p.itemHolder()[0]]);
        expect(boxOf(p.list(), $wrapper)).toEqual({ width: width - 2 * BORDER, height: texts.length * itemHeight, top: height, left: BORDER });
        expect(p.itemHolder().prop('tagName')).toBe('UL');
        expect(p.itemHolder()[0]).toHaveClass('ui-igcombo-listitemholder');
    });

    it('renders an item for each record, with its text', async () => {
        const p = comboParts(await openedCombo(testCase));

        expectChildren(p.itemHolder(), p.items().get());
        expect(p.itemTexts()).toEqual(texts);
        for (const item of p.items().get()) {
            expect(item.tagName).toBe('LI');
            expect(item).toHaveClass('ui-igcombo-listitem', 'ui-state-default', 'ui-unselectable');
        }
    });
});

describe('igCombo rendered on an <input>', () => {
    it('uses the input as its field and gives the input\'s name to the value input', async () => {
        const $input = await createCombo({ dataSource: namesOf(['Tom', 'Jerry']), valueKey: 'id', textKey: 'name' }, { html: '<input name="input-combo">' });
        const p = comboParts($input);

        expect(p.input()[0]).toBe($input[0]);
        expect(p.valueInput().attr('name')).toBe('input-combo');
        expect($input.attr('name')).toBeUndefined();
    });
});

describe('igCombo rendered on a <select>', () => {
    it('hides the select, puts the combo before it and gives the select\'s name to the value input', async () => {
        const $select = await createCombo({}, {
            html: '<select name="select-combo"><option value="1">John Smith</option><option value="2">Mary Johnson</option></select>',
        });
        const p = comboParts($select);

        expect($select[0]).not.toBeVisible();
        expect(p.wrapper().next()[0]).toBe($select[0]);
        expect(p.valueInput().attr('name')).toBe('select-combo');
        expect($select.attr('name')).toBeUndefined();
    });
});

describe('igCombo disabled', () => {
    it('marks the wrapper disabled and disables its inputs', async () => {
        const $combo = await createCombo({ disabled: true, valueKey: 'id', textKey: 'name', dataSource: namesOf(['Tom', 'Jerry', 'Spiky', 'Bendji']) });
        const p = comboParts($combo);

        expect(p.wrapper()[0]).toHaveClass('ui-igCombo-disabled', 'ui-state-disabled');
        expect(p.wrapper().attr('aria-disabled')).toBe('true');
        // The attribute's value differs by jQuery line ("disabled", or "true" on jQuery 4); its presence disables.
        expect(p.input()[0]).toBeDisabled();
        expect(p.valueInput()[0]).toBeDisabled();
    });

    it('enables them again when the option is set to false', async () => {
        const $combo = await createCombo({ disabled: true, valueKey: 'id', textKey: 'name', dataSource: namesOf(['Tom', 'Jerry', 'Spiky', 'Bendji']) });
        const p = comboParts($combo);

        $combo.igCombo('option', 'disabled', false);

        expect(p.wrapper()[0]).not.toHaveClass('ui-igCombo-disabled');
        expect(p.wrapper()[0]).not.toHaveClass('ui-state-disabled');
        // jQuery 4 removes an attribute set to false; earlier lines write "false".
        expect(p.wrapper().attr('aria-disabled')).not.toBe('true');
        expect(p.input()[0]).toBeEnabled();
        expect(p.valueInput()[0]).toBeEnabled();
    });
});

describe('igCombo rendered with virtualization', () => {
    /** 40 records and a drop-down of 15 items, opened. */
    async function virtualCombo() {
        const $combo = await createCombo({
            virtualization: true, textKey: 'name', dataSource: loremItems(),
            animationShowDuration: 0, animationHideDuration: 0, dropDownAttachedToBody: false,
        });
        $combo.igCombo('openDropDown');
        await dropDownSettled($combo, true);
        return $combo;
    }

    it('puts a scrollbar as tall as all records on the right of the list', async () => {
        const p = comboParts(await virtualCombo());
        const itemHeight = p.items().first().outerHeight();

        expect(p.list().css('overflow')).toBe('hidden');
        expect(p.list().children().first()[0]).toBe(p.scrollHolder()[0]);
        expect(p.scrollHolder().prop('tagName')).toBe('DIV');
        expect(classesOf(p.scrollHolder())).toEqual(['ui-igcombo-scrollholder', 'ui-unselectable']);
        expect(p.scrollHolder().css('overflow-y')).toBe('scroll');
        expect(p.scrollHolder().css('overflow-x')).toBe('hidden');
        expect(p.scrollHolder().css('right')).toBe('0px');

        expect(p.scroll().prop('tagName')).toBe('DIV');
        expect(classesOf(p.scroll())).toEqual(['ui-igcombo-scroll', 'ui-unselectable']);
        expect(p.scroll().height()).toBe(loremItems().length * itemHeight);
    });

    it('renders items for the first 15 records only', async () => {
        const p = comboParts(await virtualCombo());
        const itemHeight = p.items().first().outerHeight();

        expect(p.itemTexts()).toEqual(loremItems().slice(0, 15).map((record) => record.name));
        expect(p.items().map((_, li) => $(li).outerHeight()).get()).toEqual(Array(15).fill(itemHeight));
    });

    it('shows the last 15 records in the same items when scrolled to the end', async () => {
        const $combo = await virtualCombo();
        const p = comboParts($combo);
        const items = p.items().get();

        // Past the end: the list stops at its last item.
        $combo.igCombo('listScrollTop', 10000);

        const last = loremItems().slice(-15).map((record) => record.name);
        await expect.poll(() => p.itemTexts()).toEqual(last);
        expectChildren(p.itemHolder(), items);
    });
});
