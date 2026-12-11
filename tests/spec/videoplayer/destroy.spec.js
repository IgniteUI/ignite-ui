// igVideoPlayer destroy: a <div> is emptied and keeps the page's own handlers, a <video> gets back
// what it had, and nothing of the player stays behind in the page (tooltips in <body>, handlers on
// document, the full screen class).
import { describe, expect, it, vi } from 'vitest';
import { click, delay, fixture } from '#harness';
import { BASIC, IMAGE, createPlayer, createPlayerOnVideo, loadPlayer, slider } from './videoplayer.js';

const $ = await loadPlayer();

/** The handlers jQuery holds on document for `type`. */
const handlers = (type) => ($._data(document, 'events')?.[type] ?? []).length;

const EVERYTHING = {
    title: 'Welcome', muted: true, autohide: true,
    banners: [{ imageUrl: IMAGE, link: 'javascript:void(0)', times: [5], visible: false, closeBanner: true, animate: false, autohide: false, width: '350px', height: '40px' }],
    commercials: {
        embeddedCommercials: [{ startTime: 20, endTime: 30, title: 'Ad', link: 'http://www.neowin.net' }], showBookmarks: true,
        adMessage: { animate: false, autoHide: false, hideDelay: 20000 },
        linkedCommercials: [{ sources: ['/media/quince.mp4'], startTime: 150, title: 'Linked', link: 'http://quince.infragistics.com/' }],
    },
    bookmarks: [{ title: 'mark1', description: 'A field.', time: 120 }],
    relatedVideos: [{ imageUrl: IMAGE, title: 'Related', css: 'relatedVideosBanner', sources: ['/media/related.mp4'] }],
};

describe('igVideoPlayer destroy', () => {
    it.each([
        ['a plain player', {}],
        ['a player that autoplays muted', { autoplay: true, muted: true }],
        ['a player with banners, commercials, bookmarks and related videos', EVERYTHING],
    ])('empties the <div> of %s', async (name, options) => {
        const $player = await createPlayer(options);
        $player.igVideoPlayer('togglePlay');

        $player.igVideoPlayer('destroy');

        expect($player.children()).toHaveLength(0);
        expect($player.data('igVideoPlayer')).toBeUndefined();
    });

    it('keeps the handlers of the page on its element', async () => {
        const $player = await createPlayer();
        let clicks = 0;
        $player.on('click', () => {
            clicks += 1;
        });

        $player.igVideoPlayer('destroy');
        await click($player.css({ width: 100, height: 50 }));

        expect(clicks).toBe(1);
    });

    it('gives a <video> back its size, attributes and its place in the page', () => {
        const { linkedCommercials, ...commercials } = EVERYTHING.commercials;
        const $video = createPlayerOnVideo(
            { ...BASIC, ...EVERYTHING, commercials, width: 800, height: 340, muted: true, volume: 0.4 },
            { attributes: { controls: '', preload: 'none', poster: IMAGE } },
        );
        const $parent = $video.parent();
        expect($video[0].muted).toBe(true);

        $video.igVideoPlayer('destroy');

        expect($video.prop('controls')).toBe(true);
        expect($video.prop('preload')).toBe('none');
        expect($video.attr('poster')).toBe(IMAGE);
        expect($video[0].muted).toBe(false);
        expect($video[0].volume).toBe(1);

        expect($video.parent()[0]).toBe(fixture());
        expect($parent[0].isConnected).toBe(false);
        expect($video[0]).not.toHaveClass('ui-igplayer-video');
        expect($video.width()).not.toBe(800);
        expect($video.height()).not.toBe(340);
        expect($video.siblings()).toHaveLength(0);
    });

    // Known bug VIDEOPLAYER-COMMERCIAL-VIDEO, #2406 (tests/README.md): destroy removes what it added
    // around a <video> except other <video> elements, so the video of the linked commercials stays in
    // the page with its handlers, which keep the destroyed player.
    it('takes away the video of its linked commercials when it is on a <video>', () => {
        const $video = createPlayerOnVideo({ ...BASIC, commercials: EVERYTHING.commercials });
        const id = $video.attr('id');
        expect($(`#${id}_com_video`)).toHaveLength(1);

        $video.igVideoPlayer('destroy');

        expect($(`#${id}_com_video`)).toHaveLength(0);
    });

    it('takes away the video of its linked commercials when it is on a <div>', async () => {
        const $player = await createPlayer({ commercials: EVERYTHING.commercials });
        const id = $player.attr('id');
        expect($(`#${id}_com_video`)).toHaveLength(1);

        $player.igVideoPlayer('destroy');

        expect($(`#${id}_com_video`)).toHaveLength(0);
    });

    it('takes away the tooltips it added to <body>', async () => {
        const $player = await createPlayer({ ...EVERYTHING, autohide: false });
        $player.igVideoPlayer('togglePlay');
        const id = $player.attr('id');
        const tooltips = () => $('body').children(`[id^="${id}"]`);

        $player.igVideoPlayer('destroy');

        expect(tooltips()).toHaveLength(0);
    });

    // Known bug VIDEOPLAYER-STATE-TIMER, #2393 (tests/README.md): the player schedules its first check
    // of the video 200 ms after it is created without keeping the timer, so destroy cannot cancel it,
    // and each check schedules the next. The spy does not schedule, so the leak stops after one check
    // (also for the players of the tests above, which leak the same way).
    it('does not check its video any more when it is destroyed right after it is created', async () => {
        const check = vi.spyOn($.ui.igVideoPlayer.prototype, '_onVideoStateChange').mockImplementation(() => {});
        try {
            const $player = await createPlayer();
            const player = $player.data('igVideoPlayer');
            $player.igVideoPlayer('destroy');

            await delay(500);

            expect(check.mock.contexts.filter((context) => context === player)).toHaveLength(0);
        } finally {
            check.mockRestore();
        }
    });

    it('removes its handler from document', async () => {
        const before = handlers('contextmenu');
        const $player = await createPlayer();
        expect(handlers('contextmenu')).toBe(before + 1);

        $player.igVideoPlayer('destroy');

        expect(handlers('contextmenu')).toBe(before);
    });

    it('takes the full screen class off <body> when it is destroyed in full screen', async () => {
        const $player = await createPlayer({ fullscreen: true });
        expect(document.body).toHaveClass('ui-igplayer-full-screen-mode');

        $player.igVideoPlayer('destroy');

        expect(document.body).not.toHaveClass('ui-igplayer-full-screen-mode');
    });
});

describe('igSlider destroy', () => {
    it('takes away the tooltip of its bookmarks', () => {
        const $slider = $('<div></div>').attr('id', 'bookmarks-slider').appendTo(fixture());
        $slider.igSlider({ value: 0, bookmarks: [{ value: 0, title: 'PH 0' }, { value: 1, title: 'PH 1' }] });

        $slider.igSlider('destroy');

        expect($('#bookmarks-slider_tooltip')).toHaveLength(0);
    });

    it('takes away the tooltip of the progress slider of a player', async () => {
        const $player = await createPlayer({ bookmarks: EVERYTHING.bookmarks });
        $player.igVideoPlayer('togglePlay');
        const id = slider($player).attr('id');

        $player.igVideoPlayer('destroy');

        expect($(`#${id}_tooltip`)).toHaveLength(0);
    });
});
