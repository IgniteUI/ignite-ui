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

/** Commands the browser side calls through `commands` from `vitest/browser`. */
export const igniteCommands = {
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
