var grunt = require('grunt');

/**
 * Prepare bundles for each localization
 */
function buildLocaleBundles () {
    var locales = ["bg", "de", "en", "es", "fr", "ja", "ru"],
    newFiles = {}, i;

    for (i = 0; i < locales.length; i++) {
        newFiles["./dist/RELEASE/js/i18n/infragistics-" + locales[i] + ".js"] = "./dist/RELEASE/js/en/modules/i18n/*-" + locales[i] + ".js"; 
        newFiles["./dist/TRIAL/js/i18n/infragistics-" + locales[i] + ".js"] = "./dist/TRIAL/js/en/modules/i18n/*-" + locales[i] + ".js";
        newFiles["./dist/RELEASE/debug/js/i18n/infragistics-" + locales[i] + ".js"] = "./dist/RELEASE/debug/js/en/modules/i18n/*-" + locales[i] + ".js"; 
    }
    return newFiles;
}

/**
 * Returns source files for the core bundle
 * @param {string} rootPath The root source path, like "./dist/RELEASE/debug"
 * @param {string} locale Locale name to combine in file (en|ja)
 * @param {bool} trial Add licensing file
 */
function coreBundle (rootPath, locale, trial) {
    var files = [
        `${rootPath}/js/i18n/infragistics-${locale}.js`,
        `${rootPath}/js/modules/infragistics.util.js`,
        `${rootPath}/js/modules/infragistics.util.jquery.js`,
        `${rootPath}/js/modules/infragistics.util.jquerydeferred.js`,
        `${rootPath}/js/modules/infragistics.datasource.js`,
        `${rootPath}/js/modules/infragistics.templating.js`,
        `${rootPath}/js/modules/infragistics.ui.widget.js`,
        `${rootPath}/js/modules/infragistics.ui.shared.js`,
        `${rootPath}/js/modules/infragistics.ui.scroll.js`
    ];

    if (trial) {
        files.push(`${rootPath}/js/modules/licensing.js`)
    }

    return files;
}

/**
 * Returns source files for the LoB bundle
 * @param {string} rootPath The root source path, like "./dist/RELEASE/debug"
 * @param {bool} trial Add licensing file
 */
function lobBundle (rootPath, trial) {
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
        //`${rootPath}/js/modules/infragistics.olapxmladatasource.js`,
        //`${rootPath}/js/modules/infragistics.olapflatdatasource.js`,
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
        `${rootPath}/js/modules/infragistics.ui.treegrid.resizing.js`
    ];

    if (trial) {
        files.push(`${rootPath}/js/modules/licensing.js`)
    }

    return files;
}

/**
 * Returns source files for the DV bundle
 * @param {string} rootPath The root source path, like "./dist/RELEASE/debug"
 * @param {bool} trial Add licensing file
 */
