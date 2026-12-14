// igColorPicker: changing its colours after it has rendered.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite, mount } from '#harness';
import { colorPicker, swatchColor } from './colorpicker.js';

await loadIgnite({ modules: ['igColorPicker'] });

describe('igColorPicker options after initialization', () => {
    it('empties the upper part when colors is set to an empty list', () => {
        const $picker = mount('igColorPicker');
        const picker = colorPicker($picker);

        $picker.igColorPicker('option', 'colors', []);

        expect(picker.customTable()).toHaveLength(1);
        expect(picker.customTable().children()).toHaveLength(0);
        expect(picker.standardSwatches()).toHaveLength(10);
    });

    it('renders the standardColors set at runtime, and a click picks one of them', async () => {
        const $picker = mount('igColorPicker');
        const picker = colorPicker($picker);

        $picker.igColorPicker('option', 'standardColors', ['#f0ff0f', '#000a00', '#FEECE1']);

        expect(picker.standardSwatches().get().map(swatchColor)).toEqual(['#f0ff0f', '#000a00', '#feece1']);

        await clickExactly(picker.standardSwatches().first());

        expect(picker.selected()).toHaveLength(1);
        expect(picker.selected()[0]).toBe(picker.standardSwatches()[0]);
    });

    it('keeps its standard colours, and the one selected, when standardColors is set to the same list again', async () => {
        const $picker = mount('igColorPicker');
        const picker = colorPicker($picker);
        const colors = ['#C00000', '#0070C0'];
        $picker.igColorPicker('option', 'standardColors', colors);
        await clickExactly(picker.standardSwatches().last());
        const swatches = picker.standardSwatches().get();

        $picker.igColorPicker('option', 'standardColors', colors);

        // The same elements: not rendered again.
        expect(picker.standardSwatches()).toHaveLength(2);
        expect(picker.standardSwatches()[0]).toBe(swatches[0]);
        expect(picker.standardSwatches()[1]).toBe(swatches[1]);
        expect(picker.standardSwatches().get().map(swatchColor)).toEqual(['#c00000', '#0070c0']);
        expect(picker.selected()).toHaveLength(1);
        expect(picker.selected()[0]).toBe(swatches[1]);
    });
});
