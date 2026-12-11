// igCombo: opening and closing the drop-down through the API, and scrolling its list (listScrollTop).
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { comboParts, createCombo, dropDownSettled } from './combo.js';
import { loremItems, people } from './data.js';

await loadIgnite({ modules: ['igCombo'] });

// Item heights follow the line height; a whole number of pixels keeps the sums below exact on every
// platform's default font.
beforeAll(() => {
    document.documentElement.style.fontSize = '16px';
    document.documentElement.style.lineHeight = '20px';
});

afterAll(() => {
    document.documentElement.style.fontSize = '';
    document.documentElement.style.lineHeight = '';
});

describe('igCombo drop-down', () => {
    /** Three people, the drop-down in <body> (the default) with its default animations. */
    function peopleCombo() {
        return createCombo({ dataSource: people(), textKey: 'Name', valueKey: 'ID' });
    }

    it('opens below the combo, as tall as its three items', async () => {
        const $combo = await peopleCombo();
        const p = comboParts($combo);
        expect($combo.igCombo('dropDownOpened')).toBe(false);
        expect(p.dropDown().outerHeight()).toBe(0);

        $combo.igCombo('openDropDown');
        await dropDownSettled($combo, true);

        const itemHeight = p.items().first().outerHeight();
        expect(p.dropDown().outerHeight()).toBe(3 * itemHeight + 1);
        expect(p.dropDown().offset()).toEqual({ top: p.box().offset().top + p.box().outerHeight(), left: p.box().offset().left });
    });

    it('stays open as it is when opened again', async () => {
        const $combo = await peopleCombo();
        const p = comboParts($combo);
        $combo.igCombo('openDropDown');
        await dropDownSettled($combo, true);
        const height = p.dropDown().outerHeight();

        $combo.igCombo('openDropDown');

        expect(p.dropDown().is(':animated')).toBe(false);
        expect($combo.igCombo('dropDownOpened')).toBe(true);
        expect(p.dropDown().outerHeight()).toBe(height);
    });

    it('closes to no height, also while it is still opening', async () => {
        const $combo = await peopleCombo();
        const p = comboParts($combo);

        $combo.igCombo('openDropDown');
        $combo.igCombo('closeDropDown');
        await dropDownSettled($combo, false);

        expect(p.dropDown().outerHeight()).toBe(0);
    });
});

describe('igCombo list scrolling (listScrollTop)', () => {
    /** 40 records in a list that shows 15 at a time. */
    function loremCombo() {
        return createCombo({ textKey: 'name', dataSource: loremItems(), dropDownAttachedToBody: false });
    }

    it('reports the list at the top while the drop-down is closed', async () => {
        const $combo = await loremCombo();

        expect($combo.igCombo('listScrollTop')).toBe(0);
    });

    it('opens the drop-down and scrolls the list to the position it is given', async () => {
        const $combo = await loremCombo();
        const combo = $combo.data('igCombo');
        const $list = comboParts($combo).list();

        expect(combo.listScrollTop(100)).toBe(combo);
        expect($combo.igCombo('dropDownOpened')).toBe(true);
        expect($combo.igCombo('listScrollTop')).toBe(100);
        expect($list.prop('scrollTop')).toBe(100);

        $combo.igCombo('listScrollTop', 200);
        expect($combo.igCombo('listScrollTop')).toBe(200);
        expect($list.prop('scrollTop')).toBe(200);

        await dropDownSettled($combo, true);
    });

    it('stops at the last item, and at the first for a negative position', async () => {
        const $combo = await loremCombo();
        const $list = comboParts($combo).list();
        $combo.igCombo('openDropDown');
        await dropDownSettled($combo, true);
        const end = $list.prop('scrollHeight') - $list.prop('clientHeight');
        expect(end).toBeGreaterThan(200);

        $combo.igCombo('listScrollTop', end + 200);
        expect($combo.igCombo('listScrollTop')).toBe(end);
        expect($list.prop('scrollTop')).toBe(end);

        $combo.igCombo('listScrollTop', -200);
        expect($combo.igCombo('listScrollTop')).toBe(0);
    });
});
