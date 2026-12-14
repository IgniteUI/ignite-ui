// igNumericEditor: typed numbers past minValue or maxValue become the limit when Enter takes them, and
// so do numbers the value option sets; also when a limit is 0.
import { describe, expect, it } from 'vitest';
import { press } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { retype } from './numeric-editor.js';

await loadEditors();

describe('igNumericEditor minValue and maxValue on Enter', () => {
    // Bug 98: Enter did not put the limit into the field for a typed number past it.
    it('puts maxValue and minValue into the field for typed numbers past them when Enter takes them', async () => {
        const editor = createEditor('igNumericEditor', { maxValue: 5, minValue: 3 });
        await editor.focus();

        await retype(editor, '26');
        await press('{Enter}');
        expect(editor.text()).toBe('5');
        expect(editor.value()).toBe(5);

        await retype(editor, '1');
        await press('{Enter}');
        expect(editor.text()).toBe('3');
        expect(editor.value()).toBe(3);
    });

    // Bug 539: a limit of 0 counted as no limit, so a number past it was kept.
    it('keeps typed numbers and the value option within a minValue or maxValue of 0', async () => {
        const editor = createEditor('igNumericEditor', { minValue: 0, maxValue: 10 });

        await editor.focus();
        await retype(editor, '-1');
        await press('{Enter}');
        await editor.blur();
        expect(editor.value()).toBe(0);

        editor.option('minValue', -5);
        editor.option('maxValue', 0);
        await editor.focus();
        await retype(editor, '1');
        await press('{Enter}');
        await editor.blur();
        expect(editor.value()).toBe(0);

        editor.option('value', 1);
        expect(editor.value()).toBe(0);

        editor.option('minValue', 0);
        editor.option('maxValue', 10);
        editor.option('value', -1);
        expect(editor.value()).toBe(0);
    });
});
