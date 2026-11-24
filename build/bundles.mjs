// Bundle definitions for the product build: which modules go into which combined file, and how
// each file is prepared before it is combined. The lists are order-sensitive.
import { expand } from './fs-utils.mjs';

// The configuration created last; the locale processing functions read their own target from it.
let current;

/**
 * Prepare bundles for each localization
 */
function buildLocaleBundles() {
    var locales = ['bg', 'cs', 'da', 'de', 'en', 'es', 'fr', 'hu', 'it', 'ja', 'nb', 'nl', 'pl', 'pt', 'ro', 'ru', 'sv', 'tr', 'zh-Hans', 'zh-Hant'],
        newFiles = {}, i;

    for (i = 0; i < locales.length; i++) {
        newFiles['./dist/RELEASE/en/js/i18n/infragistics-' + locales[i] + '.js'] = './dist/RELEASE/en/js/modules/i18n/*-' + locales[i] + '.js';
        newFiles['./dist/RELEASE/ja/js/i18n/infragistics-' + locales[i] + '.js'] = './dist/RELEASE/ja/js/modules/i18n/*-' + locales[i] + '.js';
        newFiles['./dist/TRIAL/en/js/i18n/infragistics-' + locales[i] + '.js'] = './dist/TRIAL/en/js/modules/i18n/*-' + locales[i] + '.js';
        newFiles['./dist/TRIAL/ja/js/i18n/infragistics-' + locales[i] + '.js'] = './dist/TRIAL/ja/js/modules/i18n/*-' + locales[i] + '.js';
        newFiles['./dist/RELEASE/debug/js/i18n/infragistics-' + locales[i] + '.js'] = './dist/RELEASE/debug/js/modules/i18n/*-' + locales[i] + '.js';
    }
    return newFiles;
}

/**
 * Returns source files for the core bundle
 * @param {string} rootPath The root source path, like "./dist/RELEASE/debug"
 * @param {string} locale Locale name to combine in file (en|ja)
 * @param {bool} trial Add licensing file
 */
export function coreBundle(rootPath, locale, trial) {
    var files = [
        `${rootPath}/js/i18n/infragistics-${locale}.js`,
        `${rootPath}/js/modules/infragistics.util.js`,
        `${rootPath}/js/modules/infragistics.util.jquery.js`,
        `${rootPath}/js/modules/infragistics.datasource.js`,
        `${rootPath}/js/modules/infragistics.templating.js`,
        `${rootPath}/js/modules/infragistics.templating.advanced.js`,
        `${rootPath}/js/modules/infragistics.ui.widget.js`,
        `${rootPath}/js/modules/infragistics.ui.shared.js`,
        `${rootPath}/js/modules/infragistics.ui.scroll.js`,
        `${rootPath}/js/modules/infragistics.ext_core.js`,
        `${rootPath}/js/modules/infragistics.ext_collections.js`,
        // The file name has a capital E; on a case-sensitive file system a lower-case name is
        // not found and the module would silently drop out of infragistics.core.js.
        `${rootPath}/js/modules/infragistics.ext_collectionsExtended.js`,
        `${rootPath}/js/modules/infragistics.ext_threading.js`,
        `${rootPath}/js/modules/infragistics.ext_text.js`,
        `${rootPath}/js/modules/infragistics.ext_io.js`,
        `${rootPath}/js/modules/infragistics.ext_xml.js`,
        `${rootPath}/js/modules/infragistics.ext_web.js`,
    ];
    if (locale === 'ja') {
        files.push(`${rootPath}/js/modules/i18n/regional/infragistics.ui.regional-ja.js`);
    }
    if (trial) {
        files.push('./Source/ClientUI/js/modules/licensing.js');
    }

    return files;
}

/**
 * Returns source files for the LoB bundle
 * @param {string} rootPath The root source path, like "./dist/RELEASE/debug"
 * @param {bool} trial Add licensing file
 */
