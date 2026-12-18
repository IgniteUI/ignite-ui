// The Japanese and the trial output of the ES module build (build/esm.mjs), each as a page would
// import it. Runs on the `4-esm` line only, after `npm run build`; see no-global-jquery.spec.js.
//
// Each output is a module graph of its own, with its own copy of jQuery UI, so the Japanese modules
// are imported here and the trial modules in a frame.
import { describe, expect, inject, it } from 'vitest';
import { fixture } from '#harness';
import { productColumns, products } from '../../data/northwind.js';

const esmLine = inject('jquery') === '4-esm';
const JQUERY = '/node_modules/jquery-4/dist-module/jquery.module.js';

// The browser's own import(); see nativeImport in the harness.
const load = new Function('url', 'return import(url)');

describe.runIf(esmLine)('ES module build, other outputs', () => {
    it('has the Japanese resources in the Japanese modules', async () => {
        const map = document.createElement('script');
        map.type = 'importmap';
        map.textContent = JSON.stringify({ imports: { jquery: JQUERY } });
        document.head.appendChild(map);
        const { default: $ } = await load(JQUERY);
        await load('/dist/RELEASE/ja/esm/infragistics.core.js');
        await load('/dist/RELEASE/ja/esm/infragistics.lob.js');

        const $grid = $('<table></table>').appendTo(fixture());
        const rendered = new Promise((resolve) => $grid.one('iggridrendered', resolve));
        $grid.igGrid({
            columns: productColumns(), autoGenerateColumns: false, dataSource: products(),
            features: [{ name: 'Paging', pageSize: 10 }],
        });
        await rendered;

        expect($grid.closest('.ui-iggrid').find('.ui-iggrid-pagerrecordslabel').text()).toContain('レコード');
        // The Japanese core file carries the Japanese regional settings, as the classic one does,
        // and they are still the current ones after the grid's modules, which name the English ones.
        expect($.ig.regional.ja).toBeTypeOf('object');
        expect($.ig.util.regional).toBe('ja');
        expect($.ig.regional.defaults.currencySymbol).toBe('¥');
        $grid.igGrid('destroy');
        expect(window.jQuery).toBeUndefined();
    });

    it('shows the trial watermark from the trial modules', async () => {
        const frame = document.createElement('iframe');
        fixture().appendChild(frame);
        const loaded = new Promise((resolve, reject) => {
            // Only what the frame itself posts is its answer: any window can post a message here.
            const listener = ({ source, data }) => {
                if (source === frame.contentWindow) {
                    window.removeEventListener('message', listener);
                    if (data.error) {
                        reject(new Error(data.error));
                    } else {
                        resolve(data);
                    }
                }
            };
            window.addEventListener('message', listener);
        });
        frame.srcdoc = `<!doctype html>
            <script type="importmap">{ "imports": { "jquery": "${JQUERY}" } }</script>
            <script type="module">
                try {
                    const { default: $ } = await import("/dist/TRIAL/en/esm/infragistics.lob.js");
                    $(() => parent.postMessage({
                        watermark: $("#__ig_wm__.ui-igtrialwatermark").length,
                        grid: typeof $.fn.igGrid,
                        global: typeof window.jQuery,
                    }, "*"));
                } catch (error) {
                    parent.postMessage({ error: String(error) }, "*");
                }
            </script>`;

        expect(await loaded).toEqual({ watermark: 1, grid: 'function', global: 'undefined' });
    });
});
