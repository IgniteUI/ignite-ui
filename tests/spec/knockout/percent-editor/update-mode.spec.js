// The igPercentEditor Knockout binding's updateMode. The editor shows its value multiplied by its
// displayFactor (100) and formatted while it does not have focus ("32.00%" for 0.32), and the plain
// number while it has ("32"). With updateMode "immediate" the binding gives the editor the text as its
// value and writes that value into the observable as the user types.
import { afterEach, describe, expect, it } from 'vitest';
import { click } from '#harness';
import { retype } from '../../editors/numeric-editor/numeric-editor.js';
import { bindSharedNumber, cleanViews, expectAllToHold, loadKnockoutNumericEditors } from '../numeric-editor/numeric-editor.js';

await loadKnockoutNumericEditors();

afterEach(cleanViews);

describe('igPercentEditor Knockout binding: updateMode', () => {
    // #2530: the editor's text also changes when it only goes from the display text to the edit text
    // and back (focus, blur), with the same value. The editor takes the next value the view model sets
    // all the same (here after the reset button took the focus), and does not write its own back when
    // the user enters and leaves it again.
    it('with updateMode "immediate", shows the value the view model sets after the user typed', async () => {
        const bound = bindSharedNumber({ widget: 'igPercentEditor', value: 0.32, defaultValue: 0.5, options: { input: ", updateMode: 'immediate'" } });
        const [editor] = bound.editors;
        expect(editor.text()).toBe('32.00%');
        await editor.focus();
        expect(editor.text()).toBe('32');
        await retype(editor, '25');
        expect(bound.model.numberValue()).toBe(0.25);

        await click(bound.view.reset);

        expect(bound.model.numberValue()).toBe(0.5);
        expectAllToHold(bound, 0.5, 'after the click binding set it', { text: '50.00%' });

        await editor.focus();
        await editor.blur();

        expect(bound.model.numberValue()).toBe(0.5);
        expectAllToHold(bound, 0.5, 'after the user entered the field and left it', { text: '50.00%' });
    });
});
