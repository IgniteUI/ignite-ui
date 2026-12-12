// $.ig.util.areSetsEqual, which igCombo uses to tell whether a selection changed: whether two arrays hold
// the same values in any order, compared with ===.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';

const $ = await loadIgnite({ modules: ['igCombo'] });

describe('$.ig.util.areSetsEqual', () => {
    it.each([
        { x: [1, 2, 3], y: [3, 2, 1] },
        { x: [1, 2, 3], y: [1, 2, 3] },
        { x: [1, 2, undefined], y: [2, undefined, 1] },
        { x: [1, undefined], y: [1, undefined] },
        { x: [undefined], y: [undefined] },
        { x: [1, 1, null], y: [1, null, 1] },
        { x: [1, null, 1], y: [1, null, 1] },
        { x: [1, null], y: [1, null] },
        { x: [null], y: [null] },
        { x: [], y: [] },
    ])('finds $x and $y equal', ({ x, y }) => {
        expect($.ig.util.areSetsEqual(x, y)).toBe(true);
    });

    it.each([
        { x: [1, 2, 3], y: [1, 2, 3, 4] },
        { x: [1, 2, 3], y: [1, 1, 1] },
        { x: [1, 2, 3], y: [1, undefined, 1] },
        { x: [1, 3, undefined], y: [2, undefined, 1] },
        { x: [1, null, 1], y: [1, null, 2] },
        { x: [null], y: [undefined] },
    ])('finds $x and $y different', ({ x, y }) => {
        expect($.ig.util.areSetsEqual(x, y)).toBe(false);
    });

    it('finds arrays that hold the same object equal, and arrays with equal but different objects not', () => {
        const person = { firstName: 'name' };

        expect($.ig.util.areSetsEqual([1, 2, person], [1, person, 2])).toBe(true);
        expect($.ig.util.areSetsEqual([1, 2, { firstName: 'name' }], [1, { firstName: 'name' }, 2])).toBe(false);
    });

    it('leaves the order of the arrays as it was', () => {
        const x = [3, 1, 2];
        const y = [2, 3, 1];

        expect($.ig.util.areSetsEqual(x, y)).toBe(true);

        expect(x).toEqual([3, 1, 2]);
        expect(y).toEqual([2, 3, 1]);
    });

    it('finds an array equal to itself', () => {
        const x = [1, 2, 3];
        const y = x;

        expect($.ig.util.areSetsEqual(x, y)).toBe(true);
        expect($.ig.util.areSetsEqual(x, x)).toBe(true);
    });

    it.each([
        { args: [], name: 'no arrays' },
        { args: [[]], name: 'one array' },
        { args: [undefined], name: 'undefined alone' },
        { args: [undefined, []], name: 'undefined and an array' },
        { args: [undefined, null], name: 'undefined and null' },
        { args: [null, undefined], name: 'null and undefined' },
        { args: [null], name: 'null alone' },
        { args: [null, null], name: 'null and null' },
    ])('finds $name not equal', ({ args }) => {
        expect($.ig.util.areSetsEqual(...args)).toBe(false);
    });
});
