// igGrid scrolls its rows with igScroll, on a desktop too: the grid creates one on the element that
// scrolls the rows, igScroll handles the mouse wheel there and scrolls natively, and the grid adds
// nothing for igScroll's own scrollbars. Setting igScroll up must not break changing the columns or a
// grid with fixed row virtualization and no width.
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { dataRows, loadIgnite, waitForEvent } from '#harness';
import { igScrollPosition, parts, productGrid } from './scroll.js';

const $ = await loadIgnite({ modules: ['igGrid'] });

describe('igGrid with igScroll on a desktop', () => {
    // Bug 244154: igScroll was not initialized on the grid.
    it('creates an igScroll on the element that scrolls the rows, which scrolls them with the mouse wheel', async () => {
        const $grid = await productGrid();
        const $scroll = parts($grid).scroll();
        expect($scroll.data('igScroll')).toBeDefined();

        await userEvent.wheel($scroll[0], { delta: { y: 200 } });

        await expect.poll(() => $scroll.scrollTop()).toBeGreaterThan(0);
        expect(igScrollPosition($scroll)).toBe($scroll.scrollTop());
    });

    // Bug 232916: the grid added the element for igScroll's scrollbars on a desktop too. On a touch
    // device it does (touch-scrollbars.spec.js).
    it('adds no element for igScroll\'s scrollbars', async () => {
        const $grid = await productGrid();
        const p = parts($grid);

        expect(p.scrollbarsWrapper()).toHaveLength(0);
        expect(p.scrollbar()).toHaveLength(0);
    });

    // Bug 229037: changing the columns of a grid with igScroll threw.
    it('renders a column added through the columns option and scrolls the new rows with igScroll', async () => {
        const $grid = await productGrid();
        const columns = $grid.igGrid('option', 'columns');
        columns.push({ headerText: 'Color', key: 'Color', dataType: 'string', width: '200px' });

        $grid.igGrid('option', 'columns', columns);

        const headers = $grid.igGrid('container').find('thead tr[data-header-row] th').map((_, th) => $(th).text()).get();
        expect(headers).toEqual(['ProductID', 'Product Name', 'Product Number', 'List Price', 'Standard Cost', 'Color']);
        expect(dataRows($grid).first().children('td')).toHaveLength(6);
        expect(parts($grid).scroll().data('igScroll')).toBeDefined();
    });

    // Bug 229863: a grid with fixed row virtualization and no width threw while it initialized.
    it('renders a grid with fixed row virtualization and no width, and scrolls it with the mouse wheel', async () => {
        const $grid = await productGrid({ rowVirtualization: true, virtualizationMode: 'fixed' });
        const $rows = parts($grid).displayContainer();
        expect($rows.data('igScroll')).toBeDefined();
        expect(dataRows($grid).first().attr('data-id')).toBe('1');

        const rendered = waitForEvent($grid, 'iggridvirtualrecordsrender');
        await userEvent.wheel($rows[0], { delta: { y: 300 } });
        await rendered;

        // igScroll scrolls the wheel's distance in steps, and the grid renders the rows of each.
        await expect.poll(() => Number(dataRows($grid).first().attr('data-id'))).toBeGreaterThan(1);
    });
});
