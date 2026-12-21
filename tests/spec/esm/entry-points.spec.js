// The entry points of the controls (build/esm.mjs) and the short paths the package gives them:
// `@infragistics/ignite-ui-full/grid`, `@infragistics/ignite-ui-full/ja/grid`. And the one jQuery UI
// of the package, at `@infragistics/ignite-ui-full/jquery-ui`.
// Runs on the `4-esm` line only, after `npm run build`; see no-global-jquery.spec.js.
//
// A browser does not read package.json, so the short paths are mapped with an import map made from
// the "exports" of the built package, as a page without a bundler would do it. Every entry point
// is imported in a frame of its own: it must bring everything its control needs.
import { describe, expect, inject, it } from 'vitest';
import { fixture } from '#harness';

const esmLine = inject('jquery') === '4-esm';
const JQUERY = '/node_modules/jquery-4/dist-module/jquery.module.js';
const PACKAGE = '/dist/RELEASE/';

const manifest = esmLine ? await (await fetch(`${PACKAGE}package.json`)).json() : { exports: {} };
// The paths of "exports" that lead to an entry point are the short ones; the others keep the old paths.
const shortPaths = Object.entries(manifest.exports).filter(([, target]) => target.includes('/esm/controls/'));
const imports = { jquery: JQUERY };
for (const [path, target] of shortPaths) {
    imports[manifest.name + path.slice(1)] = PACKAGE + target.slice(2);
}
const controls = shortPaths.map(([path]) => path.slice(2)).filter((path) => !path.includes('/'));
// jQuery UI, which the package has once: all of it, and its modules below that path. An import map
// cannot add the `.js` as "exports" does, so the frames import the modules with it.
const JQUERY_UI = 'esm/vendor/jquery-ui/';
if (esmLine) {
    imports[`${manifest.name}/jquery-ui`] = `${PACKAGE}${JQUERY_UI}jquery-ui.js`;
    imports[`${manifest.name}/jquery-ui/`] = PACKAGE + JQUERY_UI;
}

// What an entry point defines when it is not a jQuery plugin named after it: a member of $.ig, or
// plugins with other names.
const DEFINES = {
    'advanced-templating': { namespace: 'tmpl' },
    'data-source': { namespace: 'DataSource' },
    'editors': { plugin: 'igTextEditor' },
    'excel': { namespace: 'excel' },
    'grid-excel-exporter': { namespace: 'GridExcelExporter' },
    'olap-flat-data-source': { namespace: 'OlapFlatDataSource' },
    'olap-xmla-data-source': { namespace: 'OlapXmlaDataSource' },
    'overview-plus-detail-pane': { namespace: 'XamOverviewPlusDetailPane' },
    'pivot-shared': { namespace: 'Pivot' },
    // The loader's igShapeDataSource is the shape file reader. $.ig.ShapeDataSource itself is in
    // infragistics.dvcommonwidget.js, which the loader, and so this entry point, leaves to the
    // chart and the map.
    'shape-data-source': { namespace: 'ShapefileConverter' },
    'shared': { namespace: 'util' },
    'templating': { namespace: 'tmpl' },
    'util': { namespace: 'util' },
    'visual-data': { namespace: 'util' },
    'widget': { namespace: 'util' },
};

/**
 * Runs the text of a module in a new frame that has the import map and nothing else, and returns
 * what the module passes to `report`.
 */
function inFrame(body) {
    const frame = document.createElement('iframe');
    frame.style.cssText = 'width: 800px; height: 600px; border: 0';
    fixture().appendChild(frame);
    const reported = new Promise((resolve, reject) => {
        const listener = ({ source, data }) => {
            if (source === frame.contentWindow) {
                window.removeEventListener('message', listener);
                if (data.error) {
                    reject(new Error(data.error));
                } else {
                    resolve(data.result);
                }
            }
        };
        window.addEventListener('message', listener);
    });
    frame.srcdoc = `<!doctype html>
        <script type="importmap">${JSON.stringify({ imports })}</script>
        <script type="module">
            const report = (result) => parent.postMessage({ result }, "*");
            const fail = (error) => parent.postMessage({ error: String((error && error.stack) || error) }, "*");
            addEventListener("error", (event) => fail(event.error || event.message));
            addEventListener("unhandledrejection", (event) => fail(event.reason));
            try {
                ${body}
            } catch (error) {
                fail(error);
            }
        </script>`;
    return reported.finally(() => frame.remove());
}

