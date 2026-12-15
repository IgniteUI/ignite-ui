// igRating with the mouse: the votes under the mouse show as hovered, a click picks the value.
import { describe, expect, it } from 'vitest';
import { clickExactly, hoverExactly, loadIgnite, mount, recordEvents, unhover } from '#harness';
import { rating } from './rating.js';

await loadIgnite({ modules: ['igRating'] });

const EVENTS = ['igratinghoverchange', 'igratingvaluechange'];

describe('igRating with the mouse', () => {
    it('shows the votes up to the one under the mouse as hovered, without changing the value', async () => {
        const $rating = mount('igRating');
        const r = rating($rating);
        const fired = recordEvents($rating, EVENTS);
        expect(r.hoverShown()).toBe(false);

        await hoverExactly(r.root(), { position: r.votePoint(3) });

        expect(r.hoverShown()).toBe(true);
        expect(r.hovered()).toEqual([0, 0.6]);
        expect($rating.igRating('valueHover')).toBe(0.6);
        expect($rating.igRating('value')).toBe(0);
        expect(fired.map((e) => [e.type, e.ui])).toEqual([['igratinghoverchange', { value: 0.6, oldValue: 0 }]]);
    });

    it.each([
        { layout: 'in a row', options: {}, vote: 3, value: 0.6, selected: [0, 0.6] },
        { layout: 'in a column', options: { vertical: true }, vote: 2, value: 0.4, selected: [0, 0.4] },
        // Swapped votes count from the right: the second from the left is the fourth.
        { layout: 'swapped, in a row', options: { swapDirection: true }, vote: 2, value: 0.8, selected: [0.2, 1] },
    ])('sets the value to the vote clicked ($layout)', async ({ options, vote, value, selected }) => {
        const $rating = mount('igRating', options);
        const r = rating($rating);
        const fired = recordEvents($rating, ['igratingvaluechange']);

        await clickExactly(r.root(), { position: r.votePoint(vote) });

        expect($rating.igRating('value')).toBe(value);
        expect(r.selected()).toEqual(selected);
        expect(fired.map((e) => e.ui)).toEqual([{ value, oldValue: 0 }]);
    });

    // Off the centre of the vote, along the rating and across it, so that a mix-up of the two shows.
    it.each([
        { precision: 'exact', layout: 'in a row', options: {}, along: 0.75, value: 0.35 },
        { precision: 'exact', layout: 'in a column', options: { vertical: true }, along: 0.75, value: 0.35 },
        { precision: 'half', layout: 'in a row', options: {}, along: 0.25, value: 0.3 },
        { precision: 'half', layout: 'in a row', options: {}, along: 0.75, value: 0.4 },
    ])('picks the value at the point clicked with precision $precision ($layout, $along into the second vote)', async ({ precision, options, along, value }) => {
        const $rating = mount('igRating', { precision, ...options });
        const r = rating($rating);

        await clickExactly(r.root(), { position: r.votePoint(2, { along, across: 0.25 }) });

        expect($rating.igRating('value')).toBeCloseTo(value, 2);
    });

    it('takes the focus when clicked', async () => {
        const $rating = mount('igRating');
        const r = rating($rating);

        await clickExactly(r.root(), { position: r.votePoint(3) });

        // After a click on a page without the focus it takes the focus on a timer.
        await expect.poll(() => $rating.igRating('hasFocus')).toBe(true);
        expect(r.root().hasClass('ui-igrating-active')).toBe(true);
    });

    it('hides the hovered votes when the mouse leaves', async () => {
        const $rating = mount('igRating', { value: 0.2 });
        const r = rating($rating);
        await hoverExactly(r.root(), { position: r.votePoint(4) });
        expect(r.hoverShown()).toBe(true);

        await unhover(r.root());

        expect(r.hoverShown()).toBe(false);
        expect($rating.igRating('value')).toBe(0.2);
    });

    it('keeps showing the hovered votes when the mouse leaves while it has the focus', async () => {
        const $rating = mount('igRating');
        const r = rating($rating);
        await clickExactly(r.root(), { position: r.votePoint(3) });
        await expect.poll(() => $rating.igRating('hasFocus')).toBe(true);

        await unhover(r.root());

        expect(r.hoverShown()).toBe(true);
    });

    it('keeps its value when a valueChange handler cancels the change', async () => {
        const $rating = mount('igRating', { value: 0.2, valueChange: () => false });
        const r = rating($rating);

        await clickExactly(r.root(), { position: r.votePoint(4) });

        expect($rating.igRating('value')).toBe(0.2);
        expect(r.selected()).toEqual([0, 0.2]);
    });
});