function lobBundle(rootPath, trial) {
    var files = [
        `${rootPath}/js/modules/infragistics.ui.combo.js`,
        `${rootPath}/js/modules/infragistics.ui.dialog.js`,
        `${rootPath}/js/modules/infragistics.ui.popover.js`,
        `${rootPath}/js/modules/infragistics.ui.notifier.js`,
        `${rootPath}/js/modules/infragistics.ui.editors.js`,
        `${rootPath}/js/modules/infragistics.ui.tree.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.framework.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.shared.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.columnfixing.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.columnmoving.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.featurechooser.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.filtering.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.groupby.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.hiding.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.hierarchical.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.cellmerging.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.appendrowsondemand.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.multicolumnheaders.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.paging.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.resizing.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.responsive.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.rowselectors.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.selection.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.sorting.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.summaries.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.tooltips.js`,
        `${rootPath}/js/modules/infragistics.ui.grid.updating.js`,
        `${rootPath}/js/modules/infragistics.ui.layoutmanager.js`,
        `${rootPath}/js/modules/infragistics.ui.splitter.js`,
        `${rootPath}/js/modules/infragistics.ui.splitbutton.js`,
        `${rootPath}/js/modules/infragistics.olap.js`,
        `${rootPath}/js/modules/infragistics.olapxmladatasource.js`,
        `${rootPath}/js/modules/infragistics.olapflatdatasource.js`,
        `${rootPath}/js/modules/infragistics.ui.pivot.shared.js`,
        `${rootPath}/js/modules/infragistics.ui.pivotdataselector.js`,
        `${rootPath}/js/modules/infragistics.ui.pivotgrid.js`,
        `${rootPath}/js/modules/infragistics.ui.pivotview.js`,
        `${rootPath}/js/modules/infragistics.ui.rating.js`,
        `${rootPath}/js/modules/infragistics.ui.toolbarbutton.js`,
        `${rootPath}/js/modules/infragistics.ui.colorpicker.js`,
        `${rootPath}/js/modules/infragistics.ui.colorpickersplitbutton.js`,
        `${rootPath}/js/modules/infragistics.ui.toolbar.js`,
        `${rootPath}/js/modules/infragistics.ui.tilemanager.js`,
        `${rootPath}/js/modules/infragistics.ui.upload.js`,
        `${rootPath}/js/modules/infragistics.ui.validator.js`,
        `${rootPath}/js/modules/infragistics.ui.htmleditor.js`,
        `${rootPath}/js/modules/infragistics.ui.videoplayer.js`,
        `${rootPath}/js/modules/infragistics.ui.treegrid.js`,
        `${rootPath}/js/modules/infragistics.ui.treegrid.columnfixing.js`,
        `${rootPath}/js/modules/infragistics.ui.treegrid.filtering.js`,
        `${rootPath}/js/modules/infragistics.ui.treegrid.hiding.js`,
        `${rootPath}/js/modules/infragistics.ui.treegrid.multicolumnheaders.js`,
        `${rootPath}/js/modules/infragistics.ui.treegrid.paging.js`,
        `${rootPath}/js/modules/infragistics.ui.treegrid.selection.js`,
        `${rootPath}/js/modules/infragistics.ui.treegrid.sorting.js`,
        `${rootPath}/js/modules/infragistics.ui.treegrid.tooltips.js`,
        `${rootPath}/js/modules/infragistics.ui.treegrid.updating.js`,
        `${rootPath}/js/modules/infragistics.ui.treegrid.rowselectors.js`,
        `${rootPath}/js/modules/infragistics.ui.treegrid.columnmoving.js`,
        `${rootPath}/js/modules/infragistics.ui.treegrid.resizing.js`,
    ];

    if (trial) {
        files.push('./Source/ClientUI/js/modules/licensing.js');
    }

    return files;
}

/**
 * Returns source files for the DV bundle
 * @param {string} rootPath The root source path, like "./dist/RELEASE/debug"
 * @param {bool} trial Add licensing file
 */
