// igCombo options: what the combo makes of missing or invalid ones when it is created, the options it
// refuses to change afterwards, and what the user sees when the others change at runtime.
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { clickExactly, fakeRemote, loadIgnite } from '#harness';
import { clickItem, comboParts, createCombo, dropDownSettled, selectedTexts, typeText } from './combo.js';
import { people } from './data.js';
import { ORDERS_URL, ordersService } from './remote.js';
import { members } from './api.js';

const $ = await loadIgnite({ modules: ['igCombo'] });

// Item heights follow the line height; a whole number of pixels keeps "n items tall" exact.
beforeAll(() => {
    document.documentElement.style.fontSize = '16px';
    document.documentElement.style.lineHeight = '20px';
});

afterAll(() => {
    document.documentElement.style.fontSize = '';
    document.documentElement.style.lineHeight = '';
});

describe('igCombo options at creation', () => {
    it('falls back to the editable mode for a mode it does not know', async () => {
        const $combo = await createCombo({ dataSource: people(), textKey: 'Name', valueKey: 'ID', mode: 'test' });
        const p = comboParts($combo);

        expect($combo.igCombo('option', 'mode')).toBe('editable');
        expect(p.input().prop('readOnly')).toBe(false);
        await typeText($combo, 'mary');
        expect(p.text()).toBe('mary');
        expect(p.itemTexts()).toEqual(['Mary Johnson']);
    });

    describe('with load on demand', () => {
        /** A remote combo with load on demand; `requests` receives the URL of each request it sends. */
        async function remoteCombo(options, requests) {
            await fakeRemote(ordersService({ requests }));
            return createCombo({
                dataSource: `${ORDERS_URL}?callback=?`, responseDataKey: 'd.results.Results',
                responseTotalRecCountKey: 'd.results.Count', textKey: 'ProductName', valueKey: 'OrderID', ...options,
            });
        }

        function pageSizes(requests) {
            return requests.map((url) => url.searchParams.get('$top'));
        }

        it('raises a pageSize below 5 to 5, and loads pages of 5', async () => {
            const requests = [];
            const $combo = await remoteCombo({ loadOnDemandSettings: { enabled: true, pageSize: 4 } }, requests);

            expect($combo.igCombo('option', 'loadOnDemandSettings').pageSize).toBe(5);
            await expect.poll(() => pageSizes(requests)).toEqual(['5']);
            expect(comboParts($combo).items()).toHaveLength(5);
        });

        it('takes one more than visibleItemsCount as the pageSize when it is null', async () => {
            const requests = [];
            const $combo = await remoteCombo({ visibleItemsCount: 10, loadOnDemandSettings: { enabled: true, pageSize: null } }, requests);

            expect($combo.igCombo('option', 'loadOnDemandSettings').pageSize).toBe(11);
            await expect.poll(() => pageSizes(requests)).toEqual(['11']);
            expect(comboParts($combo).items()).toHaveLength(11);
        });

        // The data source the combo has bound keeps its own page size, so the remote combo goes on
        // loading pages of the old size (listed in the pull request); only the option is checked.
        it('keeps load on demand on and raises a pageSize below 5 to 5 when loadOnDemandSettings is set at runtime', async () => {
            const $combo = await createCombo({
                dataSource: people(), textKey: 'Name', valueKey: 'ID', loadOnDemandSettings: { enabled: true, pageSize: 10 },
            });

            $combo.igCombo('option', 'loadOnDemandSettings', { pageSize: 3 });

            expect($combo.igCombo('option', 'loadOnDemandSettings')).toEqual({ enabled: true, pageSize: 5 });
            expect(comboParts($combo).itemTexts()).toEqual(['John Smith', 'Mary Johnson', 'Bob Ferguson']);
        });
    });

    it('shows the valueKey field as the text when textKey is not set', async () => {
        const $combo = await createCombo({ dataSource: people(), valueKey: 'ID' });

        expect($combo.igCombo('option', 'textKey')).toBe('ID');
        expect(comboParts($combo).itemTexts()).toEqual(['1', '2', '3']);
    });

    it('takes the first field of the records as textKey and valueKey when neither is set', async () => {
        const $combo = await createCombo({ dataSource: people() });

        expect($combo.igCombo('option', 'textKey')).toBe('ID');
        expect($combo.igCombo('option', 'valueKey')).toBe('ID');
        expect(comboParts($combo).itemTexts()).toEqual(['1', '2', '3']);
    });

    it('uses "text" and "value" as keys when the records have no fields of their own', async () => {
        // Only own fields count: the inherited `key` is not taken as the text, and text and value
        // are read through the prototype.
        function Record() {}
        Record.prototype.key = 5;
        Record.prototype.text = 'Inherited';
        Record.prototype.value = 7;
        const $combo = await createCombo({ dataSource: [new Record()] });
        const p = comboParts($combo);

        expect($combo.igCombo('option', 'textKey')).toBe('text');
        expect($combo.igCombo('option', 'valueKey')).toBe('value');
        expect(p.itemTexts()).toEqual(['Inherited']);

        $combo.igCombo('value', 7);
        expect(p.text()).toBe('Inherited');
        expect(p.value()).toBe('7');
    });
});

