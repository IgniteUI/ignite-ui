// The build without the data visualization modules, which `npm run build` makes when their package is not installed,
// and `npm run build -- --without-dv` makes anyway: what it leaves out of the product, because it comes from
// @infragistics/ignite-ui-xplatform. That package is on a private feed, so a contributor who works from a fork does
// not have it.
//
// The lists name the files on purpose. Any other file a bundle list names and the build does not find is a
// module of this repository that was renamed or removed, and fails this build as it fails the product build.
import fs from 'node:fs';
import path from 'node:path';

/** Combined files made of the package's modules, all or almost all of them. They are left out. */
const COMBINED_FILES = new Set([
    'infragistics.dv.js',
    'infragistics.excel-bundled.js',
    'infragistics.scheduler-bundled.js',
    'infragistics.spreadsheet-bundled.js',
]);

/**
 * The package's modules in the other combined files, infragistics.core.js and infragistics.lob.js, which are
 * built without them. No module of this repository in those two files names one of them as a dependency. The
 * pivot controls take their data from the `olap` ones, so without them they are there but have nothing to show.
 */
const MODULES = new Set([
    'infragistics.ext_core.js',
    'infragistics.ext_collections.js',
    'infragistics.ext_collectionsExtended.js',
    'infragistics.ext_threading.js',
    'infragistics.ext_text.js',
    'infragistics.ext_io.js',
    'infragistics.ext_xml.js',
    'infragistics.ext_web.js',
    'infragistics.olap.js',
    'infragistics.olapxmladatasource.js',
    'infragistics.olapflatdatasource.js',
]);

/**
 * Takes what comes from the package out of the bundle configuration (`createBundleConfig`). Call it when the
 * modules of this repository are in `dist/`: a listed module that is there has moved to `src`, and stays in.
 * @param {object} concat The combined files, by name.
 * @returns {number} How many combined files were taken out.
 */
export function leaveOutDv(concat) {
    let removed = 0;
    for (const [name, target] of Object.entries(concat)) {
        if (!target.src) {
            continue;
        }
        if (COMBINED_FILES.has(path.posix.basename(target.dest))) {
            delete concat[name];
            removed += 1;
        } else {
            target.src = target.src.filter((file) => !MODULES.has(path.posix.basename(file)) || fs.existsSync(file));
        }
    }
    return removed;
}
