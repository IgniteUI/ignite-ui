// Playing and pausing with igVideoPlayer: the play buttons, a click on the video, play and pause;
// what the control bar shows as the video plays (the time, the slider, the buffer bar); the end, the
// waiting indicator and loop; and seeking with the slider, by mouse and by keyboard.
import { describe, expect, it, vi } from 'vitest';
import { click, dragAndDrop, hover, press, recordEvents } from '#harness';
import {
    DURATION, bigPlayButton, createPlayer, loadPlayer, playButton, playIcon, progressLabel, slider, sliderHandle, titleBar, titlePlayButton,
    video, waitingIndicator,
} from './videoplayer.js';

const $ = await loadPlayer();

/** The position of the slider's handle, in percent of the slider. */
const handlePercent = ($player) => parseFloat(sliderHandle($player)[0].style.left);

describe('igVideoPlayer play and pause', () => {
    it('plays on the play button of the title bar, which then goes away, and pauses on a click on the video', async () => {
        const $player = await createPlayer();

        await click(titlePlayButton($player));
        expect(video($player).paused).toBe(false);
        expect(titleBar($player)).toHaveLength(0);

        await click(video($player));
        expect(video($player).paused).toBe(true);
    });

    it('plays and pauses on clicks on the video, and shows it on the play button', async () => {
        const $player = await createPlayer();
        await click(titlePlayButton($player));
        await click(video($player));
        expect(playIcon($player)[0]).toHaveClass('ui-icon', 'ui-igplayer-playbutton-icon', 'ui-icon-play');

        await click(video($player));
        expect(video($player).paused).toBe(false);
        expect(playIcon($player)[0]).toHaveClass('ui-icon-pause');

        await click(video($player));
        expect(video($player).paused).toBe(true);
        expect(playIcon($player)[0]).toHaveClass('ui-icon-play');
    });

    it('plays and pauses on the play button of the control bar', async () => {
        const $player = await createPlayer();
        await click(titlePlayButton($player));

        await click(playButton($player));
        expect(video($player).paused).toBe(true);
        expect(playIcon($player)[0]).toHaveClass('ui-icon-play');

        await click(playButton($player));
        expect(video($player).paused).toBe(false);
        expect(playIcon($player)[0]).toHaveClass('ui-icon-pause');
    });

    it('plays and pauses with play and pause, with the playing and paused events', async () => {
        const $player = await createPlayer();
        const events = recordEvents($player, ['igvideoplayerplaying', 'igvideoplayerpaused']);

        $player.igVideoPlayer('play');
        expect(video($player).paused).toBe(false);
        expect(playIcon($player)[0]).toHaveClass('ui-icon-pause');
        expect($player.igVideoPlayer('paused')).toBe(false);

        $player.igVideoPlayer('pause');
        expect(video($player).paused).toBe(true);
        expect(playIcon($player)[0]).toHaveClass('ui-icon-play');
        expect($player.igVideoPlayer('paused')).toBe(true);
        expect(events.map(({ type }) => type)).toEqual(['igvideoplayerplaying', 'igvideoplayerpaused']);
    });

    it('plays on Space on the play button', async () => {
        const $player = await createPlayer();
        await click(titlePlayButton($player));
        await click(playButton($player));
        expect(video($player).paused).toBe(true);

        playButton($player)[0].focus();
        await press(' ');

        expect(video($player).paused).toBe(false);
    });
});

