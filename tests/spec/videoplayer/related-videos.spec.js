// igVideoPlayer related videos: shown when the video ends, highlighted under the pointer, scrolled,
// played on a click; and the bar above them, with full screen and replay.
import { afterEach, describe, expect, it } from 'vitest';
import { click, hover, recordEvents, unhover } from '#harness';
import { DURATION, IMAGE, SOURCES, createPlayer, loadPlayer, video } from './videoplayer.js';

const $ = await loadPlayer();

const related = (i) => ({ imageUrl: IMAGE, title: `Related video ${i}`, css: 'relatedVideosBanner', sources: [`/media/related${i}.mp4`, `/media/related${i}.webm`] });

/** A player with `count` related videos, whose video has ended. */
async function endedPlayer(count = 2, options = {}) {
    const $player = await createPlayer({ relatedVideos: Array.from({ length: count }, (_, i) => related(i)), ...options });
    $player.igVideoPlayer('play');
    video($player).advanceTo(DURATION);
    return $player;
}

const part = ($player, suffix) => $(`#${$player.attr('id')}${suffix}`);
const items = ($player) => part($player, '_rvc').find('li');

afterEach(() => {
    document.body.classList.remove('ui-igplayer-full-screen-mode');
});

describe('igVideoPlayer related videos', () => {
    it('shows the related videos with their images when the video ends', async () => {
        const $player = await createPlayer({ relatedVideos: [related(0), related(1)] });
        expect(part($player, '_rvcc')[0]).not.toBeVisible();
        $player.igVideoPlayer('play');

        video($player).advanceTo(DURATION);

        expect(part($player, '_rvcc')[0]).toBeVisible();
        expect(items($player)).toHaveLength(2);
        for (const li of items($player).toArray()) {
            expect(li).toHaveClass('ui-igplayer-related-video');
            expect($(li).find('img')[0]).toHaveClass('relatedVideosBanner');
            expect($(li).find('img').attr('src')).toBe(IMAGE);
        }
    });

    it('highlights a related video under the pointer', async () => {
        const $player = await endedPlayer();
        const $first = items($player).first();

        await hover($first);
        expect($first[0]).toHaveClass('ui-igplayer-related-video-hover');
        // Its overlay (a <div> child) is shown.
        expect($first.children('div').css('display')).not.toBe('none');

        await unhover($first);
        expect($first[0]).not.toHaveClass('ui-igplayer-related-video-hover');
        expect($first.children('div').css('display')).toBe('none');
    });

    it.each([
        ['55px', '55px', 48],
        ['40px', '40px', 32],
        ['80px', '30px', 24],
    ])('sizes the play icon over a related video of %s by %s to %i pixels', async (width, height, size) => {
        const $player = await createPlayer({ relatedVideos: [{ ...related(0), width, height }] });
        const overlay = () => items($player).first().children('div');

        // It is sized when the image has loaded.
        await expect.poll(() => overlay().hasClass(`ui-igplayer-related-video-hover-x${size}`)).toBe(true);
        expect(overlay().width()).toBe(size);
    });

    it('highlights the scroll button under the pointer when there are more videos than fit', async () => {
        const $player = await endedPlayer(10);
        const $right = part($player, '_rv_right');

        await hover($right);
        expect($right[0]).toHaveClass('ui-state-hover');
        await unhover($right);

        expect($right[0]).not.toHaveClass('ui-state-hover');
    });

    it('plays the related video that is clicked, with relatedvideoclick', async () => {
        const $player = await endedPlayer();
        const events = recordEvents($player, ['igvideoplayerrelatedvideoclick']);

        await click(items($player).eq(1));

        expect(video($player).getAttribute('src')).toBe('/media/related1.mp4');
        expect(video($player).paused).toBe(false);
        expect(part($player, '_rvcc')[0]).not.toBeVisible();
        expect(events).toHaveLength(1);
    });

    it('toggles full screen with the button of the related videos bar', async () => {
        const $player = await endedPlayer(2, { width: 800, height: 200 });
        const icon = () => part($player, '_rv_bar_fs_lbl')[0];
        expect(icon()).toHaveClass('ui-icon-arrow-4-diag');

        await click(part($player, '_rv_bar_fs'));
        expect(icon()).toHaveClass('ui-icon-closethick');
        expect($player.igVideoPlayer('option', 'fullscreen')).toBe(true);

        await click(part($player, '_rv_bar_fs'));
        expect(icon()).toHaveClass('ui-icon-arrow-4-diag');
        expect($player.igVideoPlayer('option', 'fullscreen')).toBe(false);
    });

    it('plays the video again from the start with the replay button of the bar', async () => {
        const $player = await endedPlayer(2, { width: 800, height: 200 });

        await click(part($player, '_rv_bar_replay'));

        expect(video($player).paused).toBe(false);
        expect(video($player).currentTime).toBe(0);
        expect(video($player).getAttribute('src')).toBe(SOURCES[1]);
    });
});