describe('igCombo options it refuses to change after creation', () => {
    it.each([
        { option: 'virtualization', value: true, kept: false },
        { option: 'mode', value: 'readonly', kept: 'editable' },
        { option: 'dropDownAttachedToBody', value: false, kept: true },
        { option: 'format', value: false, kept: 'auto' },
    ])('throws when $option is set, and keeps it', async ({ option, value, kept }) => {
        const $combo = await createCombo({ dataSource: members(), textKey: 'Name', valueKey: 'ID' });

        expect(() => $combo.igCombo('option', option, value)).toThrow('Operation is not supported.');

        expect($combo.igCombo('option', option)).toBe(kept);
        // The combo works as it did: the field stays editable, the drop-down in <body>, no scrollbar.
        expect(comboParts($combo).input().prop('readOnly')).toBe(false);
        expect(comboParts($combo).dropDown().parent()[0]).toBe(document.body);
        expect(comboParts($combo).scrollHolder()).toHaveLength(0);
        $combo.igCombo('value', 3);
        expect(comboParts($combo).text()).toBe('Mark Plier');
    });
});

describe('igCombo options changed at runtime', () => {
    function membersCombo(options = {}) {
        return createCombo({ dataSource: members(), textKey: 'Name', valueKey: 'ID', width: '370px', ...options });
    }

    it('resizes to the width and height it is given', async () => {
        const $combo = await membersCombo();
        const p = comboParts($combo);

        $combo.igCombo('option', 'width', 400);
        $combo.igCombo('option', 'height', 35);

        expect($combo.igCombo('option', 'width')).toBe(400);
        expect($combo.igCombo('option', 'height')).toBe(35);
        expect({ width: p.wrapper().outerWidth(), height: p.wrapper().outerHeight() }).toEqual({ width: 400, height: 35 });
        expect({ width: p.box().outerWidth(), height: p.box().outerHeight() }).toEqual({ width: 400, height: 35 });
    });

    it('opens the drop-down as wide as dropDownWidth', async () => {
        const $combo = await membersCombo();
        const p = comboParts($combo);

        $combo.igCombo('option', 'dropDownWidth', 300);
        $combo.igCombo('openDropDown');
        await dropDownSettled($combo, true);

        expect($combo.igCombo('option', 'dropDownWidth')).toBe(300);
        expect(p.dropDown().outerWidth()).toBe(300);
        expect(p.box().outerWidth()).toBe(370);
    });

    // The options placeHolder, dropDownButtonTitle and clearButtonTitle were removed in 17.2 in favour of
    // the same keys in `locale`, so the texts change through `locale`.
    it('shows the titles of its buttons and the placeholder of its field from the locale it is given', async () => {
        const $combo = await membersCombo();
        const p = comboParts($combo);
        expect(p.button().attr('title')).toBe('Show drop-down');
        expect(p.clearButton().attr('title')).toBe('Clear value');
        expect(p.input().attr('placeholder')).toBe('select...');

        $combo.igCombo('option', 'locale', {
            dropDownButtonTitle: 'Drop down button', clearButtonTitle: 'Clear button', placeHolder: 'Testing placeHolder option',
        });

        expect(p.button().attr('title')).toBe('Drop down button');
        expect(p.clearButton().attr('title')).toBe('Clear button');
        expect(p.input().attr('placeholder')).toBe('Testing placeHolder option');
    });

    it('shows as many items as visibleItemsCount before the list scrolls', async () => {
        const $combo = await membersCombo();
        const p = comboParts($combo);

        $combo.igCombo('option', 'visibleItemsCount', 3);
        $combo.igCombo('openDropDown');
        await dropDownSettled($combo, true);

        const itemHeight = p.items().first().outerHeight();
        expect(p.list().outerHeight()).toBe(3 * itemHeight);
        expect(p.list().prop('scrollHeight')).toBe(7 * itemHeight);
    });

    it('gives the field the tabIndex it is given', async () => {
        const $combo = await membersCombo();

        $combo.igCombo('option', 'tabIndex', 1);

        expect(comboParts($combo).input().attr('tabindex')).toBe('1');
    });

    it('shows the field textKey names in the items', async () => {
        const $combo = await membersCombo();
        const p = comboParts($combo);

        $combo.igCombo('option', 'textKey', 'Age');
        expect(p.itemTexts()).toEqual(['0', '23', '21', '31', '33', '45', '19']);

        $combo.igCombo('option', 'textKey', 'Name');
        expect(p.itemTexts().slice(1)).toEqual(['John Doe', 'Jane Doe', 'Mark Plier', 'Donny Hall', 'Guido Van Rosum', 'Sarah Sharp']);
    });

    it('selects by the field valueKey names and holds that value', async () => {
        const $combo = await membersCombo();
        const p = comboParts($combo);

        $combo.igCombo('option', 'valueKey', 'SEQ');
        $combo.igCombo('value', 103);

        expect(p.text()).toBe('Mark Plier');
        expect(p.value()).toBe('103');
        expect($combo.igCombo('value')).toBe(103);
    });

    it('clears the selection when multiple selection is turned off, and then selects one item at a time', async () => {
        const $combo = await membersCombo({ multiSelection: { enabled: true } });
        const p = comboParts($combo);
        $combo.igCombo('value', [1, 2]);
        expect(p.text()).toBe('John Doe, Jane Doe');

        $combo.igCombo('option', 'multiSelection.enabled', false);

        expect($combo.igCombo('option', 'multiSelection').enabled).toBe(false);
        expect($combo.igCombo('selectedItems')).toBeNull();
        expect(p.text()).toBe('');
        expect(p.value()).toBe('');

        // closeDropDownOnSelect was left false when the combo was created with multiple selection, so
        // the list stays open after each click.
        $combo.igCombo('openDropDown');
        await dropDownSettled($combo, true);
        await clickItem($combo, 'Mark Plier');
        expect(selectedTexts($combo)).toEqual(['Mark Plier']);
        await clickItem($combo, 'Donny Hall');

        expect(selectedTexts($combo)).toEqual(['Donny Hall']);
        expect(p.selectedItems().map((_, item) => item.textContent).get()).toEqual(['Donny Hall']);
        expect(p.text()).toBe('Donny Hall');
        expect(p.value()).toBe('4');
    });
});