describe('igVideoPlayer while the video plays', () => {
    it('shows the time and moves the slider as the video plays', async () => {
        const $player = await createPlayer();
        $player.igVideoPlayer('play');

        video($player).advanceTo(100);

        expect(progressLabel($player).html()).toBe('1:40 / 4:20');
        expect(handlePercent($player)).toBeCloseTo(100 / DURATION * 100, 0);
    });

    it('shows how much of the video the browser has', async () => {
        const $player = await createPlayer();

        video($player).bufferTo(DURATION / 2);

        expect($(`#${$player.attr('id')}_ctrls_pb_progress`)[0].style.width).toBe('50%');
    });

    it('shows the big play button and play on the control bar at the end, with the ended event', async () => {
        const $player = await createPlayer({ autoplay: true, muted: true });
        const events = recordEvents($player, ['igvideoplayerended']);

        video($player).advanceTo(DURATION);

        expect(bigPlayButton($player)[0]).toBeVisible();
        expect(bigPlayButton($player)[0]).toHaveClass('ui-igplayer-centerplaybutton-play');
        expect(playIcon($player)[0]).toHaveClass('ui-icon-play');
        expect(events).toHaveLength(1);
        expect($player.igVideoPlayer('ended')).toBe(true);
    });

    it('plays again on a click on the big play button at the end', async () => {
        const $player = await createPlayer({ autoplay: true, muted: true });
        video($player).advanceTo(DURATION);
        expect($player.igVideoPlayer('paused')).toBe(true);

        await click(bigPlayButton($player));

        expect(video($player).paused).toBe(false);
        expect($player.igVideoPlayer('paused')).toBe(false);
        expect(playIcon($player)[0]).toHaveClass('ui-icon-pause');
    });

    it('says that it is not seeking and has not ended while it plays, and gives the duration', async () => {
        const $player = await createPlayer();
        $player.igVideoPlayer('play');

        video($player).advanceTo(10);

        expect($player.igVideoPlayer('seeking')).toBe(false);
        expect($player.igVideoPlayer('ended')).toBe(false);
        expect($player.igVideoPlayer('duration')).toBe(DURATION);
    });

    it('shows the waiting indicator while the video waits for data', async () => {
        const $player = await createPlayer({ autoplay: true, muted: true });
        video($player).advanceTo(10);

        const indicator = waitingIndicator($player)[0];
        video($player).waitForData();
        // It fades in over 250ms (a CSS transition).
        await vi.waitFor(() => expect(indicator).toBeVisible());

        video($player).resumeData();
        expect(indicator).not.toBeVisible();
    });

    it('starts again at the end with loop', async () => {
        const $player = await createPlayer();
        $player.igVideoPlayer('option', 'loop', true);
        $player.igVideoPlayer('play');

        video($player).advanceTo(DURATION);

        expect(video($player).loop).toBe(true);
        expect(video($player).ended).toBe(false);
        expect(video($player).paused).toBe(false);
        expect(video($player).currentTime).toBe(0);
    });
});

describe('igVideoPlayer seeking', () => {
    it('goes to the time set with currentTime while paused, and plays on from there', async () => {
        const $player = await createPlayer();
        $player.igVideoPlayer('togglePlay');
        $player.igVideoPlayer('togglePlay');
        expect($player.igVideoPlayer('paused')).toBe(true);
        const third = $player.igVideoPlayer('duration') / 3;

        $player.igVideoPlayer('currentTime', third);
        // It reads back whole seconds.
        expect(video($player).currentTime).toBeCloseTo(third, 5);
        expect($player.igVideoPlayer('currentTime')).toBe(Math.floor(third));
        $player.igVideoPlayer('togglePlay');
        video($player).advanceTo(third + 1);

        expect($player.igVideoPlayer('currentTime')).toBeGreaterThan(third);
        expect($player.igVideoPlayer('paused')).toBe(false);
    });

    it('seeks to where the slider handle is dragged with the mouse', async () => {
        const $player = await createPlayer();
        $player.igVideoPlayer('togglePlay');
        $player.igVideoPlayer('togglePlay');
        const $slider = slider($player);
        const width = $slider.width();

        await dragAndDrop(sliderHandle($player), $slider, {
            targetPosition: { x: width / 2, y: $slider.height() / 2 }, steps: 5, force: true,
        });

        // The player seeks a moment after the slider stops moving (SLIDE_SEEK_TIMEOUT).
        await expect.poll(() => video($player).currentTime).toBeGreaterThan(0);
        expect(video($player).currentTime).toBeCloseTo(DURATION / 2, -1);
        expect(handlePercent($player)).toBeCloseTo(50, -1);
        // It stays paused.
        expect(video($player).paused).toBe(true);
    });

    it('highlights the slider handle under the pointer', async () => {
        const $player = await createPlayer();
        $player.igVideoPlayer('togglePlay');
        $player.igVideoPlayer('togglePlay');

        await hover(sliderHandle($player));

        expect(sliderHandle($player)[0]).toHaveClass('ui-state-hover');
    });

    it('seeks to the end with End on the slider handle', async () => {
        const $player = await createPlayer();
        $player.igVideoPlayer('togglePlay');
        $player.igVideoPlayer('togglePlay');

        sliderHandle($player)[0].focus();
        await press('{End}');

        await expect.poll(() => video($player).currentTime).toBe(DURATION);
        expect(handlePercent($player)).toBe(100);
    });

    it('seeks to the start with Home on the slider handle', async () => {
        const $player = await createPlayer();
        $player.igVideoPlayer('togglePlay');
        $player.igVideoPlayer('togglePlay');
        $player.igVideoPlayer('currentTime', 100);

        sliderHandle($player)[0].focus();
        await press('{Home}');

        await expect.poll(() => video($player).currentTime).toBe(0);
        expect(handlePercent($player)).toBe(0);
    });
});
