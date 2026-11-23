// igLoader called again from the `ready` of a first call, to load more on demand.
import { describe, expect, it } from 'vitest';
import { callLoader, dependencyProblems, duplicates, loadLoader } from './loader.js';

await loadLoader();
// Bug 193265: Loaded callback is fired before the resource is actually loaded. The nested call's
// resource builds on what the first call loaded (igCombo needs igValidator, which igEditors loaded).
let nestedCall;
const first = await callLoader({ resources: 'igEditors' }, () => {
    nestedCall = callLoader({ resources: 'igCombo' });
});
const nested = await nestedCall;

describe('igLoader called from the ready of another call', () => {
    it('fires the first ready after the first resource has loaded and run', () => {
        expect(first.widgets).toEqual(expect.arrayContaining(['igValidator', 'igTextEditor', 'igNumericEditor', 'igDateEditor']));
        expect(first.widgets).not.toContain('igCombo');
        expect(first.pending).toEqual([]);
        expect(first.errors).toEqual([]);
        expect(first.scripts).toEqual(expect.arrayContaining([
            'modules/i18n/infragistics.util-en.js',
            'modules/infragistics.util.js',
            'modules/i18n/infragistics.ui.validator-en.js',
            'modules/infragistics.ui.validator.js',
            'modules/i18n/infragistics.ui.editors-en.js',
            'modules/infragistics.ui.editors.js',
        ]));
    });

    // Bug 193265
    it('fires the nested ready only after the nested resource has loaded and run', () => {
        expect(nested.widgets).toContain('igCombo');
        expect(nested.pending).toEqual([]);
        expect(nested.errors).toEqual([]);
    });

    it('adds in the nested call only the scripts and style sheets the first call did not', async () => {
        // igCombo needs igWidget, igDataSource, igTemplating, igScroll and igValidator; igWidget and
        // igValidator are on the page already.
        expect(nested.scripts).toEqual([
            'modules/i18n/infragistics.datasource-en.js',
            'modules/infragistics.datasource.js',
            'modules/i18n/infragistics.templating-en.js',
            'modules/infragistics.templating.js',
            'modules/i18n/infragistics.ui.scroll-en.js',
            'modules/infragistics.ui.scroll.js',
            'modules/i18n/infragistics.ui.combo-en.js',
            'modules/infragistics.ui.combo.js',
        ]);
        expect(nested.styles).toEqual([
            'structure/modules/infragistics.ui.scroll.css',
            'structure/modules/infragistics.ui.combo.css',
        ]);
        const all = [...first.scripts, ...nested.scripts];
        expect(duplicates(all)).toEqual([]);
        expect(await dependencyProblems(all)).toEqual([]);
    });
});
