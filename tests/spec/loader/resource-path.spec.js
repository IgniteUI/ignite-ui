// igLoader with a resource given as the path of a file under js/ (here the Knockout extensions of the
// editors), loaded from the ready of a call that loaded the editors.
import { describe, expect, it } from 'vitest';
import { callLoader, loadLoader } from './loader.js';

await loadLoader();

// The Knockout extensions need Knockout on the page, as an application that uses them has it.
await new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = '/node_modules/knockout/build/output/knockout-latest.debug.js';
    script.onload = resolve;
    script.onerror = () => reject(new Error('Could not load Knockout'));
    document.head.appendChild(script);
});

let nestedCall;
const first = await callLoader({ resources: 'igEditors' }, () => {
    nestedCall = callLoader({ resources: 'extensions/infragistics.ui.editors.knockout-extensions.js' });
});
const nested = await nestedCall;

describe('igLoader with a file path as a resource', () => {
    it('loads the editors with their localization, the modules they need and their style sheets first', () => {
        expect(first.scripts).toEqual(expect.arrayContaining([
            'modules/i18n/infragistics.util-en.js',
            'modules/infragistics.util.js',
            'modules/infragistics.util.jquery.js',
            'modules/i18n/infragistics.ui.popover-en.js',
            'modules/infragistics.ui.popover.js',
            'modules/i18n/infragistics.ui.notifier-en.js',
            'modules/infragistics.ui.notifier.js',
            'modules/i18n/infragistics.ui.validator-en.js',
            'modules/infragistics.ui.validator.js',
            'modules/i18n/infragistics.ui.editors-en.js',
            'modules/infragistics.ui.editors.js',
        ]));
        expect(first.styles).toEqual(expect.arrayContaining([
            'themes/infragistics/infragistics.theme.css',
            'structure/modules/infragistics.ui.popover.css',
            'structure/modules/infragistics.ui.notifier.css',
            'structure/modules/infragistics.ui.shared.css',
            'structure/modules/infragistics.ui.validator.css',
            'structure/modules/infragistics.ui.editors.css',
        ]));
        expect(first.errors).toEqual([]);
    });

    it('adds only that file in the nested call, and fires its ready once the file has run', () => {
        expect(nested.scripts).toEqual(['extensions/infragistics.ui.editors.knockout-extensions.js']);
        expect(nested.styles).toEqual([]);
        expect(nested.pending).toEqual([]);
        expect(nested.errors).toEqual([]);
        expect(window.ko.bindingHandlers.igTextEditor).toBeTypeOf('object');
        expect(window.ko.bindingHandlers.igNumericEditor).toBeTypeOf('object');
    });
});
