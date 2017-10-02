var grunt = require('grunt');

/**
 * Prepare bundles for each localization
 */
function buildLocaleBundles () {
    var locales = ["bg", "de", "en", "es", "fr", "ja", "ru"],
    newFiles = {}, i;

    for (i = 0; i < locales.length; i++) {
        newFiles["./dist/RELEASE/js/i18n/infragistics-" + locales[i] + ".js"] = "./dist/RELEASE/js/en/modules/i18n/*-" + locales[i] + ".js"; 
    }
    return newFiles;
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
            src: [
				"./dist/RELEASE/js/i18n/infragistics-en.js",
				"./dist/RELEASE/js/en/modules/infragistics.util.js",
				"./dist/RELEASE/js/en/modules/infragistics.util.jquery.js",
				"./dist/RELEASE/js/en/modules/infragistics.util.jquerydeferred.js",
				"./dist/RELEASE/js/en/modules/infragistics.datasource.js",
				"./dist/RELEASE/js/en/modules/infragistics.templating.js",
				"./dist/RELEASE/js/en/modules/infragistics.ui.widget.js",
				"./dist/RELEASE/js/en/modules/infragistics.ui.shared.js",
				"./dist/RELEASE/js/en/modules/infragistics.ui.scroll.js"
			]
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
            src: [
                "./dist/RELEASE/js/en/modules/infragistics.ui.combo.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.dialog.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.popover.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.notifier.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.editors.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.tree.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.framework.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.shared.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.columnfixing.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.columnmoving.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.featurechooser.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.filtering.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.groupby.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.hiding.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.hierarchical.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.cellmerging.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.appendrowsondemand.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.multicolumnheaders.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.paging.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.resizing.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.responsive.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.rowselectors.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.selection.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.sorting.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.summaries.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.tooltips.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.grid.updating.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.layoutmanager.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.splitter.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.splitbutton.js",
                //./dist/RELEASE/js/en/modules/infragistics.olapxmladatasource.js",
                //./dist/RELEASE/js/en/modules/infragistics.olapflatdatasource.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.pivot.shared.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.pivotdataselector.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.pivotgrid.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.pivotview.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.rating.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.toolbarbutton.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.colorpicker.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.colorpickersplitbutton.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.toolbar.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.tilemanager.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.upload.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.validator.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.htmleditor.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.videoplayer.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.treegrid.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.treegrid.columnfixing.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.treegrid.filtering.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.treegrid.hiding.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.treegrid.multicolumnheaders.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.treegrid.paging.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.treegrid.selection.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.treegrid.sorting.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.treegrid.tooltips.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.treegrid.updating.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.treegrid.rowselectors.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.treegrid.columnmoving.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.treegrid.resizing.js"
			]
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
            src: [
                "./dist/RELEASE/js/en/modules/infragistics.ext_core.js",
                "./dist/RELEASE/js/en/modules/infragistics.ext_collections.js",
                "./dist/RELEASE/js/en/modules/infragistics.ext_collectionsextended.js",
                "./dist/RELEASE/js/en/modules/infragistics.ext_text.js",
                "./dist/RELEASE/js/en/modules/infragistics.ext_io.js",
                "./dist/RELEASE/js/en/modules/infragistics.ext_threading.js",
                "./dist/RELEASE/js/en/modules/infragistics.ext_ui.js",
                "./dist/RELEASE/js/en/modules/infragistics.ext_xml.js",
                "./dist/RELEASE/js/en/modules/infragistics.ext_web.js",
                "./dist/RELEASE/js/en/modules/infragistics.dv_jquerydom.js",
                "./dist/RELEASE/js/en/modules/infragistics.dv_core.js",
                "./dist/RELEASE/js/en/modules/infragistics.dv_geometry.js",
                "./dist/RELEASE/js/en/modules/infragistics.dv_datasource.js",
                "./dist/RELEASE/js/en/modules/infragistics.dv_dataseriesadapter.js",
                "./dist/RELEASE/js/en/modules/infragistics.dv_interactivity.js",
                "./dist/RELEASE/js/en/modules/infragistics.dv_geo.js",
                "./dist/RELEASE/js/en/modules/infragistics.dv_opd.js",
                "./dist/RELEASE/js/en/modules/infragistics.legend.js",
                "./dist/RELEASE/js/en/modules/infragistics.datachart_core.js",
                "./dist/RELEASE/js/en/modules/infragistics.datachart_extendedaxes.js",
                "./dist/RELEASE/js/en/modules/infragistics.datachart_categorycore.js",
                "./dist/RELEASE/js/en/modules/infragistics.datachart_category.js",
                "./dist/RELEASE/js/en/modules/infragistics.datachart_verticalcategory.js",
                "./dist/RELEASE/js/en/modules/infragistics.datachart_rangecategory.js",
                "./dist/RELEASE/js/en/modules/infragistics.datachart_financial.js",
                "./dist/RELEASE/js/en/modules/infragistics.datachart_extendedfinancial.js",
                "./dist/RELEASE/js/en/modules/infragistics.datachart_scatter.js",
                "./dist/RELEASE/js/en/modules/infragistics.datachart_polar.js",
                "./dist/RELEASE/js/en/modules/infragistics.datachart_radial.js",
                "./dist/RELEASE/js/en/modules/infragistics.datachart_stacked.js",
                "./dist/RELEASE/js/en/modules/infragistics.datachart_shape.js",
                "./dist/RELEASE/js/en/modules/infragistics.datachart_annotation.js",
                "./dist/RELEASE/js/en/modules/infragistics.categorychart.js",
                "./dist/RELEASE/js/en/modules/infragistics.piechart.js",
                "./dist/RELEASE/js/en/modules/infragistics.doughnutchart.js",
                "./dist/RELEASE/js/en/modules/infragistics.funnelchart.js",
                "./dist/RELEASE/js/en/modules/infragistics.geographicmap_core.js",
                "./dist/RELEASE/js/en/modules/infragistics.radialgauge.js",
                "./dist/RELEASE/js/en/modules/infragistics.radialmenu.js",
                "./dist/RELEASE/js/en/modules/infragistics.bulletgraph.js",
                "./dist/RELEASE/js/en/modules/infragistics.lineargauge.js",
                "./dist/RELEASE/js/en/modules/infragistics.sparkline.js",
                "./dist/RELEASE/js/en/modules/infragistics.barcode.js",
                "./dist/RELEASE/js/en/modules/infragistics.shapechart.js",
                "./dist/RELEASE/js/en/modules/infragistics.dvcommonwidget.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.basechart.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.chartlegend.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.chart.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.categorychart.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.doughnutchart.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.funnelchart.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.radialgauge.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.radialmenu.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.bulletgraph.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.lineargauge.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.map.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.sparkline.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.barcode.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.shapechart.js",
                "./dist/RELEASE/js/en/modules/infragistics.ui.zoombar.js"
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
            src: [
				"./dist/RELEASE/js/i18n/infragistics-ja.js",
				"./dist/RELEASE/js/ja/modules/infragistics.util.js",
				"./dist/RELEASE/js/ja/modules/infragistics.util.jquery.js",
				"./dist/RELEASE/js/ja/modules/infragistics.util.jquerydeferred.js",
				"./dist/RELEASE/js/ja/modules/infragistics.datasource.js",
				"./dist/RELEASE/js/ja/modules/infragistics.templating.js",
				"./dist/RELEASE/js/ja/modules/infragistics.ui.widget.js",
				"./dist/RELEASE/js/ja/modules/infragistics.ui.shared.js",
				"./dist/RELEASE/js/ja/modules/infragistics.ui.scroll.js"
			]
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
            src: [
                "./dist/RELEASE/js/ja/modules/infragistics.ui.combo.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.dialog.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.popover.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.notifier.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.editors.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.tree.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.framework.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.shared.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.columnfixing.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.columnmoving.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.featurechooser.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.filtering.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.groupby.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.hiding.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.hierarchical.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.cellmerging.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.appendrowsondemand.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.multicolumnheaders.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.paging.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.resizing.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.responsive.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.rowselectors.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.selection.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.sorting.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.summaries.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.tooltips.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.grid.updating.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.layoutmanager.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.splitter.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.splitbutton.js",
                //./dist/RELEASE/js/ja/modules/infragistics.olapxmladatasource.js",
                //./dist/RELEASE/js/ja/modules/infragistics.olapflatdatasource.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.pivot.shared.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.pivotdataselector.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.pivotgrid.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.pivotview.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.rating.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.toolbarbutton.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.colorpicker.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.colorpickersplitbutton.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.toolbar.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.tilemanager.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.upload.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.validator.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.htmleditor.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.videoplayer.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.treegrid.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.treegrid.columnfixing.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.treegrid.filtering.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.treegrid.hiding.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.treegrid.multicolumnheaders.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.treegrid.paging.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.treegrid.selection.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.treegrid.sorting.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.treegrid.tooltips.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.treegrid.updating.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.treegrid.rowselectors.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.treegrid.columnmoving.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.treegrid.resizing.js"
			]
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
            dest: "./dist/RELEASE/js/ja/infragistics.dv.js",
            src: [
                "./dist/RELEASE/js/ja/modules/infragistics.ext_core.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ext_collections.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ext_collectionsextended.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ext_text.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ext_io.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ext_threading.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ext_ui.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ext_xml.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ext_web.js",
                "./dist/RELEASE/js/ja/modules/infragistics.dv_jquerydom.js",
                "./dist/RELEASE/js/ja/modules/infragistics.dv_core.js",
                "./dist/RELEASE/js/ja/modules/infragistics.dv_geometry.js",
                "./dist/RELEASE/js/ja/modules/infragistics.dv_datasource.js",
                "./dist/RELEASE/js/ja/modules/infragistics.dv_dataseriesadapter.js",
                "./dist/RELEASE/js/ja/modules/infragistics.dv_interactivity.js",
                "./dist/RELEASE/js/ja/modules/infragistics.dv_geo.js",
                "./dist/RELEASE/js/ja/modules/infragistics.dv_opd.js",
                "./dist/RELEASE/js/ja/modules/infragistics.legend.js",
                "./dist/RELEASE/js/ja/modules/infragistics.datachart_core.js",
                "./dist/RELEASE/js/ja/modules/infragistics.datachart_extendedaxes.js",
                "./dist/RELEASE/js/ja/modules/infragistics.datachart_categorycore.js",
                "./dist/RELEASE/js/ja/modules/infragistics.datachart_category.js",
                "./dist/RELEASE/js/ja/modules/infragistics.datachart_verticalcategory.js",
                "./dist/RELEASE/js/ja/modules/infragistics.datachart_rangecategory.js",
                "./dist/RELEASE/js/ja/modules/infragistics.datachart_financial.js",
                "./dist/RELEASE/js/ja/modules/infragistics.datachart_extendedfinancial.js",
                "./dist/RELEASE/js/ja/modules/infragistics.datachart_scatter.js",
                "./dist/RELEASE/js/ja/modules/infragistics.datachart_polar.js",
                "./dist/RELEASE/js/ja/modules/infragistics.datachart_radial.js",
                "./dist/RELEASE/js/ja/modules/infragistics.datachart_stacked.js",
                "./dist/RELEASE/js/ja/modules/infragistics.datachart_shape.js",
                "./dist/RELEASE/js/ja/modules/infragistics.datachart_annotation.js",
                "./dist/RELEASE/js/ja/modules/infragistics.categorychart.js",
                "./dist/RELEASE/js/ja/modules/infragistics.piechart.js",
                "./dist/RELEASE/js/ja/modules/infragistics.doughnutchart.js",
                "./dist/RELEASE/js/ja/modules/infragistics.funnelchart.js",
                "./dist/RELEASE/js/ja/modules/infragistics.geographicmap_core.js",
                "./dist/RELEASE/js/ja/modules/infragistics.radialgauge.js",
                "./dist/RELEASE/js/ja/modules/infragistics.radialmenu.js",
                "./dist/RELEASE/js/ja/modules/infragistics.bulletgraph.js",
                "./dist/RELEASE/js/ja/modules/infragistics.lineargauge.js",
                "./dist/RELEASE/js/ja/modules/infragistics.sparkline.js",
                "./dist/RELEASE/js/ja/modules/infragistics.barcode.js",
                "./dist/RELEASE/js/ja/modules/infragistics.shapechart.js",
                "./dist/RELEASE/js/ja/modules/infragistics.dvcommonwidget.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.basechart.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.chartlegend.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.chart.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.categorychart.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.doughnutchart.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.funnelchart.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.radialgauge.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.radialmenu.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.bulletgraph.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.lineargauge.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.map.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.sparkline.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.barcode.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.shapechart.js",
                "./dist/RELEASE/js/ja/modules/infragistics.ui.zoombar.js"
			]
        },
        controlsTrial: {
            files: buildLocaleMergePairs("en", "./dist/TRIAL/"),
            options: {
                // Process locale pairs
                process: processLocaleFiles("controlsTrial", "en")
            }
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
            src: [
				"./dist/RELEASE/js/i18n/infragistics-en.js",
				"./dist/RELEASE/debug/js/modules/infragistics.util.js",
				"./dist/RELEASE/debug/js/modules/infragistics.util.jquery.js",
				"./dist/RELEASE/debug/js/modules/infragistics.util.jquerydeferred.js",
				"./dist/RELEASE/debug/js/modules/infragistics.datasource.js",
				"./dist/RELEASE/debug/js/modules/infragistics.templating.js",
				"./dist/RELEASE/debug/js/modules/infragistics.ui.widget.js",
				"./dist/RELEASE/debug/js/modules/infragistics.ui.shared.js",
				"./dist/RELEASE/debug/js/modules/infragistics.ui.scroll.js",
				"./dist/RELEASE/debug/js/modules/licensing.js"
			]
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
            src: [
                "./dist/RELEASE/debug/js/modules/infragistics.ui.combo.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.dialog.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.popover.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.notifier.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.editors.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.tree.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.framework.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.shared.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.columnfixing.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.columnmoving.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.featurechooser.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.filtering.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.groupby.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.hiding.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.hierarchical.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.cellmerging.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.appendrowsondemand.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.multicolumnheaders.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.paging.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.resizing.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.responsive.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.rowselectors.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.selection.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.sorting.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.summaries.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.tooltips.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.grid.updating.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.layoutmanager.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.splitter.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.splitbutton.js",
                //./dist/RELEASE/debug/js/modules/infragistics.olapxmladatasource.js",
                //./dist/RELEASE/debug/js/modules/infragistics.olapflatdatasource.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.pivot.shared.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.pivotdataselector.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.pivotgrid.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.pivotview.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.rating.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.toolbarbutton.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.colorpicker.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.colorpickersplitbutton.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.toolbar.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.tilemanager.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.upload.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.validator.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.htmleditor.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.videoplayer.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.treegrid.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.treegrid.columnfixing.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.treegrid.filtering.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.treegrid.hiding.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.treegrid.multicolumnheaders.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.treegrid.paging.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.treegrid.selection.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.treegrid.sorting.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.treegrid.tooltips.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.treegrid.updating.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.treegrid.rowselectors.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.treegrid.columnmoving.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.treegrid.resizing.js"
			]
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
            src: [
                "./dist/RELEASE/debug/js/modules/infragistics.ext_core.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ext_collections.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ext_collectionsextended.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ext_text.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ext_io.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ext_threading.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ext_ui.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ext_xml.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ext_web.js",
                "./dist/RELEASE/debug/js/modules/infragistics.dv_jquerydom.js",
                "./dist/RELEASE/debug/js/modules/infragistics.dv_core.js",
                "./dist/RELEASE/debug/js/modules/infragistics.dv_geometry.js",
                "./dist/RELEASE/debug/js/modules/infragistics.dv_datasource.js",
                "./dist/RELEASE/debug/js/modules/infragistics.dv_dataseriesadapter.js",
                "./dist/RELEASE/debug/js/modules/infragistics.dv_interactivity.js",
                "./dist/RELEASE/debug/js/modules/infragistics.dv_geo.js",
                "./dist/RELEASE/debug/js/modules/infragistics.dv_opd.js",
                "./dist/RELEASE/debug/js/modules/infragistics.legend.js",
                "./dist/RELEASE/debug/js/modules/infragistics.datachart_core.js",
                "./dist/RELEASE/debug/js/modules/infragistics.datachart_extendedaxes.js",
                "./dist/RELEASE/debug/js/modules/infragistics.datachart_categorycore.js",
                "./dist/RELEASE/debug/js/modules/infragistics.datachart_category.js",
                "./dist/RELEASE/debug/js/modules/infragistics.datachart_verticalcategory.js",
                "./dist/RELEASE/debug/js/modules/infragistics.datachart_rangecategory.js",
                "./dist/RELEASE/debug/js/modules/infragistics.datachart_financial.js",
                "./dist/RELEASE/debug/js/modules/infragistics.datachart_extendedfinancial.js",
                "./dist/RELEASE/debug/js/modules/infragistics.datachart_scatter.js",
                "./dist/RELEASE/debug/js/modules/infragistics.datachart_polar.js",
                "./dist/RELEASE/debug/js/modules/infragistics.datachart_radial.js",
                "./dist/RELEASE/debug/js/modules/infragistics.datachart_stacked.js",
                "./dist/RELEASE/debug/js/modules/infragistics.datachart_shape.js",
                "./dist/RELEASE/debug/js/modules/infragistics.datachart_annotation.js",
                "./dist/RELEASE/debug/js/modules/infragistics.categorychart.js",
                "./dist/RELEASE/debug/js/modules/infragistics.piechart.js",
                "./dist/RELEASE/debug/js/modules/infragistics.doughnutchart.js",
                "./dist/RELEASE/debug/js/modules/infragistics.funnelchart.js",
                "./dist/RELEASE/debug/js/modules/infragistics.geographicmap_core.js",
                "./dist/RELEASE/debug/js/modules/infragistics.radialgauge.js",
                "./dist/RELEASE/debug/js/modules/infragistics.radialmenu.js",
                "./dist/RELEASE/debug/js/modules/infragistics.bulletgraph.js",
                "./dist/RELEASE/debug/js/modules/infragistics.lineargauge.js",
                "./dist/RELEASE/debug/js/modules/infragistics.sparkline.js",
                "./dist/RELEASE/debug/js/modules/infragistics.barcode.js",
                "./dist/RELEASE/debug/js/modules/infragistics.shapechart.js",
                "./dist/RELEASE/debug/js/modules/infragistics.dvcommonwidget.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.basechart.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.chartlegend.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.chart.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.categorychart.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.doughnutchart.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.funnelchart.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.radialgauge.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.radialmenu.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.bulletgraph.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.lineargauge.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.map.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.sparkline.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.barcode.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.shapechart.js",
                "./dist/RELEASE/debug/js/modules/infragistics.ui.zoombar.js"
			]
        },
        controlsTrialJa: {
            files: buildLocaleMergePairs("ja", "./dist/TRIAL/"),
            options: {
                // Process locale pairs
                process: processLocaleFiles("controlsTrialJa", "ja")
            }
        },
    }
};