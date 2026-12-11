// igLoader without $.trim, which jQuery 4 removed (#2302): resources, locales and regional settings
// listed with spaces after the commas still load. The spec removes $.trim on every jQuery line.
import { describe, expect, it } from 'vitest';
import { callLoader, duplicates, loadLoader } from './loader.js';

const $ = await loadLoader();
const trim = $.trim;
delete $.trim;
let loaded;
try {
    loaded = await callLoader({ resources: 'igTemplating, igEditors', locale: 'en, fr', regional: 'en, fr' });
} finally {
    if (trim) {
        $.trim = trim;
    }
}

describe('igLoader with lists with spaces and without $.trim', () => {
    it('defines the widgets of every resource when ready fires, without errors', () => {
        expect(loaded.widgets).toEqual(expect.arrayContaining(['igTextEditor', 'igNumericEditor']));
        expect($.ig.tmpl).toBeTypeOf('function');
        expect(loaded.pending).toEqual([]);
        expect(loaded.errors).toEqual([]);
    });

    it('adds every resource, the localization files in each language and the regional settings of each', () => {
        expect(loaded.scripts).toEqual(expect.arrayContaining([
            'modules/infragistics.templating.js',
            'modules/i18n/infragistics.templating-en.js',
            'modules/i18n/infragistics.templating-fr.js',
            'modules/infragistics.ui.editors.js',
            'modules/i18n/infragistics.ui.editors-en.js',
            'modules/i18n/infragistics.ui.editors-fr.js',
            'modules/i18n/regional/infragistics.ui.regional-en.js',
            'modules/i18n/regional/infragistics.ui.regional-fr.js',
        ]));
        expect(duplicates(loaded.scripts)).toEqual([]);
    });
});