describe('igCombo options changed at runtime with grouping', () => {
    it('keeps its groups when textKey, valueKey and multiple selection change', async () => {
        const $combo = await createCombo({
            dataSource: members(), textKey: 'Name', valueKey: 'ID', grouping: { key: 'Country', dir: 'asc' }, multiSelection: { enabled: true },
        });
        const p = comboParts($combo);
        const headers = () => p.groupHeaders().map((_, header) => header.textContent).get();
        const groups = headers();
        expect(groups).toEqual(['', 'CA', 'NL', 'UK', 'US']);

        $combo.igCombo('option', 'textKey', 'Age');
        expect(headers()).toEqual(groups);
        expect(p.itemTexts()).toEqual(['0', '31', '33', '45', '19', '23', '21']);

        $combo.igCombo('option', 'valueKey', 'SEQ');
        $combo.igCombo('option', 'multiSelection.enabled', false);
        expect(headers()).toEqual(groups);
        expect(p.itemTexts()).toEqual(['0', '31', '33', '45', '19', '23', '21']);

        $combo.igCombo('value', 105);
        expect(p.text()).toBe('45');
        expect(p.value()).toBe('105');
    });
});

describe('igCombo grouping key', () => {
    it('throws when given a data source whose records lack the grouping key, and keeps its items', async () => {
        const $combo = await createCombo({
            dataSource: members(), textKey: 'Name', valueKey: 'ID', grouping: { key: 'Country', dir: 'asc' },
            multiSelection: { enabled: true },
        });
        const p = comboParts($combo);
        const texts = p.itemTexts();
        expect(p.groupHeaders().map((_, header) => header.textContent).get()).toEqual(['', 'CA', 'NL', 'UK', 'US']);

        const withoutCountry = [{ ID: 0, Name: '', Age: 0, SEQ: 100 }, { ID: 1, Name: 'John Doe', Age: 23, SEQ: 101 }];
        expect(() => $combo.igCombo('option', 'dataSource', withoutCountry)).toThrow('Grouping key is not correct.');

        expect(p.itemTexts()).toEqual(texts);
    });

    it('throws when grouping is set to a field the local records do not have, and keeps its items', async () => {
        const $combo = await createCombo({ dataSource: members(), textKey: 'Name', valueKey: 'ID' });
        const p = comboParts($combo);

        expect(() => $combo.igCombo('option', 'grouping', { key: 'Countryy' })).toThrow('Grouping key is not correct.');

        expect(p.items()).toHaveLength(7);
        expect(p.groupHeaders()).toHaveLength(0);
    });

    it('throws when grouping is set to a field the remote records do not have, and keeps its items', async () => {
        await fakeRemote(ordersService());
        const $combo = await createCombo({
            dataSource: `${ORDERS_URL}?callback=?`, responseDataKey: 'd.results.Results', responseTotalRecCountKey: 'd.results.Count',
            textKey: 'Salesperson', valueKey: 'CustomerID', filteringType: 'remote', visibleItemsCount: 4,
            loadOnDemandSettings: { enabled: true, pageSize: 5 },
        });
        const p = comboParts($combo);
        expect(p.items()).toHaveLength(5);

        expect(() => $combo.igCombo('option', 'grouping', { key: 'ProductNamee' })).toThrow('Grouping key is not correct.');

        expect(p.items()).toHaveLength(5);
        expect(p.groupHeaders()).toHaveLength(0);
    });
});

