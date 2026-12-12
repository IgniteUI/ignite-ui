// igCombo with most features on at once, as the old page's "LTR" test set it up: grouping, header,
// footer and item templates, multiple selection with its own separator, and filtering by the start of
// the text. Typing, the keys that select and open and close, and a data source changed at runtime.
import { describe, expect, it } from 'vitest';
import { loadIgnite, press } from '#harness';
import { comboParts, createCombo, dropDownSettled, typeText } from './combo.js';
import { languages } from './api.js';

await loadIgnite({ modules: ['igCombo'] });

function languagesCombo() {
    return createCombo({
        animationShowDuration: 0, animationHideDuration: 0, delayInputChangeProcessing: 0,
        dataSource: languages(),
        footerTemplate: '<div class=\'dropDownFooterClass\'><strong><em>Total: {0} out of {1}</em></strong></div>',
        headerTemplate: '<div class=\'dropDownHeaderClass\'><em>Available languages</em></div>',
        itemTemplate: '<span class=\'language_class\'>${Name} - ${Paradigm}</span>',
        grouping: { key: 'Type', dir: 'asc' },
        multiSelection: { enabled: true, itemSeparator: ';' },
        locale: { placeHolder: 'Select language' },
        filteringCondition: 'startsWith', filteringType: 'local',
        textKey: 'Name', valueKey: 'ID', visibleItemsCount: 10, width: '370px', height: '25px',
    });
}

/**
 * The lines of the list the user sees: group headers as "[Type]", items by their template, with "*"
 * after the item keyboard navigation is on and "+" after a selected one. Not the no-match line.
 */
function lines($combo) {
    return comboParts($combo).list().find('li').not('.ui-helper-hidden, .ui-igcombo-nomatchfound').get().map((li) => {
        if (li.classList.contains('ui-igcombo-group-header')) {
            return `[${li.textContent}]`;
        }
        const marks = (li.classList.contains('ui-igcombo-item-in-focus') ? '*' : '') + (li.classList.contains('ui-state-active') ? '+' : '');
        return li.textContent + marks;
    });
}

const ALL = [
    '[Compiled]', 'C# - Multi', 'C++ - Multi', 'F# - Functional', 'Haskell - Functional',
    '[Scripting]', 'Javascript - Multi', 'Python - Multi',
];

describe('igCombo with grouping, templates and multiple selection', () => {
    it('renders the items by their template in their groups, between the header and the footer', async () => {
        const $combo = await languagesCombo();
        const p = comboParts($combo);

        expect(lines($combo)).toEqual(ALL);
        expect(p.header().text()).toBe('Available languages');
        expect(p.footer().text()).toBe('Total: 6 out of 6');
        expect(p.input().attr('placeholder')).toBe('Select language');
    });

    it('opens the list with the matches of the typed start under their group, the first match active', async () => {
        const $combo = await languagesCombo();
        const p = comboParts($combo);

        await typeText($combo, 'py');
        await dropDownSettled($combo, true);

        expect(p.dropDown().height()).toBeGreaterThan(0);
        expect(lines($combo)).toEqual(['[Scripting]', 'Python - Multi*']);
        expect($combo.igCombo('selectedItems')).toBeNull();
    });

    it('matches the typed text only at the start of the items', async () => {
        const $combo = await languagesCombo();
        const p = comboParts($combo);

        // "Haskell" and "Javascript" contain "as", but neither starts with it.
        await typeText($combo, 'as');
        await dropDownSettled($combo, true);

        expect(lines($combo)).toEqual([]);
        expect(p.noMatchItem()[0]).toBeVisible();
    });

    it('selects the active match with Enter, keeps the list open and adds the item above with ArrowUp and Enter', async () => {
        const $combo = await languagesCombo();
        const p = comboParts($combo);
        await typeText($combo, 'py');
        await dropDownSettled($combo, true);

        await press('{Enter}');

        expect(p.text()).toBe('Python;');
        expect($combo.igCombo('value')).toEqual([4]);
        expect(p.value()).toBe('4');
        expect($combo.igCombo('dropDownOpened')).toBe(true);
        expect(lines($combo)).toEqual(ALL.slice(0, -1).concat('Python - Multi+'));

        await press('{ArrowUp}');
        await press('{Enter}');

        expect(p.text()).toBe('Python;Javascript;');
        expect($combo.igCombo('value')).toEqual([4, 3]);
        expect(p.value()).toBe('4;3');
    });

    it('closes the list with Escape, opens it with ArrowDown and closes it with Alt+ArrowUp', async () => {
        const $combo = await languagesCombo();
        const p = comboParts($combo);
        await typeText($combo, 'py');
        await dropDownSettled($combo, true);
        await press('{Enter}');

        await press('{Escape}');
        await dropDownSettled($combo, false);
        expect(p.dropDown().height()).toBe(0);

        await press('{ArrowDown}');
        await dropDownSettled($combo, true);
        expect(p.dropDown().height()).toBeGreaterThan(0);

        // On the second item ArrowUp alone would move to the first; with Alt it closes the list.
        await press('{ArrowDown}{ArrowDown}');
        expect(lines($combo)).toContain('C++ - Multi*');
        await press('{Alt>}{ArrowUp}{/Alt}');
        await dropDownSettled($combo, false);
        expect(p.dropDown().height()).toBe(0);
        expect(p.text()).toBe('Python;');
    });

    it('renders a data source set at runtime in its groups, clears the selection and counts the new records', async () => {
        const $combo = await languagesCombo();
        const p = comboParts($combo);
        $combo.igCombo('value', [4]);

        $combo.igCombo('option', 'dataSource', languages().concat([
            { ID: 7, Name: 'Perl', Type: 'Scripting', Paradigm: 'Multi' },
            { ID: 8, Name: 'Java', Type: 'Compiled', Paradigm: 'Object-oriented' },
            { ID: 9, Name: 'Lisp', Type: 'Compiled/Scripting', Paradigm: 'Functional' },
        ]));

        expect(lines($combo)).toEqual([
            '[Compiled]', 'C# - Multi', 'C++ - Multi', 'F# - Functional', 'Haskell - Functional', 'Java - Object-oriented',
            '[Compiled/Scripting]', 'Lisp - Functional',
            '[Scripting]', 'Javascript - Multi', 'Python - Multi', 'Perl - Multi',
        ]);
        expect(p.items()).toHaveLength(9);
        expect(p.footer().text()).toBe('Total: 9 out of 9');
        expect($combo.igCombo('selectedItems')).toBeNull();
        expect(p.text()).toBe('');
    });
});
