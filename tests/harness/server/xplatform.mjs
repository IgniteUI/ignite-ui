// The specs that cannot run without the data visualization modules. Those come from the xplatform package,
// @infragistics/ignite-ui-xplatform, on a private feed, and `npm ci` goes on without it when it cannot
// download it. A contributor without access to the feed runs the other specs (vitest.config.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, SOURCES } from './sources.mjs';

/**
 * The specs of the package's controls, and of the modules of `src` that are built on them. A new spec that
 * loads one of these has to match a line here.
 */
const SPECS = [
    'tests/spec/bundles/**',
    'tests/spec/chart/**',
    'tests/spec/gauge/**',
    'tests/spec/gridexcelexporter/**',
    'tests/spec/harness/product-folder.spec.js',
    'tests/spec/knockout/datachart/**',
    'tests/spec/loader/wildcards.spec.js',
    'tests/spec/olap/**',
    'tests/spec/pivotdataselector/**',
    'tests/spec/scheduler/**',
    'tests/spec/zoombar/**',
];

/** Whether the package is installed. */
export function hasXplatform() {
    return fs.existsSync(path.join(ROOT, SOURCES.find(({ name }) => name === 'xplat').dir));
}

/**
 * The specs to leave out of the run: none when the package is there. On CI a missing package fails the run,
 * so that an expired token cannot pass for a green one, unless the workflow says that it runs without the
 * package (WITHOUT_XPLATFORM), as it does for a fork.
 */
export function specsToLeaveOut() {
    if (hasXplatform()) {
        return [];
    }
    if (process.env.CI && process.env.WITHOUT_XPLATFORM !== 'true') {
        throw new Error('@infragistics/ignite-ui-xplatform is not installed. `npm ci` skips it when it cannot ' +
            'download it: check the token of the private feed.');
    }
    console.warn('\n@infragistics/ignite-ui-xplatform is not installed, so the specs of the charts, the gauges, the ' +
        'OLAP data sources,\nthe scheduler, the Excel exporter and the zoom bar do not run (tests/README.md, ' +
        '"Without the private package").\n');
    return SPECS;
}