export function dvBundle(rootPath, trial) {
    var files = [
        `${rootPath}/js/modules/infragistics.ext_ui.js`,
        `${rootPath}/js/modules/infragistics.dv_jquerydom.js`,
        `${rootPath}/js/modules/infragistics.dv_core.js`,
        `${rootPath}/js/modules/infragistics.dv_geometry.js`,
        `${rootPath}/js/modules/infragistics.dv_datasource.js`,
        `${rootPath}/js/modules/infragistics.dv_dataseriesadapter.js`,
        `${rootPath}/js/modules/infragistics.dv_geo.js`,
        `${rootPath}/js/modules/infragistics.dv_opd.js`,
        `${rootPath}/js/modules/infragistics.dv_interactivity.js`,
        `${rootPath}/js/modules/infragistics.dv_visualdata.js`,
        // The base types the js/modules/encoding/infragistics.encoding_*.js files build on, such as
        // the Shift_JIS one a QR code uses. Without them those files fail when loaded after this
        // bundle (Infragistics-Developer-Tools/dev-tools#4210).
        `${rootPath}/js/modules/encoding/infragistics.encoding.core.js`,
        `${rootPath}/js/modules/infragistics.legend.js`,
        `${rootPath}/js/modules/infragistics.datachart_core.js`,
        `${rootPath}/js/modules/infragistics.datachart_extendedaxes.js`,
        `${rootPath}/js/modules/infragistics.datachart_categorycore.js`,
        `${rootPath}/js/modules/infragistics.datachart_category.js`,
        `${rootPath}/js/modules/infragistics.datachart_verticalcategory.js`,
        `${rootPath}/js/modules/infragistics.datachart_rangecategory.js`,
        `${rootPath}/js/modules/infragistics.datachart_financial.js`,
        `${rootPath}/js/modules/infragistics.datachart_extendedfinancial.js`,
        `${rootPath}/js/modules/infragistics.datachart_scatter.js`,
        `${rootPath}/js/modules/infragistics.datachart_polar.js`,
        `${rootPath}/js/modules/infragistics.datachart_radial.js`,
        `${rootPath}/js/modules/infragistics.datachart_stacked.js`,
        `${rootPath}/js/modules/infragistics.datachart_shape.js`,
        `${rootPath}/js/modules/infragistics.datachart_annotation.js`,
        `${rootPath}/js/modules/infragistics.datachart_interactivity.js`,
        `${rootPath}/js/modules/infragistics.datachart_visualdata.js`,
        `${rootPath}/js/modules/infragistics.datachart_domainChart.js`,
        `${rootPath}/js/modules/infragistics.categorychart.js`,
        `${rootPath}/js/modules/infragistics.piechart.js`,
        `${rootPath}/js/modules/infragistics.doughnutchart.js`,
        `${rootPath}/js/modules/infragistics.funnelchart.js`,
        `${rootPath}/js/modules/infragistics.geographicmap_core.js`,
        `${rootPath}/js/modules/infragistics.radialgauge.js`,
        `${rootPath}/js/modules/infragistics.radialmenu.js`,
        `${rootPath}/js/modules/infragistics.bulletgraph.js`,
        `${rootPath}/js/modules/infragistics.lineargauge.js`,
        `${rootPath}/js/modules/infragistics.sparkline.js`,
        `${rootPath}/js/modules/infragistics.barcode_core.js`,
        `${rootPath}/js/modules/infragistics.barcode_qrcodebarcode.js`,
        `${rootPath}/js/modules/infragistics.shapechart.js`,
        `${rootPath}/js/modules/infragistics.dvcommonwidget.js`,
        `${rootPath}/js/modules/infragistics.ui.basechart.js`,
        `${rootPath}/js/modules/infragistics.zoomslider_core.js`,
        `${rootPath}/js/modules/infragistics.financialchart.js`,
        `${rootPath}/js/modules/infragistics.ui.chartlegend.js`,
        `${rootPath}/js/modules/infragistics.ui.datalegend.js`,
        `${rootPath}/js/modules/infragistics.ui.chart.js`,
        `${rootPath}/js/modules/infragistics.ui.categorychart.js`,
        `${rootPath}/js/modules/infragistics.ui.doughnutchart.js`,
        `${rootPath}/js/modules/infragistics.ui.funnelchart.js`,
        `${rootPath}/js/modules/infragistics.ui.zoomslider.js`,
        `${rootPath}/js/modules/infragistics.ui.financialchart.js`,
        `${rootPath}/js/modules/infragistics.ui.radialgauge.js`,
        `${rootPath}/js/modules/infragistics.ui.radialmenu.js`,
        `${rootPath}/js/modules/infragistics.ui.bulletgraph.js`,
        `${rootPath}/js/modules/infragistics.ui.lineargauge.js`,
        `${rootPath}/js/modules/infragistics.ui.map.js`,
        `${rootPath}/js/modules/infragistics.ui.sparkline.js`,
        `${rootPath}/js/modules/infragistics.ui.qrcodebarcode.js`,
        `${rootPath}/js/modules/infragistics.ui.shapechart.js`,
        `${rootPath}/js/modules/infragistics.ui.zoombar.js`,
    ];

    if (trial) {
        files.push('./Source/ClientUI/js/modules/licensing.js');
    }

    return files;
}


/**
 * Returns source files for the Excel bundle
 * @param {string} rootPath The root source path, like "./dist/RELEASE/debug"
 * @param {bool} trial Add licensing file
 */
function excelBundle(rootPath, trial) {
    var files = [
        `${rootPath}/js/modules/infragistics.ext_ui.js`,
        `${rootPath}/js/modules/infragistics.xml.js`,
        `${rootPath}/js/modules/infragistics.documents.core_core.js`,
        `${rootPath}/js/modules/infragistics.documents.core_openxml.js`,
        `${rootPath}/js/modules/infragistics.excel_core.js`,
        `${rootPath}/js/modules/infragistics.excel_functions.js`,
        `${rootPath}/js/modules/infragistics.excel_serialization_biff8.js`,
        `${rootPath}/js/modules/infragistics.excel_serialization_openxml.js`,
        `${rootPath}/js/modules/infragistics.undo.js`,
        `${rootPath}/js/modules/infragistics.dv_core.js`,
        `${rootPath}/js/modules/infragistics.dv_jquerydom.js`,
        `${rootPath}/js/modules/infragistics.dv_interactivity.js`,
    ];

    if (trial) {
        files.push('./Source/ClientUI/js/modules/licensing.js');
    }

    return files;
}

