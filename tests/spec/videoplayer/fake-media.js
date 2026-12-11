// A stand-in for the media of a <video> element, for the igVideoPlayer specs.
//
// The specs cannot play real videos: the sources the old page used are on remote servers, and
// playback in the test browser depends on codecs and timing. `fakeMedia(video)` turns a real
// <video> element into one that plays a 260 second video with no data: its media properties and
// methods (paused, currentTime, duration, buffered, volume, muted, play, pause, load,
// canPlayType…) are replaced on the element, and it fires the media events (play, playing,
// pause, timeupdate, seeking, seeked, progress, waiting, ended, volumechange, loadedmetadata) as
// real DOM events. Setting `src` loads it: the metadata (the duration) on a later task, as in a
// browser (`await video.loaded()`). Time moves only when the spec says so: `advanceTo(seconds)`, `bufferTo(seconds)`,
// `waitForData()`, `resumeData()`. The element stays a real <video>, so the player's markup and
// styles are what users get.

export const DURATION = 260;
const MEDIA_EVENTS = ['abort', 'canplay', 'canplaythrough', 'durationchange', 'emptied', 'ended', 'error', 'loadeddata', 'loadedmetadata', 'loadstart',
    'pause', 'play', 'playing', 'progress', 'ratechange', 'seeked', 'seeking', 'stalled', 'suspend', 'timeupdate', 'volumechange', 'waiting'];
export const SUPPORTED = ['video/mp4; codecs="avc1.42E01E, mp4a.40.2"', 'video/ogg; codecs="theora, vorbis"', 'video/webm; codecs="vp8, vorbis"'];

function timeRanges(ranges) {
    return {
        length: ranges.length,
        start: (index) => ranges[index][0],
        end: (index) => ranges[index][1],
    };
}

/**
 * Turns `video` (a <video> element) into a fake media element and returns it. `canPlay: false`
 * makes it play none of the formats the player asks about.
 */
export function fakeMedia(video, { canPlay = true } = {}) {
    const state = {
        paused: true, ended: false, currentTime: 0, duration: NaN, loaded: false, src: '', currentSrc: '', buffered: [[0, 0]],
        volume: 1, muted: false, seeking: false, readyState: 0, loop: false, autoplay: false,
    };
    const fire = (type) => {
        const event = new Event(type);
        event.fromFakeMedia = true;
        video.dispatchEvent(event);
    };
    // The element still loads its src, which is not there (404), and fires the browser's own media
    // events (loadstart, error, emptied…): they are stopped before the player sees them.
    for (const type of MEDIA_EVENTS) {
        video.addEventListener(type, (event) => {
            if (!event.fromFakeMedia) {
                event.stopImmediatePropagation();
            }
        }, true);
    }
    const define = (name, get, set) => Object.defineProperty(video, name, { configurable: true, get, set });

    define('paused', () => state.paused);
    define('ended', () => state.ended);
    define('duration', () => state.duration);
    define('seeking', () => state.seeking);
    define('readyState', () => state.readyState);
    define('currentSrc', () => state.currentSrc);
    define('buffered', () => timeRanges(state.buffered));
    define('seekable', () => timeRanges([[0, Number.isNaN(state.duration) ? 0 : state.duration]]));
    define('played', () => timeRanges([[0, state.currentTime]]));
    define('loop', () => state.loop, (value) => {
        state.loop = Boolean(value);
    });
    define('autoplay', () => state.autoplay, (value) => {
        state.autoplay = Boolean(value);
    });
    define('volume', () => state.volume, (value) => {
        state.volume = value;
        fire('volumechange');
    });
    define('muted', () => state.muted, (value) => {
        state.muted = Boolean(value);
        fire('volumechange');
    });
    define('currentTime', () => state.currentTime, (value) => {
        state.seeking = true;
        fire('seeking');
        state.currentTime = Math.max(0, Math.min(Number(value), Number.isNaN(state.duration) ? 0 : state.duration));
        state.seeking = false;
        fire('timeupdate');
        fire('seeked');
    });
    define('src', () => state.src, (value) => video.setAttribute('src', value));

    video.canPlayType = (type) => (canPlay && SUPPORTED.includes(type) ? 'maybe' : '');
    const loadNow = () => {
        if (state.loaded) {
            return;
        }
        state.loaded = true;
        state.duration = DURATION;
        state.readyState = 4;
        fire('loadedmetadata');
        fire('durationchange');
        fire('canplay');
    };
    // Like a browser, it has the duration only once the metadata has loaded, on a later task.
    video.load = () => {
        state.currentSrc = video.getAttribute('src') ?? '';
        state.loaded = false;
        state.duration = NaN;
        state.readyState = 0;
        state.currentTime = 0;
        state.ended = false;
        setTimeout(loadNow);
    };
    /** Resolves once the metadata has loaded. */
    video.loaded = () => new Promise((resolve) => {
        const check = () => (state.loaded ? resolve() : setTimeout(check));
        check();
    });
    video.play = () => {
        loadNow();
        if (state.ended) {
            state.ended = false;
            state.currentTime = 0;
        }
        if (state.paused) {
            state.paused = false;
            fire('play');
            fire('playing');
        }
        return Promise.resolve();
    };
    video.pause = () => {
        if (!state.paused) {
            state.paused = true;
            fire('pause');
        }
    };

    /** Plays on to `seconds`: the time moves there; at the end the video ends (or starts again with loop). */
    video.advanceTo = (seconds) => {
        loadNow();
        state.currentTime = Math.min(seconds, state.duration);
        fire('timeupdate');
        if (state.currentTime >= state.duration) {
            if (state.loop) {
                state.currentTime = 0;
                fire('timeupdate');
            } else {
                state.ended = true;
                state.paused = true;
                fire('pause');
                fire('ended');
            }
        }
    };
    /** The browser has the video up to `seconds`. */
    video.bufferTo = (seconds) => {
        state.buffered = [[0, seconds]];
        fire('progress');
    };
    /** Playback stops for lack of data, and goes on again. */
    video.waitForData = () => fire('waiting');
    video.resumeData = () => fire('playing');

    // Setting src (as jQuery's attr does) loads the new video at once, as the old page's stand-in did.
    video.setAttribute = (name, value) => {
        HTMLElement.prototype.setAttribute.call(video, name, value);
        if (name === 'src' && String(value) !== state.currentSrc) {
            state.src = String(value);
            video.load();
            if (state.autoplay) {
                video.play();
            }
        }
    };
    return video;
}
