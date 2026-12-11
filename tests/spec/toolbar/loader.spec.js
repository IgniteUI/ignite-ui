// igToolbar on a page where $.ig.loader loaded it: with the resources its entry in the loader's map
// names (igWidget and igToolbarButton), and so without igCombo.
import { describe, expect, it } from 'vitest';
import { mount } from '#harness';
import { callLoader, loadLoader } from '../loader/loader.js';
import { buttonItem, toolbar } from './toolbar.js';

await loadLoader();
await callLoader({ resources: 'igToolbar' });

describe('igToolbar loaded by the loader', () => {
    // Known bug TOOLBAR-COMBO-SELECTOR, #2338 (tests/README.md): the toolbar binds a delegated handler
    // with the selector ":ui-igCombo", which jQuery 3 and 4 check when it is bound; without igCombo on
    // the page creating any toolbar throws "unsupported pseudo: ui-igCombo". jQuery 1.9 did not check.
    it('creates a toolbar when igCombo is not on the page', () => {
        expect(window.jQuery.ui.igCombo).toBeUndefined();

        const $toolbar = mount('igToolbar', { items: [buttonItem('Bold')] });

        expect(toolbar($toolbar).itemNames()).toEqual(['Bold']);
    });
});