function dvBundle (rootPath, trial) {
    var files = [
        `${rootPath}/js/modules/infragistics.ext_core.js`,
        `${rootPath}/js/modules/infragistics.ext_collections.js`,
        `${rootPath}/js/modules/infragistics.ext_collectionsextended.js`,
        `${rootPath}/js/modules/infragistics.ext_text.js`,
        `${rootPath}/js/modules/infragistics.ext_io.js`,
        `${rootPath}/js/modules/infragistics.ext_threading.js`,
        `${rootPath}/js/modules/infragistics.ext_ui.js`,
        `${rootPath}/js/modules/infragistics.ext_xml.js`,
        `${rootPath}/js/modules/infragistics.ext_web.js`,
        `${rootPath}/js/modules/infragistics.dv_jquerydom.js`,
        `${rootPath}/js/modules/infragistics.dv_core.js`,
        `${rootPath}/js/modules/infragistics.dv_geometry.js`,
        `${rootPath}/js/modules/infragistics.dv_datasource.js`,
        `${rootPath}/js/modules/infragistics.dv_dataseriesadapter.js`,
        `${rootPath}/js/modules/infragistics.dv_interactivity.js`,
        `${rootPath}/js/modules/infragistics.dv_geo.js`,
        `${rootPath}/js/modules/infragistics.dv_opd.js`,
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
        `${rootPath}/js/modules/infragistics.barcode.js`,
        `${rootPath}/js/modules/infragistics.shapechart.js`,
        `${rootPath}/js/modules/infragistics.dvcommonwidget.js`,
        `${rootPath}/js/modules/infragistics.ui.basechart.js`,
        `${rootPath}/js/modules/infragistics.ui.chartlegend.js`,
        `${rootPath}/js/modules/infragistics.ui.chart.js`,
        `${rootPath}/js/modules/infragistics.ui.categorychart.js`,
        `${rootPath}/js/modules/infragistics.ui.doughnutchart.js`,
        `${rootPath}/js/modules/infragistics.ui.funnelchart.js`,
        `${rootPath}/js/modules/infragistics.ui.radialgauge.js`,
        `${rootPath}/js/modules/infragistics.ui.radialmenu.js`,
        `${rootPath}/js/modules/infragistics.ui.bulletgraph.js`,
        `${rootPath}/js/modules/infragistics.ui.lineargauge.js`,
        `${rootPath}/js/modules/infragistics.ui.map.js`,
        `${rootPath}/js/modules/infragistics.ui.sparkline.js`,
        `${rootPath}/js/modules/infragistics.ui.barcode.js`,
        `${rootPath}/js/modules/infragistics.ui.shapechart.js`,
        `${rootPath}/js/modules/infragistics.ui.zoombar.js`
    ];
    
    if (trial) {
        files.push(`${rootPath}/js/modules/licensing.js`)
    }

    return files;
}

/**
 * Returns source files for the DV bundle
 * @param {string} rootPath The root source path, like "./dist/RELEASE/debug"
 * @param {bool} trial Add licensing file
 */
function allModuleTrialFiles (rootPath, trial) {
    var files = grunt.file.expand(rootPath + "/*.js"),
        pairs = {};
    
    files = files.concat(grunt.file.expand(rootPath + "/../infragistics.loader.js"));
    for (var i = 0; i < files.length; i++) {
        if (files[i].indexOf("licensing") === -1) {
            pairs[ files[i] ] = [ 
                files[i],
                `${rootPath}/licensing.js`
            ];
            console.log(JSON.stringify( pairs[ files[i] ]));
        }
    }

    return pairs;
}

/**
 * Get all locale files per locale and return merge pairs like:
 * { "modules/*.js": ["i18n/*-en.js", "modules/*.js"] }
 */