/**
 * Returns source files for the Spreadsheet bundle
 * @param {string} rootPath The root source path, like "./dist/RELEASE/debug"
 * @param {bool} trial Add licensing file
 */
function spreadsheetBundle(rootPath, trial) {
    var files = [
        `${rootPath}/js/modules/infragistics.spreadsheet.js`,
        `${rootPath}/js/modules/infragistics.ui.spreadsheet.js`,
    ];

    if (trial) {
        files.push('./Source/ClientUI/js/modules/licensing.js');
    }

    return files;
}

/**
 * Returns source files for the Scheduler bundle
 * @param {string} rootPath The root source path, like "./dist/RELEASE/debug"
 * @param {bool} trial Add licensing file
 */
function schedulerBundle(rootPath, trial) {
    var files = [
        `${rootPath}/js/modules/infragistics.ext_ui.js`,
        `${rootPath}/js/modules/infragistics.dv_core.js`,
        `${rootPath}/js/modules/infragistics.dv_jquerydom.js`,
        `${rootPath}/js/modules/infragistics.dv_interactivity.js`,
        `${rootPath}/js/modules/infragistics.dv_visualdata.js`,
        `${rootPath}/js/modules/infragistics.scheduler.core.js`,
        `${rootPath}/js/modules/infragistics.ui.scheduler.core.js`,
        `${rootPath}/js/modules/infragistics.ui.scheduler.js`,
    ];

    if (trial) {
        files.push('./Source/ClientUI/js/modules/licensing.js');
    }

    return files;
}

/**
 * Returns array of file pairs combining the original file with licensing.js
 * @param {string} rootPath The root source path, like "./dist/RELEASE/debug"
 * @param {bool} trial Add licensing file
 */
function allModuleTrialFiles(rootPath) {
    var files = expand(rootPath + '/*.js'),
        pairs = {};

    files = files.concat(expand(rootPath + '/../infragistics.loader.js'));
    for (var i = 0; i < files.length; i++) {
        if (files[i].indexOf('licensing') === -1) {
            pairs[files[i]] = [
                files[i],
                './Source/ClientUI/js/modules/licensing.js',
            ];
        }
    }

    return pairs;
}

/**
 * Returns array of file pairs combining the original file with licensing.css
 * @param {string} rootPath The root source path, like "./dist/RELEASE/debug"
 */
function allCSSTrialFiles(rootPath) {
    var files = expand(rootPath + '/*.css'),
        pairs = {};

    for (var i = 0; i < files.length; i++) {
        if (files[i].indexOf('licensing') === -1) {
            pairs[files[i]] = [
                files[i],
                './node_modules/ignite-ui/src/css/structure/modules/licensing.css',
            ];
        }
    }

    return pairs;
}

/**
 * Get all locale files per locale and return merge pairs like:
 * { "modules/*.js": ["i18n/*-en.js", "modules/*.js"] }
 */
function buildLocaleMergePairs(locale, rootPath) {
    var pairs = {}, i,
        modulePath = rootPath + locale + '/js/modules/',
        i18nPath = modulePath + 'i18n/',
        srcPath = rootPath + locale + '/js/modules/i18n/',
        fileName,
        localeFiles = expand(srcPath + '*-' + locale + '.js');

    for (i = 0; i < localeFiles.length; i++) {
        fileName = localeFiles[i].split('/').pop();
        if (fileName === 'infragistics.shared-' + locale + '.js') {
            // shared resource file doesn't have "ui" in it.
            pairs[modulePath + 'infragistics.ui.shared.js'] = [
                i18nPath + fileName,
                modulePath + 'infragistics.ui.shared.js',
            ];
        } else if (fileName === `infragistics.ui.grid-${locale}.js`) {
            // grid framework locale
            pairs[modulePath + 'infragistics.ui.grid.framework.js'] = [
                i18nPath + fileName,
                modulePath + 'infragistics.ui.grid.framework.js',
            ];
        } else {
            pairs[modulePath + fileName.replace('-' + locale, '')] = [
                i18nPath + fileName,
                modulePath + fileName.replace('-' + locale, ''),
            ];
        }
    }
    return pairs;
}

/**
 * Returns a processing function that will handle inserting the locale inside the control AMD wrap
 * @param {string} config Property of the module export config to read files from
 * @param {string} locale Locale of the files
 */
function processLocaleFiles(config, locale) {
    //return process function
    return function (src, filepath) {
        var files = current.concat[config].files;
        if (!files[filepath]) {
            //locale file
            var pairName = pairNameFromLocale(filepath, locale);
            if (files[pairName]) {
                //save the bit of locale required and drop the file
                files[pairName].locale = replaceAMDWraps(src, '', true);
                return '';
            }
        } else if (files[filepath].locale) {
            src = appendAfterAMDWraps(src, '<%= locale %>');
            src = src.split('<%= locale %>').join(files[filepath].locale);
            return src;
        }
        // fail miserably
        console.log('failed to find match/locale!', filepath);
        return src;
    };
}