const specifier = (path) => JSON.stringify(`${manifest.name}/${path}`);

describe.runIf(esmLine)('ES module build, entry points of the controls', () => {
    it('has a short path for every entry point, in English and in Japanese', () => {
        expect(controls.length).toBeGreaterThan(50);
        expect(controls).toEqual(expect.arrayContaining(['grid', 'tree-grid', 'combo', 'data-chart', 'spreadsheet']));
        for (const control of controls) {
            expect(manifest.exports[`./${control}`], control).toBe(`./en/esm/controls/${control}.js`);
            expect(manifest.exports[`./en/${control}`], control).toBe(`./en/esm/controls/${control}.js`);
            expect(manifest.exports[`./ja/${control}`], control).toBe(`./ja/esm/controls/${control}.js`);
        }
        expect(shortPaths.length).toBe(controls.length * 3);
    });

    it('keeps the folders of the classic scripts resolving', () => {
        // webpack asks for a folder when a page uses require.context(), or an import() whose path is
        // a template literal. Without a path of its own, a folder would be taken for a script.
        const folders = ['extensions', 'i18n', 'modules', 'modules/encoding', 'modules/i18n', 'modules/i18n/regional'];
        for (const scripts of ['en/js', 'ja/js', 'debug/js']) {
            for (const folder of folders) {
                expect(manifest.exports[`./${scripts}/${folder}`], `${scripts}/${folder}`).toBe(`./${scripts}/${folder}`);
            }
        }
    });

    it('has jQuery UI once for the package, with paths of its own', async () => {
        expect(manifest.exports['./jquery-ui']).toBe(`./${JQUERY_UI}jquery-ui.js`);
        // A module with its `.js` and without it, and the folders webpack asks for.
        expect(manifest.exports['./jquery-ui/*.js']).toBe(`./${JQUERY_UI}*.js`);
        expect(manifest.exports['./jquery-ui/*']).toBe(`./${JQUERY_UI}*.js`);
        for (const folder of ['effects', 'i18n', 'widgets']) {
            expect(manifest.exports[`./jquery-ui/${folder}`], folder).toBe(`./${JQUERY_UI}${folder}`);
        }

        expect((await fetch(`${PACKAGE}${JQUERY_UI}widgets/droppable.js`)).status).toBe(200);
        expect((await (await fetch(`${PACKAGE}esm/package.json`)).json()).type).toBe('module');
        // No language has a copy of its own, which an application could import in place of the
        // one the other language uses.
        for (const language of ['en', 'ja']) {
            const copy = `${PACKAGE}${language}/esm/vendor/jquery-ui/jquery-ui.js`;
            expect((await fetch(copy)).status, language).toBe(404);
        }
    });

    it('gives an application all of jQuery UI at "/jquery-ui"', async () => {
        const result = await inFrame(`
            const module = await import(${specifier('jquery-ui')});
            const { default: $ } = await import("jquery");
            report({
                jquery: module.default === $,
                version: $.ui.version,
                plugins: ["draggable", "droppable", "sortable", "datepicker", "dialog", "tabs"]
                    .filter((name) => typeof $.fn[name] === "function").length,
                product: typeof $.ig,
                global: typeof window.jQuery + ", " + typeof window.$,
            });`);

        expect(result.jquery).toBe(true);
        expect(result.version).toMatch(/^1\.14\./);
        expect(result.plugins).toBe(6);
        expect(result.product).toBe('undefined');
        expect(result.global).toBe('undefined, undefined');
    });

    it.each(['grid', 'ja/grid'])('uses the jQuery UI an application imported from the package, in "/%s"', async (path) => {
        // A second copy of jQuery UI would define the widgets again and start a new drag and drop
        // manager, which would not know the droppable the application made before.
        const result = await inFrame(`
            const { default: $ } = await import("jquery");
            await import(${specifier('jquery-ui/widgets/draggable.js')});
            await import(${specifier('jquery-ui/widgets/droppable.js')});
            const shared = () => ({ widget: $.widget, base: $.Widget, draggable: $.ui.draggable, manager: $.ui.ddmanager });
            const first = shared();
            const $target = $("<div></div>").appendTo(document.body).droppable();
            await import(${specifier(path)});
            const now = shared();
            report({
                same: Object.keys(first).filter((name) => first[name] === now[name]),
                droppable: $.ui.ddmanager.droppables.default.includes($target.droppable("instance")),
                grid: typeof $.fn.igGrid,
                // The grid's modules import all of jQuery UI.
                dialog: typeof $.fn.dialog,
            });`);

        expect(result).toEqual({
            same: ['widget', 'base', 'draggable', 'manager'], droppable: true, grid: 'function', dialog: 'function',
        });
    });

    it.each(controls)('%s brings what it needs and no global jQuery', async (control) => {
        const result = await inFrame(`
            const { default: $ } = await import("jquery");
            const before = new Set(Object.keys($.fn));
            const module = await import(${specifier(control)});
            report({
                jquery: module.default === $,
                plugins: Object.keys($.fn).filter((name) => !before.has(name)),
                namespace: Object.keys($.ig || {}),
                global: typeof window.jQuery + ", " + typeof window.$,
            });`);

        expect(result.jquery).toBe(true);
        expect(result.global).toBe('undefined, undefined');
        const { plugin, namespace } = DEFINES[control] ?? {};
        if (namespace) {
            expect(result.namespace).toContain(namespace);
        } else {
            // tree-grid defines $.fn.igTreeGrid.
            const expected = plugin?.toLowerCase() ?? `ig${control.replaceAll('-', '')}`;
            expect(result.plugins.map((name) => name.toLowerCase())).toContain(expected);
        }
    });

    it('has every grid feature in "/grid", and creates a grid with them', async () => {
        // The features of the loader's "igGrid.*".
        const all = ['FeatureChooser', 'Filtering', 'GroupBy', 'Hiding', 'CellMerging', 'Paging', 'Resizing',
            'RowSelectors', 'Selection', 'Sorting', 'Summaries', 'Tooltips', 'ColumnFixing', 'MultiColumnHeaders',
            'ColumnMoving', 'Updating', 'Responsive', 'AppendRowsOnDemand'];
        const result = await inFrame(`
            const { default: $ } = await import(${specifier('grid')});
            // One grid cannot have all of them: column fixing excludes grouping, for one.
            const features = ["Filtering", "GroupBy", "Hiding", "CellMerging", "Paging", "Resizing", "RowSelectors",
                "Selection", "Sorting", "Summaries", "Tooltips", "ColumnMoving", "Updating"];
            const data = Array.from({ length: 25 }, (_, index) => ({ id: index + 1, name: "Item " + (index + 1) }));
            const $grid = $("<table id='grid'></table>").appendTo(document.body);
            $grid.one("iggridrendered", () => {
                $grid.igGridSorting("sortColumn", "id", "descending");
                report({
                    plugins: ${JSON.stringify(all)}.filter((name) => typeof $.fn["igGrid" + name] === "function"),
                    rows: $grid.children("tbody").children("tr").length,
                    first: $grid.children("tbody").children("tr").first().children("td").last().text().trim(),
                    features: features.filter((name) => $grid.data("igGrid" + name)),
                    pager: $(".ui-iggrid-pagerrecordslabel").text(),
                });
            });
            $grid.igGrid({
                width: "700px", primaryKey: "id", autoGenerateColumns: false, dataSource: data,
                columns: [
                    { key: "id", headerText: "Id", dataType: "number", width: "200px" },
                    { key: "name", headerText: "Name", dataType: "string", width: "300px" },
                ],
                features: features.map((name) => name === "Paging" ? { name, pageSize: 10 } : { name }),
            });`);

        expect(result.plugins).toEqual(all);
        expect(result.features).toHaveLength(13);
        expect(result.rows).toBe(10);
        expect(result.first).toBe('Item 25');
        expect(result.pager).toContain('records');
    });

    it('has the Japanese resources and regional settings in "/ja/grid"', async () => {
        const result = await inFrame(`
            const { default: $ } = await import(${specifier('ja/grid')});
            const $grid = $("<table id='grid'></table>").appendTo(document.body);
            $grid.one("iggridrendered", () => report({
                pager: $(".ui-iggrid-pagerrecordslabel").text(),
                settings: typeof $.ig.regional.ja,
                regional: $.ig.util.regional,
                currency: $.ig.regional.defaults.currencySymbol,
            }));
            $grid.igGrid({
                autoGenerateColumns: true, dataSource: [{ id: 1, name: "a" }, { id: 2, name: "b" }],
                features: [{ name: "Paging", pageSize: 10 }],
            });`);

        expect(result.pager).toContain('レコード');
        expect(result.settings).toBe('object');
        // The grid framework names the English regional settings; they must not come back.
        expect(result.regional).toBe('ja');
        expect(result.currency).toBe('¥');
    });

    it('leaves the regional settings a page chose before it imported the grid', async () => {
        const result = await inFrame(`
            const { default: $ } = await import("${PACKAGE}en/esm/infragistics.core.js");
            await import("${PACKAGE}en/esm/modules/i18n/regional/infragistics.ui.regional-de.js");
            const chosen = $.ig.util.regional;
            await import(${specifier('grid')});
            report({ chosen, regional: $.ig.util.regional, currency: $.ig.regional.defaults.currencySymbol });`);

        expect(result).toEqual({ chosen: 'de', regional: 'de', currency: '€' });
    });

    it('has the text of the barcode, which the build merges into no module', async () => {
        // The text of a control is in its module. The barcode's is a file of its own, which a page
        // gets from the combined language file or from the loader; here the barcode's module imports it.
        const text = (path, language) => inFrame(`
            const { default: $ } = await import(${specifier(path)});
            const text = $.ig.locale[${JSON.stringify(language)}]?.Barcode;
            report({ warning: text?.warningString, current: Boolean(text) && $.ig.Barcode.locale === text });`);

        expect(await text('qr-code-barcode', 'en')).toEqual({ warning: 'Barcode warning: ', current: true });
        expect(await text('ja/qr-code-barcode', 'ja')).toEqual({ warning: 'Barcode 警告: ', current: true });
    });

    it('draws a chart from "/data-chart" alone', async () => {
        const result = await inFrame(`
            const { default: $ } = await import(${specifier('data-chart')});
            // Not an ES module matter; see "renders a data chart" in no-global-jquery.spec.js.
            $.type = (value) => (value == null ? String(value)
                : Object.prototype.toString.call(value).slice(8, -1).toLowerCase());
            const $chart = $("<div></div>").appendTo(document.body).igDataChart({
                width: "400px", height: "300px",
                dataSource: [{ label: "a", value: 1 }, { label: "b", value: 3 }, { label: "c", value: 2 }],
                axes: [{ name: "x", type: "categoryX", label: "label" }, { name: "y", type: "numericY" }],
                series: [{ name: "values", type: "column", xAxis: "x", yAxis: "y", valueMemberPath: "value" }],
            });
            report({ canvases: $chart.find("canvas").length, series: $chart.igDataChart("option", "series")[0].name });`);

        expect(result.canvases).toBeGreaterThan(0);
        expect(result.series).toBe('values');
    });
});
