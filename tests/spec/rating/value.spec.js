// igRating: its value and hover value, set in code, as a number of votes, and read from a form input.
import { describe, expect, it } from 'vitest';
import { fixture, loadIgnite, mount, press } from '#harness';
import { rating } from './rating.js';

const $ = await loadIgnite({ modules: ['igRating'] });

describe('igRating value', () => {
    it('starts at 0 without a value', () => {
        const $rating = mount('igRating');

        expect($rating.igRating('value')).toBe(0);
        expect($rating.igRating('valueHover')).toBe(0);
        expect(rating($rating).selected()).toEqual([0, 0]);
    });

    // Precision rounds what the user picks with the mouse or the keys; a value set in code is kept.
    it.each([
        { precision: 'exact', options: { vertical: true } },
        { precision: 'half', options: { voteCount: 6 } },
        { precision: 'half', options: { voteCount: 6, vertical: true } },
        { precision: 'whole', options: { voteCount: 4, swapDirection: true } },
        { precision: 'whole', options: { voteCount: 4, swapDirection: true, vertical: true } },
    ])('keeps the value it is created with exactly with precision $precision ($options)', ({ precision, options }) => {
        const $rating = mount('igRating', { value: 0.8, precision, ...options });

        expect($rating.igRating('value')).toBe(0.8);
    });

    it('takes its hover value from the value when it is given none', () => {
        const $rating = mount('igRating', { vertical: true, precision: 'exact', value: 0.8 });

        expect($rating.igRating('valueHover')).toBe(0.8);
        expect(rating($rating).hovered()).toEqual([0, 0.8]);
    });

    it('sets the value and the hover value independently', () => {
        const $rating = mount('igRating', { vertical: true, precision: 'exact', value: 0.8 });
        const r = rating($rating);

        $rating.igRating('valueHover', 0.5);
        expect($rating.igRating('valueHover')).toBe(0.5);
        expect($rating.igRating('value')).toBe(0.8);

        $rating.igRating('value', 0.3);
        expect($rating.igRating('value')).toBe(0.3);
        expect($rating.igRating('valueHover')).toBe(0.5);

        expect(r.selected()).toEqual([0, 0.3]);
        expect(r.hovered()).toEqual([0, 0.5]);
    });

    it('keeps both values when the precision changes, and values set in code after it', () => {
        const $rating = mount('igRating', { vertical: true, precision: 'exact', value: 0.3, valueHover: 0.5 });

        $rating.igRating('option', 'precision', 'whole');

        expect($rating.igRating('option', 'precision')).toBe('whole');
        expect($rating.igRating('value')).toBe(0.3);
        expect($rating.igRating('valueHover')).toBe(0.5);

        $rating.igRating('valueHover', 0.3);
        expect($rating.igRating('valueHover')).toBe(0.3);
    });

    it('rounds what the user picks next to a changed precision', async () => {
        const $rating = mount('igRating', { precision: 'exact', valueHover: 0.4 });
        $rating.igRating('option', 'precision', 'whole');
        $rating.igRating('focus');

        // A quarter of a vote (0.45) with exact precision; a whole vote now.
        await press('{ArrowRight}');

        expect($rating.igRating('valueHover')).toBe(0.6);
    });

    it('counts the value and the hover value in votes when valueAsPercent is false', () => {
        const $rating = mount('igRating', { valueAsPercent: false, value: 2.5, valueHover: 3 });
        const r = rating($rating);

        expect($rating.igRating('value')).toBe(2.5);
        expect($rating.igRating('valueHover')).toBe(3);
        expect(r.selected()).toEqual([0, 0.5]);
        expect(r.hovered()).toEqual([0, 0.6]);
    });
});

// inputName ties the rating to a form field (the MVC wrappers use it): the rating starts from the
// field's value, which the browser restores on Back, and writes its value into the field.
describe('igRating inputName', () => {
    it('takes its value from the input of that name, over the value option', () => {
        $('<input type="hidden" name="score" value="0.3">').appendTo(fixture());

        const $rating = mount('igRating', { inputName: 'score', value: 0.5 });

        expect($rating.igRating('option', 'inputName')).toBe('score');
        expect($rating.igRating('value')).toBe(0.3);
        expect(rating($rating).selected()).toEqual([0, 0.3]);
    });

    it('takes its value from the input with that id when no input has the name', () => {
        $('<input type="hidden" id="score" value="0.3">').appendTo(fixture());

        const $rating = mount('igRating', { inputName: 'score', value: 0.5 });

        expect($rating.igRating('value')).toBe(0.3);
    });

    it('keeps the value option when there is no such input, and adds a hidden input with the value', () => {
        $('<input type="hidden" id="other" value="0.3">').appendTo(fixture());

        const $rating = mount('igRating', { inputName: 'score', value: 0.5 });

        expect($rating.igRating('value')).toBe(0.5);
        const $input = $('input[name="score"]');
        expect($input).toHaveLength(1);
        expect($input.attr('type')).toBe('hidden');
        expect($input.val()).toBe('0.5');
    });

    it('writes a new value into the input', () => {
        const $input = $('<input type="hidden" name="score" value="0.3">').appendTo(fixture());
        const $rating = mount('igRating', { inputName: 'score' });

        $rating.igRating('value', 0.8);

        expect($input.val()).toBe('0.8');
    });
});
