// igColorPicker: selecting a colour, through its methods and with a click.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite, mount, recordEvents } from '#harness';
import { colorPicker } from './colorpicker.js';

await loadIgnite({ modules: ['igColorPicker'] });

describe('igColorPicker selection', () => {
    it('has no colour selected at first', () => {
        const $picker = mount('igColorPicker');

        expect($picker.igColorPicker('selectedColor')).toBeNull();
        expect(colorPicker($picker).selected()).toHaveLength(0);
    });

    it.each([
        { color: '#ffffff', index: 0 },
        { color: '#000000', index: 1 },
    ])('selects the swatch of $color with selectColor, and selectedColor returns it', ({ color, index }) => {
        const $picker = mount('igColorPicker');
        const picker = colorPicker($picker);

        $picker.igColorPicker('selectColor', color);

        expect(picker.selected()).toHaveLength(1);
        expect(picker.selected()[0]).toBe(picker.customSwatches()[index]);
        expect($picker.igColorPicker('selectedColor')).toBe(color);
    });

    it('gives the colour of a swatch in rgb() form with colorFromElement', () => {
        const $picker = mount('igColorPicker');
        const black = colorPicker($picker).customSwatches().eq(1);

        expect($picker.igColorPicker('colorFromElement', black)).toBe('rgb(0, 0, 0)');
    });
});

describe('igColorPicker with the mouse', () => {
    it.each([
        { part: 'upper part', swatches: (picker) => picker.customSwatches(), hex: '#ffffff', rgb: 'rgb(255, 255, 255)' },
        { part: 'standard colours', swatches: (picker) => picker.standardSwatches(), hex: '#c00000', rgb: 'rgb(192, 0, 0)' },
    ])('picks the first colour of the $part with a click', async ({ swatches, hex, rgb }) => {
        const $picker = mount('igColorPicker');
        const picker = colorPicker($picker);
        const fired = recordEvents($picker, ['igcolorpickercolorselected']);

        await clickExactly(swatches(picker).first());

        expect(picker.selected()).toHaveLength(1);
        expect(picker.selected()[0]).toBe(swatches(picker)[0]);
        expect($picker.igColorPicker('selectedColor')).toBe(hex);
        expect(fired.map((e) => e.ui)).toEqual([{ color: rgb }]);
    });
});
