// igVideoPlayer banners: what a banner renders, showing it at its times and closing it, and opening
// its link on a click.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { click, recordEvents } from '#harness';
import { DURATION, IMAGE, banner, createPlayer, loadPlayer, video } from './videoplayer.js';

const $ = await loadPlayer();

const BANNER = {
    imageUrl: IMAGE, link: 'https://www.infragistics.com/products/ignite-ui', times: [5, 20, 60], visible: false, closeBanner: true, animate: false,
    autohide: false, width: '350px', height: '40px',
};

/** A player with the banner, which has played and paused. */
async function bannerPlayer(options = {}) {
    const $player = await createPlayer({ title: 'Welcome to Green Field video...', autohide: true, banners: [{ ...BANNER, ...options }] });
    $player.igVideoPlayer('togglePlay');
    $player.igVideoPlayer('togglePlay');
    return $player;
}

const closeButton = ($player) => $(`#${$player.attr('id')}_banner_grid0_banner_close`);

afterEach(() => {
    vi.restoreAllMocks();
});

describe('igVideoPlayer banners', () => {
    it('renders a banner with its image and a close button', async () => {
        const $player = await bannerPlayer();

        expect(banner($player)[0]).toHaveClass('ui-igplayer-banner');
        expect(banner($player).find('img')).toHaveLength(1);
        expect(banner($player).find('img').attr('src')).toBe(IMAGE);
        expect(closeButton($player)[0]).toHaveClass('ui-igbutton', 'ui-button-icon-only');
        expect(closeButton($player).find('span.ui-icon')[0]).toHaveClass('ui-icon-close');
    });

    it('shows the banner at one of its times, and hides it on its close button, with the events', async () => {
        const $player = await bannerPlayer();
        const events = recordEvents($player, ['igvideoplayerbannervisible', 'igvideoplayerbannerhidden']);
        expect(banner($player)[0]).not.toBeVisible();

        video($player).advanceTo(5);
        await expect.poll(() => banner($player).is(':visible')).toBe(true);
        await click(closeButton($player));

        await expect.poll(() => banner($player).is(':visible')).toBe(false);
        expect(events.map(({ type }) => type)).toEqual(['igvideoplayerbannervisible', 'igvideoplayerbannerhidden']);
    });

    it('fades the banner in when it is animated', async () => {
        const $player = await bannerPlayer({ animate: true, duration: 50 });

        video($player).advanceTo(5);

        await expect.poll(() => banner($player).is(':visible')).toBe(true);
    });

    it('shows the banner again when the video plays again after its end', async () => {
        const $player = await bannerPlayer({ times: [5] });
        const media = video($player);
        $player.igVideoPlayer('play');
        media.advanceTo(5);
        await expect.poll(() => banner($player).is(':visible')).toBe(true);
        await click(closeButton($player));
        await expect.poll(() => banner($player).is(':visible')).toBe(false);

        media.advanceTo(DURATION);
        $player.igVideoPlayer('play');
        media.advanceTo(5);

        await expect.poll(() => banner($player).is(':visible')).toBe(true);
    });

    it('opens its link in a new window on a click, with bannerclick', async () => {
        const open = vi.spyOn(window, 'open').mockReturnValue(null);
        const $player = await bannerPlayer();
        const events = recordEvents($player, ['igvideoplayerbannerclick']);
        video($player).advanceTo(5);
        await expect.poll(() => banner($player).is(':visible')).toBe(true);

        await click(banner($player));

        expect(open).toHaveBeenCalledExactlyOnceWith(BANNER.link, '_blank');
        expect(events).toHaveLength(1);
    });
});
