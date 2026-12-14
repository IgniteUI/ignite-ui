// igColorPicker: the palette it renders by default, and the methods that return its parts.
import { describe, expect, it } from 'vitest';
import { loadIgnite, mount } from '#harness';
import { colorPicker, swatchColor } from './colorpicker.js';

await loadIgnite({ modules: ['igColorPicker'] });

// The default palette, as the old markup test spelled it out.
const DEFAULT_COLORS = [
    ['#ffffff', '#000000', '#eeece1', '#1f497d', '#4f81bd', '#c0504d', '#9bbb59', '#8064a2', '#4bacc6', '#f79646'],
    ['#f2f2f2', '#7f7f7f', '#ddd9c3', '#c6d9f0', '#dbe5f1', '#f2dcdb', '#ebf1dd', '#e5e0ec', '#dbeef3', '#fdeada'],
    ['#d8d8d8', '#595959', '#c4bd97', '#8db3e2', '#b8cce4', '#e5b9b7', '#d7e3bc', '#ccc1d9', '#b7dde8', '#fac08f'],
    ['#bfbfbf', '#3f3f3f', '#938953', '#548dd4', '#95b3d7', '#d99694', '#c3d69b', '#b2a1c7', '#92cddc', '#fac08f'],
    ['#a5a5a5', '#262626', '#494429', '#17365d', '#366092', '#953734', '#76923c', '#5f497a', '#31859b', '#e36c09'],
    ['#7f7f7f', '#0c0c0c', '#1d1b10', '#0f243e', '#244061', '#632423', '#4f6128', '#3f3151', '#205867', '#974806'],
];
const DEFAULT_STANDARD_COLORS = ['#c00000', '#ff0000', '#ffc000', '#ffff00', '#92d050', '#00b050', '#00b0f0', '#0070c0', '#002060', '#7030a0'];

describe('igColorPicker rendering', () => {
    it('renders six rows of ten colours, and ten standard colours below them', () => {
        const $picker = mount('igColorPicker');
        const picker = colorPicker($picker);

        expect($picker[0]).toHaveClass('ui-igColorPicker');
        const parts = picker.table().children().get();
        expect(parts).toHaveLength(2);
        expect(parts[0]).toBe(picker.customTable()[0]);
        expect(parts[1]).toBe(picker.standardTable()[0]);
        expect(picker.rows().map((row) => row.get().map(swatchColor))).toEqual(DEFAULT_COLORS);
        expect(picker.standardSwatches().get().map(swatchColor)).toEqual(DEFAULT_STANDARD_COLORS);
        expect(picker.selected()).toHaveLength(0);
    });

    it('returns the table and its two parts with colorTable, customColorTable and standardColorsTable', () => {
        const $picker = mount('igColorPicker');
        const picker = colorPicker($picker);

        expect($picker.igColorPicker('colorTable')[0]).toBe(picker.table()[0]);
        expect($picker.igColorPicker('customColorTable')[0]).toBe(picker.customTable()[0]);
        expect($picker.igColorPicker('standardColorsTable')[0]).toBe(picker.standardTable()[0]);
    });
});
