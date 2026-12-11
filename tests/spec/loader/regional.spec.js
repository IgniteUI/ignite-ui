// igLoader with the regional option: the regional settings of each listed language, which every
// control formats numbers and dates with.
import { describe, expect, it } from 'vitest';
import { callLoader, duplicates, loadLoader } from './loader.js';

const $ = await loadLoader();
const loaded = await callLoader({ resources: 'igEditors', regional: 'en, fr, ja, de' });

describe('igLoader with several regional settings', () => {
    it('defines the widgets of the resource when ready fires, without errors', () => {
        expect(loaded.widgets).toEqual(expect.arrayContaining(['igTextEditor', 'igNumericEditor', 'igDateEditor']));
        expect(loaded.pending).toEqual([]);
        expect(loaded.errors).toEqual([]);
    });

    it('adds the regional settings of each language once, after the modules they extend', () => {
        const regionals = loaded.scripts.filter((script) => script.includes('/i18n/regional/'));

        expect(regionals.toSorted()).toEqual(['de', 'en', 'fr', 'ja'].map((code) => `modules/i18n/regional/infragistics.ui.regional-${code}.js`));
        expect(duplicates(loaded.scripts)).toEqual([]);
        const util = loaded.scripts.indexOf('modules/infragistics.util.js');
        for (const regional of regionals) {
            expect(loaded.scripts.indexOf(regional), regional).toBeGreaterThan(util);
        }
    });

    it('makes the regional settings available to the controls', () => {
        expect(Object.keys($.ig.regional)).toEqual(expect.arrayContaining(['en-US', 'fr', 'ja', 'de']));
        expect($.ig.regional.de.currencySymbol).toBe('€');
        expect($.ig.regional.ja.currencySymbol).toBe('¥');
    });
});
