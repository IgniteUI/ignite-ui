// The offset from UTC that $.ig.toLocalISOString writes, which igDataSource's saveChanges and the date
// editors send to the server. The other date specs can only see the zone of the machine they run on
// (UTC in CI), so this one gives the Date another zone's offset.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadIgnite } from '#harness';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

describe('$.ig.toLocalISOString', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    // getTimezoneOffset gives the minutes a zone is behind UTC, so it is negative east of Greenwich.
    // #2341: the zones a fraction of an hour behind UTC got an offset one hour off (-04:30 for -03:30).
    it.each([
        ['Newfoundland', 210, '-03:30'],
        ['the Marquesas Islands', 570, '-09:30'],
        ['New York', 300, '-05:00'],
        ['UTC', 0, '+00:00'],
        ['Sofia', -120, '+02:00'],
        ['India', -330, '+05:30'],
        ['Lord Howe Island', -630, '+10:30'],
    ])('writes the offset of %s', (_, minutesBehindUtc, offset) => {
        vi.spyOn(Date.prototype, 'getTimezoneOffset').mockReturnValue(minutesBehindUtc);

        expect($.ig.toLocalISOString(new Date(2021, 5, 15, 12, 30, 45))).toMatch(/^2021-06-15T12:30:45/);
        expect($.ig.toLocalISOString(new Date(2021, 5, 15, 12, 30, 45)).slice(-6)).toBe(offset);
    });
});