/**
 * Gets target file of locale
 * @param {string} path Path of locale file
 * @param {string} locale Path of locale file
 */
function pairNameFromLocale(path, locale) {
    if (path.indexOf('/infragistics.shared') !== -1) {
        path = path.replace('infragistics.shared', 'infragistics.ui.shared');
    } else if (path.indexOf('/infragistics.ui.grid-') !== -1) {
        path = path.replace('infragistics.ui.grid', 'infragistics.ui.grid.framework');
    }
    return path.replace('i18n/', '').replace('-' + locale, '');
}

/**
 * Add a string after the opening AMD wrap
 * @param {string} src Source text
 * @param {string} appendText Text to insert
 */
function appendAfterAMDWraps(src, appendText) {
    src = src.replace(/\(function\s*\(factory\)\s*\{[\s\S]*?\(function\s*\((\$?)\)\s*\{/g, '$&' + appendText);
    return src;
}

/**
 * Processes the file before it is combined
 * @param {string} src Text to process
 * @param {string} filepath
 * @param {boolean} skipLineRemove Skip removing lines marked for removal in combined files
 * @returns {string} The processed text
 */
function processForBundling(src, filepath, skipLineRemove) {
    src = removeStrictStatements(src);
    src = replaceAMDWraps(src, filepath, skipLineRemove);
    return src;
}

/**
 * Removes "use strict" statements from the file
 * @param {*} src Text to process
 */
function removeStrictStatements(src) {
    src = src.replace(/"use strict";\r?\n|\r/g, '');
    return src;
}

/**
 * Replace the AMD wrap with generic IIFE, suitable to be wrapped further in combined files.
 * Also removes any lines marked with `//REMOVE_FROM_COMBINED_FILE` by default.
 * Note: This function is used directly as a `process` handler when files are combined.
 * @param {string} src Text to process
 * @param {string} filepath
 * @param {boolean} skipLineRemove Skip removing lines marked for removal in combined files
 * @returns {string} The processed text
 */
function replaceAMDWraps(src, filepath, skipLineRemove) {
    src = src.replace(/\(function\s*\(factory\)\s*\{[\s\S]*?\(function\s*\((\$?)\)\s*\{/g, '(function ($1) {');
    src = src.replace(/\}\)\);\s*\/\/\s*REMOVE_FROM_COMBINED_FILE.*/g, '})($);');
    if (!skipLineRemove) {
        src = src.replace(/.*\/\/\s*REMOVE_FROM_COMBINED_FILE.*/g, '');
    }
    return src;
}

/**
 * Builds the bundle configuration. It reads the contents of `dist/`, so it must be called after
 * the sources have been copied there.
 */
export function createBundleConfig() {
    const config = {
        concat: {
            locale: {
                files: buildLocaleBundles(),
            },
            controls: {
                files: buildLocaleMergePairs('en', './dist/RELEASE/'),
                options: {
                // Process locale pairs
                    process: processLocaleFiles('controls', 'en'),
                },
            },
            core: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){' + '\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"jquery-ui/ui/core",\n' +
                    '			"jquery-ui/ui/data",\n' +
                    '			"jquery-ui/ui/focusable",\n' +
                    '			"jquery-ui/ui/keycode",\n' +
                    '			"jquery-ui/ui/tabbable",\n' +
                    '			"jquery-ui/ui/version",\n' +
                    '			"jquery-ui/ui/widget",\n' +
                    '			"jquery-ui/ui/widgets/mouse"\n' +
                    '		], factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/RELEASE/en/js/infragistics.core.js',
                src: coreBundle('./dist/RELEASE/debug', 'en'),
            },
            lob: {
                options: {
                // Replace all AMD define statements with a single one at the top
                // Replace all "use strict"; statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"jquery-ui/ui/core",\n' +
                    '			"jquery-ui/ui/data",\n' +
                    '			"jquery-ui/ui/focusable",\n' +
                    '			"jquery-ui/ui/keycode",\n' +
                    '			"jquery-ui/ui/tabbable",\n' +
                    '			"jquery-ui/ui/version",\n' +
                    '			"jquery-ui/ui/widget",\n' +
                    '			"jquery-ui/ui/widgets/mouse",\n' +
                    '			"jquery-ui/ui/widgets/datepicker",\n' +
                    '			"jquery-ui/ui/widgets/draggable",\n' +
                    '			"jquery-ui/ui/widgets/droppable",\n' +
                    '			"jquery-ui/ui/widgets/mouse",\n' +
                    '			"jquery-ui/ui/widgets/resizable",\n' +
                    '			"./infragistics.core"\n' +
                    '		],factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/RELEASE/en/js/infragistics.lob.js',
                src: lobBundle('./dist/RELEASE/debug'),
            },
            dv: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"jquery-ui/ui/core",\n' +
                    '			"jquery-ui/ui/data",\n' +
                    '			"jquery-ui/ui/focusable",\n' +
                    '			"jquery-ui/ui/keycode",\n' +
                    '			"jquery-ui/ui/tabbable",\n' +
                    '			"jquery-ui/ui/version",\n' +
                    '			"jquery-ui/ui/widget",\n' +
                    '			"jquery-ui/ui/widgets/mouse",\n' +
                    '			"jquery-ui/ui/widgets/datepicker",\n' +
                    '			"jquery-ui/ui/widgets/draggable",\n' +
                    '			"jquery-ui/ui/widgets/droppable",\n' +
                    '			"jquery-ui/ui/widgets/mouse",\n' +
                    '			"jquery-ui/ui/widgets/resizable",\n' +
                    '			"./infragistics.core"\n' +
                    '		],factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/RELEASE/en/js/infragistics.dv.js',
                src: dvBundle('./dist/RELEASE/debug'),
            },
            excel: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"./infragistics.core",\n' +
                    '           "./infragistics.lob"\n' +
                    '		],factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/RELEASE/en/js/infragistics.excel-bundled.js',
                src: excelBundle('./dist/RELEASE/debug'),
            },
            spreadsheet: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"./infragistics.core",\n' +
                    '           "./infragistics.lob",\n' +
                    '           "./infragistics.excel-bundled"\n' +
                    '		],factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/RELEASE/en/js/infragistics.spreadsheet-bundled.js',
                src: spreadsheetBundle('./dist/RELEASE/debug'),
            },
            scheduler: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"./infragistics.core",\n' +
                    '           "./infragistics.lob"\n' +
                    '		],factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/RELEASE/en/js/infragistics.scheduler-bundled.js',
                src: schedulerBundle('./dist/RELEASE/debug'),
            },
            controlsja: {
                files: buildLocaleMergePairs('ja', './dist/RELEASE/'),
                options: {
                // Process locale pairs
                    process: processLocaleFiles('controlsja', 'ja'),
                },
            },
            coreja: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){' + '\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"jquery-ui/ui/core",\n' +
                    '			"jquery-ui/ui/data",\n' +
                    '			"jquery-ui/ui/focusable",\n' +
                    '			"jquery-ui/ui/keycode",\n' +
                    '			"jquery-ui/ui/tabbable",\n' +
                    '			"jquery-ui/ui/version",\n' +
                    '			"jquery-ui/ui/widget",\n' +
                    '			"jquery-ui/ui/widgets/mouse"\n' +
                    '		], factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/RELEASE/ja/js/infragistics.core.js',
                src: coreBundle('./dist/RELEASE/debug', 'ja'),
            },
            lobja: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"jquery-ui/ui/core",\n' +
                    '			"jquery-ui/ui/data",\n' +
                    '			"jquery-ui/ui/focusable",\n' +
                    '			"jquery-ui/ui/keycode",\n' +
                    '			"jquery-ui/ui/tabbable",\n' +
                    '			"jquery-ui/ui/version",\n' +
                    '			"jquery-ui/ui/widget",\n' +
                    '			"jquery-ui/ui/widgets/mouse",\n' +
                    '			"jquery-ui/ui/widgets/datepicker",\n' +
                    '			"jquery-ui/ui/widgets/draggable",\n' +
                    '			"jquery-ui/ui/widgets/droppable",\n' +
                    '			"jquery-ui/ui/widgets/mouse",\n' +
                    '			"jquery-ui/ui/widgets/resizable",\n' +
                    '			"./infragistics.core"\n' +
                    '		],factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/RELEASE/ja/js/infragistics.lob.js',
                src: lobBundle('./dist/RELEASE/debug'),
            },
            dvja: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"jquery-ui/ui/core",\n' +
                    '			"jquery-ui/ui/data",\n' +
                    '			"jquery-ui/ui/focusable",\n' +
                    '			"jquery-ui/ui/keycode",\n' +
                    '			"jquery-ui/ui/tabbable",\n' +
                    '			"jquery-ui/ui/version",\n' +
                    '			"jquery-ui/ui/widget",\n' +
                    '			"jquery-ui/ui/widgets/mouse",\n' +
                    '			"jquery-ui/ui/widgets/datepicker",\n' +
                    '			"jquery-ui/ui/widgets/draggable",\n' +
                    '			"jquery-ui/ui/widgets/droppable",\n' +
                    '			"jquery-ui/ui/widgets/mouse",\n' +
                    '			"jquery-ui/ui/widgets/resizable",\n' +
                    '			"./infragistics.core"\n' +
                    '		],factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/RELEASE/ja/js/infragistics.dv.js',
                src: dvBundle('./dist/RELEASE/debug'),
            },
            excelja: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"./infragistics.core",\n' +
                    '           "./infragistics.lob"\n' +
                    '		],factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/RELEASE/ja/js/infragistics.excel-bundled.js',
                src: excelBundle('./dist/RELEASE/debug'),
            },
            spreadsheetja: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"./infragistics.core",\n' +
                    '           "./infragistics.lob",\n' +
                    '           "./infragistics.excel-bundled"\n' +
                    '		],factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/RELEASE/ja/js/infragistics.spreadsheet-bundled.js',
                src: spreadsheetBundle('./dist/RELEASE/debug'),
            },
            schedulerja: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"./infragistics.core",\n' +
                    '           "./infragistics.lob"\n' +
                    '		],factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/RELEASE/ja/js/infragistics.scheduler-bundled.js',
                src: schedulerBundle('./dist/RELEASE/debug'),
            },
            controlsTrialLocale: {
                files: buildLocaleMergePairs('en', './dist/TRIAL/'),
                options: {
                // Process locale pairs
                    process: processLocaleFiles('controlsTrialLocale', 'en'),
                },
            },
            controlsTrialEn: {
                files: allModuleTrialFiles('./dist/TRIAL/en/js/modules'),
            },
            coretrialen: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){' + '\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"jquery-ui/ui/core",\n' +
                    '			"jquery-ui/ui/data",\n' +
                    '			"jquery-ui/ui/focusable",\n' +
                    '			"jquery-ui/ui/keycode",\n' +
                    '			"jquery-ui/ui/tabbable",\n' +
                    '			"jquery-ui/ui/version",\n' +
                    '			"jquery-ui/ui/widget",\n' +
                    '			"jquery-ui/ui/widgets/mouse"\n' +
                    '		], factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/TRIAL/en/js/infragistics.core.js',
                src: coreBundle('./dist/RELEASE/debug', 'en', true),
            },
            lobtrialen: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"jquery-ui/ui/core",\n' +
                    '			"jquery-ui/ui/data",\n' +
                    '			"jquery-ui/ui/focusable",\n' +
                    '			"jquery-ui/ui/keycode",\n' +
                    '			"jquery-ui/ui/tabbable",\n' +
                    '			"jquery-ui/ui/version",\n' +
                    '			"jquery-ui/ui/widget",\n' +
                    '			"jquery-ui/ui/widgets/mouse",\n' +
                    '			"jquery-ui/ui/widgets/datepicker",\n' +
                    '			"jquery-ui/ui/widgets/draggable",\n' +
                    '			"jquery-ui/ui/widgets/droppable",\n' +
                    '			"jquery-ui/ui/widgets/mouse",\n' +
                    '			"jquery-ui/ui/widgets/resizable",\n' +
                    '			"./infragistics.core"\n' +
                    '		],factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/TRIAL/en/js/infragistics.lob.js',
                src: lobBundle('./dist/RELEASE/debug', true),
            },
            dvtrialen: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"jquery-ui/ui/core",\n' +
                    '			"jquery-ui/ui/data",\n' +
                    '			"jquery-ui/ui/focusable",\n' +
                    '			"jquery-ui/ui/keycode",\n' +
                    '			"jquery-ui/ui/tabbable",\n' +
                    '			"jquery-ui/ui/version",\n' +
                    '			"jquery-ui/ui/widget",\n' +
                    '			"jquery-ui/ui/widgets/mouse",\n' +
                    '			"jquery-ui/ui/widgets/datepicker",\n' +
                    '			"jquery-ui/ui/widgets/draggable",\n' +
                    '			"jquery-ui/ui/widgets/droppable",\n' +
                    '			"jquery-ui/ui/widgets/mouse",\n' +
                    '			"jquery-ui/ui/widgets/resizable",\n' +
                    '			"./infragistics.core"\n' +
                    '		],factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/TRIAL/en/js/infragistics.dv.js',
                src: dvBundle('./dist/RELEASE/debug', true),
            },
            excelTrialEn: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"./infragistics.core",\n' +
                    '           "./infragistics.lob"\n' +
                    '		],factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/TRIAL/en/js/infragistics.excel-bundled.js',
                src: excelBundle('./dist/RELEASE/debug', true),
            },
            spreadsheetTrialEn: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"./infragistics.core",\n' +
                    '           "./infragistics.lob",\n' +
                    '           "./infragistics.excel-bundled"\n' +
                    '		],factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/TRIAL/en/js/infragistics.spreadsheet-bundled.js',
                src: spreadsheetBundle('./dist/RELEASE/debug', true),
            },
            schedulerTrialEn: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"./infragistics.core",\n' +
                    '           "./infragistics.lob"\n' +
                    '		],factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/TRIAL/en/js/infragistics.scheduler-bundled.js',
                src: schedulerBundle('./dist/RELEASE/debug', true),
            },
            controlsTrialJaLocale: {
                files: buildLocaleMergePairs('ja', './dist/TRIAL/'),
                options: {
                // Process locale pairs
                    process: processLocaleFiles('controlsTrialJaLocale', 'ja'),
                },
            },
            controlsTrialJa: {
                files: allModuleTrialFiles('./dist/TRIAL/ja/js/modules'),
            },
            coreTrialJa: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){' + '\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"jquery-ui/ui/core",\n' +
                    '			"jquery-ui/ui/data",\n' +
                    '			"jquery-ui/ui/focusable",\n' +
                    '			"jquery-ui/ui/keycode",\n' +
                    '			"jquery-ui/ui/tabbable",\n' +
                    '			"jquery-ui/ui/version",\n' +
                    '			"jquery-ui/ui/widget",\n' +
                    '			"jquery-ui/ui/widgets/mouse"\n' +
                    '		], factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/TRIAL/ja/js/infragistics.core.js',
                src: coreBundle('./dist/RELEASE/debug', 'ja', true),
            },
            lobTrialJa: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"jquery-ui/ui/core",\n' +
                    '			"jquery-ui/ui/data",\n' +
                    '			"jquery-ui/ui/focusable",\n' +
                    '			"jquery-ui/ui/keycode",\n' +
                    '			"jquery-ui/ui/tabbable",\n' +
                    '			"jquery-ui/ui/version",\n' +
                    '			"jquery-ui/ui/widget",\n' +
                    '			"jquery-ui/ui/widgets/mouse",\n' +
                    '			"jquery-ui/ui/widgets/datepicker",\n' +
                    '			"jquery-ui/ui/widgets/draggable",\n' +
                    '			"jquery-ui/ui/widgets/droppable",\n' +
                    '			"jquery-ui/ui/widgets/mouse",\n' +
                    '			"jquery-ui/ui/widgets/resizable",\n' +
                    '			"./infragistics.core"\n' +
                    '		],factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/TRIAL/ja/js/infragistics.lob.js',
                src: lobBundle('./dist/RELEASE/debug', true),
            },
            dvTrialJa: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"jquery-ui/ui/core",\n' +
                    '			"jquery-ui/ui/data",\n' +
                    '			"jquery-ui/ui/focusable",\n' +
                    '			"jquery-ui/ui/keycode",\n' +
                    '			"jquery-ui/ui/tabbable",\n' +
                    '			"jquery-ui/ui/version",\n' +
                    '			"jquery-ui/ui/widget",\n' +
                    '			"jquery-ui/ui/widgets/mouse",\n' +
                    '			"jquery-ui/ui/widgets/datepicker",\n' +
                    '			"jquery-ui/ui/widgets/draggable",\n' +
                    '			"jquery-ui/ui/widgets/droppable",\n' +
                    '			"jquery-ui/ui/widgets/mouse",\n' +
                    '			"jquery-ui/ui/widgets/resizable",\n' +
                    '			"./infragistics.core"\n' +
                    '		],factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/TRIAL/ja/js/infragistics.dv.js',
                src: dvBundle('./dist/RELEASE/debug', true),
            },
            excelTrialJa: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"./infragistics.core",\n' +
                    '           "./infragistics.lob"\n' +
                    '		],factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/TRIAL/ja/js/infragistics.excel-bundled.js',
                src: excelBundle('./dist/RELEASE/debug', true),
            },
            spreadsheetTrialJa: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"./infragistics.core",\n' +
                    '           "./infragistics.lob",\n' +
                    '           "./infragistics.excel-bundled"\n' +
                    '		],factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/TRIAL/ja/js/infragistics.spreadsheet-bundled.js',
                src: spreadsheetBundle('./dist/RELEASE/debug', true),
            },
            schedulerTrialJa: {
                options: {
                // Replace all AMD define statements with a single one at the top
                    banner: '"use strict";\n' +
                    '(function(factory){\n' +
                    '	if(typeof define==="function"&&define.amd){\n' +
                    '		define([\n' +
                    '			"jquery",\n' +
                    '			"jquery-ui",\n' +
                    '			"./infragistics.core",\n' +
                    '           "./infragistics.lob"\n' +
                    '		],factory)\n' +
                    '	}else{\n' +
                    '		factory(jQuery)\n' +
                    '	}\n' +
                    '})(function($){\n',
                    process: processForBundling,
                    footer: '});',
                },
                dest: './dist/TRIAL/ja/js/infragistics.scheduler-bundled.js',
                src: schedulerBundle('./dist/RELEASE/debug', true),
            },
        },
        cssmin: {
            trialModules: allCSSTrialFiles('./dist/TRIAL/*/css/structure/modules'),
        },
    };
    current = config;
    return config;
}
