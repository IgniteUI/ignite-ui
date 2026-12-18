// Vite plugin and Vitest browser commands that let specs load the product from its sources.
//
// The product scripts are classic scripts (AMD wrappers that fall back to globals, some relying on
// non-strict code), so they must not go through Vite's module transforms. This plugin serves them,
// their style sheets and images, and the jQuery builds byte for byte from disk at their real paths,
// for example `/src/js/modules/infragistics.ui.grid.paging.js`. Keeping the real paths
// lets V8 coverage map what ran back to the files.
import fs from 'node:fs';
import path from 'node:path';
import { coreBundle, dvBundle } from '../../../build/bundles.mjs';
import { JQUERY_LINES } from './jquery.mjs';
import { serveProductFolder } from './product-folder.mjs';
import { LIBRARIES, ROOT, SOURCES, resolve, resolveBundles } from './sources.mjs';

// The combined files the build makes, by name, as lists of the files they carry.
const BUNDLES = {
    core: () => coreBundle('./dist/RELEASE/debug', 'en'),
    dv: () => dvBundle('./dist/RELEASE/debug'),
};

const CONTENT_TYPES = {
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    // The package.json of a built package, for its "exports".
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.eot': 'application/vnd.ms-fontobject',
};

/** URL prefixes served from disk as they are: the sources, the jQuery builds and the libraries. */
export const RAW_PREFIXES = [...new Set([
    ...SOURCES.map(({ dir }) => `/${dir}/`),
    ...Object.values(JQUERY_LINES).flatMap((line) => Object.values(line).map((file) => `/${path.posix.dirname(file)}/`)),
    ...Object.values(LIBRARIES).map((file) => `/${path.posix.dirname(file)}/`),
    // The build output, for the ES module line and the specs in tests/spec/esm.
    '/dist/',
])];

function serveRaw(request, response, next) {
    let pathname;
    try {
        pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    } catch {
        next();
        return;
    }
    if (!RAW_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
        next();
        return;
    }
    const file = path.join(ROOT, pathname);
    const type = CONTENT_TYPES[path.extname(file).toLowerCase()];
    if (!file.startsWith(ROOT + path.sep) || !type || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
        response.statusCode = 404;
        response.end();
        return;
    }
    response.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-cache' });
    fs.createReadStream(file).pipe(response);
}

/** The Vite plugins the test server needs. */
export function igniteTestServer() {
    return [
        {
            name: 'ignite-ui:raw-sources',
            configureServer(server) {
                // Registered directly (not in a returned hook), so it runs before Vite's own
                // transform middleware.
                server.middlewares.use(serveProductFolder);
                server.middlewares.use(serveRaw);
            },
        },
    ];
}

// Whose turn it is to use the clipboard (see ../clipboard.js). The spec files of a run are open in one
// browser at the same time and share its clipboard; this server is the one place all of them talk to.
const clipboard = {
    /** The turn that has the clipboard, null when it is free. */
    owner: null,
    /** When that turn got it. */
    since: 0,
    /** The turns that asked for it and wait, in the order they first asked: `{ owner, seen }`. */
    waiting: [],
};

// A turn ends when its paste is done, or with its test at the latest, well within the tests' timeout
// (15 s). A turn older than this belongs to a spec file that went away (a closed or crashed page).
const CLIPBOARD_TURN_LIMIT = 20000;

// A waiting turn asks again every few milliseconds. One that has not asked for this long has given up
// (its test timed out) and must not hold up those behind it.
const CLIPBOARD_WAIT_LIMIT = 2000;

/** Commands the browser side calls through `commands` from `vitest/browser`. */
export const igniteCommands = {
    /**
     * Gives the clipboard to the turn `owner` if it is free and nobody asked for it earlier, and tells
     * whether `owner` has it now. A turn that is told no asks again; the turns are served in the order
     * they first asked, so a spec file that copies again and again does not keep the others waiting.
     */
    igClipboardTake(_context, owner) {
        const now = Date.now();
        if (clipboard.owner === owner) {
            return true;
        }
        if (clipboard.owner !== null && now - clipboard.since > CLIPBOARD_TURN_LIMIT) {
            clipboard.owner = null;
        }
        clipboard.waiting = clipboard.waiting
            .filter((turn) => turn.owner === owner || now - turn.seen <= CLIPBOARD_WAIT_LIMIT);
        let asking = clipboard.waiting.find((turn) => turn.owner === owner);
        if (asking) {
            asking.seen = now;
        } else {
            asking = { owner, seen: now };
            clipboard.waiting.push(asking);
        }
        if (clipboard.owner !== null || clipboard.waiting[0] !== asking) {
            return false;
        }
        clipboard.waiting.shift();
        clipboard.owner = owner;
        clipboard.since = now;
        return true;
    },
    /** Ends the turn `owner`: frees the clipboard if it has it, and stops it waiting if it does. */
    igClipboardGive(_context, owner) {
        if (clipboard.owner === owner) {
            clipboard.owner = null;
        }
        clipboard.waiting = clipboard.waiting.filter((turn) => turn.owner !== owner);
    },
    /** Moves the mouse out of the page, where it is over nothing; see parkPointer in ../input.js. */
    igParkPointer({ page }) {
        return page.mouse.move(-1, -1);
    },
    /** Resolves a load request into ordered script and style sheet URLs; see sources.mjs. */
    igResolve(_context, request) {
        return resolve(request);
    },
    /** Resolves combined files (`core`, `dv`) into the scripts they stand for; see resolveBundles. */
    igResolveBundles(_context, { bundles, ...request }) {
        return resolveBundles({
            ...request,
            bundles: bundles.map((name) => {
                if (!BUNDLES[name]) {
                    throw new Error(`Unknown bundle "${name}". Known: ${Object.keys(BUNDLES).join(', ')}.`);
                }
                return BUNDLES[name]();
            }),
        });
    },
};
