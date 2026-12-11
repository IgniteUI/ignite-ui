// igRating: the focus, and picking a value with the keys. The keys move the hover value; Space and
// Enter make it the value.
import { describe, expect, it } from 'vitest';
import { click, fixture, loadIgnite, mount, press, recordEvents } from '#harness';
import { rating } from './rating.js';

const $ = await loadIgnite({ modules: ['igRating'] });

describe('igRating focus', () => {
    it('has no focus until it is given the focus', () => {
        const $rating = mount('igRating');

        expect($rating.igRating('hasFocus')).toBe(false);
        expect(rating($rating).root().hasClass('ui-igrating-active')).toBe(false);
    });

    it('takes the focus with focus() and shows it with its hover votes', () => {
        const $rating = mount('igRating');
        const r = rating($rating);

        $rating.igRating('focus');

        expect($rating.igRating('hasFocus')).toBe(true);
        expect(document.activeElement).toBe(r.focusTarget()[0]);
        expect(r.root().hasClass('ui-igrating-active')).toBe(true);
        expect(r.hoverShown()).toBe(true);
    });

    it('lets the focus go to another field', async () => {
        const $rating = mount('igRating');
        const r = rating($rating);
        const $field = $('<input type="text">').appendTo(fixture());
        $rating.igRating('focus');

        await click($field);

        expect($rating.igRating('hasFocus')).toBe(false);
        expect(r.root().hasClass('ui-igrating-active')).toBe(false);
        expect(r.hoverShown()).toBe(false);
    });
});

describe('igRating keyboard', () => {
    // Ten votes, so that every key lands on a different value: one vote is 0.1, a page four votes.
    it.each([
        { key: '{Home}', layout: 'in a row', options: {}, hover: 0 },
        { key: '{End}', layout: 'in a row', options: {}, hover: 1 },
        { key: '{PageUp}', layout: 'in a row', options: {}, hover: 0.1 },
        { key: '{PageDown}', layout: 'in a row', options: {}, hover: 0.9 },
        { key: '{ArrowLeft}', layout: 'in a row', options: {}, hover: 0.4 },
        { key: '{ArrowRight}', layout: 'in a row', options: {}, hover: 0.6 },
        { key: '{ArrowUp}', layout: 'in a row', options: {}, hover: 0.5 },
        { key: '{ArrowDown}', layout: 'in a row', options: {}, hover: 0.5 },
        { key: '{ArrowLeft}', layout: 'swapped, in a row', options: { swapDirection: true }, hover: 0.6 },
        { key: '{ArrowRight}', layout: 'swapped, in a row', options: { swapDirection: true }, hover: 0.4 },
        { key: '{ArrowUp}', layout: 'in a column', options: { vertical: true }, hover: 0.4 },
        { key: '{ArrowDown}', layout: 'in a column', options: { vertical: true }, hover: 0.6 },
        { key: '{ArrowLeft}', layout: 'in a column', options: { vertical: true }, hover: 0.5 },
        { key: '{ArrowRight}', layout: 'in a column', options: { vertical: true }, hover: 0.5 },
    ])('moves the hover value to $hover with $key ($layout), and not the value', async ({ key, options, hover }) => {
        const $rating = mount('igRating', { voteCount: 10, value: 0.3, valueHover: 0.5, ...options });
        $rating.igRating('focus');

        await press(key);

        expect($rating.igRating('valueHover')).toBe(hover);
        expect($rating.igRating('value')).toBe(0.3);
    });

    it.each([
        ['Space', '[Space]'],
        ['Enter', '{Enter}'],
    ])('makes the hover value the value with %s', async (_, key) => {
        const $rating = mount('igRating', { value: 0.2 });
        const fired = recordEvents($rating, ['igratingvaluechange']);
        $rating.igRating('focus');

        await press('{ArrowRight}{ArrowRight}');
        expect($rating.igRating('value')).toBe(0.2);

        await press(key);

        expect($rating.igRating('value')).toBe(0.6);
        expect(rating($rating).selected()).toEqual([0, 0.6]);
        expect(fired.map((e) => e.ui)).toEqual([{ value: 0.6, oldValue: 0.2 }]);
    });
});
