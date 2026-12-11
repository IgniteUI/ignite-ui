// igGridSummaries events: opening and closing a drop-down, calculating the summaries, checking a
// summary, OK and Cancel, and hiding and showing the summary rows with a header button.
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, loadIgnite, recordEvents, waitForEvent } from '#harness';
import { productColumns, products } from './data.js';
import { chooseSummaries, dropDown, dropDownButton, headerButton, openDropDown, summaryRows } from './summaries.js';

await loadIgnite({ modules: ['igGridSummaries'] });

/** The products in a 500px high grid with summaries. */
function grid(summaries = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: productColumns(),
        dataSource: products(),
        height: '500px',
        features: [{ name: 'Summaries', dropDownDialogAnimationDuration: 100, ...summaries }],
    });
}

/** The events' types and the `ui` arguments the test names, copied when they fired. */
function record($grid, names, pick) {
    const fired = [];
    $grid.on(names.map((name) => `iggridsummaries${name}`).join(' '), (event, ui) => {
        fired.push({ type: event.type.replace('iggridsummaries', ''), ...pick(ui) });
    });
    return fired;
}

describe('igGridSummaries events', () => {
    it('fires dropDownOpening and dropDownOpened, then dropDownClosing and dropDownClosed, with the column\'s key', async () => {
        const $grid = await grid();
        const fired = record($grid, ['dropdownopening', 'dropdownopened', 'dropdownclosing', 'dropdownclosed'], ({ columnKey }) => ({ columnKey }));

        await openDropDown($grid, 'Name');

        expect(fired).toEqual([{ type: 'dropdownopening', columnKey: 'Name' }, { type: 'dropdownopened', columnKey: 'Name' }]);

        // The button opens and closes the drop-down.
        const closed = waitForEvent($grid, 'iggridsummariesdropdownclosed');
        await clickExactly(dropDownButton($grid, 'Name'));
        await closed;

        expect(fired.slice(2)).toEqual([{ type: 'dropdownclosing', columnKey: 'Name' }, { type: 'dropdownclosed', columnKey: 'Name' }]);
        expect(dropDown($grid, 'Name').is(':visible')).toBe(false);
    });

    it('fires summariesCalculating and summariesCalculated with the records when it calculates the summaries', async () => {
        const fired = [];
        const $grid = await grid({
            summariesCalculating: () => { fired.push({ type: 'summariescalculating' }); },
            summariesCalculated: (_, ui) => { fired.push({ type: 'summariescalculated', records: ui.data.length }); },
        });

        // Rendering calculates them, maybe more than once.
        expect(fired.at(-2)).toEqual({ type: 'summariescalculating' });
        expect(fired.at(-1)).toEqual({ type: 'summariescalculated', records: 5 });

        await chooseSummaries($grid, 'ProductID', { min: false });
        fired.length = 0;
        // Checking a summary again calculates it.
        await chooseSummaries($grid, 'ProductID', { min: true });

        expect(fired).toEqual([{ type: 'summariescalculating' }, { type: 'summariescalculated', records: 5 }]);
    });

    it('fires summariesMethodSelectionChanged with the column, the summary and its new state when a summary is checked or unchecked', async () => {
        const $grid = await grid();
        const fired = record($grid, ['summariesmethodselectionchanged'], ({ columnKey, isSelected, methodName }) => ({ columnKey, isSelected, methodName }));

        await chooseSummaries($grid, 'Name', { count: false });

        expect(fired).toEqual([{ type: 'summariesmethodselectionchanged', columnKey: 'Name', isSelected: false, methodName: 'count' }]);

        await chooseSummaries($grid, 'Name', { count: true });

        expect(fired.slice(1)).toEqual([{ type: 'summariesmethodselectionchanged', columnKey: 'Name', isSelected: true, methodName: 'count' }]);
    });

    it('fires dropDownOKClicked with the state of every summary of the column, and dropDownCancelClicked', async () => {
        const $grid = await grid();
        const fired = record($grid, ['dropdownokclicked', 'dropdowncancelclicked'], ({ columnKey, eventData }) => ({
            columnKey, ...(eventData && { eventData: eventData.map(({ type, active }) => ({ type, active })) }),
        }));

        await chooseSummaries($grid, 'ReorderPoint', { count: false, min: false, max: false });

        expect(fired).toEqual([{
            type: 'dropdownokclicked',
            columnKey: 'ReorderPoint',
            eventData: [
                { type: 'count', active: false }, { type: 'min', active: false }, { type: 'max', active: false },
                { type: 'sum', active: true }, { type: 'avg', active: true },
            ],
        }]);

        await chooseSummaries($grid, 'ReorderPoint', { count: true, min: true, max: true });

        expect(fired[1].eventData.map(({ active }) => active)).toEqual([true, true, true, true, true]);

        await chooseSummaries($grid, 'ReorderPoint', { count: false }, { cancel: true });

        expect(fired.slice(2)).toEqual([{ type: 'dropdowncancelclicked', columnKey: 'ReorderPoint' }]);
    });

    it('fires summariesToggling and summariesToggled when a header button hides or shows the summary rows', async () => {
        const $grid = await grid();
        const fired = recordEvents($grid, ['iggridsummariessummariestoggling', 'iggridsummariessummariestoggled']);

        await clickExactly(headerButton($grid, 'ProductID'));

        expect(summaryRows($grid)).toHaveLength(0);
        expect(fired.map(({ type, ui }) => [type, ui.isToShow, ui.isShown])).toEqual([
            ['iggridsummariessummariestoggling', false, undefined],
            ['iggridsummariessummariestoggled', undefined, false],
        ]);

        await clickExactly(headerButton($grid, 'ProductID'));

        expect(summaryRows($grid)).toHaveLength(5);
        expect(fired.slice(2).map(({ type, ui }) => [type, ui.isToShow, ui.isShown])).toEqual([
            ['iggridsummariessummariestoggling', true, undefined],
            ['iggridsummariessummariestoggled', undefined, true],
        ]);
    });
});