function buildLocaleMergePairs (locale, rootPath) {
    var pairs = {}, i,
        modulePath = rootPath + "js/" + locale + "/modules/",
        i18nPath = modulePath + "i18n/",
        srcPath = rootPath + "js/" + locale + "/modules/i18n/",
        fileName = "",
        localeFiles = grunt.file.expand(srcPath + "*-" + locale + ".js");

    for (i = 0; i < localeFiles.length; i++) {
        fileName = localeFiles[i].split("/").pop();
        if (fileName === "infragistics.shared-" + locale + ".js") {
             // shared resource file doesn't have "ui" in it.
            pairs[modulePath + "infragistics.ui.shared.js"] = [
                i18nPath + fileName,
                modulePath + "infragistics.ui.shared.js"
            ];
        } else {
            pairs[modulePath + fileName.replace("-" + locale, "")] = [
                i18nPath + fileName,
                modulePath + fileName.replace("-" + locale, "")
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
function processLocaleFiles (config, locale) {
    //return process function
    return function(src, filepath) {
        var files = module.exports.concat[config].files;
        if (!files[filepath]) {
            //locale file
            var test = replaceAMDWraps(src);
            var pairName = pairNameFromLocale(filepath, locale);
            if (files[pairName]) {
                //save the bit of locale required and drop the file
                files[pairName].locale = replaceAMDWraps(src);
                return "";
            }
        } else if (files[filepath].locale) {
            src = appendAfterAMDWraps(src, "<%= locale %>");
            src = grunt.template.process(src, { data: { locale: files[filepath].locale } });
            return src;
        }
        // fail miserably
        console.log("failed to find match/locale!", filepath);
        return src;
    };
}

/**
 * Gets target file of locale 
 * @param {string} path Path of locale file
 * @param {string} locale Path of locale file
 */
function pairNameFromLocale (path, locale) {
    if (path.indexOf("/infragistics.shared") !== -1) {
        path = path.replace("infragistics.shared", "infragistics.ui.shared");
    }
    return path.replace("i18n/", "").replace("-" + locale, ""); 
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


function replaceAMDWraps(src) {
    src = src.replace(/\(function\s*\(factory\)\s*\{[\s\S]*?\(function\s*\((\$?)\)\s*\{/g, '(function ($1) {');
    src = src.replace(/\}\)\)\;\s*\/\/\s*REMOVE_FROM_COMBINED_FILE.*/g, '})($);');
    src = src.replace(/.*\/\/\s*REMOVE_FROM_COMBINED_FILE.*/g, '');
    return src;
}

module.exports = {
    uglify: {
        source: {
            cwd: 'dist/',
            expand: true,
            src: ['RELEASE/js/**/*.js', '!RELEASE/js/**/modules/i18n/**/*.js', '!RELEASE/js/debug/**/*.js', 'TRIAL/js/**/*.js'],
            dest: 'dist/',
            options: {
                preserveComments: /(?:^!|@(?:license|preserve|cc_on))/,
                compress: false,
                mangle: false,
                ASCIIOnly: true
            }
        },
        localeen: {
            cwd: 'dist/RELEASE/js/en/modules/',
            expand: true,
            src: ['i18n/**/*.js'],
            dest: 'dist/RELEASE/js/en/modules/',
            options: {
                preserveComments: /(?:^!|@(?:license|preserve|cc_on))/,
                compress: false,
                mangle: false
            }
        },
        localeja: {
            cwd: 'dist/RELEASE/js/ja/modules/',
            expand: true,
            src: ['i18n/**/*.js'],
            dest: 'dist/RELEASE/js/ja/modules/',
            options: {
                preserveComments: /(?:^!|@(?:license|preserve|cc_on))/,
                compress: false,
                mangle: false
            }
        }
	},
    concat: {
        locale: {
            files: buildLocaleBundles()
        },
        controls: {
            files: buildLocaleMergePairs("en", "./dist/RELEASE/"),
            options: {
                // Process locale pairs
                process: processLocaleFiles("controls", "en")
            }
        },
        core: { 
            options: {
                // Replace all AMD define statements with a single one at the top
                banner: '(function(factory){' + '\n' +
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
                process: replaceAMDWraps,
                footer: '});'
            },
            dest: "./dist/RELEASE/js/en/infragistics.core.js",
            src: coreBundle("./dist/RELEASE/debug", "en")
        }, 
        lob: { 
            options: {
                // Replace all AMD define statements with a single one at the top
                banner: '(function(factory){\n' +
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
                process: replaceAMDWraps,
                footer: '});'
            },
            dest: "./dist/RELEASE/js/en/infragistics.lob.js",
            src: lobBundle("./dist/RELEASE/debug")
		},
		dv: { 
            options: {
                // Replace all AMD define statements with a single one at the top
                banner: '(function(factory){\n' +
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
                process: replaceAMDWraps,
                footer: '});'
            },
            dest: "./dist/RELEASE/js/en/infragistics.dv.js",
            src: dvBundle("./dist/RELEASE/debug")
        },
        excel: {
            options: {
                // Replace all AMD define statements with a single one at the top
                banner: '(function(factory){\n' +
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
                process: replaceAMDWraps,
                footer: '});'
            },
            dest: "/dist/js/en/infragistics.excel-bundled.js",
            src: [
                "./dist/js/en/modules/infragistics.ext_core.js",
                "./dist/js/en/modules/infragistics.ext_collections.js",
                "./dist/js/en/modules/infragistics.ext_text.js",
                "./dist/js/en/modules/infragistics.ext_io.js",
                "./dist/js/en/modules/infragistics.ext_ui.js",
                "./dist/js/en/modules/infragistics.documents.core_core.js",
                "./dist/js/en/modules/infragistics.ext_collectionsextended.js",
                "./dist/js/en/modules/infragistics.excel_core.js",
                "./dist/js/en/modules/infragistics.excel_functions.js",
                "./dist/js/en/modules/infragistics.ext_threading.js",
                "./dist/js/en/modules/infragistics.ext_web.js",
                "./dist/js/en/modules/infragistics.xml.js",
                "./dist/js/en/modules/infragistics.documents.core_openxml.js",
                "./dist/js/en/modules/infragistics.excel_serialization_biff8.js",
                "./dist/js/en/modules/infragistics.excel_serialization_openxml.js",
                "./dist/js/en/modules/infragistics.dv_core.js",
                "./dist/js/en/modules/infragistics.dv_jquerydom.js",
                "./dist/js/en/modules/infragistics.undo.js",
                "./dist/js/en/modules/infragistics.spreadsheet.js",
                "./dist/js/en/modules/infragistics.ui.spreadsheet.js"
            ]
        },
        spreadsheet: {
            options: {
                // Replace all AMD define statements with a single one at the top
                banner: '(function(factory){\n' +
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
                process: replaceAMDWraps,
                footer: '});'
            },
            dest: "./dist/js/en/infragistics.spreadsheet-bundled.js",
            src: [
                "./dist/js/en/modules/infragistics.spreadsheet.js",
                "./dist/js/en/modules/infragistics.ui.spreadsheet.js"
            ]
        },
        scheduler: {
            options: {
                // Replace all AMD define statements with a single one at the top
                banner: '(function(factory){\n' +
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
                process: replaceAMDWraps,
                footer: '});'
            },
            dest: "./dist/js/en/infragistics.scheduler-bundled.js",
            src: [
                "./dist/js/en/modules/infragistics.ext_core.js",
                "./dist/js/en/modules/infragistics.ext_text.js",
                "./dist/js/en/modules/infragistics.ext_collections.js",
                "./dist/js/en/modules/infragistics.ext_io.js",
                "./dist/js/en/modules/infragistics.ext_ui.js",
                "./dist/js/en/modules/infragistics.ext_collectionsextended.js",
                "./dist/js/en/modules/infragistics.ext_threading.js",
                "./dist/js/en/modules/infragistics.ext_web.js",
                "./dist/js/en/modules/infragistics.xml.js",
                "./dist/js/en/modules/infragistics.dv_core.js",
                "./dist/js/en/modules/infragistics.dv_jquerydom.js",
                "./dist/js/en/modules/infragistics.dv_interactivity.js",
                "./dist/js/en/modules/infragistics.dv_visualdata.js",
                "./dist/js/en/modules/infragistics.scheduler.core.js",
                "./dist/js/en/modules/infragistics.ui.scheduler.core.js",
                "./dist/js/en/modules/infragistics.ui.scheduler.js"
            ]
        },
		controlsja: {
            files: buildLocaleMergePairs("ja", "./dist/RELEASE/"),
            options: {
                // Process locale pairs
                process: processLocaleFiles("controlsja", "ja")
            }
        },
		coreja: { 
            options: {
                // Replace all AMD define statements with a single one at the top
                banner: '(function(factory){' + '\n' +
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
                process: replaceAMDWraps,
                footer: '});'
            },
            dest: "./dist/RELEASE/js/ja/infragistics.core.js",
            src: coreBundle("./dist/RELEASE/debug", "ja")
        }, 
        lobja: { 
            options: {
                // Replace all AMD define statements with a single one at the top
                banner: '(function(factory){\n' +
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
                process: replaceAMDWraps,
                footer: '});'
            },
            dest: "./dist/RELEASE/js/ja/infragistics.lob.js",
            src: lobBundle("./dist/RELEASE/debug")
		},
		dvja: { 
            options: {
                // Replace all AMD define statements with a single one at the top
                banner: '(function(factory){\n' +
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
                process: replaceAMDWraps,
                footer: '});'
            },
            dest: "./dist/js/ja/infragistics.dv.js",
            src: [
                "./dist/js/ja/modules/infragistics.ext_core.js",
                "./dist/js/ja/modules/infragistics.ext_collections.js",
                "./dist/js/ja/modules/infragistics.ext_collectionsextended.js",
                "./dist/js/ja/modules/infragistics.ext_text.js",
                "./dist/js/ja/modules/infragistics.ext_io.js",
                "./dist/js/ja/modules/infragistics.ext_threading.js",
                "./dist/js/ja/modules/infragistics.ext_ui.js",
                "./dist/js/ja/modules/infragistics.ext_xml.js",
                "./dist/js/ja/modules/infragistics.ext_web.js",
                "./dist/js/ja/modules/infragistics.dv_jquerydom.js",
                "./dist/js/ja/modules/infragistics.dv_core.js",
                "./dist/js/ja/modules/infragistics.dv_geometry.js",
                "./dist/js/ja/modules/infragistics.dv_datasource.js",
                "./dist/js/ja/modules/infragistics.dv_dataseriesadapter.js",
                "./dist/js/ja/modules/infragistics.dv_interactivity.js",
                "./dist/js/ja/modules/infragistics.dv_geo.js",
                "./dist/js/ja/modules/infragistics.dv_opd.js",
                "./dist/js/ja/modules/infragistics.legend.js",
                "./dist/js/ja/modules/infragistics.datachart_core.js",
                "./dist/js/ja/modules/infragistics.datachart_extendedaxes.js",
                "./dist/js/ja/modules/infragistics.datachart_categorycore.js",
                "./dist/js/ja/modules/infragistics.datachart_category.js",
                "./dist/js/ja/modules/infragistics.datachart_verticalcategory.js",
                "./dist/js/ja/modules/infragistics.datachart_rangecategory.js",
                "./dist/js/ja/modules/infragistics.datachart_financial.js",
                "./dist/js/ja/modules/infragistics.datachart_extendedfinancial.js",
                "./dist/js/ja/modules/infragistics.datachart_scatter.js",
                "./dist/js/ja/modules/infragistics.datachart_polar.js",
                "./dist/js/ja/modules/infragistics.datachart_radial.js",
                "./dist/js/ja/modules/infragistics.datachart_stacked.js",
                "./dist/js/ja/modules/infragistics.datachart_shape.js",
                "./dist/js/ja/modules/infragistics.datachart_annotation.js",
                "./dist/js/ja/modules/infragistics.categorychart.js",
                "./dist/js/ja/modules/infragistics.piechart.js",
                "./dist/js/ja/modules/infragistics.doughnutchart.js",
                "./dist/js/ja/modules/infragistics.funnelchart.js",
                "./dist/js/ja/modules/infragistics.geographicmap_core.js",
                "./dist/js/ja/modules/infragistics.radialgauge.js",
                "./dist/js/ja/modules/infragistics.radialmenu.js",
                "./dist/js/ja/modules/infragistics.bulletgraph.js",
                "./dist/js/ja/modules/infragistics.lineargauge.js",
                "./dist/js/ja/modules/infragistics.sparkline.js",
                "./dist/js/ja/modules/infragistics.barcode.js",
                "./dist/js/ja/modules/infragistics.shapechart.js",
                "./dist/js/ja/modules/infragistics.dvcommonwidget.js",
                "./dist/js/ja/modules/infragistics.ui.basechart.js",
                "./dist/js/ja/modules/infragistics.ui.chartlegend.js",
                "./dist/js/ja/modules/infragistics.ui.chart.js",
                "./dist/js/ja/modules/infragistics.ui.categorychart.js",
                "./dist/js/ja/modules/infragistics.ui.doughnutchart.js",
                "./dist/js/ja/modules/infragistics.ui.funnelchart.js",
                "./dist/js/ja/modules/infragistics.ui.radialgauge.js",
                "./dist/js/ja/modules/infragistics.ui.radialmenu.js",
                "./dist/js/ja/modules/infragistics.ui.bulletgraph.js",
                "./dist/js/ja/modules/infragistics.ui.lineargauge.js",
                "./dist/js/ja/modules/infragistics.ui.map.js",
                "./dist/js/ja/modules/infragistics.ui.sparkline.js",
                "./dist/js/ja/modules/infragistics.ui.barcode.js",
                "./dist/js/ja/modules/infragistics.ui.shapechart.js",
                "./dist/js/ja/modules/infragistics.ui.zoombar.js"
			]
        },
        excelja: {
            options: {
                // Replace all AMD define statements with a single one at the top
                banner: '(function(factory){\n' +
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
                process: replaceAMDWraps,
                footer: '});'
            },
            dest: "./dist/js/ja/infragistics.excel-bundled.js",
            src: [
                "./dist/js/ja/modules/infragistics.ext_core.js",
                "./dist/js/ja/modules/infragistics.ext_collections.js",
                "./dist/js/ja/modules/infragistics.ext_text.js",
                "./dist/js/ja/modules/infragistics.ext_io.js",
                "./dist/js/ja/modules/infragistics.ext_ui.js",
                "./dist/js/ja/modules/infragistics.documents.core_core.js",
                "./dist/js/ja/modules/infragistics.ext_collectionsextended.js",
                "./dist/js/ja/modules/infragistics.excel_core.js",
                "./dist/js/ja/modules/infragistics.excel_functions.js",
                "./dist/js/ja/modules/infragistics.ext_threading.js",
                "./dist/js/ja/modules/infragistics.ext_web.js",
                "./dist/js/ja/modules/infragistics.xml.js",
                "./dist/js/ja/modules/infragistics.documents.core_openxml.js",
                "./dist/js/ja/modules/infragistics.excel_serialization_biff8.js",
                "./dist/js/ja/modules/infragistics.excel_serialization_openxml.js",
                "./dist/js/ja/modules/infragistics.dv_core.js",
                "./dist/js/ja/modules/infragistics.dv_jquerydom.js",
                "./dist/js/ja/modules/infragistics.undo.js",
                "./dist/js/ja/modules/infragistics.spreadsheet.js",
                "./dist/js/ja/modules/infragistics.ui.spreadsheet.js"
            ]
        },
        spreadsheetja: {
            options: {
                // Replace all AMD define statements with a single one at the top
                banner: '(function(factory){\n' +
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
                process: replaceAMDWraps,
                footer: '});'
            },
            dest: "./dist/js/ja/infragistics.spreadsheet-bundled.js",
            src: [
                "./dist/js/ja/modules/infragistics.spreadsheet.js",
                "./dist/js/ja/modules/infragistics.ui.spreadsheet.js"
            ]
        },
        schedulerja: {
            options: {
                // Replace all AMD define statements with a single one at the top
                banner: '(function(factory){\n' +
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
                process: replaceAMDWraps,
                footer: '});'
            },
            dest: "./dist/js/ja/infragistics.scheduler-bundled.js",
            src: [
                "./dist/js/ja/modules/infragistics.ext_core.js",
                "./dist/js/ja/modules/infragistics.ext_text.js",
                "./dist/js/ja/modules/infragistics.ext_collections.js",
                "./dist/js/ja/modules/infragistics.ext_io.js",
                "./dist/js/ja/modules/infragistics.ext_ui.js",
                "./dist/js/ja/modules/infragistics.ext_collectionsextended.js",
                "./dist/js/ja/modules/infragistics.ext_threading.js",
                "./dist/js/ja/modules/infragistics.ext_web.js",
                "./dist/js/ja/modules/infragistics.xml.js",
                "./dist/js/ja/modules/infragistics.dv_core.js",
                "./dist/js/ja/modules/infragistics.dv_jquerydom.js",
                "./dist/js/ja/modules/infragistics.dv_interactivity.js",
                "./dist/js/ja/modules/infragistics.dv_visualdata.js",
                "./dist/js/ja/modules/infragistics.scheduler.core.js",
                "./dist/js/ja/modules/infragistics.ui.scheduler.core.js",
                "./dist/js/ja/modules/infragistics.ui.scheduler.js"
            ]
        }
            dest: "./dist/RELEASE/js/ja/infragistics.dv.js",
            src: dvBundle("./dist/RELEASE/debug")
        },
        controlsTrialLocale: {
            files: buildLocaleMergePairs("en", "./dist/TRIAL/"),
            options: {
                // Process locale pairs
                process: processLocaleFiles("controlsTrialLocale", "en")
            }
        },
        controlsTrialEn: {
            files: allModuleTrialFiles("./dist/TRIAL/js/en/modules")
        },
		coretrialen: { 
            options: {
                // Replace all AMD define statements with a single one at the top
                banner: '(function(factory){' + '\n' +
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
                process: replaceAMDWraps,
                footer: '});'
            },
            dest: "./dist/TRIAL/js/en/infragistics.core.js",
            src: coreBundle("./dist/RELEASE/debug", "en", true)
        }, 
        lobtrialen: { 
            options: {
                // Replace all AMD define statements with a single one at the top
                banner: '(function(factory){\n' +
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
                process: replaceAMDWraps,
                footer: '});'
            },
            dest: "./dist/TRIAL/js/en/infragistics.lob.js",
            src: lobBundle("./dist/RELEASE/debug", true)
		},
		dvtrialen: { 
            options: {
                // Replace all AMD define statements with a single one at the top
                banner: '(function(factory){\n' +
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
                process: replaceAMDWraps,
                footer: '});'
            },
            dest: "./dist/TRIAL/js/en/infragistics.dv.js",
            src: dvBundle("./dist/RELEASE/debug", true)
        },
        controlsTrialJaLocale: {
            files: buildLocaleMergePairs("ja", "./dist/TRIAL/"),
            options: {
                // Process locale pairs
                process: processLocaleFiles("controlsTrialJaLocale", "ja")
            }
        },
        controlsTrialJa: {
            files: allModuleTrialFiles("./dist/TRIAL/js/ja/modules")
        },
        coreTrialJa: { 
            options: {
                // Replace all AMD define statements with a single one at the top
                banner: '(function(factory){' + '\n' +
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
                process: replaceAMDWraps,
                footer: '});'
            },
            dest: "./dist/TRIAL/js/ja/infragistics.core.js",
            src: coreBundle("./dist/RELEASE/debug", "ja", true)
        }, 
        lobTrialJa: { 
            options: {
                // Replace all AMD define statements with a single one at the top
                banner: '(function(factory){\n' +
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
                process: replaceAMDWraps,
                footer: '});'
            },
            dest: "./dist/TRIAL/js/ja/infragistics.lob.js",
            src: lobBundle("./dist/RELEASE/debug", true)
		},
		dvTrialJa: { 
            options: {
                // Replace all AMD define statements with a single one at the top
                banner: '(function(factory){\n' +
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
                process: replaceAMDWraps,
                footer: '});'
            },
            dest: "./dist/TRIAL/js/ja/infragistics.dv.js",
            src: dvBundle("./dist/RELEASE/debug", true)
        },
    }
};