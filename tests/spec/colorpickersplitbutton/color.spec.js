// igColorPickerSplitButton: its colour. A colour picked in the drop-down, set with setColor or with the
// defaultColor option becomes the colour the button shows and applies.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite } from '#harness';
import { recordSplitButtonEvents } from '../splitbutton/splitbutton.js';
import { colorPickerSplitButton, createColorPickerSplitButton, PREFIX } from './colorpickersplitbutton.js';

await loadIgnite({ modules: ['igColorPickerSplitButton'] });

const EVENTS = ['click', 'expanding', 'expanded', 'collapsing', 'collapsed', 'colorselected'];

describe('igColorPickerSplitButton colour', () => {
    it('makes the colour picked in the drop-down its colour, and closes the drop-down', async () => {
        const $button = createColorPickerSplitButton();
        const cp = colorPickerSplitButton($button);
        await clickExactly(cp.arrow());
        const fired = recordSplitButtonEvents($button, { prefix: PREFIX, events: EVENTS });

        await clickExactly(cp.palette().customSwatches().first());

        expect($button.igColorPickerSplitButton('option', 'defaultColor')).toBe('rgb(255, 255, 255)');
        expect(cp.shownColor()).toBe('rgb(255, 255, 255)');
        expect(fired.names()).toEqual(['colorselected']);
        expect(fired[0].ui.value).toBe('rgb(255, 255, 255)');
        await expect.poll(() => cp.state()).toEqual({ dropDownShown: false, active: false });
    });

    it('starts black, and makes a colour its colour with setColor, selecting its swatch', () => {
        const $button = createColorPickerSplitButton();
        const cp = colorPickerSplitButton($button);
        expect($button.igColorPickerSplitButton('option', 'defaultColor')).toBe('#000');
        expect(cp.shownColor()).toBe('rgb(0, 0, 0)');

        $button.igColorPickerSplitButton('setColor', '#C00000');

        expect($button.igColorPickerSplitButton('option', 'defaultColor')).toBe('#C00000');
        expect(cp.shownColor()).toBe('rgb(192, 0, 0)');
        expect(cp.palette().selected()).toHaveLength(1);
        expect(cp.palette().selected()[0]).toBe(cp.palette().standardSwatches()[0]);
    });

    it('shows the defaultColor set at runtime, and keeps it when it is set to the same value again', () => {
        const $button = createColorPickerSplitButton();
        const cp = colorPickerSplitButton($button);

        $button.igColorPickerSplitButton('option', 'defaultColor', '#afafaf');

        expect($button.igColorPickerSplitButton('option', 'defaultColor')).toBe('#afafaf');
        expect(cp.shownColor()).toBe('rgb(175, 175, 175)');

        $button.igColorPickerSplitButton('option', 'defaultColor', '#afafaf');

        expect($button.igColorPickerSplitButton('option', 'defaultColor')).toBe('#afafaf');
        expect(cp.shownColor()).toBe('rgb(175, 175, 175)');
    });

    it('fires click and colorSelected with its colour when the default button is clicked', async () => {
        const $button = createColorPickerSplitButton({ defaultColor: '#0070C0' });
        const cp = colorPickerSplitButton($button);
        const fired = recordSplitButtonEvents($button, { prefix: PREFIX, events: EVENTS });

        await clickExactly(cp.defaultButton());

        expect(fired.names()).toEqual(['click', 'colorselected']);
        expect(fired[0].ui.name).toBe('textColor');
        expect(fired[1].ui.value).toBe('#0070C0');
        expect(cp.state()).toEqual({ dropDownShown: false, active: false });
    });
});
