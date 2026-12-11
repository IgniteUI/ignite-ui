// igRating: what it renders, in which direction it fills its votes, and what destroy leaves behind.
import { describe, expect, it } from 'vitest';
import { fixture, loadIgnite, mount, track, uniqueId } from '#harness';
import { rating } from './rating.js';

const $ = await loadIgnite({ modules: ['igRating'] });

/** Where each vote starts, relative to the first, along the rating and across it. */
function voteOffsets(r, vertical) {
    const boxes = r.votes().get().map((vote) => vote.getBoundingClientRect());
    const [along, across] = vertical ? ['top', 'left'] : ['left', 'top'];
    return {
        along: boxes.map((box) => Math.round(box[along] - boxes[0][along])),
        across: boxes.map((box) => Math.round(box[across] - boxes[0][across])),
    };
}

describe('igRating rendering', () => {
    it.each([
        { layout: '5 votes in a row', options: {}, count: 5, selected: [0, 0.8] },
        { layout: '5 votes in a column', options: { vertical: true, precision: 'exact' }, count: 5, selected: [0, 0.8] },
        { layout: '6 votes in a row', options: { voteCount: 6, precision: 'half' }, count: 6, selected: [0, 0.8] },
        { layout: '6 votes in a column', options: { vertical: true, voteCount: 6, precision: 'half' }, count: 6, selected: [0, 0.8] },
        { layout: '4 swapped votes in a row', options: { voteCount: 4, swapDirection: true }, count: 4, selected: [0.2, 1] },
        { layout: '4 swapped votes in a column', options: { vertical: true, voteCount: 4, swapDirection: true }, count: 4, selected: [0.2, 1] },
    ])('renders $layout on each of its three layers and selects as much as the value', ({ options, count, selected }) => {
        const $rating = mount('igRating', { value: 0.8, ...options });
        const r = rating($rating);

        expect(r.votes()).toHaveLength(count);
        expect(r.selectedVotes()).toHaveLength(count);
        expect(r.hoverVotes()).toHaveLength(count);

        const size = r.votes()[0].getBoundingClientRect()[options.vertical ? 'height' : 'width'];
        const offsets = voteOffsets(r, options.vertical);
        expect(offsets.along).toEqual(Array.from({ length: count }, (_, i) => Math.round(i * size)));
        expect(offsets.across).toEqual(Array(count).fill(0));

        // Swapped votes fill from the end: the right, or the bottom.
        expect(r.selected()).toEqual(selected);
    });

    it('fills its votes from the right in a right-to-left page, without changing swapDirection', () => {
        const $page = $('<div dir="rtl"></div>').appendTo(fixture());

        const $rating = mount('igRating', { value: 0.4 }, { parent: $page });

        // It lays its votes out left to right itself and swaps the direction of the fill instead.
        expect($rating.css('direction')).toBe('ltr');
        expect($rating.igRating('option', 'swapDirection')).toBe(false);
        expect(rating($rating).selected()).toEqual([0.6, 1]);
    });

    it('adds the theme to the classes of its element', () => {
        const $rating = mount('igRating', { theme: 'redmond' });

        expect($rating.igRating('option', 'theme')).toBe('redmond');
        expect($rating.hasClass('redmond')).toBe(true);
    });
});

describe('igRating destroy', () => {
    it('gives its element back as it was, with nothing of the widget left on it', () => {
        const $rating = $('<div><b>Rate it</b></div>').attr('id', uniqueId('rating')).appendTo(fixture());
        track($rating, 'igRating');
        $rating.igRating({ theme: 'redmond', value: 0.4 });
        const instance = $rating.igRating('instance');
        expect($rating.find('*').length).toBeGreaterThan(10);
        expect($rating.find('b')).toHaveLength(0);
        expect($.ig.util.widgetStack).toContain(instance);

        $rating.igRating('destroy');

        expect($rating.html()).toBe('<b>Rate it</b>');
        expect($rating.attr('style') ?? '').toBe('');
        expect($rating.hasClass('redmond')).toBe(false);
        expect($rating.igRating('instance')).toBeUndefined();
        expect($._data($rating[0], 'events')).toBeUndefined();
        expect($.ig.util.widgetStack).not.toContain(instance);
    });

    it('gives a right-to-left element its direction back', () => {
        const $page = $('<div dir="rtl"></div>').appendTo(fixture());
        const $rating = mount('igRating', {}, { parent: $page });
        expect($rating.css('direction')).toBe('ltr');

        $rating.igRating('destroy');

        expect($rating.css('direction')).toBe('rtl');
    });
});
