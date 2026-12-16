// igUpload's browse button under the mouse. A page cannot open the file dialog itself, so the button has
// an invisible <input type="file"> that it moves under the pointer: the user points at the button and
// clicks the input, which opens the dialog.
import { describe, expect, it } from 'vitest';
import { click, fixture, hover, loadIgnite, parkPointer } from '#harness';
import { createUpload, fileInput, initBrowseButton } from './upload.js';

const $ = await loadIgnite({ modules: ['igUpload'] });

/** What is on top at `x`, `y` from the top left corner of `$button`: what a click there would hit. */
function onTop($button, x, y) {
    const { left, top } = $button[0].getBoundingClientRect();
    return document.elementFromPoint(left + x, top + y);
}

/**
 * Moves the mouse onto `$button`, `x`, `y` from its top left corner (its centre without them). `force`: the
 * input that comes under the pointer covers the button, and Playwright would wait for the button to be free.
 */
const pointAt = ($button, position) => hover($button, { position, force: true });

describe('igUpload browse button', () => {
    it('has its file input under the pointer, wherever the mouse enters it, and takes the click', async () => {
        const $button = initBrowseButton(createUpload());
        const $input = fileInput($button);
        const $elsewhere = $('<div>elsewhere</div>').css({ marginTop: 100 }).appendTo(fixture());
        await parkPointer();
        expect(onTop($button, 10, 10)).not.toBe($input[0]);

        await pointAt($button, { x: 10, y: 10 });
        expect(onTop($button, 10, 10)).toBe($input[0]);

        // The mouse leaves and comes back near the other end of the button.
        const far = Math.round($button.outerWidth()) - 10;
        await hover($elsewhere);
        await pointAt($button, { x: far, y: 10 });
        expect(onTop($button, far, 10)).toBe($input[0]);

        // Stopped here, so that no file dialog opens.
        const clicked = [];
        $input.on('click', (event) => {
            clicked.push(event.target);
            event.preventDefault();
        });
        await click($input);
        expect(clicked).toEqual([$input[0]]);
    });

    it('takes its file input out of the way when the mouse leaves it', async () => {
        const $button = initBrowseButton(createUpload());
        const $input = fileInput($button);
        const $elsewhere = $('<div>elsewhere</div>').css({ marginTop: 100 }).appendTo(fixture());
        await pointAt($button);
        expect([$input.width(), $input.height()]).not.toEqual([1, 1]);

        await hover($elsewhere);

        expect([$input.width(), $input.height()]).toEqual([1, 1]);
    });
});
