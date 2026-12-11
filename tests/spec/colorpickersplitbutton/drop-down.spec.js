// igColorPickerSplitButton: opening and closing the drop-down with the colour picker, through its
// methods and with the arrow.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite } from '#harness';
import { recordSplitButtonEvents } from '../splitbutton/splitbutton.js';
import { colorPickerSplitButton, createColorPickerSplitButton, PREFIX } from './colorpickersplitbutton.js';

await loadIgnite({ modules: ['igColorPickerSplitButton'] });

const OPEN = { dropDownShown: true, active: true };
const CLOSED = { dropDownShown: false, active: false };

describe('igColorPickerSplitButton drop-down', () => {
    it('opens the colour picker with expand and closes it with collapse', async () => {
        const $button = createColorPickerSplitButton();
        const cp = colorPickerSplitButton($button);
        expect(cp.state()).toEqual(CLOSED);

        $button.igColorPickerSplitButton('expand');

        expect(cp.state()).toEqual(OPEN);
        expect(cp.palette().customSwatches()).toHaveLength(60);

        $button.igColorPickerSplitButton('collapse');

        // The drop-down fades out.
        await expect.poll(() => cp.state()).toEqual(CLOSED);
    });

    it('opens the colour picker when the arrow is clicked, firing expanding and then expanded', async () => {
        const $button = createColorPickerSplitButton();
        const cp = colorPickerSplitButton($button);
        const fired = recordSplitButtonEvents($button, { prefix: PREFIX });

        await clickExactly(cp.arrow());

        expect(cp.state()).toEqual(OPEN);
        expect(fired.names()).toEqual(['expanding', 'expanded']);

        // Closed before the cleanup destroys it: destroyed open, it throws later (SPLITBUTTON-DESTROY-TIMER).
        $button.igColorPickerSplitButton('collapse');
    });

    it('closes the colour picker when the arrow is clicked again, firing collapsing and then collapsed', async () => {
        const $button = createColorPickerSplitButton();
        const cp = colorPickerSplitButton($button);
        await clickExactly(cp.arrow());
        const fired = recordSplitButtonEvents($button, { prefix: PREFIX });

        await clickExactly(cp.arrow());

        await expect.poll(() => cp.state()).toEqual(CLOSED);
        expect(fired.names()).toEqual(['collapsing', 'collapsed']);
    });
});
