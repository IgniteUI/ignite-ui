// $.ig.calcSummaries: the summaries igGrid shows (min, max, sum, avg, count), by name or by a
// summary function of the application's.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';

const $ = await loadIgnite({ modules: ['infragistics.util.jquery'], theme: false });

const data = [114601, 82742, 63895, 27186, 63198, 73758];

describe('$.ig.calcSummaries by name', () => {
    it.each([
        ['min', 27186],
        ['max', 114601],
        ['sum', 425380],
        ['count', 6],
    ])('calculates the %s of numbers', (name, value) => {
        expect($.ig.calcSummaries(name, data, null, 'number')).toBe(value);
    });

    it('calculates the average of numbers', () => {
        expect($.ig.calcSummaries('avg', data, null, 'number')).toBe(425380 / 6);
    });

    it('calculates the sum and the average without a data type', () => {
        expect($.ig.calcSummaries('sum', data)).toBe(425380);
        expect($.ig.calcSummaries('avg', data)).toBe(425380 / 6);
    });

    it('takes the name in any case', () => {
        expect($.ig.calcSummaries('MAX', data, null, 'number')).toBe(114601);
    });

    it.each(['min', 'max', 'sum', 'avg', 'count'])('gives 0 as the %s of no numbers', (name) => {
        expect($.ig.calcSummaries(name, [], null, 'number')).toBe(0);
    });

    it.each(['min', 'max'])('gives null as the %s of no dates', (name) => {
        expect($.ig.calcSummaries(name, [], null, 'date')).toBeNull();
    });
});

describe('$.ig.calcSummaries with a summary function', () => {
    const { summaries } = $.ig.util;

    it.each([
        ['customMin', summaries.min, 27186],
        ['customMax', summaries.max, 114601],
        ['customSum', summaries.sum, 425380],
        ['custom', summaries.count, 6],
    ])('calls the function of a summary named %s', (name, summary, value) => {
        expect($.ig.calcSummaries(name, data, summary, 'number')).toBe(value);
    });

    it('calls the function for the average', () => {
        expect($.ig.calcSummaries('customAvg', data, summaries.avg, 'number')).toBe(425380 / 6);
    });

    it('passes the data, the data type and the full data to the function', () => {
        const records = [{ value: 1 }];
        let args;

        $.ig.calcSummaries('custom', [1], (...received) => {
            args = received;
        }, 'number', records);

        expect(args).toEqual([[1], 'number', records]);
    });

    it.each([
        ['customMin', summaries.min, 'number', 0],
        ['customMin', summaries.min, 'date', null],
        ['customMax', summaries.max, 'number', 0],
        ['customMax', summaries.max, 'date', null],
        ['customSum', summaries.sum, undefined, 0],
        ['customAvg', summaries.avg, 'number', 0],
        ['custom', summaries.count, undefined, 0],
    ])('gives what the function gives for no data (%s, %s data)', (name, summary, dataType, value) => {
        expect($.ig.calcSummaries(name, [], summary, dataType)).toBe(value);
    });

    it('calls the function of the page that a string names', () => {
        window.utilSpecCount = () => 1;
        try {
            expect($.ig.calcSummaries('custom', [], 'utilSpecCount')).toBe(1);
        } finally {
            delete window.utilSpecCount;
        }
    });

    it('gives null for a custom summary without a function', () => {
        expect($.ig.calcSummaries('custom', [])).toBeNull();
    });

    // The old page expected null here; it compared with ==, which undefined passes.
    it('gives nothing for a summary name it does not know, even with a function', () => {
        expect($.ig.calcSummaries('random', [], summaries.count)).toBeUndefined();
    });
});
