// $.ig.DataSource local filtering by the date conditions relative to today: today, yesterday, and
// this, last and next month and year. The product reads today from `new Date()`, so the spec fakes
// `Date` (nothing else) and sets today for each test: the expected records then do not depend on the
// day or the time zone the spec runs in. Three days cover the product's special cases: one in the
// middle of a year, New Year's Day (yesterday, last month and last year are in the previous year) and
// one in December (next month is in the next year). The old page used the day it ran on.
import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { loadIgnite } from '#harness';
import { values } from '../datasource.js';

// Before the product loads, as in ../../scheduler/scheduler.js: infragistics.util.js adds to
// Date.prototype when it runs.
vi.useFakeTimers({ toFake: ['Date'] });
afterAll(() => {
    vi.useRealTimers();
});

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** Records named after where they are from today, in this order. */
const OFFSETS = {
    'two years ago': { years: -2 },
    'a year ago': { years: -1 },
    'a month ago': { months: -1 },
    'yesterday': { days: -1 },
    'today': {},
    'tomorrow': { days: 1 },
    'in a month': { months: 1 },
    'in a year': { years: 1 },
    'in two years': { years: 2 },
};

/** A data source of the OFFSETS records, each dated from `today` at noon, with local filtering. */
function datedRecords(today) {
    const at = ({ years = 0, months = 0, days = 0 }) =>
        new Date(today.getFullYear() + years, today.getMonth() + months, today.getDate() + days, 12);
    return new $.ig.DataSource({
        filtering: { type: 'local' },
        dataSource: Object.entries(OFFSETS).map(([name, offset]) => ({ name, date: at(offset) })),
        schema: { fields: [{ name: 'name', type: 'string' }, { name: 'date', type: 'date' }] },
    }).dataBind();
}

describe.each([
    ['17 June 2026', new Date(2026, 5, 17, 10, 30), {
        today: ['today'],
        yesterday: ['yesterday'],
        thisMonth: ['yesterday', 'today', 'tomorrow'],
        lastMonth: ['a month ago'],
        nextMonth: ['in a month'],
        thisYear: ['a month ago', 'yesterday', 'today', 'tomorrow', 'in a month'],
        lastYear: ['a year ago'],
        nextYear: ['in a year'],
    }],
    ['1 January 2027', new Date(2027, 0, 1, 10, 30), {
        today: ['today'],
        yesterday: ['yesterday'],
        thisMonth: ['today', 'tomorrow'],
        lastMonth: ['a month ago', 'yesterday'],
        nextMonth: ['in a month'],
        thisYear: ['today', 'tomorrow', 'in a month'],
        lastYear: ['a year ago', 'a month ago', 'yesterday'],
        nextYear: ['in a year'],
    }],
    ['15 December 2026', new Date(2026, 11, 15, 10, 30), {
        today: ['today'],
        yesterday: ['yesterday'],
        thisMonth: ['yesterday', 'today', 'tomorrow'],
        lastMonth: ['a month ago'],
        nextMonth: ['in a month'],
        thisYear: ['a month ago', 'yesterday', 'today', 'tomorrow'],
        lastYear: ['a year ago'],
        nextYear: ['in a month', 'in a year'],
    }],
])('$.ig.DataSource date conditions relative to today, on %s', (_, today, expected) => {
    beforeEach(() => {
        vi.setSystemTime(today);
    });

    it.each(Object.entries(expected))('%s keeps the records dated %j', (cond, names) => {
        const dataSource = datedRecords(today);

        dataSource.filter([{ fieldName: 'date', expr: '', cond }]);

        expect(values(dataSource, 'name')).toEqual(names);
    });
});
