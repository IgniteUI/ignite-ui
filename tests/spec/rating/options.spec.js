// igRating: changing options after it has rendered.
import { describe, expect, it, vi } from 'vitest';
import { clickExactly, loadIgnite, mount, press, recordEvents } from '#harness';
import { rating } from './rating.js';

await loadIgnite({ modules: ['igRating'] });

describe('igRating options after initialization', () => {
    it('sets the value through the value option, and keeps it when it is set again', () => {
        const $rating = mount('igRating', { value: 0.3 });
        const r = rating($rating);

        $rating.igRating('option', 'value', 0.3);
        expect($rating.igRating('value')).toBe(0.3);
        expect(r.selected()).toEqual([0, 0.3]);

        $rating.igRating('option', 'value', 0.5);
        expect($rating.igRating('value')).toBe(0.5);
        expect(r.selected()).toEqual([0, 0.5]);
    });

    it.each([
        ['vertical', true],
        ['swapDirection', true],
        ['focusable', false],
    ])('refuses to change %s', (option, value) => {
        const $rating = mount('igRating');
        const before = $rating.igRating('option', option);

        expect(() => $rating.igRating('option', option, value))
            .toThrow(`Runtime changes are not allowed for the following option: ${option}`);
        expect($rating.igRating('option', option)).toBe(before);
    });

    it('marks its votes disabled, and enabled again', () => {
        const $rating = mount('igRating', { value: 0.6 });
        const r = rating($rating);

        $rating.igRating('option', 'disabled', true);
        expect(r.votes().filter('.ui-igrating-votedisabled.ui-state-disabled')).toHaveLength(5);
        expect(r.selectedVotes().filter('.ui-igrating-votedisabledselected.ui-state-disabled')).toHaveLength(5);

        $rating.igRating('option', 'disabled', false);
        expect(r.root().find('.ui-state-disabled')).toHaveLength(0);
    });

    it('renders its votes disabled when it is created disabled', () => {
        const r = rating(mount('igRating', { disabled: true }));

        expect(r.votes().filter('.ui-igrating-votedisabled.ui-state-disabled')).toHaveLength(5);
        expect(r.selectedVotes().filter('.ui-igrating-votedisabledselected.ui-state-disabled')).toHaveLength(5);
    });

    it('ignores the mouse and the keys while disabled', async () => {
        const $rating = mount('igRating', { value: 0.2 });
        const r = rating($rating);
        const fired = recordEvents($rating, ['igratingvaluechange', 'igratinghoverchange']);
        $rating.igRating('option', 'disabled', true);

        await clickExactly(r.root(), { position: r.votePoint(4) });
        $rating.igRating('focus');
        await press('{End}{Enter}');

        expect($rating.igRating('value')).toBe(0.2);
        expect($rating.igRating('valueHover')).toBe(0.2);
        expect(fired).toHaveLength(0);
    });

    // A new theme can size the votes differently, so the rating renders them again.
    it('switches the theme class and keeps its votes and value', () => {
        const $rating = mount('igRating', { value: 0.4, theme: 'redmond' });
        const r = rating($rating);

        $rating.igRating('option', 'theme', 'gold');

        expect($rating.igRating('option', 'theme')).toBe('gold');
        expect($rating.hasClass('gold')).toBe(true);
        expect($rating.hasClass('redmond')).toBe(false);
        expect(r.votes()).toHaveLength(5);
        expect(r.selectedVotes()).toHaveLength(5);
        expect(r.hoverVotes()).toHaveLength(5);
        expect(r.selected()).toEqual([0, 0.4]);
    });

    // Options whose name contains "value" set the value; a handler set as an option must not.
    it('keeps a handler set as an option, without taking it for a value', async () => {
        const $rating = mount('igRating', { value: 0.2, valueHover: 0.6 });
        const valueChange = vi.fn();

        $rating.igRating('option', 'valueChange', valueChange);

        expect($rating.igRating('option', 'valueChange')).toBe(valueChange);
        expect($rating.igRating('value')).toBe(0.2);
        expect($rating.igRating('valueHover')).toBe(0.6);

        $rating.igRating('focus');
        await press('{Enter}');
        expect(valueChange).toHaveBeenCalledOnce();
        expect(valueChange.mock.calls[0][1]).toEqual({ value: 0.6, oldValue: 0.2 });
    });

    // Validation itself, with igValidator loaded, is checked with igValidator's tests.
    it('keeps the validator options it is given', () => {
        const $rating = mount('igRating');

        $rating.igRating('option', 'validatorOptions', { onblur: true });

        expect($rating.igRating('option', 'validatorOptions')).toEqual({ onblur: true });
    });
});
