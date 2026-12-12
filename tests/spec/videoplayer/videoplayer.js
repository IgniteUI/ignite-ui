// Page object for igVideoPlayer, with a fake media element (fake-media.js) in place of real video.
//
// `loadPlayer()` loads igVideoPlayer and makes every <video> element the player creates for itself
// a fake one (it wraps `_createVideoElement`, which still creates the element). A player created on
// a <video> of the page uses that element: `createPlayerOnVideo` makes it fake first.
//
// The player picks a source by asking a new <video> which formats it plays (`canPlayType`). The test
// browser has none of the codecs it asks about (H.264, Theora, VP8 with Vorbis), so `loadPlayer()`
// also makes the page answer "maybe" for those three, as a browser with them does; any other format
// gets the browser's own answer.
//
// The player's parts have ids that start with the player's id: `_video`, `_ctrls` (the control bar:
// `_ctrls_play`, the slider `_ctrls_s` over the buffer bar `_ctrls_pb`, the label `_ctrls_pl`, the
// volume button `_ctrls_vc_btn` and slider `_ctrls_vs`, the full screen button `_ctrls_fs_btn`),
// `_title_ctrls` (the title bar shown before the first play), `_play` (the big play button),
// `_waiting`, `_seek_tooltip`, `_bookmarks`, `_banner_grid<n>`, `_ad_msg_c`, `_rvc` (related videos).
import { fixture, loadIgnite, track, uniqueId } from '#harness';
import { DURATION, SUPPORTED, fakeMedia } from './fake-media.js';

export { DURATION };

const jq = () => window.jQuery;

/** A 1×1 GIF, for posters, banners and related videos: no request leaves the page. */
export const IMAGE = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

/** The sources of the video the players play: one per format the player knows. */
export const SOURCES = ['/media/dartmoor.mov', '/media/dartmoor.mp4', '/media/dartmoor.webm', '/media/dartmoor.ogv'];

/** Loads igVideoPlayer and makes the <video> elements it creates fake. Returns `$`. */
export async function loadPlayer() {
    const $ = await loadIgnite({ modules: ['igVideoPlayer'] });
    const canPlayType = HTMLMediaElement.prototype.canPlayType;
    if (!canPlayType.isFake) {
        HTMLMediaElement.prototype.canPlayType = function (type) {
            return SUPPORTED.includes(type) ? 'maybe' : canPlayType.call(this, type);
        };
        HTMLMediaElement.prototype.canPlayType.isFake = true;
    }
    const proto = $.ui.igVideoPlayer.prototype;
    if (!proto._createVideoElement.isFake) {
        const original = proto._createVideoElement;
        proto._createVideoElement = function (id) {
            const $video = original.call(this, id);
            // In a spec that makes the page look like a browser without video, it is not an element.
            if ($video[0] instanceof HTMLVideoElement) {
                fakeMedia($video[0]);
            }
            return $video;
        };
        proto._createVideoElement.isFake = true;
    }
    return $;
}

/** The options of a plain player: 800×340, no browser controls, no autoplay, no autohide. */
export const BASIC = {
    sources: SOURCES, width: 800, height: 340, posterUrl: IMAGE, fullscreen: false, browserControls: false, autoplay: false, muted: false, autohide: false,
};

/**
 * Creates an igVideoPlayer with `BASIC` and `options` on a `<div>` in the fixture, and resolves once
 * its video's metadata has loaded (when it has a source). Destroyed after the test.
 */
export async function createPlayer(options = {}, { id = uniqueId('player') } = {}) {
    const $player = jq()('<div></div>').attr('id', id).appendTo(fixture());
    track($player, 'igVideoPlayer');
    $player.igVideoPlayer({ ...BASIC, ...options });
    const media = video($player);
    if (media?.getAttribute('src')) {
        await media.loaded();
    }
    return $player;
}

/** Creates an igVideoPlayer on a fake `<video>` in the fixture; destroyed after the test. */
export function createPlayerOnVideo(options, { id = uniqueId('video'), attributes = {} } = {}) {
    const $video = jq()('<video></video>').attr({ id, ...attributes }).appendTo(fixture());
    fakeMedia($video[0]);
    track($video, 'igVideoPlayer');
    $video.igVideoPlayer(options);
    return $video;
}

const part = ($player, suffix) => jq()(`#${$player.attr('id')}${suffix}`);
/** The fake <video> of the player. */
export const video = ($player) => part($player, '_video')[0];
export const titleBar = ($player) => part($player, '_title_ctrls');
export const titlePlayButton = ($player) => part($player, '_title_ctrls_play');
export const controls = ($player) => part($player, '_ctrls');
export const playButton = ($player) => part($player, '_ctrls_play');
/** The icon of the play button of the control bar: ui-icon-play or ui-icon-pause. */
export const playIcon = ($player) => playButton($player).children().first();
export const slider = ($player) => part($player, '_ctrls_s');
export const sliderHandle = ($player) => slider($player).children('.ui-igslider-handle');
export const bufferBar = ($player) => part($player, '_ctrls_pb');
export const progressLabel = ($player) => part($player, '_ctrls_pl');
export const volumeButton = ($player) => part($player, '_ctrls_vc_btn');
export const volumeSlider = ($player) => part($player, '_ctrls_vs');
export const fullscreenButton = ($player) => part($player, '_ctrls_fs_btn');
export const bigPlayButton = ($player) => part($player, '_play');
export const waitingIndicator = ($player) => part($player, '_waiting');
export const seekTooltip = ($player) => part($player, '_seek_tooltip');
export const bookmarkArea = ($player) => part($player, '_bookmarks');
export const banner = ($player, index = 0) => part($player, `_banner_grid${index}`);
export const adMessage = ($player) => part($player, '_ad_msg_c');
