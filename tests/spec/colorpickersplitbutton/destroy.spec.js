// igColorPickerSplitButton destroy: what it leaves behind.
import { describe, expect, it } from 'vitest';
import { clickExactly, delay, loadIgnite } from '#harness';
import { colorPickerSplitButton, createColorPickerSplitButton } from './colorpickersplitbutton.js';

await loadIgnite({ modules: ['igColorPickerSplitButton'] });

describe('igColorPickerSplitButton destroy', () => {
    // #2337: until it was fixed, destroying the button while its colour picker was open left a timer
    // that collapsed the destroyed widget 150 ms later, which threw. The handler cancels that collapse,
    // so that it fails the test instead of throwing.
    it('removes its drop-down, and does not go on to close it, when it is destroyed while it is open', async () => {
        let collapsing = 0;
        const $button = createColorPickerSplitButton({
            collapsing: () => {
                collapsing += 1;
                return false;
            },
        });
        const cp = colorPickerSplitButton($button);
        await clickExactly(cp.arrow());
        expect(cp.state()).toEqual({ dropDownShown: true, active: true });

        $button.igColorPickerSplitButton('destroy');

        expect($button.children()).toHaveLength(0);
        expect(cp.dropDown()).toHaveLength(0);
        await delay(300); // the product's timer: 150 ms
        expect(collapsing).toBe(0);
    });
});
