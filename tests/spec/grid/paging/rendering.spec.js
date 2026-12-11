// igGridPaging: what the pager looks like after the grid renders.
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, hover, loadIgnite } from '#harness';
import { productColumns, products } from '../../../data/northwind.js';
import { pager } from './pager.js';

await loadIgnite({ modules: ['igGridPaging'] });

/** 25 products, 10 to a page: three pages. */
function pagedGrid(paging = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: productColumns(),
        dataSource: products(),
        height: '400px',
        features: [{ name: 'Paging', pageSize: 10, ...paging }],
    });
}

describe('igGridPaging rendering', () => {
    it('renders a pager footer styled as a jQuery UI widget header', async () => {
        const p = pager(await pagedGrid());

        expect(p.root()).toHaveLength(1);
        for (const name of ['ui-widget', 'ui-iggrid-pager', 'ui-helper-clearfix', 'ui-corner-bottom', 'ui-widget-header']) {
            expect(p.root().hasClass(name), name).toBe(true);
        }
    });

    it('renders the first page of rows', async () => {
        const $grid = await pagedGrid();

        expect(dataRows($grid)).toHaveLength(10);
        expect(dataRows($grid).first().children().first().text()).toBe('1');
        expect(dataRows($grid).last().children().first().text()).toBe('10');
    });

    it('renders a link per page and marks the current one active', async () => {
        const p = pager(await pagedGrid());

        expect(p.pages().map((_, li) => li.textContent.trim()).get()).toEqual(['1', '2', '3']);
        const [first, second] = p.pages().get();
        expect(first).toHaveClass('ui-iggrid-pagecurrent', 'ui-state-active');
        expect(second).toHaveClass('ui-iggrid-page', 'ui-state-default');
        expect(second).not.toHaveClass('ui-state-active');
    });

    it('renders no more page links than visiblePageCount', async () => {
        const p = pager(await pagedGrid({ pageSize: 5, visiblePageCount: 3 }));

        expect(p.pages()).toHaveLength(3);
    });

    it('labels the range of records shown and the total', async () => {
        const p = pager(await pagedGrid());

        expect(p.label().text()).toBe('1 - 10 of 25 records');
    });

    it('formats the records label with locale.pagerRecordsLabelTemplate', async () => {
        const p = pager(await pagedGrid({
            locale: { pagerRecordsLabelTemplate: 'Showing ${startRecord} - ${endRecord} - ${recordCount} records' },
        }));

        expect(p.label().text()).toBe('Showing 1 - 10 - 25 records');
    });

    it('disables first and previous on the first page and keeps next and last enabled', async () => {
        const p = pager(await pagedGrid());

        expect(p.button('first').find('span')[0]).toHaveClass('ui-iggrid-firstpageimgdisabled', 'ui-state-disabled');
        expect(p.button('prev').find('span')[0]).toHaveClass('ui-iggrid-prevpageimgdisabled', 'ui-state-disabled');
        expect(p.button('next').find('a span')[0]).toHaveClass('ui-iggrid-nextpageimg');
        expect(p.button('next').find('.ui-state-disabled')).toHaveLength(0);
        expect(p.button('last').find('.ui-state-disabled')).toHaveLength(0);
        for (const name of ['first', 'prev', 'next', 'last']) {
            expect(p.button(name)[0], name).toBeVisible();
        }
    });

    it('gives the pager parts their tooltips', async () => {
        const p = pager(await pagedGrid());

        expect(p.pageSizeAbove().attr('title')).toBe('Choose number of records per page');
        expect(p.label().attr('title')).toBe('Current records range');
        expect(p.page(1).attr('title')).toBe('Page 1');
        expect(p.page(2).attr('title')).toBe('Page 2');
        expect(p.button('first').attr('title')).toBe('First page');
        expect(p.button('prev').attr('title')).toBe('Previous page');
        expect(p.button('next').attr('title')).toBe('Next page');
        expect(p.button('last').attr('title')).toBe('Last page');
    });

    it('highlights a page link while the pointer is over it', async () => {
        const p = pager(await pagedGrid());

        await hover(p.page(2));

        expect(p.page(2)[0]).toHaveClass('ui-state-hover');
    });

    it('fires pagerRendering and then pagerRendered when it renders', async () => {
        const fired = [];
        await pagedGrid({
            pagerRendering: () => {
                fired.push('pagerRendering');
            },
            pagerRendered: () => {
                fired.push('pagerRendered');
            },
        });

        expect(fired).toEqual(['pagerRendering', 'pagerRendered']);
    });

    // Bug 188752: cancelling pagerRendering and then changing the page size threw a null reference.
    it('keeps paging when pagerRendering is cancelled', async () => {
        const $grid = await pagedGrid({
            pageSize: 5,
            pagerRendering: () => false,
        });

        expect(pager($grid).root().children()).toHaveLength(0);
        expect(() => $grid.igGridPaging('option', 'pageSize', 15)).not.toThrow();
        expect(dataRows($grid)).toHaveLength(15);
    });
});
