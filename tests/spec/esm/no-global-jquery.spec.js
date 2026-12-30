// The ES module build (build/esm.mjs) on a page that never has a global jQuery: jQuery 4 is imported
// as an ES module, and the product and the jQuery UI it carries import it too.
//
// Runs on the `4-esm` line only (`JQUERY=4-esm npm test`, after `npm run build`), because it reads
// dist/. The helpers of the harness that use `window.jQuery` (createGrid, mount, waitForEvent,
// trigger) are not used here.
import { afterEach, describe, expect, inject, it, onTestFinished } from 'vitest';
import { click, dragAndDrop, fixture, loadIgnite, uniqueId } from '#harness';
import { productColumns, products } from '../../data/northwind.js';

const ESM = '/dist/RELEASE/en/esm/';
const esmLine = inject('jquery') === '4-esm';

// The browser's own import(); see nativeImport in the harness.
const load = new Function('url', 'return import(url)');

const $ = esmLine ? await loadIgnite({ modules: ['igGrid'], global: false }) : null;

const widgets = [];

/** Creates `<tag>` in the fixture and a widget on it. The widget is destroyed after the test. */
function create(tag, widget, options, css = {}) {
    const $element = $(`<${tag}></${tag}>`).css(css).appendTo(fixture());
    widgets.push([$element, widget]);
    $element[widget](options);
    return $element;
}

function createGrid(options) {
    const $grid = $('<table></table>').attr('id', uniqueId('grid')).appendTo(fixture());
    widgets.push([$grid, 'igGrid']);
    const rendered = new Promise((resolve) => $grid.one('iggridrendered', resolve));
    $grid.igGrid(options);
    return rendered.then(() => $grid);
}

const firstColumn = ($grid) => $grid.children('tbody').children('tr')
    .map((_, row) => row.cells[0].textContent.trim()).get();

describe.runIf(esmLine)('ES module build without a global jQuery', () => {
    afterEach(() => {
        while (widgets.length) {
            const [$element, widget] = widgets.pop();
            $element[widget]('destroy');
        }
        // Whatever a test did, nothing may have put jQuery in a global.
        expect(window.jQuery).toBeUndefined();
        expect(window.$).toBeUndefined();
    });

    it('hangs the product on the imported jQuery', () => {
        expect($.fn.jquery).toMatch(/^4\./);
        expect(window.igRoot).toBe($);
        expect(window.$ig).toBe($.ig);
        expect($.fn.igGrid).toBeTypeOf('function');
    });

    it('brings jQuery UI as ES modules', () => {
        expect($.ui.version).toMatch(/^1\.14\./);
        expect($.ui.keyCode.ENTER).toBe(13);
        expect($.Widget).toBeTypeOf('function');
        expect($.ui.mouse).toBeTypeOf('function');
        for (const plugin of ['draggable', 'droppable', 'resizable', 'sortable', 'datepicker', 'dialog', 'tabs']) {
            expect($.fn[plugin], plugin).toBeTypeOf('function');
        }
    });

    it('imports every combined file', async () => {
        const combined = {
            'infragistics.core.js': () => $.ig.DataSource,
            'infragistics.lob.js': () => $.fn.igTreeGrid,
            'infragistics.dv.js': () => $.fn.igDataChart,
            'infragistics.excel-bundled.js': () => $.ig.excel.Workbook,
            'infragistics.spreadsheet-bundled.js': () => $.fn.igSpreadsheet,
            'infragistics.scheduler-bundled.js': () => $.fn.igScheduler,
        };
        for (const [file, defines] of Object.entries(combined)) {
            const module = await load(ESM + file);
            expect(module.default, file).toBe($);
            expect(defines(), file).toBeTypeOf('function');
        }
    });

    it('has no ES modules of the Knockout extensions', async () => {
        // Knockout takes jQuery from a global only, so they stay classic scripts (NO_ES_MODULE in
        // build/esm.mjs).
        const extensions = ['datasource.knockoutjs', 'ui.combo.knockout-extensions', 'ui.datachart.knockout-extensions',
            'ui.editors.knockout-extensions', 'ui.grid.knockout-extensions', 'ui.tree.knockout-extensions'];
        for (const name of extensions) {
            const file = `extensions/infragistics.${name}.js`;
            expect((await fetch(`/dist/RELEASE/en/js/${file}`)).status, `classic ${file}`).toBe(200);
            expect((await fetch(ESM + file)).status, `ES module ${file}`).toBe(404);
        }
    });

    it('renders a grid, and sorts and pages it', async () => {
        const $grid = await createGrid({
            columns: productColumns(), autoGenerateColumns: false, primaryKey: 'ID', dataSource: products(),
            features: [
                { name: 'Paging', pageSize: 10 }, { name: 'Sorting' }, { name: 'Filtering' },
                { name: 'Selection' }, { name: 'Resizing' }, { name: 'ColumnMoving' }, { name: 'Updating' },
            ],
        });
        expect(firstColumn($grid)).toEqual(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']);

        $grid.igGridSorting('sortColumn', 'ID', 'descending');
        expect(firstColumn($grid)[0]).toBe('25');

        await click($grid.closest('.ui-iggrid').find('.ui-iggrid-nextpage'));
        expect(firstColumn($grid)[0]).toBe('15');
    });

    it('opens the jQuery UI date picker of a date picker editor', async () => {
        const $picker = create('input', 'igDatePicker', { value: new Date(2026, 0, 15), dropDownAnimationDuration: 0 });

        $picker.igDatePicker('showDropDown');

        await expect.poll(() => $('#ui-datepicker-div').is(':visible')).toBe(true);
        expect($('#ui-datepicker-div .ui-datepicker-year').text()).toBe('2026');
        $picker.igDatePicker('hideDropDown');
    });

    it('drags with the jQuery UI mouse interactions', async () => {
        const box = { position: 'absolute', left: 20, top: 20, width: 60, height: 60 };
        const $dragged = $('<div></div>').css(box).appendTo(fixture()).draggable();
        const $target = $('<div></div>').css({ ...box, left: 300 }).appendTo(fixture());
        let dropped = 0;
        $target.droppable({ drop: () => dropped++ });

        await dragAndDrop($dragged, $target);

        expect(dropped).toBe(1);
        expect($dragged.position().left).toBeGreaterThan(200);
    });

    it('renders a data chart', async () => {
        await load(`${ESM}infragistics.dv.js`);
        // Not an ES module matter: every data visualization widget calls $.type, which jQuery 4
        // removed, so the charts fail on jQuery 4 with the classic scripts as well. Until that is
        // fixed, jQuery 3's $.type stands in, to see the modules themselves work.
        expect($.type).toBeUndefined();
        $.type = (value) => (value == null ? String(value)
            : Object.prototype.toString.call(value).slice(8, -1).toLowerCase());
        onTestFinished(() => {
            delete $.type;
        });
        const $chart = create('div', 'igDataChart', {
            width: '400px', height: '300px',
            dataSource: [{ label: 'a', value: 1 }, { label: 'b', value: 3 }, { label: 'c', value: 2 }],
            axes: [{ name: 'x', type: 'categoryX', label: 'label' }, { name: 'y', type: 'numericY' }],
            series: [{ name: 'values', type: 'column', xAxis: 'x', yAxis: 'y', valueMemberPath: 'value' }],
        });

        expect($chart.find('canvas').length).toBeGreaterThan(0);
        expect($chart.igDataChart('option', 'series')[0].name).toBe('values');
    });
});
