/**
 * Prepare bundles for each localization
 */
function buildLocaleBundles () {
    var locales = ["bg", "de", "en", "es", "fr", "ja", "ru"],
    newFiles = {}, i;

    for (i = 0; i < locales.length; i++) {
        newFiles["./dist/js/i18n/infragistics-" + locales[i] + ".js"] = "./dist/js/modules/i18n/*-" + locales[i] + ".js"; 
    }
    return newFiles;
}
/**
 * Get all locale files per locale and return merge pairs like:
 * { "modules/*.js": ["i18n/*-en.js", "modules/*.js"] }
 */
function buildLocaleMergePairs (locale) {
    var pairs = {}, i,
        modulePath = "./dist/js/modules/",
        i18nPath = modulePath + "i18n/",
        srcPath = "./dist/js/modules/i18n/",
        fileName = "",
        grunt = require('grunt'),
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
            src: ['js/**/*.js', '!js/modules/i18n/**/*.js', '!js/debug/**/*.js'],
            dest: 'dist/',
            options: {
                preserveComments: /(?:^!|@(?:license|preserve|cc_on))/,
                compress: false,
                mangle: false,
                ASCIIOnly: true
            }
        },
        locale: {
            cwd: 'dist/js/modules/',
            expand: true,
            src: ['i18n/**/*.js'],
            dest: 'dist/js/modules/',
            options: {
                preserveComments: /(?:^!|@(?:license|preserve|cc_on))/,
                compress: false,
                mangle: false
            }
        }
    },
    concat: {
        locale: {
            files: buildLocaleBundles("en")
        },
        controls: {
            files: buildLocaleMergePairs("en")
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
            dest: "./dist/js/infragistics.core.js",
            src: [
				"./dist/js/i18n/infragistics-en.js",
				"./dist/js/modules/infragistics.util.js",
				"./dist/js/modules/infragistics.util.jquery.js",
				"./dist/js/modules/infragistics.util.jquerydeferred.js",
				"./dist/js/modules/infragistics.datasource.js",
				"./dist/js/modules/infragistics.templating.js",
				"./dist/js/modules/infragistics.ui.widget.js",
				"./dist/js/modules/infragistics.ui.shared.js",
				"./dist/js/modules/infragistics.ui.scroll.js"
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
            dest: "./dist/js/infragistics.lob.js",
            src: [
                "./dist/js/modules/infragistics.ui.combo.js",
                "./dist/js/modules/infragistics.ui.dialog.js",
                "./dist/js/modules/infragistics.ui.popover.js",
                "./dist/js/modules/infragistics.ui.notifier.js",
                "./dist/js/modules/infragistics.ui.editors.js",
                "./dist/js/modules/infragistics.ui.tree.js",
                "./dist/js/modules/infragistics.ui.grid.framework.js",
                "./dist/js/modules/infragistics.ui.grid.shared.js",
                "./dist/js/modules/infragistics.ui.grid.columnfixing.js",
                "./dist/js/modules/infragistics.ui.grid.columnmoving.js",
                "./dist/js/modules/infragistics.ui.grid.featurechooser.js",
                "./dist/js/modules/infragistics.ui.grid.filtering.js",
                "./dist/js/modules/infragistics.ui.grid.groupby.js",
                "./dist/js/modules/infragistics.ui.grid.hiding.js",
                "./dist/js/modules/infragistics.ui.grid.hierarchical.js",
                "./dist/js/modules/infragistics.ui.grid.cellmerging.js",
                "./dist/js/modules/infragistics.ui.grid.appendrowsondemand.js",
                "./dist/js/modules/infragistics.ui.grid.multicolumnheaders.js",
                "./dist/js/modules/infragistics.ui.grid.paging.js",
                "./dist/js/modules/infragistics.ui.grid.resizing.js",
                "./dist/js/modules/infragistics.ui.grid.responsive.js",
                "./dist/js/modules/infragistics.ui.grid.rowselectors.js",
                "./dist/js/modules/infragistics.ui.grid.selection.js",
                "./dist/js/modules/infragistics.ui.grid.sorting.js",
                "./dist/js/modules/infragistics.ui.grid.summaries.js",
                "./dist/js/modules/infragistics.ui.grid.tooltips.js",
                "./dist/js/modules/infragistics.ui.grid.updating.js",
                "./dist/js/modules/infragistics.ui.layoutmanager.js",
                "./dist/js/modules/infragistics.ui.splitter.js",
                "./dist/js/modules/infragistics.ui.splitbutton.js",
                //./dist/js/modules/infragistics.olapxmladatasource.js",
                //./dist/js/modules/infragistics.olapflatdatasource.js",
                "./dist/js/modules/infragistics.ui.pivot.shared.js",
                "./dist/js/modules/infragistics.ui.pivotdataselector.js",
                "./dist/js/modules/infragistics.ui.pivotgrid.js",
                "./dist/js/modules/infragistics.ui.pivotview.js",
                "./dist/js/modules/infragistics.ui.rating.js",
                "./dist/js/modules/infragistics.ui.toolbarbutton.js",
                "./dist/js/modules/infragistics.ui.colorpicker.js",
                "./dist/js/modules/infragistics.ui.colorpickersplitbutton.js",
                "./dist/js/modules/infragistics.ui.toolbar.js",
                "./dist/js/modules/infragistics.ui.tilemanager.js",
                "./dist/js/modules/infragistics.ui.upload.js",
                "./dist/js/modules/infragistics.ui.validator.js",
                "./dist/js/modules/infragistics.ui.htmleditor.js",
                "./dist/js/modules/infragistics.ui.videoplayer.js",
                "./dist/js/modules/infragistics.ui.treegrid.js",
                "./dist/js/modules/infragistics.ui.treegrid.columnfixing.js",
                "./dist/js/modules/infragistics.ui.treegrid.filtering.js",
                "./dist/js/modules/infragistics.ui.treegrid.hiding.js",
                "./dist/js/modules/infragistics.ui.treegrid.multicolumnheaders.js",
                "./dist/js/modules/infragistics.ui.treegrid.paging.js",
                "./dist/js/modules/infragistics.ui.treegrid.selection.js",
                "./dist/js/modules/infragistics.ui.treegrid.sorting.js",
                "./dist/js/modules/infragistics.ui.treegrid.tooltips.js",
                "./dist/js/modules/infragistics.ui.treegrid.updating.js",
                "./dist/js/modules/infragistics.ui.treegrid.rowselectors.js",
                "./dist/js/modules/infragistics.ui.treegrid.columnmoving.js",
                "./dist/js/modules/infragistics.ui.treegrid.resizing.js"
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
            dest: "./dist/js/infragistics.dv.js",
            src: [
                "./dist/js/modules/infragistics.ext_core.js",
                "./dist/js/modules/infragistics.ext_collections.js",
                "./dist/js/modules/infragistics.ext_collectionsextended.js",
                "./dist/js/modules/infragistics.ext_text.js",
                "./dist/js/modules/infragistics.ext_io.js",
                "./dist/js/modules/infragistics.ext_threading.js",
                "./dist/js/modules/infragistics.ext_ui.js",
                "./dist/js/modules/infragistics.ext_xml.js",
                "./dist/js/modules/infragistics.ext_web.js",
                "./dist/js/modules/infragistics.dv_jquerydom.js",
                "./dist/js/modules/infragistics.dv_core.js",
                "./dist/js/modules/infragistics.dv_geometry.js",
                "./dist/js/modules/infragistics.dv_datasource.js",
                "./dist/js/modules/infragistics.dv_dataseriesadapter.js",
                "./dist/js/modules/infragistics.dv_interactivity.js",
                "./dist/js/modules/infragistics.dv_geo.js",
                "./dist/js/modules/infragistics.dv_opd.js",
                "./dist/js/modules/infragistics.legend.js",
                "./dist/js/modules/infragistics.datachart_core.js",
                "./dist/js/modules/infragistics.datachart_extendedaxes.js",
                "./dist/js/modules/infragistics.datachart_categorycore.js",
                "./dist/js/modules/infragistics.datachart_category.js",
                "./dist/js/modules/infragistics.datachart_verticalcategory.js",
                "./dist/js/modules/infragistics.datachart_rangecategory.js",
                "./dist/js/modules/infragistics.datachart_financial.js",
                "./dist/js/modules/infragistics.datachart_extendedfinancial.js",
                "./dist/js/modules/infragistics.datachart_scatter.js",
                "./dist/js/modules/infragistics.datachart_polar.js",
                "./dist/js/modules/infragistics.datachart_radial.js",
                "./dist/js/modules/infragistics.datachart_stacked.js",
                "./dist/js/modules/infragistics.datachart_shape.js",
                "./dist/js/modules/infragistics.datachart_annotation.js",
                "./dist/js/modules/infragistics.categorychart.js",
                "./dist/js/modules/infragistics.piechart.js",
                "./dist/js/modules/infragistics.doughnutchart.js",
                "./dist/js/modules/infragistics.funnelchart.js",
                "./dist/js/modules/infragistics.geographicmap_core.js",
                "./dist/js/modules/infragistics.radialgauge.js",
                "./dist/js/modules/infragistics.radialmenu.js",
                "./dist/js/modules/infragistics.bulletgraph.js",
                "./dist/js/modules/infragistics.lineargauge.js",
                "./dist/js/modules/infragistics.sparkline.js",
                "./dist/js/modules/infragistics.barcode.js",
                "./dist/js/modules/infragistics.shapechart.js",
                "./dist/js/modules/infragistics.dvcommonwidget.js",
                "./dist/js/modules/infragistics.ui.basechart.js",
                "./dist/js/modules/infragistics.ui.chartlegend.js",
                "./dist/js/modules/infragistics.ui.chart.js",
                "./dist/js/modules/infragistics.ui.categorychart.js",
                "./dist/js/modules/infragistics.ui.doughnutchart.js",
                "./dist/js/modules/infragistics.ui.funnelchart.js",
                "./dist/js/modules/infragistics.ui.radialgauge.js",
                "./dist/js/modules/infragistics.ui.radialmenu.js",
                "./dist/js/modules/infragistics.ui.bulletgraph.js",
                "./dist/js/modules/infragistics.ui.lineargauge.js",
                "./dist/js/modules/infragistics.ui.map.js",
                "./dist/js/modules/infragistics.ui.sparkline.js",
                "./dist/js/modules/infragistics.ui.barcode.js",
                "./dist/js/modules/infragistics.ui.shapechart.js",
                "./dist/js/modules/infragistics.ui.zoombar.js"
			]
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
            dest: "./dist/js/infragistics.excel-bundled.js",
            src: [
                "./dist/js/modules/infragistics.ext_core.js",
                "./dist/js/modules/infragistics.ext_collections.js",
                "./dist/js/modules/infragistics.ext_text.js",
                "./dist/js/modules/infragistics.ext_io.js",
                "./dist/js/modules/infragistics.ext_ui.js",
                "./dist/js/modules/infragistics.documents.core_core.js",
                "./dist/js/modules/infragistics.ext_collectionsextended.js",
                "./dist/js/modules/infragistics.excel_core.js",
                "./dist/js/modules/infragistics.excel_functions.js",
                "./dist/js/modules/infragistics.ext_threading.js",
                "./dist/js/modules/infragistics.ext_web.js",
                "./dist/js/modules/infragistics.xml.js",
                "./dist/js/modules/infragistics.documents.core_openxml.js",
                "./dist/js/modules/infragistics.excel_serialization_biff8.js",
                "./dist/js/modules/infragistics.excel_serialization_openxml.js",
                "./dist/js/modules/infragistics.dv_core.js",
                "./dist/js/modules/infragistics.dv_jquerydom.js",
                "./dist/js/modules/infragistics.undo.js",
                "./dist/js/modules/infragistics.spreadsheet.js",
                "./dist/js/modules/infragistics.ui.spreadsheet.js"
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
            dest: "./dist/js/infragistics.spreadsheet-bundled.js",
            src: [
                "./dist/js/modules/infragistics.spreadsheet.js",
                "./dist/js/modules/infragistics.ui.spreadsheet.js"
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
            dest: "./dist/js/infragistics.scheduler-bundled.js",
            src: [
                "./dist/js/modules/infragistics.ext_core.js",
                "./dist/js/modules/infragistics.ext_text.js",
                "./dist/js/modules/infragistics.ext_collections.js",
                "./dist/js/modules/infragistics.ext_io.js",
                "./dist/js/modules/infragistics.ext_ui.js",
                "./dist/js/modules/infragistics.ext_collectionsextended.js",
                "./dist/js/modules/infragistics.ext_threading.js",
                "./dist/js/modules/infragistics.ext_web.js",
                "./dist/js/modules/infragistics.xml.js",
                "./dist/js/modules/infragistics.dv_core.js",
                "./dist/js/modules/infragistics.dv_jquerydom.js",
                "./dist/js/modules/infragistics.dv_interactivity.js",
                "./dist/js/modules/infragistics.dv_visualdata.js",
                "./dist/js/modules/infragistics.scheduler.core.js",
                "./dist/js/modules/infragistics.ui.scheduler.core.js",
                "./dist/js/modules/infragistics.ui.scheduler.js"
            ]
        }
    }
};