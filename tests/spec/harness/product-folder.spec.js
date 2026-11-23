// Checks /product, the test server's view of the sources as the shipped package's js/ and css/
// folders (harness/server/product-folder.mjs), from which the igLoader specs load the product.
import { describe, expect, inject, it } from 'vitest';
import { commands } from 'vitest/browser';

/** Where a URL leads: the path of the file that answered it, or the HTTP status of a failure. */
async function servedFrom(url) {
    const response = await fetch(url);
    return response.ok ? new URL(response.url).pathname : response.status;
}

describe('product folder', () => {
    it('serves each script from the file loadIgnite loads for it', async () => {
        const { modules } = await commands.igResolve({
            modules: ['igTreeGridFiltering', 'infragistics.dv_core'], theme: false, jquery: inject('jquery'),
        });
        // Modules and localization files from all three sources.
        expect(new Set(modules.map(({ source }) => source))).toEqual(new Set(['oss', 'licensed', 'xplat']));
        for (const { file } of modules) {
            const name = file.slice(file.indexOf('/js/') + '/js/'.length);
            expect(await servedFrom(`/product/js/${name}`)).toBe(`/${file}`);
        }
    });

    it('takes a script from the open-source repository before the xplatform package', async () => {
        expect(await servedFrom('/product/js/modules/infragistics.util.js'))
            .toBe('/node_modules/ignite-ui/src/js/modules/infragistics.util.js');
    });

    it('matches script names without regard to case', async () => {
        expect(await servedFrom('/product/js/modules/infragistics.ext_collectionsextended.js'))
            .toBe('/node_modules/@infragistics/ignite-ui-xplatform/Debug/js/modules/infragistics.ext_collectionsExtended.js');
    });

    it('serves the loader and the open-source style sheets', async () => {
        expect(await servedFrom('/product/js/infragistics.loader.js')).toBe('/node_modules/ignite-ui/src/js/infragistics.loader.js');
        expect(await servedFrom('/product/css/themes/infragistics/infragistics.theme.css'))
            .toBe('/node_modules/ignite-ui/src/css/themes/infragistics/infragistics.theme.css');
    });

    it('answers 404 for a file in none of the sources', async () => {
        expect(await servedFrom('/product/js/modules/infragistics.ui.nosuchwidget.js')).toBe(404);
        expect(await servedFrom('/product/css/structure/modules/infragistics.ui.nosuchwidget.css')).toBe(404);
    });
});
