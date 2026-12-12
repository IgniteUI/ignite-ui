// igVideoPlayer's sliders and the mouse: what a click and a drag on the progress slider and on the
// volume slider do (the slider's events, the seek, the volume), and that a click on a slider is over
// when the button goes up: a mouseup elsewhere on the page is none of the slider's business.
import { describe, expect, it } from 'vitest';
import { click, dragAndDrop, fixture, hover } from '#harness';
import { DURATION, createPlayer, loadPlayer, slider, video, volumeButton, volumeSlider } from './videoplayer.js';

const $ = await loadPlayer();

/** The events of an igSlider, in order: "type value", with " (no handle)" when ui has not its handle. */
function recordSlider($slider) {
    const events = [];
    const handle = $slider.children('.ui-igslider-handle')[0];
    $slider.on('igsliderstart igsliderslide igsliderstop igsliderchange', (event, ui) => {
        events.push(`${event.type.replace('igslider', '')} ${ui.value}${ui.handle === handle ? '' : ' (no handle)'}`);
    });
    return events;
}

/** A playing player, so that the control bar shows. */
async function playing() {
    const $player = await createPlayer();
    $player.igVideoPlayer('play');
    return $player;
}

/** The progress slider, or the volume slider shown by the pointer over the volume button. */
const SLIDERS = {
    progress: async ($player) => slider($player),
    volume: async ($player) => {
        await hover(volumeButton($player));
        return volumeSlider($player);
    },
};

/** A point on a slider, `along` (a fraction) of the way along it from its top left corner. */
const pointOn = ($slider, along = 1 / 3) => ($slider.width() > $slider.height() ?
    { x: Math.round($slider.width() * along), y: Math.round($slider.height() / 2) } :
    { x: Math.round($slider.width() / 2), y: Math.round($slider.height() * along) });

/** What the slider's value does to the player: the time the video seeks to, or its volume. */
const effect = {
    progress: async ($player, value) => {
        // The player seeks a moment after the slider stops moving (SLIDE_SEEK_TIMEOUT, 500 ms).
        await expect.poll(() => video($player).currentTime).toBe(DURATION * (value / 100));
    },
    volume: async ($player, value) => {
        expect(video($player).volume).toBeCloseTo(value / 100, 5);
    },
};

describe('igVideoPlayer sliders', () => {
    it.each(['progress', 'volume'])('moves to the point clicked on its %s slider, with slide and stop', async (which) => {
        const $player = await playing();
        const $slider = await SLIDERS[which]($player);
        const events = recordSlider($slider);
        const before = $slider.igSlider('value');

        await click($slider, { position: pointOn($slider) });

        const value = $slider.igSlider('value');
        expect(value).not.toBe(before);
        expect(events).toEqual([`slide ${value}`, `stop ${value}`]);
        await effect[which]($player, value);
    });

    it.each(['progress', 'volume'])('follows a drag of the handle of its %s slider, with start, slide and stop', async (which) => {
        const $player = await playing();
        const $slider = await SLIDERS[which]($player);
        const events = recordSlider($slider);
        const before = $slider.igSlider('value');

        await dragAndDrop($slider.children('.ui-igslider-handle'), $slider, { targetPosition: pointOn($slider), steps: 5, force: true });

        const value = $slider.igSlider('value');
        expect(value).not.toBe(before);
        // The press can already move the value a step (the pointer is not quite at the handle's
        // centre), with a slide before start; the drag slides on to the point, and stop ends it.
        expect(events.map((event) => event.split(' ')[0]).join(' ')).toMatch(/^(slide )?start (slide )+stop$/);
        expect(events.at(-2)).toBe(`slide ${value}`);
        expect(events.at(-1)).toBe(`stop ${value}`);
        expect(events.filter((event) => event.endsWith('(no handle)'))).toEqual([]);
        await effect[which]($player, value);
    });

    // #2482: until it was fixed, a click on a slider that did not drag left its mouseup handler on
    // document. On each later mouseup anywhere on the page it fired the slider's stop (and change)
    // without a handle, and stopped the event there, so that it never reached window.
    it.each(['progress', 'volume'])('leaves a mouseup elsewhere on the page alone after a click on its %s slider', async (which) => {
        const $player = await playing();
        const $slider = await SLIDERS[which]($player);
        const $elsewhere = $('<button type="button">Elsewhere</button>').appendTo(fixture());
        await click($slider, { position: pointOn($slider) });
        const events = recordSlider($slider);
        let reached = 0;
        const onMouseUp = () => {
            reached += 1;
        };
        window.addEventListener('mouseup', onMouseUp);
        try {
            await click($elsewhere);
            await click($elsewhere);
        } finally {
            window.removeEventListener('mouseup', onMouseUp);
        }

        expect(events).toEqual([]);
        expect(reached).toBe(2);
    });

    // #2482: until it was fixed, each click that did not drag left one more handler, and each of them
    // fired one more stop, without a handle, at the end of every later press on the slider.
    it.each(['progress', 'volume'])('fires stop once at the end of a press on its %s slider after earlier clicks', async (which) => {
        const $player = await playing();
        const $slider = await SLIDERS[which]($player);
        await click($slider, { position: pointOn($slider) });
        await click($slider, { position: pointOn($slider, 2 / 3) });
        const events = recordSlider($slider);

        await click($slider, { position: pointOn($slider) });

        const value = $slider.igSlider('value');
        expect(events).toEqual([`slide ${value}`, `stop ${value}`]);
    });
});