describe('igCombo multiSelection.showCheckboxes', () => {
    it('puts a checkbox before the text of each item, checked while the item is selected', async () => {
        const $combo = await createCombo({
            dataSource: people(), textKey: 'Name', valueKey: 'ID', dropDownAttachedToBody: false,
            multiSelection: { enabled: true, showCheckboxes: true },
        });
        const p = comboParts($combo);
        const checkbox = (item) => p.items().eq(item).children('span.ui-igcombo-checkbox');

        p.items().each((_, item) => {
            const $item = $(item);
            expect($item.children()).toHaveLength(2);
            const $checkbox = $item.children().eq(0);
            expect($checkbox.is('span.ui-igcombo-checkbox.ui-state-default.ui-corner-all.ui-igcheckbox-small')).toBe(true);
            expect($checkbox.children().is('span.ui-icon.ui-igcombo-checkbox-off.ui-igcheckbox-small-off')).toBe(true);
            expect($item.children().eq(1).is('div.ui-igcombo-listitemtextwithcheckbox')).toBe(true);
        });
        expect(p.items().children('div').map((_, text) => text.textContent).get()).toEqual(['John Smith', 'Mary Johnson', 'Bob Ferguson']);

        $combo.igCombo('openDropDown');
        await dropDownSettled($combo, true);
        await clickExactly(checkbox(1));

        expect(selectedTexts($combo)).toEqual(['Mary Johnson']);
        expect(checkbox(1).children().is('.ui-icon-check.ui-igcombo-checkbox-on.ui-igcheckbox-small-on')).toBe(true);
        expect(checkbox(1).children().hasClass('ui-igcombo-checkbox-off')).toBe(false);
        expect(checkbox(0).children().hasClass('ui-igcombo-checkbox-off')).toBe(true);

        $combo.igCombo('deselectByValue', 2);
        expect(checkbox(1).children().is('.ui-igcombo-checkbox-off')).toBe(true);
        expect(checkbox(1).children().hasClass('ui-igcombo-checkbox-on')).toBe(false);
    });
});
