/*!@license
 * Infragistics.Web.ClientUI Hierarchical Grid <build_number>
 *
 * Copyright (c) 2011-<year> Infragistics Inc.
 *
 * http://www.infragistics.com/
 *
 * Depends on:
 *	jquery-1.9.1.js
 *	jquery.ui.core.js
 *	jquery.ui.widget.js
 *	infragistics.ui.widget.js
 *	infragistics.dataSource.js
 *	infragistics.ui.shared.js
 *	infragistics.util.js
 *	infragistics.ui.grid.framework.js
 */

/*jshint -W106*/
(function (factory) {
	if (typeof define === "function" && define.amd) {

		// AMD. Register as an anonymous module.
		define( [
			"./infragistics.ui.grid.featurechooser",
			"./infragistics.ui.grid.filtering",
			"./infragistics.ui.grid.groupby",
			"./infragistics.ui.grid.hiding",
			"./infragistics.ui.grid.cellmerging",
			"./infragistics.ui.grid.paging",
			"./infragistics.ui.grid.resizing",
			"./infragistics.ui.grid.rowselectors",
			"./infragistics.ui.grid.selection",
			"./infragistics.ui.grid.sorting",
			"./infragistics.ui.grid.summaries",
			"./infragistics.ui.grid.multicolumnheaders",
			"./infragistics.ui.grid.columnmoving",
			"./infragistics.ui.grid.tooltips",
			"./infragistics.ui.grid.updating",
			"./infragistics.ui.grid.responsive"
		], factory );
	} else {

		// Browser globals
		return factory(jQuery);
	}
}
(function ($) {
	"use strict";
	$.widget("ui.igHierarchicalGrid", $.ui.igWidget, {
		// check the parent path. the path has the following format PrimaryKeyID/ChildKeyID1/childKeyID2[band_name]. for example an empty key gives the root grid
		// a key of "1[0]" specifies the first child band of the second root row, a key of "1[0]/2[0]" specifies the first child band of the third child row of the
		// first band of the second parent row.
		// a key can also have the format "1[0]/3" which gives the third data row element of the first child band of the second root row.
		css: {
			/* classes that are applied to the expander column TD */
			expandColumn: "ui-iggrid-expandcolumn",
			/* classes applied when the TD in which the expand/collapse indicator is located, is currently in expand state */
			expandColumnExpanded: "ui-iggrid-expandcolumn-expanded",
			/* classes applied to the expand button SPAN, when it's collapsed */
			expandButton: "ui-iggrid-expandbutton ui-icon-plus",
			/* classes applied to a collapsed expand button span, when it's hovered */
			expandButtonHover: "ui-iggrid-expandbuttonhover ui-icon-plus ui-state-hover",
			/* classes applied to an expanded expand button span, when it's hovered */
			expandButtonExpandedHover: "ui-iggrid-expandbuttonexpandedhover ui-icon-plus ui-state-hover",
			/* classes applied to the expand button SPAN, when it's expanded */
			expandButtonExpanded: "ui-iggrid-expandbutton ui-iggrid-expandbuttonexpanded ui-icon-minus",
			/* classes applied to the expand button SPAN, when it's clicked */
			expandButtonClick: "ui-iggrid-expandbuttonclick ui-icon-plus",
			/* classes applied to the child grid TD container when it is expanded */
			childGridArea: "ui-iggrid-childarea",
			/* classes applied to the child grid TD container when it's collapsed */
			childGridAreaCollapsed: "ui-iggrid-childarea-collapsed",
			/* classes applied to the special header cell  TH which is for the expand column */
			expandHeaderCell: "ui-iggrid-expandheadercell ui-iggrid-header ui-widget-header",
			/* classes applied to the SPAN holding the expand header cell icon */
			expandHeaderCellTriangle: "ui-icon ui-icon-triangle-1-se",
			/* classes applied to the root grid's table element */
			root: "ui-iggrid-root",
			/* achieves a "dotted-line" effect in between two child grids, excluding first and last ones */
			childGridSeparator: "ui-iggrid-childgridseparator"
		},
		/* the options listed here are only specific to the hierarchical grid. All other options that are exposed by the flat grid, will be copied automatically
		such as width, height, fixedHeaders, etc. */
		options: {
			// specific hierarchical grid options go here. everything else gets merged with the flat grid CSS (meaning root level)
			// even though this widget *does not extend* the flat grid
			/* type="number" Only the first level will be data-bound initially. Also serves as "render" depth, meaning that depending on this prop, the grid will render the child grids up to the specified level.
			```
			//Initialize
			$(".selector").%%WidgetName%%({
				initialDataBindDepth: 1
			});

			//Get
			 var initialDataBindDepth = $(".selector").%%WidgetName%%("option", "initialDataBindDepth");
			```
			*/
			initialDataBindDepth: -1,
			/* type="number" No levels will be automatically expanded when the widget is instantiated for the first time
			```
			//Initialize
			$(".selector").%%WidgetName%%({
				initialExpandDepth: 1
			});

			//Get
			var initialExpandDepth = $(".selector").%%WidgetName%%("option", "initialExpandDepth");
			```
			*/
			initialExpandDepth: -1,
			/* type="bool" If true, encodes all requests using OData conventions and the $expand syntax
			```
			//Initialize
			$(".selector").%%WidgetName%%({
				odata: true
			});

			//Get
			var odata = $(".selector").%%WidgetName%%("option", "odata");

			//Set
			$(".selector").%%WidgetName%%("option", "odata", true);
			```
			*/
			odata: false,
			/* type="bool" If true, load on demand will be achieved using REST compliant resource access with appropriate url-s for
				the ajax GET calls.
			```
			//Initialize
			$(".selector").%%WidgetName%%({
				rest: true
			});

			//Get
			var rest = $(".selector").%%WidgetName%%("option", "rest");
			```
			*/
			rest: false,
			/* type="number" Specifies the limit on the number of levels to bind to
			```
			//Initialize
			$(".selector").%%WidgetName%%({
				maxDataBindDepth: 3
			});

			//Get
			var maxDataBindDepth = $(".selector").%%WidgetName%%("option", "maxDataBindDepth");
			```
			*/
			maxDataBindDepth: -1,
			/* type="string" Specifies the default property in the response where children will be located
			```
			//Initialize
			$(".selector").%%WidgetName%%({
				defaultChildrenDataProperty: "childLayout"
			});
			//Get
			var defaultChildrenDataProperty = $(".selector").%%WidgetName%%("option", "defaultChildrenDataProperty");

			//Set
			$(".selector").%%WidgetName%%("option", "defaultChildrenDataProperty", "childLayout");
			```
			*/
			defaultChildrenDataProperty: "children",
			/* type="bool" if true, will autogenerate all layouts assuming default values for "childrenDataProperty"
				When autoGenerateLayouts is enabled, it will automatically generate all columns recursively. (all columns on all levels)
			```
			//Initialize
			$(".selector").%%WidgetName%%({
				autoGenerateLayouts: true
			});

			//Get
			var autoGenerateLayouts = $(".selector").%%WidgetName%%("option", "autoGenerateLayouts");

			//Set
			$(".selector").%%WidgetName%%("option", "autoGenerateLayouts", true);
			```
			*/
			autoGenerateLayouts: false,
			/* type="bool" applies a linear animation - either expanding or collapsing depending on the parent row state
			```
			//Initialize
			$(".selector").%%WidgetName%%({
				expandCollapseAnimations: true
			});

			//Get
			var expandCollapseAnimations = $(".selector").%%WidgetName%%("option", "expandCollapseAnimations");
			//Set
			$(".selector").%%WidgetName%%("option", "expandCollapseAnimations", true);
			```
			*/
			expandCollapseAnimations: true,
			/* type="number" Specifies the expand column width
			```
			//Initialize
			$(".selector").%%WidgetName%%({
				expandColWidth: 50
			});

			//Get
			var expandColWidth = $(".selector").%%WidgetName%%("option", "expandColWidth");
			```
			*/
			expandColWidth: 30,
			/* type="string" Specifies the delimiter for constructing paths , for hierarchical lookup of data
			```
			//Initialize
			$(".selector").%%WidgetName%%({
				pathSeparator: "/"
			});

			//Get
			var pathSeparator = $(".selector").%%WidgetName%%("option", "pathSeparator");
			```
			*/
			pathSeparator: "/",
			/* type="number" The row expanding/collapsing animation duration in ms.
			```
			//Initialize
			 $(".selector").%%WidgetName%%({
				animationDuration: 1000
			});

			//Get
			var animationDuration = $(".selector").%%WidgetName%%("option", "animationDuration");

			//Set
			$(".selector").%%WidgetName%%("option", "animationDuration", 1000);
			$(".selector").%%WidgetName%%("dataBind");
			```
			*/
			animationDuration: 500,
			/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release.
			Specifies the default tooltip applied to an expand column cell, that is currently collapsed. Use option [locale.columnChooserCaptionText](ui.ighierarchicalgrid#options:locale.expandTooltip).*/
			expandTooltip: undefined,
			/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release.
			Specifies the default tooltip applied to an expand column cell, that is currently expanded. Use option [locale.collapseTooltip](ui.ighierarchicalgrid#options:locale.collapseTooltip).*/
			collapseTooltip: undefined,
			locale: {
				/* type="string" Specifies the default tooltip applied to an expand column cell, that is currently collapsed.
				```
				//Initialize
				$(".selector").%%WidgetName%%({
					locale: {
						expandTooltip: "Expand"
					}
				});

				//	Get
				var text = $(".selector").%%WidgetName%%("option", "locale").expandTooltip;

				//	Set
				$(".selector").%%WidgetName%%("option", "locale", { expandTooltip: "Expand" });
				```
				*/
				expandTooltip: undefined,
				/* type="string" Specifies the default tooltip applied to an expand column cell, that is currently expanded.
				```
				//Initialize
				$(".selector").%%WidgetName%%({
					locale: {
						collapseTooltip: "Collapse"
					}
				});

				//	Get
				var text = $(".selector").%%WidgetName%%("option", "locale").collapseTooltip;

				//	Set
				$(".selector").%%WidgetName%%("option", "locale", { collapseTooltip: "Collapse" });
				```
				*/
				collapseTooltip: undefined
			},
			/* type="array" List of columnLayout objects that specify the structure of the child grids. All options that are applicable to a flat grid are also applicable here
			```
			//Initialize
			$(".selector").%%WidgetName%%({
				autoGenerateLayouts: false,
				columnLayouts: [
					{
						key: "Products",
						primaryKey: "ProductID",
						foreignKey: "CategoryID",
						responseDataKey: "d.results",
						autoGenerateColumns: true
					}
				]
			});
			```
			*/
			columnLayouts: [
				{
					/* type="string" Specifies the columnLayout key. This is the property that holds the data records for the current column layout. */
					key: null,
					/* type="string" Specifies the primaryKey of the columnLayout. This also serves as the column key for the current column layout. */
					primaryKey: null,
					/* type="string" specifies the foreignKey of the columnLayout. This is also the column key of the parent grid. */
					foreignKey: null
				}
			],
			/* all options for the flat grid are also applicable here */
			/* @Inherited@ type="string|number|null" Defines the grid width in pixels or percents. [Here you can find more info about setting igGrid width](http://www.igniteui.com/help/iggrid-columns-and-layout#width-height).
			```
				// Initialize
				$(".selector").%%WidgetName%%({
					width : "800px"
				});

				// Get
				var width = $(".selector").%%WidgetName%%("option", "width");

				// Set
				$(".selector").%%WidgetName%%("option", "width", "850px");
			```
				string type="string" The widget width can be set in pixels (px) or percentage (%). Example values: "800px", "800" (defaults to pixels), "100%".
				number type="number" The widget width can be set in pixels as a number. Example values: 800, 700.
				null type="object" will stretch to fit the sum of the columns widths.
			*/
			width: null,
			/* @Inherited@ type="string|number|null" This is the total height of the grid, including all UI elements - scroll container with data rows, header, footer, filter row - (if any), etc. [Here you can find more info about setting igGrid height](http://www.igniteui.com/help/iggrid-columns-and-layout#width-height).
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					height : "850px"
				});

				// Get
				var height = $(".selector").%%WidgetName%%("option", "height");

				// Set
				$(".selector").%%WidgetName%%("option", "height", "800px");
			```
				string type="string" The widget height can be set in pixels (px) and percentage (%).
				number type="number" The widget height can be set as a number
				null type="object" will stretch vertically to fit data.
			*/
			height: null,
			/* @Inherited@ type="bool" If autoAdjustHeight is set to false, the [height](ui.ighierarchicalgrid#options:height) will be set only on the scrolling container, and all other UI elements such as paging footer / filter row / headers will add on top of that, so the total height of the grid will be more than this value - the height of the scroll container (content area) will not be dynamically calculated. Setting this option to false will usually result in a lot better initial rendering performance for large data sets ( > 1000 rows rendered at once, no [virtualization](ui.ighierarchicalgrid#options:virtualization) enabled), since no reflows will be made by browsers when accessing DOM properties such as offsetHeight.
			```
				// Initialize
				$(".selector").%%WidgetName%%({
					autoAdjustHeight : false
				});

				// Get
				var adjustHeight = $(".selector").%%WidgetName%%("option", "autoAdjustHeight");
			```
			*/
			autoAdjustHeight: true,
			/* @Inherited@ type="string|number" Used for [row virtualization](ui.ighierarchicalgrid#options:rowVirtualization) in [fixed mode](ui.ighierarchicalgrid#options:virtualizationMode). This is the average value in pixels (default) that will be used to calculate how many rows to render as the end user scrolls. Also all rows' height will be automatically set to this value.
			```
				// Initialize
				$(".selector").%%WidgetName%%({
					avgRowHeight : "35px"
				});

				// Get
				var height = $(".selector").%%WidgetName%%("option", "avgRowHeight");
			```
				string type="string" The avarage row height can be set in pixels ("25px").
				number type="number" The avarage row height can be set in pixels as a number (25).
			*/
			avgRowHeight: 25,
			/* @Inherited@ type="string|number" Used for [column virtualization](ui.ighierarchicalgrid#options:columnVirtualization) in [fixed mode](ui.ighierarchicalgrid#options:virtualizationMode). This is the average value in pixels for a column width.
			```
				// Initialize
				$(".selector").%%WidgetName%%({
					avgColumnWidth : "100px"
				});

				// Get
				var width = $(".selector").%%WidgetName%%("option", "avgColumnWidth");
			```
				string type="string" The avarage column width can be set in pixels ("25px").
				number type="number" The avarage column width can be set in pixels as a number (25).
			*/
			avgColumnWidth: null,
			/* @Inherited@ type="string|number" Default column width that will be set for all columns, that don't have [column width](ui.ighierarchicalgrid#options:columns.width) defined.
			```
				// Initialize
				$(".selector").%%WidgetName%%({
					defaultColumnWidth : 100
				});

				// Get
				var width = $(".selector").%%WidgetName%%("option", "defaultColumnWidth");
			```
				string type="string" The default column width can be set in pixels ("100px").
				number type="number" The default column width can be set in pixels as a number (100).
			*/
			defaultColumnWidth: null,
			/* @Inherited@ type="bool" If no [columns](ui.ighierarchicalgrid#options:columns) collection is defined, and autoGenerateColumns is set to true, [columns](ui.ighierarchicalgrid#options:columns) will be inferred from the data source before the [dataRendering](ui.iggrid#events:dataRendering) event is fired. The inferred [columns](ui.ighierarchicalgrid#options:columns) collection will be available to the developer for modification at [dataRendering](ui.iggrid#events:dataRendering). If autoGenerateColumns is not explicitly set and [columns](ui.ighierarchicalgrid#options:columns) has at least one column defined then autoGenerateColumns is automatically set to false.
				If autoGenerateColumns is true and there are columns defined auto-generated columns will render after the explicitly defined ones.
				Since auto-generated columns don't have width defined consider setting [defaultColumnWidth](ui.ighierarchicalgrid#options:defaultColumnWidth) as well.
			```
				// Initialize
				$(".selector").%%WidgetName%%({
					autoGenerateColumns : false
				});

				// Get
				var autoCols = $(".selector").%%WidgetName%%("option", "autoGenerateColumns");
			```
			*/
			autoGenerateColumns: true,
			/* @Inherited@ type="bool" Enables/disables column and row virtualization at the same time. Virtualization can greatly enhance rendering performance. If enabled, the number of actual rendered rows (DOM elements) will be constant and related to the visible viewport of the grid. As the end user scrolls, those DOM elements will be dynamically reused to render the new data. [Here you can find more info about the performance guidelines when using the igGrid](http://www.igniteui.com/help/iggrid-performance-guide)
			```
				// Initialize
				$(".selector").%%WidgetName%%({
					virtualization : true
				});

				// Get
				var virtualization = $(".selector").%%WidgetName%%("option", "virtualization");
			```
			*/
			virtualization: false,
			/* @Inherited@ type="fixed|continuous" Determines row virtualization mode.
			```
				// Initialize
				$(".selector").%%WidgetName%%({
					virtualizationMode : "continuous"
				});

				// Get
				var virtualizationMode = $(".selector").%%WidgetName%%("option", "virtualizationMode");

				// Set
				$(".selector").%%WidgetName%%("option", "virtualizationMode", "continuous");
			```
				fixed type="string" Renders only the visible rows and/or columns in the grid. On scrolling the same rows and/or columns are updated with new data from the data source. Only fixed virtualization can work with column virtualization at the same time. Fixed virtualization is not supported by some grid features: Resizing, Group By, Responsive.
				continuous type="string" renders a pre-defined number of rows in the grid. On scrolling the continuous virtualization loads another portion of rows and disposes the current one.
			*/
			virtualizationMode: "fixed",
			/* @Inherited@ type="bool" Enables virtualization for rows only. [Here you can find more info about igGrid row virtualization](http://www.igniteui.com/help/iggrid-virtualization-overview)
			```
				// Initialize
				$(".selector").%%WidgetName%%({
					rowVirtualization : true
				});

				// Get
				var virtualization = $(".selector").%%WidgetName%%("option", "rowVirtualization");
			```
			*/
			rowVirtualization: false,
			/* @Inherited@ type="bool" Enables virtualization for columns only. Column virtualization can work only in combination with fixed row virtalization. Setting columnVirtualization to true will automatically set [virtualization](ui.ighierarchicalgrid#options:virtualization) to true and [virtualizationMode](ui.ighierarchicalgrid#options:virtualizationMode) to "fixed".
			```
				// Initialize
				$(".selector").%%WidgetName%%({
					columnVirtualization : true
				});

				// Get
				var columnVirtualization = $(".selector").%%WidgetName%%("option", "columnVirtualization");
			```
			*/
			columnVirtualization: false,
			/* @Inherited@ type="number" Number of pixels to scroll the grid by, when virtualization is enabled, and mouse wheel scrolling is performed over the virtual grid area. If "null" the step will be equal to the [avgRowHeight](ui.ighierarchicalgrid#options:avgRowHeight).
			```
				// Initialize
				$(".selector").%%WidgetName%%({
					virtualizationMouseWheelStep : 50
				});

				// Get
				var virtualizationStep = $(".selector").%%WidgetName%%("option", "virtualizationMouseWheelStep");

				// Set
				$(".selector").%%WidgetName%%("option", "virtualizationMouseWheelStep", 50);
			```
			*/
			virtualizationMouseWheelStep: null,
			/* @Inherited@ type="bool" If this option is set to true, the height of the grid row will be calculated automatically based on the [avgRowHeight](ui.ighierarchicalgrid#options:avgRowHeight) and the visible virtual records. If no [avgRowHeight](ui.ighierarchicalgrid#options:avgRowHeight) is specified, it will be calculated automatically at runtime.
			```
				// Initialize
				$(".selector").%%WidgetName%%({
					adjustVirtualHeights : true
				});

				// Get
				var virtualHeights = $(".selector").%%WidgetName%%("option", "adjustVirtualHeights");
			```
			*/
			adjustVirtualHeights: false,
			/* @Inherited@ type="infragistics|jsRender" The templating engine that will be used to render the grid [column templates](ui.ighierarchicalgrid#options:columns.template). [Here you can find](http://www.infragistics.com/community/blogs/marina_stoyanova/archive/2014/05/30/using-different-template-engines-with-ignite-ui-controls.aspx) how to use templating engines other than igTemplating and jsRender.
			```
				// Initialize
				$(".selector").%%WidgetName%%({
					templatingEngine : "jsRender"
				});

				// Get
				var templatingEngine = $(".selector").%%WidgetName%%("option", "templatingEngine");
			```
				infragistics type="string" The grid will use the Infragistics Templating engine to render its [column templates](ui.ighierarchicalgrid#options:columns.template) and specific parts of the UI.
				jsRender type="string" The grid will use jsRender to render its [column templates](ui.ighierarchicalgrid#options:columns.template) and specific parts of the UI.
			*/
			templatingEngine: "infragistics",
			/* @Inherited@ type="array" An array of column objects. Checkout the [Columns and Layout](http://www.igniteui.com/help/iggrid-columns-and-layout#defining-columns) topic for details on configuring the columns array.
			```
				// Initialize
				$(".selector").%%WidgetName%%({
					autoGenerateColumns: false,
			columns: [
						{ headerText: "Product ID", key: "ProductID", dataType: "number" },
						{ headerText: "Product Name", key: "Name", dataType: "string" },
						{ headerText: "ProductNumber", key: "ProductNumber", dataType: "string" },
						{ headerText: "Color", key: "Color", dataType: "string" },
						{ headerText: "StandardCost", key: "StandardCost", dataType: "number" },
					]
				});

				// Get
				var cols = $(".selector").%%WidgetName%%("option", "columns");

				// Set
				var newColumn = { headerText: "New Column", key: "NewCol" };
				cols.push(newColumn);
				$(".selector").%%WidgetName%%("option", "columns", cols);
			```
			*/
			columns: [
				{
					/* type="string" Header text for the specified column.
					```
						// Initialize
						$(".selector").%%WidgetName%%({
							autoGenerateColumns: false,
							columns: [
								{ headerText: "Product Name", key: "Name", dataType: "string" },
							]
						});

						// Get
						var cols = $(".selector").%%WidgetName%%("option", "columns");
						var productNameHeaderText = cols[0].headerText;
					```
					*/
					headerText: null,
					/* type="string" The property in the data source to which the column is bound. Also used to identify the column by, and find specific columns with API methods such as [columnByKey](ui.ighierarchicalgrid#methods:columnByKey).
					```
						// Initialize
						$(".selector").%%WidgetName%%({
							autoGenerateColumns: false,
							columns: [
								{ headerText: "Product Name", key: "Name", dataType: "string" },
							]
						});

						// Get
						var cols = $(".selector").%%WidgetName%%("option", "columns");
						var productNameKey = cols[0].key;
					```
					*/
					key: null,
					/* type="string|function" Reference to a function (string or function) which will be used for formatting the cell values. The function should accept a value and return the new formatted value. [Here column formatting is explained in details](http://www.igniteui.com/help/iggrid-columns-and-layout#column-formatting)
					```
						// Initialize
						$(".selector").%%WidgetName%%({
							autoGenerateColumns: false,
							columns: [
								{ headerText: "In production", key: "InProduction", formatter: function(val, record) {return (val === 1)? "Yes" : "No";} }
							]
						});

						// Get
						var cols = $(".selector").%%WidgetName%%("option", "columns");
						var inProductionFormatter = cols[0].formatter;
					```
					string type="string" The name of the function which will be used for formatting the cell values.
					function type="function" Function which will be used for formatting the cell values. The function should accept a value and return the new formatted value.
					*/
					formatter: null,
					/* type="string" Gets/Sets the type of formatting for cells of the column. Default value is null. Checkout [Formatting Dates, Numbers and Strings](http://www.igniteui.com/help/formatting-dates-numbers-and-strings) for details on the valid formatting specifiers.
					```
						// Initialize
						$(".selector").%%WidgetName%%({
							autoGenerateColumns: false,
							columns: [
								{ headerText: "Product ID", key: "ProductID", dataType: "number", format: "number" },
								{ headerText: "Production Date", key: "ProductionDate", dataType: "date", format: "ddd, MMM-d-yy HH:mm" },
							]
						});

						// Get
						var cols = $(".selector").%%WidgetName%%("option", "columns");
						var productIdFormat = cols[0].format;
					```
						If dataType is "date", then supported formats are following: "date", "dateLong", "dateTime", "time", "timeLong", "MM/dd/yyyy", "MMM-d, yy, h:mm:ss tt", "dddd d MMM", etc.
						If dataType is "number", then supported numeric formats are following: "number", "currency", "percent", "int", "double", "0.00", "#.0####", "0", "#.#######", etc.
						The value of "double" will be similar to "number", but with unlimited maximum number of decimal places.
						The format patterns and rules for numbers and dates are defined in $.ig.regional.defaults object.
						If dataType is "string" or not set, then format is rendered as it is with replacement of possible "{0}" flag by value in cell. Example, if format is set to "Name: {0}" and value in cell is "Bob", then value will appear as "Name: Bob"
						If value is set to "checkbox", then checkboxes are used regardless of renderCheckboxes option of the grid. That has effect only when dataType option of column is set to "bool".
					*/
					format: null,
					/* type="string|number|bool|date|object" Data type of the column cell values: string, number, bool, date, object.
					```
						//Initialize
						$(".selector").%%WidgetName%%({
							autoGenerateColumns: false,
							columns: [
								{ headerText: "Product ID", key: "ProductID", dataType: "number" },
								{ headerText: "Product Name", key: "Name", dataType: "string" },
								{ headerText: "Production Date", key: "ProductionDate", dataType: "date" },
							]
						});

						//Get
						var cols = $(".selector").%%WidgetName%%("option", "columns");
						var productIdDataType = cols[0].dataType;
					```
						string type="string" The data inside the column is of type string
						number type="string" The data inside the column is of type number
						bool type="string" The data inside the column is of type boolean
						date type="string" The data inside the column is of type date
						object type="string" The data inside the column is of type object
					*/
					dataType: "string",
					/* type="string|number" Width of the column in pixels or percentage. Can also be set as '*', in which case the width auto-size based on the content of the column cells (including the header text).
						If width is not defined and [defaultColumnWidth](ui.ighierarchicalgrid#options:defaultColumnWidth) is set, it is assumed for all columns.
						```
							// Initialize
							$(".selector").%%WidgetName%%({
								autoGenerateColumns: false,
								columns: [
									{ headerText: "Product Name", key: "Name", width: "100px", dataType: "string" },
								]
							});

							// Get
							var cols = $(".selector").%%WidgetName%%("option", "columns");
							var productNameWidth = cols[0].width;
						```
						string type="string" The column width can be set in pixels (px), percentage (%) or as '*' in order to auto-size based on the cells and header content.
						number type="number" The column width can be set as a number
					*/
					width: null,
					/* type="bool" Initial visibility of the column. A column can be hidden without the Hiding feature being enabled but there will be no UI for unhiding it. Columns can be defined as hidden in the options of the Hiding feature as well and those definitions take precedence.
					```
						// Initialize
						$('.selector').%%WidgetName%%({
							autoGenerateColumns: false,
							columns: [
								{ headerText: "Product Name", key: "Name", dataType: "string", hidden: true },
							]
						});

						// Get
						var cols = $('.selector').%%WidgetName%%('option', 'columns');
						var productNameHidden = cols[0].hidden;
					```
					*/
					hidden: false,
					/* type="string" Sets a template for an individual column. the contents of the template should be the HTML markup that goes inside the table cell, or the entire table cell markup. [Here's an example of creating a basic column template](http://www.igniteui.com/help/creating-a-basic-column-template-in-the-iggrid)
					```
						// Initialize
						$(".selector").%%WidgetName%%({
							autoGenerateColumns: false,
							columns: [
								{ headerText: "Product Name", key: "Name", dataType: "string", template: "Product: ${Name}" },
							]
						});

						// Get
						var cols = $(".selector").%%WidgetName%%("option", "columns");
						var template = cols[0].template;
					```
					*/
					template: null,
					/* type="bool" Sets whether column data is derived from the datasource. If set to true, then the cells in this column are not bound to the data source. The data in this column is populated using [formula](ui.ighierarchicalgrid#options:columns.formula), or using [unboundValues](ui.ighierarchicalgrid#options:columns.unboundValues), or through the [setUnboundValues](ui.ighierarchicalgrid#methods:setUnboundValues) API method. [Here's an overview of the unbound columns feature](http://www.igniteui.com/help/iggrid-unboundcolumns-overview)
					```
						// Initialize
						$(".selector").%%WidgetName%%({
							autoGenerateColumns: false,
							columns: [
								{
									headerText: "Promotion Expired Date",
									key: "PromExpDate",
									dataType: "date",
									unbound: true,
									unboundValues: [
										new Date('4/24/2016'),
										new Date('8/24/2016'),
										new Date('6/24/2016'),
										new Date('10/24/2016'),
										new Date('11/24/2016')
									]
								}
							]
						});

						// Get
						var unboundColumn = $(".selector").%%WidgetName%%('getUnboundColumnByKey', 'PromExpDate');
						var isUnbound = unboundColumn.unbound;
					```
					*/
					unbound: false,
					/* type="object" Options used to configure collapsible column [groups](ui.ighierarchicalgrid#options:columns.group).
					```
						//Initialize
						$(".selector").%%WidgetName%%({
							columns: [
								{
									headerText: "Company Information",
									group: [
										{
											headerText: "Company Name", key: "CompanyName", dataType: "string", width: "150px",
											groupOptions: {
												hidden: "parentcollapsed"
											}
										},
										{
											headerText: "Contact Name", key: "ContactName", dataType: "string", width: "150px",
											groupOptions: {
												hidden: "parentcollapsed"
											}
										},
										{ headerText: "Contact Title", key: "ContactTitle", dataType: "string", width: "150px" }
									],
									groupOptions: {
										expanded: false,
										allowGroupCollapsing: true
									},
									key: "companyInfo"
								}
							],
							features: [
								{
									name: "MultiColumnHeaders"
								}
							],
							width: "500px"
						});

						//Get
						var columns = $(".selector").%%WidgetName%%MultiColumnHeaders("getMultiColumnHeaders");
						var groupOptions = columns[0].groupOptions;
					```
					*/
					groupOptions: {
						/* type="bool" Sets whether the group is expanded or collapsed. Applied only if the allowGroupCollapsing is set to true.
						```
							//Initialize
							$(".selector").%%WidgetName%%({
								columns: [
									{
										headerText: "Company Information",
										group: [
											{
												headerText: "Company Name", key: "CompanyName", dataType: "string", width: "150px",
												groupOptions: {
													hidden: "parentcollapsed"
												}
											},
											{
												headerText: "Contact Name", key: "ContactName", dataType: "string", width: "150px",
												groupOptions: {
													hidden: "parentcollapsed"
												}
											},
											{ headerText: "Contact Title", key: "ContactTitle", dataType: "string", width: "150px" }
										],
										groupOptions: {
											expanded: false,
											allowGroupCollapsing: true
										},
										key: "companyInfo"
									}
								],
								features: [
									{
										name: "MultiColumnHeaders"
									}
								],
								width: "500px"
							});

							//Get
							var columns = $(".selector").%%WidgetName%%MultiColumnHeaders("getMultiColumnHeaders");
							var groupOptions = columns[0].groupOptions;
							var expanded = groupOptions.expanded;
						```
						*/
						expanded: true,
						/* type="bool" Sets whether expansion indicators are visible in the group header.
						```
							//Initialize
							$(".selector").%%WidgetName%%({
								columns: [
									{
										headerText: "Company Information",
										group: [
											{
												headerText: "Company Name", key: "CompanyName", dataType: "string", width: "150px",
												groupOptions: {
													hidden: "parentcollapsed"
												}
											},
											{
												headerText: "Contact Name", key: "ContactName", dataType: "string", width: "150px",
												groupOptions: {
													hidden: "parentcollapsed"
												}
											},
											{ headerText: "Contact Title", key: "ContactTitle", dataType: "string", width: "150px" }
										],
										groupOptions: {
											expanded: false,
											allowGroupCollapsing: true
										},
										key: "companyInfo"
									}
								],
								features: [
									{
										name: "MultiColumnHeaders"
									}
								],
								width: "500px"
							});

							//Get
							var columns = $(".selector").%%WidgetName%%MultiColumnHeaders("getMultiColumnHeaders");
							var groupOptions = columns[0].groupOptions;
							var allowGroupCollapsing = groupOptions.allowGroupCollapsing;
						```
						*/
						allowGroupCollapsing: false,
						/* type="never|always|parentcollapsed|parentexpanded" Sets when should the group be hidden. Applied only if the allowGroupCollapsing is set to true.
						```
							//Initialize
							$(".selector").%%WidgetName%%({
								columns: [
									{
										headerText: "Company Information",
										group: [
											{
												headerText: "Company Name", key: "CompanyName", dataType: "string", width: "150px",
												groupOptions: {
													hidden: "parentcollapsed"
												}
											},
											{
												headerText: "Contact Name", key: "ContactName", dataType: "string", width: "150px",
												groupOptions: {
													hidden: "parentcollapsed"
												}
											},
											{ headerText: "Contact Title", key: "ContactTitle", dataType: "string", width: "150px" }
										],
										groupOptions: {
											expanded: false,
											allowGroupCollapsing: true
										},
										key: "companyInfo"
									}
								],
								features: [
									{
										name: "MultiColumnHeaders"
									}
								],
								width: "500px"
							});

							//Get
							var columns = $(".selector").%%WidgetName%%MultiColumnHeaders("getMultiColumnHeaders");
							var groupOptions = columns[0].group[0].groupOptions;
							var hidden = groupOptions.hidden;
						```
							never type="string" never hide the group
							always type="string" always hide the group
							parentcollapsed type="string" hide the group when its parent group is collapsed
							parentexpanded type="string" hide the group when its parent group is expanded
						*/
						hidden: "never"
					},
					/* type="array" Array of child column definitions. If the column has the property group than the grid has multi column headers.
					```
						// Initialize
						$(".selector").%%WidgetName%%({
							columns: [
								{ headerText: "Product Data", key: "ProductData", group: [
									{ headerText: "Product Name", key: "Name", dataType: "string" },
									{ headerText: "Product Number", key: "ProductNumber", dataType: "string" }
								]}
							],
							features:[
								{
									name: "MultiColumnHeaders"
								}
							],
							width: "500px"
						});

						// Get
						// getMultiColumnHeaders method returns multicolumn headers array. if there aren't multicolumn headers returns undefined.
						var columns = $(".selector").%%WidgetName%%MultiColumnHeaders("getMultiColumnHeaders");
						var group = columns[0].group;
					```
					*/
					group: [],
					/* type="local|utc" Determines the way in which dates will be displayed in the grid for this column.
					```
						// Initialize
						$(".selector").%%WidgetName%%({
							columns: [
								{ headerText: "Departure Date", key: "DepartureDate", dataType: "date", dateDisplayType: "local" },
								{ headerText: "Arrival Date", key: "ArrivalDate", dataType: "date", dateDisplayType: "utc" }
							]
						});

						// Get
						var cols = $('.selector').%%WidgetName%%('option', 'columns');
						var departureDateDisplayType = cols[0].dateDisplayType;
					```
						local type="string" The dates for this column will be rendered in the client's local timezone.
						utc type="string" The dates for this column will be rendered in their UTC representation.
					*/
					dateDisplayType: "local",
					/* @Deprecated@ type="number"
					This option has been deprecated as of the June 2016 service release.
					Adjust span of multi column header cell. Use option rowSpan. */
					rowspan: 0,
					/* type="string|function" A reference to or the name of a JavaScript function, which will calculate the value of the current cell based on other cell values in the same row. Used with [unbound columns](ui.ighierarchicalgrid#options:columns.unbound).
					```
						// Initialize
						$(".selector").%%WidgetName%%({
							autoGenerateColumns: false,
							columns: [
								{ headerText: "Total", key: "TotalUC", unbound: true,  formula: function (data, grid)
									{
										return data["UnitPrice"] * data["UnitsInStock"];
									}
								}
							]
						});

						// Get
						var totalUC = $('.selector').%%WidgetName%%('getUnboundColumnByKey', 'TotalUC');
						var totalFormula = totalUC.formula;
					```
					string type="string" The name of the JavaScript function.
					function type="function" Reference to the JavaScript function.
					*/
					formula: null,
					/* type="array" Array of values which will be populated in the column cells at initialization, if the column is [unbound](ui.ighierarchicalgrid#options:columns.unbound).
					```
						// Initialize
						$(".selector").%%WidgetName%%({
							autoGenerateColumns: false,
							columns: [
								{
									headerText: "Promotion Expired Date",
									key: "PromotionExpDate",
									dataType: "date",
									unbound: true,
									unboundValues: [
										new Date('4/24/2016'),
										new Date('8/24/2016'),
										new Date('6/24/2016'),
										new Date('10/24/2016'),
										new Date('11/24/2016')
									]
								}
							]
						});
					```
					*/
					unboundValues: null,
					/* type="string" Space-separated list of CSS classes to be applied on the header cell of this column.
					```
						<style>
							.headerCss {
								background-color: red;
							}
						</style>

						// Initialize
						$(".selector").%%WidgetName%%({
							autoGenerateColumns: false,
							columns: [
								{ headerText: "Product Name", key: "Name", dataType: "string", headerCssClass: "headerCss" }
							]
						});

						// Get
						var headerCss = $(".selector").%%WidgetName%%("option", "columns");
						var headerCssClass = cols[0].headerCssClass;
					```
					*/
					headerCssClass: null,
					/* type="string" Space-separated list of CSS classes to be applied on the data cells of this column. The class is not applied if the column has a column [template](ui.ighierarchicalgrid#options:columns.template) defined, which contains full <td> definition in the template.
					```
						<style>
							.colStyle {
								background-color: red;
							}
						</style>

						$(".selector").%%WidgetName%%({
						autoGenerateColumns: false,
						columns: [
							{ headerText: "Product ID", key: "ProductID", dataType: "number", columnCssClass: "colStyle" },
							{ headerText: "Product Name", key: "Name", dataType: "string" },
							{ headerText: "ProductNumber", key: "ProductNumber", dataType: "string" },
							{ headerText: "Color", key: "Color", dataType: "string" },
							{ headerText: "StandardCost", key: "StandardCost", dataType: "number" }
						]
						});
						//Get
						var colCssClass =  $(".selector").%%WidgetName%%("option", "columns")[0].columnCssClass;
					```
					*/
					columnCssClass: null,
					/* type="string|function" This option is applicable only for columns with [dataType](ui.ighierarchicalgrid#options:columns.dataType) of object. Reference to a function, or the name of the function, that will be used for complex data extraction from the data records, whose return value will be used for all data operations associated with this column and will be displayed as cell value. [Here you can find more examples of how to setup a column mapper](http://www.igniteui.com/help/iggrid-columns-and-layout#defining-mapper)
					```
						//Initialize
						$(".selector").%%WidgetName%%({
							columns: [
								{ headerText: "Product ID", key: "ProductID", dataType: "number" },
								{ headerText: "Product Name", key: "Name", dataType: "string" },
								{ headerText: "Product Number", key: "ProductNumber", dataType: "string" },
								{
									headerText: "Category",
									key: "Category",
									dataType: "object",
									mapper: function (record) {
										return record.Category.Name;
									}
								}
							]
						});

						//Get
						var cols = $(".selector").%%WidgetName%%("option", "columns");
						var categoryMapper = cols[3].mapper;
					```
					string type="string" The name of the mapper function.
					function type="function" Reference to the mapper function.
					*/
					mapper: null,
					/* type="number" Specifies the row index of the cell in a Multi-Row Layout configuration. All columns must have this property set for the multi-row-layout mode to be enabled. [Here you can find more about the Multi-Row Layout feature](http://www.igniteui.com/help/iggrid-multirowlayout)
					```
						//Initialize
						$(".selector").%%WidgetName%%({
							autoGenerateColumns: false,
							columns: [
								{ headerText: "Product ID", key: "ProductID", dataType: "number", rowIndex: 0, columnIndex: 0 },
								{ headerText: "Product Name", key: "Name", dataType: "string", rowIndex: 0, columnIndex: 1, colSpan: 3 },
								{ headerText: "ProductNumber", key: "ProductNumber", dataType: "string", rowIndex: 1, columnIndex: 0 },
								{ headerText: "Color", key: "Color", dataType: "string", rowIndex: 1, columnIndex: 1 },
								{ headerText: "StandardCost", key: "StandardCost", dataType: "number", rowIndex: 1, columnIndex: 2, colSpan: 2 },
							]
						});

						//Get
						var rowIndex = $(".selector").%%WidgetName%%("option", "columns")[0].rowIndex;
					```
					*/
					rowIndex: null,
					/* type="number" Specifies the column index of the cell in a Multi-Row Layout configuration. All columns must have this property set for the multi-row-layout mode to be enabled. [Here you can find more about the Multi-Row Layout feature](http://www.igniteui.com/help/iggrid-multirowlayout)
					```
						//Initialize
						$(".selector").%%WidgetName%%({
							autoGenerateColumns: false,
							columns: [
								{ headerText: "Product ID", key: "ProductID", dataType: "number", rowIndex: 0, columnIndex: 0 },
								{ headerText: "Product Name", key: "Name", dataType: "string", rowIndex: 0, columnIndex: 1, colSpan: 3 },
								{ headerText: "ProductNumber", key: "ProductNumber", dataType: "string", rowIndex: 1, columnIndex: 0 },
								{ headerText: "Color", key: "Color", dataType: "string", rowIndex: 1, columnIndex: 1 },
								{ headerText: "StandardCost", key: "StandardCost", dataType: "number", rowIndex: 1, columnIndex: 2, colSpan: 2 },
							]
						});

						//Get
						var colIndex = $(".selector").%%WidgetName%%("option", "columns")[0].columnIndex;
					```
					*/
					columnIndex: null,
					/* type="number" Specifies the navigation index of the cell for the TAB sequence when the cells are in edit mode in a Multi-Row Layout grid. Has no effect otherwise. [Here you can find more about the Multi-Row Layout feature](http://www.igniteui.com/help/iggrid-multirowlayout)
					```
					//Initialize
					$(".selector").%%WidgetName%%({
						autoGenerateColumns: false,
						columns: [
							{ headerText: "Product ID", key: "ProductID", dataType: "number", rowIndex: 0, columnIndex: 0 },
							{ headerText: "Product Name", key: "Name", dataType: "string", rowIndex: 0, columnIndex: 1, colSpan: 3, navigationIndex: 1 },
							{ headerText: "ProductNumber", key: "ProductNumber", dataType: "string", rowIndex: 1, columnIndex: 0, navigationIndex: 2 },
							{ headerText: "Color", key: "Color", dataType: "string", rowIndex: 1, columnIndex: 1, navigationIndex: 4 },
							{ headerText: "StandardCost", key: "StandardCost", dataType: "number", rowIndex: 1, columnIndex: 2, colSpan: 2, navigationIndex: 3 }
						]
					});
					//Get
					var colIndex = $(".selector").%%WidgetName%%("option", "columns")[1].navigationIndex;
					```
					*/
					navigationIndex: null,
					/* type="number" Specifies the colSpan of the cell in a Multi-Row Layout configuration. colSpan 0 is not supported and will be changed to 1 by the grid. [Here you can find more about the Multi-Row Layout feature](http://www.igniteui.com/help/iggrid-multirowlayout)
					```
						//Initialize
						$(".selector").%%WidgetName%%({
							autoGenerateColumns: false,
							columns: [
								{ headerText: "Product ID", key: "ProductID", dataType: "number" },
								{ headerText: "Product Name", key: "Name", dataType: "string", colSpan: 2 },
								{ headerText: "ProductNumber", key: "ProductNumber", dataType: "string" },
								{ headerText: "Color", key: "Color", dataType: "string" },
								{ headerText: "StandardCost", key: "StandardCost", dataType: "number", colSpan: 2 },
							]
						});

						//Get
						var colSpan = $(".selector").%%WidgetName%%("option", "columns")[0].colSpan;
					```
					*/
					colSpan: 1,
					/* type="number" Specifies the rowSpan of the cell in a Multi-Row Layout configuration. rowSpan 0 is not supported and will be changed to 1 by the grid. [Here you can find more about the Multi-Row Layout feature](http://www.igniteui.com/help/iggrid-multirowlayout). If multi-row-layout is not used but multi-column-header is set then this option is used to adjust span of header cell.
					```
						//Initialize
						$(".selector").%%WidgetName%%({
							autoGenerateColumns: false,
							columns: [
								{ headerText: "Product ID", key: "ProductID", dataType: "number", rowIndex: 0, columnIndex: 0, rowSpan: 2 },
								{ headerText: "Product Name", key: "Name", dataType: "string", rowIndex: 0, columnIndex: 1, colSpan: 3 },
								{ headerText: "ProductNumber", key: "ProductNumber", dataType: "string", rowIndex: 1, columnIndex: 1 },
								{ headerText: "Color", key: "Color", dataType: "string", rowIndex: 1, columnIndex: 2 },
								{ headerText: "StandardCost", key: "StandardCost", dataType: "number", rowIndex: 1, columnIndex: 3 },
							]
						});

						//Get
						var rowSpan = $(".selector").%%WidgetName%%("option", "columns")[0].rowSpan;
					```
					*/
					rowSpan: 1
				}
			],
			/* @Inherited@ type="string|array|object" Can be any valid data source accepted by [$.ig.DataSource](ig.datasource), or an instance of an $.ig.DataSource itself
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					dataSource : ds
				});

				//Get
				var ds = $(".selector").%%WidgetName%%("option", "dataSource");

				Note:
				This code will return the original data source used when initializing the grid.
				To get the igDataSource instance use the following syntax:
				var igDs = $(".selector").data("%%WidgetName%%").dataSource;

				//Set
				$(".selector").%%WidgetName%%("option", "dataSource", ds);
			```
				string type="string" DataSource as a string. For example a Url.
				array type="array" DataSource as an array.
				object type="object" DataSource as an object. For example a JSON object
			*/
			dataSource: null,
			/* @Inherited@ type="string" Specifies a remote URL as a data source, from which data will be retrieved using the [$.ig.DataSource](ig.datasource).
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					dataSourceUrl : urlString
				});

				//Get
				var urlString = $(".selector").%%WidgetName%%("option", "dataSourceUrl");
			```
			*/
			dataSourceUrl: null,
			/* @Inherited@ type="string" Explicitly set data source type (such as "json"). Please refer to the documentation of [$.ig.DataSource type](ig.datasource#options:settings.type).
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					dataSourceType : "xml"
				});

				//Get
				var dsType = $(".selector").%%WidgetName%%("option", "dataSourceType");
			```
			*/
			dataSourceType: null,
			/* @Inherited@ type="string" See [$.ig.DataSource responseDataKey](ig.datasource#options:settings.responseDataKey). This is the property in the responses where data records are held, if the response is wrapped.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					responseDataKey : "records"
				});

				//Get
				var responseKey = $(".selector").%%WidgetName%%("option", "responseDataKey");
			```
			*/
			responseDataKey: null,
			/* @Inherited@ @Deprecated@ type="string" See [$.ig.DataSource responseTotalRecCountKey](ig.datasource#options:settings.responseTotalRecCountKey). Property in the response specifying the total number of records on the server.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					responseTotalRecCountKey : "totalRecords"
				});

				//Get
				var recordsCount = $(".selector").%%WidgetName%%("option", "responseTotalRecCountKey");
			```
			*/
			responseTotalRecCountKey: null,
			/* @Inherited@ type="string" Specifies the HTTP verb to be used to issue the requests to a remote data source.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					requestType : "POST"
				});

				//Get
				var requestType = $(".selector").%%WidgetName%%("option", "requestType");
			```
			*/
			requestType: "GET",
			/* @Inherited@ type="string" Content type of the response. See http://api.jquery.com/jQuery.ajax/ => contentType
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					responseContentType : "application/json; charset=utf-8"
				});

				//Get
				var responseContentType = $(".selector").%%WidgetName%%("option", "responseContentType");
			```
			*/
			responseContentType: "application/json; charset=utf-8",
			/* @Inherited@ type="bool" Controls the visibility of the grid header.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					showHeader : false
				});

				//Get
				var showHeader = $(".selector").%%WidgetName%%("option", "showHeader");

				//Set
				$(".selector").%%WidgetName%%("option", "showHeader", false);
			```
			*/
			showHeader: true,
			/* @Inherited@ type="bool" Controls the visibility of the grid footer.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					showFooter : false
				});

				//Get
				var showFooter = $(".selector").%%WidgetName%%("option", "showFooter");

				//Set
				$(".selector").%%WidgetName%%("option", "showFooter", false);
			```
			*/
			showFooter: true,
			/* @Inherited@ type="bool" Headers will be fixed if this option is set to true, and only the grid data will be scrollable. If [virtualization](ui.ighierarchicalgrid#options:virtualization) is enabled, fixedHeaders will always act as if it's true, no matter which value is set.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					fixedHeaders : false
				});

				//Get
				var fixedHeaders = $(".selector").%%WidgetName%%("option", "fixedHeaders");
			```
			*/
			fixedHeaders: true,
			/* @Inherited@ type="bool" Footers will be fixed if this option is set to true, and only the grid data will be scrollable. If [virtualization](ui.ighierarchicalgrid#options:virtualization) is enabled, fixedFooters will always act as if it's true, no matter which value is set.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					fixedFooters : false
				});

				//Get
				var fixed = $(".selector").%%WidgetName%%("option", "fixedFooters");

				//Set
				$(".selector").%%WidgetName%%("option", "fixedFooters", false);
			```
			*/
			fixedFooters: true,
			/* @Inherited@ type="string" Caption text that will be shown above the grid header.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					caption : "Sales Data"
				});

				//Get
				var caption = $(".selector").%%WidgetName%%("option", "caption");

				//Set
				$(".selector").%%WidgetName%%("option", "caption", "Sales Data");
			```
			*/
			caption: null,
			/* @Inherited@ type="array" List of grid feature definitions: sorting, paging, etc. Each feature goes with its separate options that are documented for the feature accordingly. [Here you can find detailed documentation for all igGrid features](http://www.igniteui.com/help/iggrid-features-landing-page)
			```
				//Initialize
				$(".selector").%%WidgetName%%({
			features: [
				{
							name: "Paging",
							type: "local",
							pageSize: 13
						},
						{
							name: "Sorting",
							type: "local"
						},
						{
							name: "Selection"
						},
						{
							name: "Filtering",
							type: "local",
							filterDropDownItemIcons: false,
							filterDropDownWidth: 200
						}
					]
				});

				//Get
				var features = $(".selector").%%WidgetName%%("option", "features");
			```
			*/
			features: [
				{
					/* type="string" Name of the feature to be enabled. */
					name: null

					/* feature options */
				}
			],
			/* @Inherited@ type="number" Initial tabIndex attribute that will be set on all focusable elements.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					tabIndex : 3
				});

				//Get
				var tabIndex = $(".selector").%%WidgetName%%("option", "tabIndex");
			```
			*/
			tabIndex: 0,
			/* @Inherited@ type="bool" If this option is set to false, the data to which the grid is bound will be used "as is" with no additional transformations based on [columns](ui.ighierarchicalgrid#options:columns) defined. Otherwise only the subset of data properties used in the [columns](ui.ighierarchicalgrid#options:columns) defined will be extracted in a new object and used.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					localSchemaTransform : false
				});

				//Get
				var schemaTransform = $(".selector").%%WidgetName%%("option", "localSchemaTransform");
			```
			*/
			localSchemaTransform: true,
			/* @Inherited@ type="string" Key of the column containing unique identifiers for the data records.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					primaryKey : "CustomerID"
				});

				//Get
				var key = $(".selector").%%WidgetName%%("option", "primaryKey");
			```
			*/
			primaryKey: null,
			/* @Inherited@ type="bool" If true, the transaction log will always be sent in the request for remote data, by the data source. Also this means that if there are values in the log, a POST will be performed instead of GET.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					serializeTransactionLog : false
				});

				//Get
				var log = $(".selector").%%WidgetName%%("option", "serializeTransactionLog");
			```
			*/
			serializeTransactionLog: true,
			/* @Inherited@ type="bool" Automatically commits the transactions as rows/cells are being edited to the client data source. A [saveChanges](ui.ighierarchicalgrid#methods:saveChanges) call still needs to be performed in order to commit the transactions to a server-side data source.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					autoCommit : true
				});

				//Get
				var commit = $(".selector").%%WidgetName%%("option", "autoCommit");
			```
			*/
			autoCommit: false,
			/* @Inherited@ type="bool" If set to true, the following behavior will take place:
				If a new row is added, and then deleted, there will be no transaction added to the log.
				If a new row is added, edited, then deleted, there will be no transaction added to the log.
				If several edits are made to a row or an individual cell, this should result in a single transaction.
				Note: This option takes effect only when [autoCommit](ui.ighierarchicalgrid#options:autoCommit) is set to false.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					aggregateTransactions : true
				});

				//Get
				var aggregateTransactions = $(".selector").%%WidgetName%%("option", "aggregateTransactions");
			```
			*/
			aggregateTransactions: false,
			/* @Inherited@ type="date|number|dateandnumber|true|false" Sets gets ability to automatically format text in cells for numeric and date columns. The format patterns and rules for numbers and dates are defined in $.ig.regional.defaults object. [Here column formatting is explained in details](http://www.igniteui.com/help/iggrid-columns-and-layout#column-formatting)
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					autoFormat : "number"
				});

				//Get
				var autoFormat = $(".selector").%%WidgetName%%("option", "autoFormat");
			```
				date type="string" formats only Date columns
				number type="string" formats only number columns
				dateandnumber type="string" formats both Date and number columns
				true type="bool" formats Date and number columns
				false type="bool" auto formatting is disabled
			*/
			autoFormat: "date",
			/* @Inherited@ type="bool" Gets sets ability to render checkboxes and use checkbox editor when dataType of a column is "bool". Checkboxes are not rendered for boolean values in columns with a [column template](ui.ighierarchicalgrid#options:columns.template).
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					renderCheckboxes : true
				});

				//Get
				var renderCheckboxes = $(".selector").%%WidgetName%%("option", "renderCheckboxes");

				//Set
				$(".selector").%%WidgetName%%("option", "renderCheckboxes", true);
			```
			*/
			renderCheckboxes: false,
			/* @Inherited@ type="string" URL to which updating requests will be made.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					updateUrl : "http://mydomain.com/UpdateCustomer"
				});

				//Get
				var updateUrl = $(".selector").%%WidgetName%%("option", "updateUrl");
			```
			*/
			updateUrl: null,
			/* @Inherited@ Settings related to REST compliant update routines.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					restSettings : {
						create: {
							url: "/api/customers/",
							batch: true
						},
						update: {
							url: "/api/customers/",
							batch: true
						},
						remove: {
							url: "/api/customers/",
							batch: true
						}
					}
				});

				//Get
				var restSettings = $(".selector").%%WidgetName%%("option", "restSettings");
			```
			*/
			restSettings: {
				/* Settings for create requests
				```
					//Initialize
					$(".selector").%%WidgetName%%({
						restSettings : {
				create: {
								url: "/api/customers/",
								batch: true
							}
						}
					});

					//Get
					var restSettings = $(".selector").%%WidgetName%%("option", "restSettings");
					var createRestSettings = restSettings.create;
				```
				*/
				create: {
					/* type="string" Specifies a remote URL to which create requests will be sent. This will be used for both batch and non-batch, however if template is also set, this URL will only be used for batch requests.
					```
						//Initialize
						$(".selector").%%WidgetName%%({
							restSettings : {
								update: {
									url: "/api/customers/",
									batch: true
								}
							}
						});

						//Get
						var restSettings = $(".selector").%%WidgetName%%("option", "restSettings");
						var url = restSettings.update.url;
					```
					*/
						url: null,
					/* type="string" Specifies a remote URL template. Use ${id} in place of the resource id.
					```
						//Initialize
						$(".selector").%%WidgetName%%({
							restSettings : {
								update: {
									template: "/api/customers/${id}"
								}
							}
						});

						//Get
						var restSettings = $(".selector").%%WidgetName%%("option", "restSettings");
						var template = restSettings.update.template;
					```
					*/
						template: null,
					/* type="bool" Specifies whether create requests will be sent in batches
					```
						//Initialize
						$(".selector").%%WidgetName%%({
							restSettings : {
								create: {
									url: "/api/customers/",
									batch: true
								}
							}
						});

						//Get
						var restSettings = $(".selector").%%WidgetName%%("option", "restSettings");
						var batch = restSettings.create.batch;
					```
					*/
						batch: false
				},
				/* Settings for update requests */
				update: {
					/* type="string" Specifies a remote URL to which update requests will be sent. This will be used for both batch and non-batch, however if template is also set, this URL will only be used for batch requests. */
					url: null,
					/* type="string" Specifies a remote URL template. Use ${id} in place of the resource id. */
					template: null,
					/* type="bool" Specifies whether update requests will be sent in batches */
					batch: false
				},
				/* Settings for remove requests */
				remove: {
					/* type="string" Specifies a remote URL to which remove requests will be sent. This will be used for both batch and non-batch, however if template is also set, this URL will only be used for batch requests. */
					url: null,
					/* type="string" Specifies a remote URL template. Use ${id} in place of the resource id. */
					template: null,
					/* type="bool" Specifies whether update requests will be sent in batches */
					batch: false
				},
				/* type="bool" Specifies whether the ids of the removed resources are send through the request URI */
				encodeRemoveInRequestUri: true,
				/* type="function" Specifies a custom function to serialize content sent to the server. It should accept a single object or an array of objects and return a string. If not specified, JSON.stringify() will be used.
				```
					//Initialize
					$(".selector").%%WidgetName%%({
						restSettings : {
							contentSerializer : "customSerializeFunction" ; // the name of the function, it can be also a reference to a function
						}
					});

					//Get
					var restSettings = $(".selector").%%WidgetName%%("option", "restSettings");
					var contentSerializerSetting = restSettings.contentSerializer;
				```
				*/
				contentSerializer: null,
				/* type="string" Specifies the content type of the request. See http://api.jquery.com/jQuery.ajax/ => contentType
				```
						//Initialize
						$(".selector").%%WidgetName%%({
							restSettings : {
								contentType : "application/json; charset=utf-8";
							}
						});

						//Get
						var restSettings = $(".selector").%%WidgetName%%("option", "restSettings");
						var contentTypeSetting = restSettings.contentType;
				```
				*/
				contentType: "application/json; charset=utf-8"
			},
			/* @Inherited@ type="bool" enables/disables rendering of alternating row styles (odd and even rows receive different styling).
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					alternateRowStyles : true;
				});

				//Get
				var rowAltStyles = $(".selector").%%WidgetName%%("option", "alternateRowStyles");

				//Set
				$(".selector").%%WidgetName%%("option", "alternateRowStyles", true);
			```
			*/
			alternateRowStyles: true,
			/* @Inherited@ type="bool"  If set to true and all columns' widths are specified and their combined width is less than the grid width then the last column width will be automatically adjusted to fill the remaining empty space of the grid.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					autofitLastColumn : true
				});

				//Get
				var autoFit = $(".selector").%%WidgetName%%("option", "autofitLastColumn");
			```
			*/
			autofitLastColumn: true,
			/* @Inherited@ type="bool"  enables/disables rendering of hover styles when the mouse is over a record. This can be useful in templating scenarios, for example, where we don't want to apply hover styling to templated content.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					enableHoverStyles : false
				});

				//Get
				var enableHoverStyles = $(".selector").%%WidgetName%%("option", "enableHoverStyles");
			```
			*/
			enableHoverStyles: true,
			/* @Inherited@ type="bool" nables/Disables serializing client date as UTC ISO 8061 string instead of using the local time and zone values.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					enableUTCDates : true
				});

				//Get
				var enableUTCDates = $(".selector").%%WidgetName%%("option", "enableUTCDates");

				//Set
				$(".selector").%%WidgetName%%("option", "enableUTCDates", true);
			```
			*/
			enableUTCDates: false,
			/* @Inherited@ type="bool" Merge unbound columns values inside data source when data source is remote. If true then the unbound columns are merged to the data source at runtime on the server. Note that data source is expanded with the new data and this could cause performance issues when the data is huge. If mergeUnboundColumns is false then the unbound data is sent and merged on the client. This option is used by the [igGrid MVC Helper](http://www.igniteui.com/help/iggrid-developing-asp-net-mvc-applications-with-iggrid).
				Checkout [Populating Unbound Columns Remotely (igGrid)](http://www.igniteui.com/help/iggrid-unboundcolumns-populating-with-data-remotely) topic for more information.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					mergeUnboundColumns : true,
					dataSource : REMOTE_URL
				});

				//Get
				var mergeUC = $(".selector").%%WidgetName%%("option", "mergeUnboundColumns");
			```
			*/
			mergeUnboundColumns: false,
			/* @Inherited@ type="bool" When dataSource is a remote URL, defines whether to set the type of the remote data source to JSONP.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					jsonpRequest : true
				});

				//Get
				var jsonpRequest = $(".selector").%%WidgetName%%("option", "jsonpRequest");
			```
			*/
			jsonpRequest: false,
			/* @Inherited@ type="bool" Enables/disables grid adjusting its dimensions when its [width](ui.ighierarchicalgrid#options:width) and/or [height](ui.ighierarchicalgrid#options:height) is set in percent (%) and grid parent DOM container is resized.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					enableResizeContainerCheck : false
				});

				//Get
				var enableResizeContainerCheck = $(".selector").%%WidgetName%%("option", "enableResizeContainerCheck");

				//Set
				$(".selector").%%WidgetName%%("option", "enableResizeContainerCheck", false);
			```
			*/
			enableResizeContainerCheck: true,
			/* @Inherited@ type="none|desktopOnly|always" Configures how the feature chooser icon should display on header cells - e.g. to display as gear icon or not.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					featureChooserIconDisplay : "always"
				});

				//Get
				var featureChooserIconDisplay = $(".selector").%%WidgetName%%("option", "featureChooserIconDisplay");
			```
				none type="string" Always hide the feature chooser icon; The feature chooser is shown on tapping/clicking the column header.
				desktopOnly type="string" Always show the icon on desktop but hide when touch device detected.
				always type="string" Always show it in any environment. Chooser is shown when tapping the gear icon or column header.
			*/
			featureChooserIconDisplay: "desktopOnly",
			/* @Inherited@ Settings related to content scrolling.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					scrollSettings: {
						scrollTop: 100,
						smoothing: true,
						smoothingStep: 2.5
					}
				});

				//Get
				var scrollSettings = $(".selector").%%WidgetName%%("option", "scrollSettings");

				//Set
				var newSettings = {
					scrollTop: 100,
					smoothing: true,
					smoothingStep: 2.5
				}
				$(".selector").%%WidgetName%%("option", "scrollSettings", newSettings);
			```
			*/
			scrollSettings: {
				/* type="number" Sets gets current vertical position.
				```
					//Initialize
					$(".selector").%%WidgetName%%({
						scrollSettings: {
							scrollTop: 500
						}
					});

					//Get
					var value = $(".selector").%%WidgetName%%("option", "scrollSettings").scrollTop;

					//Set
					$(".selector").%%WidgetName%%("option", "scrollSettings", { scrollTop: 600 });
				```
				*/
				scrollTop: 0,
				/* type="number" Sets gets current horizontal position.
				```
					//Initialize
					$(".selector").%%WidgetName%%({
						scrollSettings: {
							scrollLeft: 200
						}
					});

					//Get
					var value = $(".selector").%%WidgetName%%("option", "scrollSettings").scrollLeft;

					//Set
					$(".selector").%%WidgetName%%("option", "scrollSettings", { scrollLeft: 300 });
				```
				*/
				scrollLeft: 0,
				/* type="number" Sets gets the step of the default scrolling behavior when using the mouse wheel.
				```
					//Initialize
					$(".selector").%%WidgetName%%({
						scrollSettings: {
							wheelStep: 100
						}
					});

					//Get
					var value = $(".selector").%%WidgetName%%("option", "scrollSettings").wheelStep;

					//Set
					$(".selector").%%WidgetName%%("option", "scrollSettings", { wheelStep: 50 });
				```
				*/
				wheelStep: 50,
				/* type="bool" Sets gets if smoother scrolling with small intertia should be used when using the mouse wheel.
				```
					//Initialize
					$(".selector").%%WidgetName%%({
						scrollSettings: {
							smoothing: true
						}
					});

					//Get
					var value = $(".selector").%%WidgetName%%("option", "scrollSettings").smoothing;

					//Set
					$(".selector").%%WidgetName%%("option", "scrollSettings", { smoothing: true });
				```
				*/
				smoothing: false,
				/* type="number" Sets or gets the modifier for how many pixels will be scrolled when using the mouse wheel once. This is used only for the [smooth scrolling behavior](ui.ighierarchicalgrid#options:scrollSettings.smoothing).
				```
					//Initialize
					$(".selector").%%WidgetName%%({
						scrollSettings: {
							smoothingStep: 2.5
						}
					});

					//Get
					var value = $(".selector").%%WidgetName%%("option", "scrollSettings").smoothingStep;

					//Set
					$(".selector").%%WidgetName%%("option", "scrollSettings", { smoothingStep: 2.5 });
				```
				*/
				smoothingStep: 1,
				/* type="number" Sets or gets the modifier for how long the scroll ‘animation’ lasts when using the mouse wheel once. This is used only for the [smooth scrolling behavior](ui.ighierarchicalgrid#options:scrollSettings.smoothing).
				```
					//Initialize
					$(".selector").%%WidgetName%%({
						scrollSettings: {
							smoothingDuration: 1.25
						}
					});

					//Get
					var value = $(".selector").%%WidgetName%%("option", "scrollSettings").smoothingDuration;

					//Set
					$(".selector").%%WidgetName%%("option", "scrollSettings", { smoothingDuration: 1.25 });
				```
				*/
				smoothingDuration: 1,
				/* type="number" Sets gets the modifier for how much the inertia scrolls on touch devices. Note: Value set to 0 would disable touch movements. Value set to -1 would invert them.
				```
					//Initialize
					$(".selector").%%WidgetName%%({
						scrollSettings: {
							inertiaStep: 2
						}
					});

					//Get
					var value = $(".selector").%%WidgetName%%("option", "scrollSettings").inertiaStep;

					//Set
					$(".selector").%%WidgetName%%("option", "scrollSettings", { inertiaStep: 2 });
				```
				*/
				inertiaStep: 1,
				/* type="number" Sets gets the modifier for how long the inertia last on touch devices.
				```
					//Initialize
					$(".selector").%%WidgetName%%({
						scrollSettings: {
							inertiaDuration: 0.75
						}
					});

					//Get
					var value = $(".selector").%%WidgetName%%("option", "scrollSettings").inertiaDuration;

					//Set
					$(".selector").%%WidgetName%%("option", "scrollSettings", { inertiaDuration: 0.75 });
				```
			*/
				inertiaDuration: 1
			}
		},
		events: {
			/* cancel="true" Event which is fired when a hierarchical row is about to be expanded
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="args.owner" argType="object" Gets access the hierarchical grid object.
				eventArgument="args.parentrow" argType="$" Gets access the row element for the row that's about to be expanded.
				```
				//Bind after initialization
				$(document).on("%%WidgetNameLowered%%rowexpanding", ".selector", function (evt, ui) {
					//return the triggered event
					evt;
					//pointer to the object that triggers the event, which in our case is igHierarchicalGrid
					evt.target;
					//pointer to the object that listins for the event, which in our case is igHierarchicalGrid
					evt.currentTarget;
					//the type of the event, which following the jquery UI convention is 'ighierarchicalgridrowexpanding'
					evt.type;
					//reference to the Hierarchical grid widget

					ui.owner;
					//gets all igHierarchical Grid widgets
					ui.owner.allChildrenWidgets;

					//jQuery wrapper of the parent row object
					ui.parentrow;
					//get the HTML DOM row object
					ui.parentrow[0];
				});

				//Initialize
				$(".selector").%%WidgetName%%({
					rowExpanding : function(e, args) {...}
				});
				```
			*/
			rowExpanding: "rowExpanding",
			/* Event which is fired after a hierarchical row has been expanded
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="args.owner" argType="object" Gets access the hierarchical grid object.
				eventArgument="args.parentrow" argType="$" Gets access the row element for the row that was expanded.
				```
				//Bind after initialization
				$(document).on("%%WidgetNameLowered%%rowexpanded", ".selector", function (evt, ui) {
					//return the triggered event
					evt
					//pointer to the object that triggers the event, which in our case is igHierarchicalGrid
					evt.target;
					//pointer to the object that listins for the event, which in our case is igHierarchicalGrid
					evt.currentTarget;
					//the type of the event, which following the jquery UI convention is 'ighierarchicalgridrowexpanded'
					evt.type;

					//reference to the Hierarchical grid widget
					ui.owner;
					//gets all igHierarchical Grid widgets
					ui.owner.allChildrenWidgets;

					//jQuery wrapper of the parent row object
					ui.parentrow;
					//get the HTML DOM row object
					ui.parentrow[0];
				});

				//Initialize
				$(".selector").%%WidgetName%%({
					rowExpanded : function(e, args) {...}
				});
				```
			*/
			rowExpanded: "rowExpanded",
			/* cancel="true" Event which is fired when a hierarchical row is about to be collapsed
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="args.owner" argType="object" Gets access the hierarchical grid object.
				eventArgument="args.parentrow" argType="$" Gets access the row element for the row that's about to be collapsed.
				```
				//Bind after initialization
				$(document).on("%%WidgetNameLowered%%rowcollapsing", ".selector", function (evt, ui) {
					//return the triggered event
					evt;
					//pointer to the object that triggers the event, which in our case is igHierarchicalGrid
					evt.target;
					//pointer to the object that listins for the event, which in our case is igHierarchicalGrid
					evt.currentTarget;
					//the type of the event, which following the jquery UI convention is 'ighierarchicalgridrowcollapsing'
					evt.type;

					//reference to the Hierarchical grid widget
					ui.owner;
					//gets all igHierarchical Grid widgets
					ui.owner.allChildrenWidgets;

					//jQuery wrapper of the parent row object
					ui.parentrow;
					//get the HTML DOM row object
					ui.parentrow[0];
				});

				//Initialize
				$(".selector").%%WidgetName%%({
					rowCollapsing : function(e, args) {...}
				});
				```
			*/
			rowCollapsing: "rowCollapsing",
			/* Event which is fired when a hierarchical row has been collapsed
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="args.owner" argType="object" Gets access the hierarchical grid object.
				eventArgument="args.parentrow" argType="$" Gets access the row element for the row that was collapsed.
				```
				//Bind after initialization
				$(document).on("%%WidgetNameLowered%%rowcollapsed", ".selector", function (evt, ui) {
				//return the triggered event
				evt;

				//pointer to the object that triggers the event, which in our case is igHierarchicalGrid
				evt.target;
				//pointer to the object that listins for the event, which in our case is igHierarchicalGrid
				evt.currentTarget;
				//the type of the event, which following the jquery UI convention is 'ighierarchicalgridrowcollapsed'
				evt.type;

				//reference to the Hierarchical grid widget
				ui.owner;
				//gets all igHierarchical Grid widgets
				ui.owner.allChildrenWidgets;

				//jQuery wrapper of the parent row object
				ui.parentrow;
				//get the HTML DOM row object
				ui.parentrow[0];
				});

				//Initialize
				$(".selector").%%WidgetName%%({
					rowCollapsed : function(e, args) {...}
				});
				```
			*/
			rowCollapsed: "rowCollapsed",
			/* cancel="true" Event which is fired when children are about to be populated (Load on demand)
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="args.owner" argType="object" Gets access the hierarchical grid object.
				eventArgument="args.parentrow" argType="$" Gets access the row element for the row that's about to be populated.
				eventArgument="args.id" argType="object" Gets the data ID of the row.
				```
				//Bind after initialization
				$(document).on("%%WidgetNameLowered%%childrenpopulating", ".selector", function (evt, ui) {
					//return the triggered event
					evt;

					//pointer to the object that triggers the event, which in our case is igHierarchicalGrid
					evt.target;
					//pointer to the object that listins for the event, which in our case is igHierarchicalGrid
					evt.currentTarget;
					//the type of the event, which following the jquery UI convention is 'ighierarchicalgridchildrenpopulating'
					evt.type;

					//custom row id that is combination from the primaryKey and the id of the row
					ui.id;
					//reference to the Hierarchical grid widget
					ui.owner;
					//gets all igHierarchical Grid widgets
					ui.owner.allChildrenWidgets;

					//jQuery wrapper of the parent row object
					ui.parentrow;
					//get the HTML DOM row object
					ui.parentrow[0];
				});

				//Initialize
				$(".selector").%%WidgetName%%({
					childrenPopulating : function(e, args) {...}
				});
				```
			*/
			childrenPopulating: "childrenPopulating",
			/* Event which is fired when children have been populated (Load on demand)
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="args.owner" argType="object" Gets access the hierarchical grid object.
				eventArgument="args.parentrow" argType="$" Gets access the row element for the row that was populated.
				eventArgument="args.id" argType="object" Gets the data ID of the row.
				```
				//Bind after initialization
				$(document).on("%%WidgetNameLowered%%childrenpopulated", ".selector", function (evt, ui) {

					//return the triggered event
					evt;
					//pointer to the object that triggers the event, which in our case is igHierarchicalGrid
					evt.target;
					//pointer to the object that listins for the event, which in our case is igHierarchicalGrid
					evt.currentTarget;
					//the type of the event, which following the jquery UI convention is 'ighierarchicalgridchildrenpopulated'
					evt.type;

					//custom row id that is combination from the primaryKey and the id of the row
					ui.id;

					//reference to the Hierarchical grid widget
					ui.owner;
					//gets all igHierarchical Grid widgets
					ui.owner.allChildrenWidgets;

					//jQuery wrapper of the parent row object
					ui.parentrow;
					//get the HTML DOM row object
					ui.parentrow[0];
				});

				//Initialize
				$(".selector").%%WidgetName%%({
					childrenPopulated : function(e, args) {...}
				});
				```
			*/
			childrenPopulated: "childrenPopulated",
			/*  Event fired when child grid is rendered
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="args.owner" argType="object" Gets access the hierarchical grid object.
				eventArgument="args.parentrow" argType="$" Gets access the row element for the row that's about to be populated.
				eventArgument="args.childgrid" argType="object" Gets reference to the child grid.
				```
				$(document).on("igchildgridrendered", ".selector", function (evt, ui) {
					//return the triggered event
					evt;

					//reference to the hierarchical grid object
					ui.owner;

					//reference to the row element for the row that's about to be populated
					ui.parentrow;

					//reference to the child grid
					ui.childgrid;
				});
				```
			*/
			childGridRendered: "childGridRendered",
			/*
				event fired before a child grid is going to be created, allows the developer to override the child grid creation
				cancel="true"
				eventArgument="evt" argType="event" jQuery event object.
				```
				 //Bind after initialization
				$(document).on("igchildgridcreating", ".selector", function (evt, ui) {
					//the triggered event
					evt;
					//reference to the DOM object on which the event is attached to (the one returned from the $(".selector"))
					evt.target;

					//reference to the DOM object which triggered the event
					evt.currentTarget;

					//type of the event according to the jQuery UI convention:	"igchildgridcreating"
					evt.type;

					// reference to the child grid DOM element which is to be created
					ui.element

					// reference to the options of the child grid which is to created
					ui.options

					// reference to the Hierarchical grid widget
					ui.owner;

					// reference to the path to the child grid which is to be created
					ui.path
				});
				```
			*/
			childGridCreating: "igchildgridcreating",
			/*
				event fired after a child grid is created
				cancel="false"
				eventArgument="evt" argType="event" jQuery event object.
			```
			//Bind after initialization
			$(document).on("igchildgridcreated", ".selector", function (evt, ui) {

				//the triggered event
				evt;
				//reference to the DOM object on which the event is attached to (the one returned from the $(".selector"))
				evt.target;
				//reference to the DOM object which triggered the event
				evt.currentTarget;
				//type of the event according to the jQuery UI convention: "igchildgridcreated"
				evt.type;

				// reference to the created child grid DOM element
				ui.element
				//reference to the Hierarchical grid widget
				ui.owner;
			});
			```
			*/
			childGridCreated: "igchildgridcreated",
			/* @Inherited@ Event fired when a cell is clicked.
			```
				//Bind after initialization
				$(document).on("%%WidgetNameLowered%%cellclick", ".selector", function (evt, ui) {
					//return cell html element in the DOM
					ui.cellElement;
					//return row index
					ui.rowIndex;
					//return row key
					ui.rowKey;
					//return col index of the DOM element
					ui.colIndex;
					//return col key
					ui.colKey;
					//return reference to %%WidgetName%%
					ui.owner;
				});

				//Initialize
				$(".selector").%%WidgetName%%({
					cellClick: function(evt, ui) {...}
				});
			```
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.cellElement" argType="dom" Gets a reference to cell DOM element.
			eventArgument="ui.rowIndex" argType="number" Gets the row index.
			eventArgument="ui.rowKey" argType="object" Gets the row key.
			eventArgument="ui.colIndex" argType="number" Gets the column index of the DOM element.
			eventArgument="ui.colKey" argType="string" Gets the column key.
			eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			*/
			cellClick: "cellClick",
			/* @Inherited@ Event fired when a cell is right clicked.
			```
				$(document).on("%%WidgetNameLowered%%cellrightclick", ".selector", function (evt, ui) {
				//return cell html element in the DOM
				ui.cellElement;
				//return row index
				ui.rowIndex;
				//return row key
				ui.rowKey;
				//return col index of the DOM element
				ui.colIndex;
				//return col key
				ui.colKey;
				//return reference to %%WidgetName%%
				ui.owner;
				});

				//Initialize
				$(".selector").%%WidgetName%%({
					cellRightClick: function(evt, ui) {...}
				});
			```
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.cellElement" argType="dom" Gets a reference to cell DOM element.
			eventArgument="ui.rowIndex" argType="number" Gets the row index.
			eventArgument="ui.rowKey" argType="object" Gets the row key.
			eventArgument="ui.colIndex" argType="number" Gets the column index of the DOM element.
			eventArgument="ui.colKey" argType="string" Gets the column key.
			eventArgument="ui.row " argType="dom" Gets a reference to the row DOM element.
			eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			*/
			cellRightClick: "cellRightClick",
			/* @Inherited@ cancel="true" Event fired before data binding takes place.
			```
				//Bind after initialization
				$(document).on("%%WidgetNameLowered%%databinding", ".selector", function (evt, ui) {
					//return reference to %%WidgetName%%
					ui.owner;
				});

				//Initialize
				$(".selector").%%WidgetName%%({
					dataBinding: function(evt, ui) {...}
				});
			```
			Return false in order to cancel data binding.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			eventArgument="ui.dataSource" argType="object" Gets a reference to the igDataSource object.
			*/
			dataBinding: "dataBinding",
			/* @Inherited@ Event fired after data binding is complete.
			```
				//Bind after initialization
				$(document).on("%%WidgetNameLowered%%databound", ".selector", function (evt, ui) {
					//return reference to %%WidgetName%%
					ui.owner;
				});

				//Initialize
				$(".selector").%%WidgetName%%({
					dataBound: function(evt, ui) {...}
				});
			```
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			eventArgument="ui.dataSource" argType="object" Gets a reference to the igDataSource object.
			*/
			dataBound: "dataBound",
			/* @Inherited@ Event fired before the grid starts rendering (all contents).
			This event is fired only when the grid is being initialized.
			It will not be fired if the grid is rebound to its data
			(for example, when calling the dataBind() API method
			or when changing the page size (when paging is enabled)).

			Return false in order to cancel grid rendering.
			```
				//Bind after initialization
				$(document).on("%%WidgetNameLowered%%rendering", ".selector", function (evt, ui) {
					//return reference to %%WidgetName%%
					ui.owner;
				});

				//Initialize
				$(".selector").%%WidgetName%%({
					rendering: function(evt, ui) {...}
				});
			```
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			*/
			rendering: "rendering",
			/* @Inherited@ Event fired after the whole grid widget has been rendered (including headers, footers, etc.).
			This event is fired only when the grid is being initialized.
			It will not be fired if the grid is rebound to its data
			(for example, when calling the dataBind() API method
			or when changing the page size (when paging is enabled)).
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					rendered: function(evt, ui) {
						//return reference to %%WidgetName%%
						ui.owner;
					}
				});
			```
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			*/
			rendered: "rendered",
			/* @Inherited@ cancel="true" Event fired before the TBODY holding the data records starts its rendering.
			Return false in order to cancel data records rendering.
			```
				//Bind after initialization
				$(document).on("%%WidgetNameLowered%%datarendering", ".selector", function (evt, ui) {
					//return reference to %%WidgetName%%
					ui.owner;
					//return grid's table body DOM element
					ui.tbody;
				});

				//Initialize
				$(".selector").%%WidgetName%%({
					dataRendering: function(evt, ui) {...}
				});
			```
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			*/
			dataRendering: "dataRendering",
			/* @Inherited@ Event fired after all of the data records in the grid table body have been rendered.
			```
				//Bind after initialization
				$(document).on("%%WidgetNameLowered%%datarendered", ".selector", function (evt, ui) {
					//return reference to %%WidgetName%%
					ui.owner;
				});

				//Initialize
				$(".selector").%%WidgetName%%({
					dataRendered: function(evt, ui) {...}
				});
			```
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			*/
			dataRendered: "dataRendered",
			/* @Inherited@ cancel="true" Event fired before the header starts its rendering.
			Return false in order to cancel header rendering.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					headerRendering: function(evt, ui) {
						//return reference to %%WidgetName%%
						ui.owner;
					}
				});
			```
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			*/
			headerRendering: "headerRendering",
			/* @Inherited@ Event fired after the header has been rendered.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					headerRendered: function(evt, ui) {
						//return reference to %%WidgetName%%
						ui.owner;
						//return headers table DOM element
						ui.table;
					}
				});
			```
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			eventArgument="ui.table" argType="dom" Gets a reference to headers table DOM element.
			*/
			headerRendered: "headerRendered",
			/* @Inherited@ cancel="true" Event fired before the caption starts its rendering.
			Return false in order to cancel caption rendering.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					captionRendering: function(evt, ui) {
						//return reference to %%WidgetName%%
						ui.owner;
					}
				});
			```
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			*/
			captionRendering: "captionRendering",
			/* @Inherited@ Event fired after the caption has been rendered.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					captionRendered: function(evt, ui) {
						//return reference to %%WidgetName%%
						ui.owner;
						//return caption container DOM element
						ui.captionContainer;
					}
				});
			```
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			eventArgument="ui.captionContainer" argType="dom" Gets a reference to the caption container.
			*/
			captionRendered: "captionRendered",
			/* @Inherited@ cancel="true" Event fired before the footer starts its rendering.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					footerRendering: function(evt, ui) {
						//return reference to %%WidgetName%%
						ui.owner;
					}
				});
			```
			Return false in order to cancel footer rendering.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			*/
			footerRendering: "footerRendering",
			/* @Inherited@ Event fired after the footer has been rendered.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					footerRendered: function(evt, ui) {
						//return reference to %%WidgetName%%
						ui.owner;
						//return footer html element in the DOM
						ui.table;
					}
				});
			```
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			eventArgument="ui.table" argType="dom" Gets a reference to footers table DOM element.
			*/
			footerRendered: "footerRendered",
			/* @Inherited@ Event fired after every TH in the grid header has been rendered.
			```
				//Initialize
				$(".selector").%%WidgetName%%({
					headerCellRendered: function(evt, ui) {
						//return reference to %%WidgetName%%
						ui.owner;
						//return column key
						ui.columnKey;
						//return header cell DOM element
						ui.th;
					}
				});
			```
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			eventArgument="ui.columnKey" argType="string" Gets the column key.
			eventArgument="ui.th" argType="dom" Gets a reference to header cell DOM element.
			*/
			headerCellRendered: "headerCellRendered",
			/* @Inherited@ Event fired before actual data rows (TRs) are rendered.
			Return false in order to cancel rows rendering.
			```
				//Bind after initialization
				$(document).on("%%WidgetNameLowered%%rowsrendering", ".selector", function (evt, ui) {
					//return reference to %%WidgetName%%
					ui.owner;
					//return grid's table body
					ui.tbody;
				});

				//Initialize
				$(".selector").%%WidgetName%%({
					rowsRendering: function(evt, ui) {...}
				});
			```
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			eventArgument="ui.tbody" argType="dom" Gets reference to the grid's table body.
			*/
			rowsRendering: "rowsRendering",
			/* @Inherited@ Event fired after data rows are rendered.
			```
				//Bind after initialization
				$(document).on("%%WidgetNameLowered%%rowsrendered", ".selector", function (evt, ui) {
					//return reference to %%WidgetName%%
					ui.owner;
					//return grid's table body DOM element
					ui.tbody;
				});

				//Initialize
				$(".selector").%%WidgetName%%({
					rowsRendered: function(evt, ui) {...}
				});
			```
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			eventArgument="ui.tbody" argType="dom" Gets reference to the grid's table body.
			*/
			rowsRendered: "rowsRendered",
			/* @Inherited@ Event fired after $.ig.DataSource schema has been generated, in case it needs to be modified.
			```
				//Bind after initialization
				$(document).on("%%WidgetNameLowered%%schemagenerated", ".selector", function (evt, ui) {
					//return reference to %%WidgetName%%
					ui.owner;
					//return data source schema
					ui.schema;
					//return reference to data source
					ui.dataSource;
				});

				//Initialize
				$(".selector").%%WidgetName%%({
					schemaGenerated: function(evt, ui) {...}
				});
			```
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			eventArgument="ui.schema" argType="object" Gets a reference to data source schema.
			eventArgument="ui.dataSource" argType="object" Gets reference to data source.
			*/
			schemaGenerated: "schemaGenerated",
			/* @Inherited@ Event fired after the columns colection has been modified(e.g. a column is hidden)
			```
				//Bind after initialization
				$(document).on("%%WidgetNameLowered%%columnscollectionmodified", ".selector", function (evt, ui) {
					//return reference to %%WidgetName%%
					ui.owner;
				});

				//Initialize
				$(".selector").%%WidgetName%%({
					columnsCollectionModified: function(evt, ui) {...}
				});
			```
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			*/
			columnsCollectionModified: "columnsCollectionModified",
			/*
				@Inherited@ event fired if there is an error in the request, when the grid is doing a remote operation,
				such as data binding, paging, sorting, etc.
				```
					//Bind after initialization
					$(document).on("%%WidgetNameLowered%%requesterror", ".selector", function (evt, ui) {
						//return reference to %%WidgetName%%
						ui.owner
						//return error message coming from the server
						ui.message
					});

					//Initialize
					$(".selector").%%WidgetName%%({
						requestError: function(evt, ui) {...}
					});
				```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the grid.
				eventArgument="ui.message" argType="string" Gets the processed error message sent by the server
				eventArgument="ui.response" argType="object" Gets a reference to the whole response object
			*/
			requestError: "requestError",
			/*
				@Inherited@ fired when the grid is created and the initial structure is rendered (this doesn't necessarily imply the data will be there if the data source is remote)
			```
				//Bind before the %%WidgetName%% initialization code
				$(document).on("igcontrolcreated", ".selector", function (evt, ui) {
					//return reference to %%WidgetName%%
					ui.owner;
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			*/
			created: "igcontrolcreated",
			/*
				@Inherited@ fired when the grid is destroyed
			```
				//Bind after initialization
				$(document).on("igcontroldestroyed", ".selector", function (evt, ui) {
					//return reference to %%WidgetName%%
					ui.owner;
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the grid.
			*/
			destroyed: "igcontroldestroyed"
		},
		/* change locale */
		_changeLanguage: function (language) {
			/*
			change option language for rootWidget and every child grid
			*/
			var rootWidget = this.rootWidget();
			if (rootWidget) {
				rootWidget._setOption("language", language);
				this.allChildren()
					.each(function () {
						$(this).igGrid("option", "language", language);
					});
			}
		},
		changeLocale: function () {
			/* changes the all locales into the widget element to the language specified in [options.language](ui.ighierarchicalgrid#options:language)
			Note that this method is for rare scenarios, see [language](ui.ighierarchicalgrid#options:language) or [locale](ui.ighierarchicalgrid#options:locale) option setter
			```
				$(".selector").%%WidgetName%%("changeLocale");
			```
			*/
			var self = this, rootWidget = this.rootWidget();
			if (rootWidget) {
				rootWidget.container()
					.find("[data-toggle-button]")
					.each(function () {
						self._changeLocaleForElement($(this));
					});
			}
		},
		/* //change locale */
		/* change regional */
		changeRegional: function () {
			/* changes the the regional settings of widget element to the language specified in [options.regional](ui.ighierarchicalgrid#options:regional)
			Note that this method is for rare scenarios, use [regional](ui.ighierarchicalgrid#options:regional) option setter
			```
				$(".selector").%%WidgetName%%("changeRegional");
			```
			*/
			var rootWidget = this.rootWidget(), regional = this.options.regional;
			if (rootWidget) {
				rootWidget._setOption("regional", regional);
				this.allChildren()
					.each(function () {
						$(this).igGrid("option", "regional", regional);
					});
			}
		},
		/* //change regional */
		_setOption: function (key, value) {
			var rootWidget = this.rootWidget();
			/* handle new settings and update options hash
			delegate to the flat root grid*/
			switch (key) {
				case "dataSource":
					this.options.dataSource = value;
					this.dataBind();
					break;
				case "initialDataBindDepth":
				case "initialExpandDepth":
				case "expandColWidth":
					throw new Error(this._getLocaleValue("optionChangeNotSupported").replace("{optionName}", key));
				case "odata":
				case "defaultChildrenDataProperty":
				case "autoGenerateLayouts":
				case "expandCollapseAnimations":
				case "animationDuration":
					this._superApply(arguments);
					break;
				case "regional":
					this._superApply(arguments);
					break;
				case "locale":
					rootWidget._setOption(key, value);
					this._superApply(arguments);
					break;
				case "language":
					if (this.options.language !== value) {
						this._superApply(arguments);
						this._changeLanguage(value);
					}
					break;
				default:
					if (rootWidget) {
						rootWidget._setOption(key, value);
					}
					break;
			}
		},
		_create: function () {
			// bind to the headerRendered event for the root grid, as well as dataRendering
			this._regevents(this.element, this);
			/* the options need to be merged with the flat grid's *default* options. all child layouts inherit the default flat grid's options
			we need to ensure we strip all dummy column definitions, before the widget is created */
			$.ui.igGrid.prototype.options.columns = [];
			$.ui.igGrid.prototype.options.features = [];
			this.options = $.extend(true, {}, $.ui.igGrid.prototype.options, this.options);
			if (this.tmpDataSource !== null && this.tmpDataSource !== undefined) {
				this.options.dataSource = this.tmpDataSource;
				this._originalOptions.dataSource = this.tmpDataSource;
			}

			//hGrid supports continous virtualiztion only
			// M.H. 16 Sep 2014 Fix for bug #180978: JavaScript error should be thrown when there is igHierarchicalGrid and fixed virtualization
			if (this.options.virtualization === true || this.options.rowVirtualization === true) {
				this.options.virtualizationMode = "continuous";
			}

			// we need to data-bind the hierarchical data source, and then create recursively child grids where appropriate,
			// and bind the child data to them
			this._eventQueue = [];
			this._animationQueue = [];
			this._firstBind = true;
			this.dataBind();
			/* multicolumn headers could be set only for some of the column layouts */
			this.rootWidget()._isMultiColumnGrid = this._checkIsMultiColumnHeader(this.options);
		},
		_createWidget: function (options) {
			/* !Strip dummy objects from options, because they are defined for documentation purposes only! */
			this.options.columns = [];
			this.options.features = [];
			this.options.columnLayouts = [];
			if (options.dataSource &&
					($.ig.util.getType(options.dataSource) === "array" || $.ig.util.getType(options.dataSource) === "object")) {
				this.tmpDataSource = options.dataSource;
				options.dataSource = null;
				/* later we would need to restore the data source to the original external options object */
				this._originalOptions = options;
			}
			this._superApply(arguments);
		},
		dataBind: function () {
			/* Data binds the hierarchical grid. No child grids will be created or rendered by default, unless there is initialExpandDepth >= 0 set.
			```
				$(".selector").%%WidgetName%%("dataBind");
			```
			*/
			var hds, hdsoptions, rootds, opts;
			/* this._parseLayouts(); */
			/* auto generate layouts */
			if (this.options.autoGenerateLayouts) {
				this._generateLayouts();
			}
			hdsoptions = this._hdsoptions();
			hds = new $.ig.HierarchicalDataSource(hdsoptions);
			/* do not data-bind the hierarchical data source. Instead "ask" it to generate options for the respective sources
			such as the root one */
			/* hds.dataBind(); */
			this._hds = hds;
			/* create the root level grid
			two ways, pass the root ds instance, or the dynamically generated options object */
			rootds = this._hds.root();
			this._tmpds = this.options.dataSource;
			this.options.dataSource = null;
			opts = $.extend(true, {}, this.options);
			this.options.dataSource = this._tmpds;
			this._tmpds = null;
			opts.dataSource = rootds;
			if ($.ig.util.getType(hdsoptions.dataSource) === "string") {
				opts.dataSourceUrl = hdsoptions.dataSource;
			}
			if (!this._columnsGeneratedHandler) {
				this._columnsGeneratedHandler = $.proxy(this._columnsGenerated, this);
			} else {
				this.element.off("iggridcolumnsgenerated.hierarchicalgrid", this._columnsGeneratedHandler);
			}
			this.element.on("iggridcolumnsgenerated.hierarchicalgrid", this._columnsGeneratedHandler);
			/* bind to the databound event so that we can auto generate the layouts if that option is enabled */
			if (this.options.autoGenerateLayouts === true) {
				if (!this._databoundHandler) {
					this._databoundHandler = $.proxy(this._layouts, this);
				} else {
					this.element.off("iggridcolumnsgenerated.hierarchicalgrid", this._databoundHandler);
				}
				this.element.on("iggriddatarendering.hierarchicalgrid", this._databoundHandler);
			}
			/* used for initialExpandDepth, in order to start expanding and creating child grids once the root one has been rendered */
			/*this._renderedHandler = $.proxy(this._handleBatchExpandRender, this);
			this.element.on('iggriddatarendered', this._renderedHandler);
			} */
			/* mark the element with a special class specifying that it's the hierarchical grid root */
			this.element.addClass(this.css.root);
			this.element.attr("data-level", 0);
			/* M.H. 14 June 2012 Fix for bug #114327 */
			opts._isHierarchicalGrid = true;
			if (this._root) {
				this._root.igGrid("option", "dataSource", opts.dataSource);
			} else {
				if (this.options.autoGenerateLayouts === true) {
					opts._recurseSchema = true;
				}
				this._root = this.element;
				this.element.igGrid(opts);
				if (this.options.dataSourceUrl !== null && this._firstBind) {
					this.options.dataSource = this.options.dataSourceUrl;
					this._firstBind = false;
				}
			}
			/* init loading indicator */
			if (this.rootWidget().container().data("igLoading")) {
				this.indicator = this.rootWidget().container().data("igLoading").indicator();
			} else {
				this.indicator = this.rootWidget().container().igLoading().data("igLoading").indicator();
			}
			this._regToggleEvent(this.element, this);
		},
		/* auto generation of layouts */
		_generateLayouts: function () {
			var rec, i, ds = this.options.dataSource;
			if (($.ig.util.getType(ds) !== "array" && $.ig.util.getType(ds) !== "object") || ds.length === 0) {
				return;
			}
			if ($.ig.util.getType(ds) === "object" && this.options.responseDataKey) {
				ds = ds[ this.options.responseDataKey ] || ds;
			}
			for (i = 0; i < ds.length; i++) {
				rec = ds[ i ];
				this._generateLayout(rec, this.options);
			}
		},
		_generateLayout: function (record, options) {
			var name, layout, tmpLayout, i, rec, hasRespKey = false;
			for (name in record) {
				if (record.hasOwnProperty(name) && ($.ig.util.getType(record[ name ]) === "array" ||
					($.ig.util.getType(record[ name ]) === "object" && options.responseDataKey &&
						$.ig.util.getType(record[ name ][ options.responseDataKey ]) === "array"))) {
					rec = record[ name ];
					if (options.responseDataKey && $.ig.util.getType(rec) === "object") {
						if (rec[ options.responseDataKey ] && $.ig.util.getType(rec[ options.responseDataKey ]) === "array") {
							rec = rec[ options.responseDataKey ];
							hasRespKey = true;
						} else {
							continue;
						}
					}
					layout = { key: name, childrenDataProperty: name, columnLayouts: [] };
					if (hasRespKey) {
						layout.responseDataKey = options.responseDataKey;
					}
					/* check if the layout exists. Needs to be recursive. */
					tmpLayout = this._layoutExistsRecursive(this.options, name);
					if (!tmpLayout) {
						if (options.columnLayouts === undefined || options.columnLayouts === null) {
							options.columnLayouts = [];
						}
						options.columnLayouts.push(layout);
					} else {
						layout = tmpLayout;
					}
					if (rec.length > 0) {
						for (i = 0; i < rec.length; i++) {
							this._generateLayout(rec[ i ], layout);
						}
					}
				}
			}
		},
		_layoutExistsRecursive: function (options, key) {
			var i, tmpLayout = null;
			tmpLayout = options.key === key ? options : tmpLayout;
			if (!tmpLayout) {
				for (i = 0; options.columnLayouts && i < options.columnLayouts.length; i++) {
					tmpLayout = this._layoutExistsRecursive(options.columnLayouts[ i ], key);
					if (tmpLayout) {
						break;
					}
				}
			}
			return tmpLayout;
		},
		root: function () {
			/* returns the element of the root grid (igGrid)
				returnType="object" jquery wrapped element of the root grid
				```
					var hierarchicalGridRoot = $(".selector").%%WidgetName%%("root");
				```
			*/
			return this._root;
		},
		rootWidget: function () {
			/* returns the widget object of the root grid (igGrid)
				returnType="object" widget object of the root igGrid (not igHierarchicalGrid)
				```
					var hierarchicalGridRootWidget = $(".selector").%%WidgetName%%("rootWidget");

				```
			*/
			return this.root().data("igGrid");
		},
		allChildrenWidgets: function () {
			/* returns a flat list of all child grid widgets (not elements) - recursive
				returnType="object"
				```
				var hierarchicalGridWidgets = $(".selector").%%WidgetName%%("allChildrenWidgets");
				```
			*/
			return this.root().find(".ui-iggrid-table").map(function () {
				return $(this).data("igGrid");
			});
		},
		allChildren: function () {
			/* returns a flat list of all child grid elements (recursive)
				returnType="object"
				```
					var hierarchicalGridChildren = $(".selector").%%WidgetName%%("allChildren");
				```
			*/
			return this.root().find("table[data-childgrid='true']");
		},
		toggle: function (element, callback) {
			/* expands or collapses (toggles) a parent row
				Note: This method is asynchronous which means that it returns immediately and any subsequent code will execute in parallel. This may lead to runtime errors. To avoid them put the subsequent code in the callback parameter provided by the method.
				paramType="dom" accepts a dom element, or a jquery wrapped dom element that should be a TR and should specify a parent row
				paramType="function" optional="true" Specifies a custom function to be called when parent row is toggled(optional). Takes 2 arguments - first is hierarchical grid object, second is the row element that was toggled
				```
				var parentGrid = $("#idGrid").%%WidgetName%%("rootWidget"),
					rowDomElement = parentGrid.rowAt(0);
				$(".selector").%%WidgetName%%("toggle", rowDomElement);
				//OR
				$(".selector").%%WidgetName%%("toggle", rowDomElement, function () {
					// Custom code executed after the toggle operation finishes
				});
		```
			*/
			this._toggleInternal({ target: $(element).find(".ui-iggrid-expandcolumn") }, true, callback);
		},
		expand: function (id, callback) {
			/* expands (toggles) a parent row
				Note: This method is asynchronous which means that it returns immediately and any subsequent code will execute in parallel. This may lead to runtime errors. To avoid them put the subsequent code in the callback parameter provided by the method.
				paramType="dom" accepts a dom element, or a jquery wrapped dom element that should be a TR and should specify a parent row
				paramType="function" optional="true" Specifies a custom function to be called when parent row is expanded(optional). Takes 2 arguments first is hierarchical grid object, second is the row element that was expanded
				```
				var parentGrid = $("#idGrid").%%WidgetName%%("rootWidget"),
					rowDomElement = parentGrid.rowAt(0);
					$(".selector").%%WidgetName%%("expand", rowDomElement);
					// OR
					$(".selector").%%WidgetName%%("expand", rowDomElement, function () {
						// Custom code executed after the expand operation finishes
					});
				```
			*/
			/* if there is load on demand we need to use toggleInternal */
			if (!this.populated(id)) {
				this._toggleInternal({ target: $(id).find(".ui-iggrid-expandcolumn") }, true, callback);
			} else {
				this._expand(id, true, callback);
			}
		},
		_expand: function (id, suppressEvents, callback) {
			var tr = $(id), c, noCancel = true, handler, rootgrid;
			/* M.H. 16 Oct 2014 Fix for bug #182885: When continuous virtualization is enabled and all levels are expanded teh scrollbar cannot reach the bottom */
			if (this.expanded(tr)) {
				return;
			}
			if (!suppressEvents) {
				noCancel = this._trigger(this.events.rowExpanding, null, { owner: this, parentrow: tr });
			}
			/* M.H. 16 Oct 2014 Fix for bug #182885: When continuous virtualization is enabled and all levels are expanded teh scrollbar cannot reach the bottom */
			if (this.expanded(tr)) {
				return;
			}
			rootgrid = this._rootgrid || this.element.closest(".ui-iggrid-root").data("igHierarchicalGrid");
			if (noCancel) {
				// M.H. 4 Dec 2013 Fix for bug #159045: Cannot expand row which was previously canceled from exapnsion on rowExpanding event
				if (this.options.expandCollapseAnimations) {
					if (rootgrid._animationQueue[ tr.attr("data-id") + "_" + tr.index() ] === true) {
						return; // animation in progress
					}
					rootgrid._animationQueue[ tr.attr("data-id") + "_" + tr.index() ] = true;
				}
				c = tr.find(".ui-iggrid-expandcolumn");
				tr.next().css("display", "").css("visibility", "visible");
				if (this.options.expandCollapseAnimations) {
					if (!suppressEvents) {
						handler = this._expandend;
					} else {
						handler = this._expandendnoevents;
					}
					tr.next().find("> td > div").slideDown(this.options.animationDuration, function (ctx) {
						handler.apply(this, [ ctx, callback ]);
					});
				} else {
					tr.next().find("> td > div").show();
					c.addClass(this.css.expandColumnExpanded).find(".ui-iggrid-expandbutton")
						.removeClass(this.css.expandButton).addClass(this.css.expandButtonExpanded)
						.attr({
							"title": this._getLocaleValue("collapseTooltip"),
							"data-localeid": "collapseTooltip",
							"data-localeattr": "title"
						});
				}
				tr.attr("state", "e");
				tr.attr("aria-expanded", true);
				tr.next().children().first().removeClass(this.css.childGridAreaCollapsed)
					.addClass(this.css.childGridArea);
				if (!this.options.expandCollapseAnimations) {
					this._rowExpanded({ owner: this, parentrow: tr });
					if (!suppressEvents) {
						this._trigger(this.events.rowExpanded, null, { owner: this, parentrow: tr });
					} else if (callback) {
						$.ig.util.invokeCallback(callback, [ this, tr ]);
					}
				}
			}
		},
		expanded: function (element) {
			/* checks if a parent row is expanded or not
				paramType="dom" accepts a dom element, or a jquery wrapped dom element that should be a TR and should specify a parent row
				returnType="bool" specifies if the row is currently expanded or collapsed
				```
				var parentGrid = $("#idGrid").%%WidgetName%%("rootWidget"),
				rowDomElement = parentGrid.rowAt(0),
				isExpanded =  $(".selector").%%WidgetName%%("expanded", rowDomElement);
				```
			*/
			var $e = element.length !== undefined ? element : $(element);
			if ($e === null || $e === undefined) {
				return false;
			}
			if ($e.attr("state") !== "e" || $e.attr("state") === undefined) {
				return false;
			}
			return true;
		},
		_expandendnoevents: function (ctx, callback) {
			var expcell, expcellspan, rootgrid, $this = ctx ? $(ctx) : $(this),
				prow = $this.closest("tr[data-container]").prev();

			rootgrid = this._rootgrid || $this.closest(".ui-iggrid-root").data("igHierarchicalGrid");
			expcell = $this.closest("[data-container=true]").prev().find(".ui-iggrid-expandcolumn");
			expcellspan = expcell.find(".ui-iggrid-expandbutton");
			expcell.addClass(rootgrid.css.expandColumnExpanded);
			expcellspan.removeClass(rootgrid.css.expandButton)
				.addClass(rootgrid.css.expandButtonExpanded).attr({
					"title": rootgrid._getLocaleValue("collapseTooltip"),
					"data-localeid": "collapseTooltip",
					"data-localeattr": "title"
				});
			rootgrid._rowExpanded({ owner: rootgrid, parentrow: prow });
			if (rootgrid._animationQueue[ prow.attr("data-id") + "_" + prow.index() ] === true) {
				delete rootgrid._animationQueue[ prow.attr("data-id") + "_" + prow.index() ];
			}
			if (callback) {
				$.ig.util.invokeCallback(callback, [ rootgrid, prow ]);
			}
		},
		_expandend: function () {
			// child td
			var $this = $(this), rootgrid, prow = $this.closest("tr[data-container]").prev(),
				parentGrid = prow.closest(".ui-iggrid-table").data("igGrid");
			rootgrid = this._rootgrid || $this.closest(".ui-iggrid-root").data("igHierarchicalGrid");
			rootgrid._expandendnoevents(this);
			/* L.A. 30 October 2012 - Fixing bug #122750 - When a hierarchical child grid has a vertical scrollbar,
			expanding a row in it causes its header cells to be misaligned with the records*/
			parentGrid._adjustLastColumnWidth(false);
			rootgrid._trigger(rootgrid.events.rowExpanded, null, { owner: rootgrid, parentrow: prow });
		},
		_collapseendnoevents: function (ctx, callback) {
			var expcell, expcellspan, rootgrid, $this = ctx ? $(ctx) : $(this),
				ctd = $this.closest(".ui-iggrid-childarea"),
				prow = $this.closest("tr[data-container]").prev();

			rootgrid = this._rootgrid || $this.closest(".ui-iggrid-root").data("igHierarchicalGrid");
			ctd.removeClass(rootgrid.css.childGridArea).addClass(rootgrid.css.childGridAreaCollapsed);
			ctd.closest("tr").css("display", "none").css("visibility", "hidden");
			expcell = $this.closest("[data-container=true]").prev().find(".ui-iggrid-expandcolumn");
			expcellspan = expcell.find(".ui-iggrid-expandbutton");
			expcell.removeClass(rootgrid.css.expandColumnExpanded);
			expcellspan.removeClass(rootgrid.css.expandButtonExpanded)
				.addClass(rootgrid.css.expandButton)
				.attr({
					"title": rootgrid._getLocaleValue("expandTooltip"),
					"data-localeid": "expandTooltip",
					"data-localeattr": "title"
				});
			if (rootgrid._animationQueue[ prow.attr("data-id") + "_" + prow.index() ] === true) {
				delete rootgrid._animationQueue[ prow.attr("data-id") + "_" + prow.index() ];
			}
			if (callback) {
				$.ig.util.invokeCallback(callback, [ rootgrid, prow ]);
			}
		},
		_collapseend: function () {
			var $this = $(this), rootgrid, prow = $this.closest("tr[data-container]").prev(),
				parentGrid = prow.closest(".ui-iggrid-table").data("igGrid");
			rootgrid = this._rootgrid || $this.closest(".ui-iggrid-root").data("igHierarchicalGrid");
			rootgrid._collapseendnoevents(this);
			/* L.A. 30 October 2012 - Fixing bug #122750 - When a hierarchical child grid has a vertical scrollbar,
			expanding a row in it causes its header cells to be misaligned with the records */
			parentGrid._adjustLastColumnWidth(false);
			rootgrid._trigger(rootgrid.events.rowCollapsed, null, { owner: rootgrid, parentrow: prow });
		},
		collapse: function (id, callback) {
			/* collapses a parent row
				Note: This method is asynchronous which means that it returns immediately and any subsequent code will execute in parallel. This may lead to runtime errors. To avoid them put the subsequent code in the callback parameter provided by the method.
				paramType="dom" accepts a dom element, or a jquery wrapped dom element that should be a TR and should specify a parent row
				paramType="function" optional="true" Specifies a custom function to be called when parent row is expanded(optional). Takes 2 arguments - first is hierarchical grid object, second is the row element that was collapsed
				```
				var parentGrid = $("#idGrid").%%WidgetName%%("rootWidget"),
				rowDomElement = parentGrid.rowAt(0);
				$(".selector").%%WidgetName%%("collapse", rowDomElement);
				// OR
				$(".selector").%%WidgetName%%("collapse", rowDomElement, function () {
					// Custom code executed after the collapse operation finishes
				});
				```
			*/
			this._collapse(id, true, callback);
		},
		_collapse: function (id, suppressEvents, callback) {
			var tr = $(id), c, noCancel = true, handler, rootgrid;
			/* M.H. 16 Oct 2014 Fix for bug #182885: When continuous virtualization is enabled and all levels are expanded teh scrollbar cannot reach the bottom */
			if (this.collapsed(tr)) {
				return;
			}
			if (!suppressEvents) {
				noCancel = this._trigger(this.events.rowCollapsing, null, { owner: this, parentrow: tr });
			}
			rootgrid = this._rootgrid || this.element.closest(".ui-iggrid-root").data("igHierarchicalGrid");
			if (noCancel) {
				// M.H. 4 Dec 2013 Fix for bug #159045: Cannot expand row which was previously canceled from exapnsion on rowExpanding event
				if (this.options.expandCollapseAnimations) {
					if (rootgrid._animationQueue[ tr.attr("data-id") + "_" + tr.index() ] === true) {
						return; // animation in progress
					}
					rootgrid._animationQueue[ tr.attr("data-id") + "_" + tr.index() ] = true;
				}
				c = tr.find(".ui-iggrid-expandcolumn");
				if (this.options.expandCollapseAnimations) {
					if (!suppressEvents) {
						handler = this._collapseend;
					} else {
						handler = this._collapseendnoevents;
					}
					this._rowCollapsed({ owner: this, parentrow: tr });
					tr.next().find("> td > div").slideUp(this.options.animationDuration, function (ctx) {
						handler.apply(this, [ ctx, callback ]);
					});
				} else {
					this._rowCollapsed({ owner: this, parentrow: tr });
					tr.next().find("> td > div").hide();
					tr.next().children().first().removeClass(this.css.childGridArea)
						.addClass(this.css.childGridAreaCollapsed);
					tr.next().css("display", "none").css("visibility", "hidden");
					c.find(".ui-iggrid-expandbutton").removeClass(this.css.expandButtonExpanded)
						.addClass(this.css.expandButton)
						.attr({
							"title": this._getLocaleValue("expandTooltip"),
							"data-localeid": "expandTooltip",
							"data-localeattr": "title"
						});
					if (!suppressEvents) {
						this._trigger(this.events.rowCollapsed, null, { owner: this, parentrow: tr });
					} else if (callback) {
						$.ig.util.invokeCallback(callback, [ this, tr ]);
					}
				}
				tr.attr("state", "c");
				tr.attr("aria-expanded", false);
			}
		},
		collapsed: function (element) {
			/* checks if a parent row is currently collapsed
				paramType="dom" accepts a dom element, or a jquery wrapped dom element that should be a TR and should specify a parent row
				returnType="bool" returns a boolean value indicating if the parent row specified by the "element" is currently collapsed or expanded
				```
				var parentGrid = $("#idGrid").%%WidgetName%%("rootWidget"),
				rowDomElement = parentGrid.rowAt(0),
				isCollapsed = $(".selector").%%WidgetName%%("collapsed", rowDomElement);
				```
			*/
			var $e = element.length !== undefined ? element : $(element);
			if ($e === null || $e === undefined) {
				return true;
			}
			if ($e.attr("state") === "c" || $e.attr("state") === undefined) {
				return true;
			}
			return false;
		},
		/*
		// this may be not possible to implement due to the architecture of the grid
		// assuming if there are features, they need to encode the url, and this only happens
		// once the grid is created after a data source url is assigned to it
		populate: function (element, suppressEvents) {

		},
		*/
		populated: function (element) {
			/* checks if a parent row is populated with data
				paramType="dom" accepts a dom element, or a jquery wrapped dom element that should be a TR and should specify a parent row
				returnType="bool" returns a boolean value indicating if the parent row's child grids are populated and created
				```
				var parentGrid = $("#idGrid").%%WidgetName%%("rootWidget"),
				rowDomElement = parentGrid.rowAt(0),
				isPopulated =  $(".selector").%%WidgetName%%("populated", rowDomElement);
				```
			*/
			var $e = element.length !== undefined ? element : $(element);
			if ($e === null || $e === undefined) {
				return false;
			}
			if ($e.attr("c") === "true") {
				return true;
			}
			return false;
		},
		_mouseOver: function (event) {
			$(event.target).addClass(this.css.expandButtonHover);
		},
		_mouseOut: function (event) {
			$(event.target).removeClass(this.css.expandButtonHover).addClass(this.css.expandButton);
		},
		_toggleInternalWithDelay: function (event) {
			var self = this;
			/*Fixing bug #130025 */
			/* valueChanged in the igEditor doesn't fire when you modify cell when initalDataBindDepth is set to 2 */
			setTimeout(function () { self._toggleInternal(event); }, 0);
			/* M.H. 20 June 2014 Fix for bug #174049: igHierarchicalGrid LoadOnDemand is not working for the second child layout */
			event.stopImmediatePropagation();
		},
		_toggleInternal: function (event, suppressEvents, callback) {
			var created = $(event.target).closest("tr").attr("c"), tr = $(event.target).closest("tr"),
				p = tr.find(".ui-iggrid-expandcolumn"), hgrid = this, isExpand,
				expandTout = this.options.virtualization === true ? 50 : 0;
			isExpand = $(event.target).hasClass("ui-iggrid-expandbutton") ||
				$(event.target).children(".ui-iggrid-expandbutton").length > 0;
			/* start loading indicator if the child grids aren't created yet */
			if (!created && this.options.initialDataBindDepth === -1 && isExpand) { // if there is load on demand, we don't need explicit async, since it's async anyway.
				// we want the indicator to be positioned below the parent row
				// M.H. 1 Nov 2013 Fix for bug #156657: New loading indicator isn't well positioned when used for hiearchical grid expand row scenario
				//				x = tr.offset().left;
				//				y = p.offset().top;
				//				this.indicator._indicator.css('left', x + tr.width() / 2).css('top', y + p.height() / 3 - 4);
				// M.H. 6 Nov 2013 Fix for bug #156657: New loading indicator isn't well positioned when used for hiearchical grid expand row scenario
				this.indicator.refreshPos();
				/* hide the expand indicator for a while
				if the loading indicator is shown on chrome and safari, text selection appears randomly on all child layouts. Couldn't find a way
				to resolve this any other way */
				if (!$.ig.util.isWebKit) {
					p.find(".ui-iggrid-expandbutton").css("visibility", "hidden");
					this.indicator.show(false);
				} else {
					// M.H. 19 Nov 2013 Fix for bug #156657: New loading indicator isn't well positioned when used for hiearchical grid expand row scenario
					this.indicator.show(false);
				}
				/* Async, don't block the UI */
				/* L.A. 05 November 2012 - Fixing bug #113718
				When continuous virtualization is in use, the loading indicator is not displayed while expanding a row */
				setTimeout(function () {
					hgrid._toggleInternalAsync(event, suppressEvents, callback);
				}, expandTout);
			} else {
				// L.A. 03 January 2012 - Fixing bug #130025
				// valueChanged in the igEditor doesn't fire when you modify cell when initalDataBindDepth is set to 2
				// M.H. 18 June 2014 Fix for bug #172395: [Hierarchical Grid] 'initialExpandDepth' property is not working
				// MH: We should not call _toggleInternalAsync using setTimeout - when initialExpandDepth is gth 1 is not working
				//setTimeout(function () {
				hgrid._toggleInternalAsync(event, suppressEvents, callback);
				/*}, expandTout); */
			}
			/*A.T. 20 Feb. 2012 Fix for bug #100588 */
			if (!suppressEvents) {
				// M.H. 23 Sep 2014 Fix for bug #181404: An error is thrown in the samples browser when a row is expanded in the hierarchical grid:Member not found.
				if (event.originalEvent &&
						typeof event.originalEvent.cancelBubble === "unknown") {
					event.originalEvent = {};
				}
				event.stopImmediatePropagation();
			}
		},
		_toggleInternalAsync: function (event, suppressEvents, callback) {
			// obtain the row id
			var $td = $(event.target), parentrow = $td.closest("tr"), rowid = "", keyspath = "",
				keyspathvar = "", pgridp, level = -1, sp = false, restSettingsSet,
				childds, created = parentrow.attr("c"), childrow, childgrids = [], ds, opts = [],
				id, k, isHierarchical, tmpkey, pki, key, pgInstance,
				cs, popts, i, j, h, parentLevel = 0, tmpgrid, state = parentrow.attr("state"),
				animatec, noCancel = true, noCancelChild = true, pid, instanceOfDs, eArgs,
				currPathVar, paths, ids, childGrid, createdChildGrids = []; // parent options

			if (($td.is("td") && $td.attr("data-parent") !== "true") ||
					$td.closest("td").attr("data-parent") !== "true") {
				return;
			}
			if (state === undefined) {
				state = "c";
			}
			restSettingsSet = this.options.restSettings.update.url !== null ||
				this.options.restSettings.update.template !== null ||
				this.options.restSettings.create.url !== null ||
				this.options.restSettings.create.template !== null ||
				this.options.restSettings.remove.url !== null ||
				this.options.restSettings.remove.template !== null;
			if (!created && state === "c") {
				parentrow.after("<tr></tr>");
				childrow = parentrow.next();
				childrow.attr("data-container", true);
				/* childrow.hide(); */
				popts = parentrow.closest("table").data("igGrid").options;
				opts = this._optsFor(popts);
				/* cs = popts.columns.length + 1; */
				pgridp = parentrow.closest(".ui-iggrid-table");

				keyspath += pgridp.attr("data-path") || "";
				rowid += pgridp.attr("data-ids") || "";
				/*k = parentrow.closest('.ui-iggrid-table').data('igGrid').options.foreignKey; */
				/*if (!k) { */
				k = parentrow.closest("table").data("igGrid").options.primaryKey;
				/*} */
				if (rowid === "") {
					rowid = k + ":" + parentrow.attr("data-id");
				} else {
					rowid += this.options.pathSeparator + k + ":" + parentrow.attr("data-id");
				}
				cs = parentrow.find("td,th").length;
				animatec = $("<div></div>").appendTo($("<td></td>")
					.appendTo(childrow).addClass(this.css.childGridArea).attr("colspan", cs));
				/* create a table for each child grid */
				for (i = 0; i < opts.length; i++) {
					keyspathvar = "";
					childgrids.push($("<table></table>").appendTo(animatec).attr("data-childgrid", true));
					/* set the ID of the child grid element */
					/* important - append layout name! */
					/* M.H. 29 May 2014 Fix for bug #170463: A JavaScript exception is thrown when igHierarchicalGrid.childrenDataProperty is used instead of igHierarchicalGrid.key */
					key = (opts[ i ].key !== undefined) ? opts[ i ].key : opts[ i ].childrenDataProperty;
					childgrids[ i ].attr("id", this.root()[ 0 ].id + "_" +
						parentrow.attr("data-id") + "_" + key + "_child");
					/* in the case of composite keys, we need to replace the comma character (",") with a dash ("-") or similar
					otherwise it's not compilant and the generated id won't work with jQuery selectors */
					parentLevel = parseInt(parentrow.closest("table").attr("data-level"), 10);
					childgrids[ i ].attr("id", childgrids[ i ].attr("id")
						.replace(",", "-")).attr("data-level", parentLevel + 1);
					/* find the data, construct the options, create the container, init the grid
					first check if the child is already created (via attr. ?)
					create a new <tr> below the parent one which will hold the child data, with one td with colspan colcount + 1 (the expandable column)*/
					if (keyspath === "") {
						keyspathvar = opts[ i ].childrenDataProperty === undefined ?
							opts[ i ].key :
							opts[ i ].childrenDataProperty;
					} else {
						keyspathvar = this.options.pathSeparator +
							(opts[ i ].childrenDataProperty === undefined ?
								opts[ i ].key :
								opts[ i ].childrenDataProperty
							);
					}
					childds = this._hds.dataAt(rowid, keyspath + keyspathvar);
					/* if ($.ig.util.getType(childds) !== "array") { */
					if (childds === null || childds === undefined) {
						childds = [];
					} else if ($.ig.util.getType(childds) !== "array" &&
						!opts[ i ].responseDataKey && childds !== undefined) {
						childds = [ childds ];
					}
					/* register the child grid
					init hierarchical events, if this grid has layouts defined, otherwise init as purely a FLAT grid ! */
					isHierarchical = false;
					/* here we shouldn't check for primary / foreign keys. it's irrelevant as to whether the grid is hierarchical or not.
					what's important is whether it has layouts defined.
					its another story if this layout has matching records or not
					that determines whether the row will have an expansion indicator or not. */
					if (opts[ i ].columnLayouts && opts[ i ].columnLayouts.length > 0) {
						isHierarchical = true;
					}
					if (isHierarchical) {
						this._regevents(childgrids[ i ], this);
					}
					/* A.T. load on demand support (always remote ! when data source is remote. )
					1. check level index, if it surpasses initialDataBindDepth populate data
					through the data source, by also showing the loading indicator
					level => count the number of separator characters */
					level = rowid.split(this.options.pathSeparator).length;
					if (level > this.options.initialDataBindDepth && this.options.initialDataBindDepth !== -1) {
						sp = true;
					}
					/* 2. mark the parent record as already populated */
					ds = this._hdsoptions().dataSource;
					eArgs = {
						owner: this,
						options: opts[ i ],
						element: childgrids[ i ],
						id: rowid,
						path: keyspath + keyspathvar
					};
					if (!sp) {
						// pass layout / level info
						opts[ i ].dataSource = childds;
						/* L.A. 15 January 2013 - Fixing bug #130730 */
						/* When the dataSource of the HGrid is URL the remote features in child layouts do not use the correct Url for their requests. */
						if ($.ig.util.getType(ds) === "string" && this.options.rest !== true && !opts[ i ].dataSourceUrl) {
							opts[ i ].dataSourceUrl = ds;
						}
						if (opts[ i ].dataSourceUrl && $.ig.util.getType(opts[ i ].dataSourceUrl) === "string") {
							if (!this.options.odata) {
								opts[ i ].dataSourceUrl = $.ig.util.appendToQueryString(
									opts[ i ].dataSourceUrl,
									this._hds._encodeUrlPath(rowid, opts[ i ].key)
									);
							} else {
								opts[ i ].dataSourceUrl = this._getOdataChildUrl(parentrow, keyspathvar, opts[ i ]);
							}
						}
						/* we need to copy the ig_pk col, if present (that's given there are no primary keys defined).
						in that case the grid is generating the primary keys itself, so that auto generation of layouts
						works fine */
						if (this.options.autoGenerateLayouts === true) {
							opts[ i ]._recurseSchema = true;
						}
						noCancelChild = $.event.trigger(
							this.events.childGridCreating,
							eArgs,
							childgrids[ i ][ 0 ]
							);
						noCancelChild = childgrids[ i ].attr("data-create") !== "false" && noCancelChild !== false;
						if (noCancelChild) {
							if ((this.options.rest || this.options.odata) && restSettingsSet === true) {
								this._inheritRestSettings(null, parentrow.attr("data-id"),
									keyspathvar.toLowerCase(), popts, opts[ i ]);
							}
							/* M.H. 10 Dec 2012 Fix for bug #126991 */
							if (isHierarchical) {
								opts[ i ]._isHierarchicalGrid = true;
							}
							opts[ i ].layoutPath = keyspath + keyspathvar;
							pgInstance = parentrow.closest(".ui-iggrid-table").data("igGrid");
							if (pgInstance) {
								opts[ i ].foreignKeyValue = pgInstance._fixPKValue(parentrow.data("id"));
							} else {
								opts[ i ].foreignKeyValue = parentrow.data("id");
							}
							/* M.H. 21 Apr 2015 Fix for bug 192978: Event igChildCreating/igChildCreated are not fired when initialDataBindDepth is 0 */
							h = $.proxy(this._childRendered, this);
							childgrids[ i ].on("iggridrendered.hierarchicalgrid", h);
							childgrids[ i ].igGrid(opts[ i ]);
							childgrids[ i ].attr("data-path", keyspath + keyspathvar);
							childgrids[ i ].attr("data-ids", rowid);
							if (opts[ i ].dataSourceUrl && $.ig.util.getType(opts[ i ].dataSourceUrl) === "string" &&
								this.options.odata) {
								/*This is for scenario when initially the child data is expanded but there are remote features that need a remote url.
								OData will always wrap the child response in d.results for the new request so the response data key for the child grid should be updated. */
								childGrid = childgrids[ i ].data("igGrid");
								childGrid.options.responseDataKey = this.options.responseDataKey;
								childGrid.dataSource.schema().schema.searchField = this.options.responseDataKey;
							}
							if (isHierarchical) {
								this._regToggleEvent(childgrids[ i ], this);
							}
							childgrids[ i ].trigger(this.events.childGridCreated, {
								owner: this,
								element: childgrids[ i ]
							});
							createdChildGrids.push(childgrids[ i ]);
						}
						if (opts[ i ].primaryKey === null || opts[ i ].primaryKey === undefined) {
							if (opts[ i ].dataSource &&
									typeof opts[ i ].dataSource._xmlToArray === "function" &&
									typeof opts[ i ].dataSource._encodePkParams === "function") {
								throw new Error(this._getLocaleValue("noPrimaryKey"));
							}
							tmpgrid = childgrids[ i ].data("igGrid");
							tmpkey = tmpgrid.dataSource.schema().schema.searchField;
							if (tmpkey !== null) {
								for (pki = 0; pki < opts[ i ].dataSource[ tmpkey ].length; pki++) {
									/* jscs:disable */
									opts[ i ].dataSource[ tmpkey ][ pki ].ig_pk =
										tmpgrid.dataSource.data()[ pki ].ig_pk;
									/* jscs:enable */
								}
							} else {
								for (pki = 0; pki < opts[ i ].dataSource.length; pki++) {
									if (opts[ i ].dataSource[ pki ]) {
										/* jscs:disable */
										opts[ i ].dataSource[ pki ].ig_pk =
											tmpgrid.dataSource.data()[ pki ].ig_pk;
										/* jscs:enable */
									}
								}
							}
						}
					} else {
						instanceOfDs = ds &&
								typeof ds._xmlToArray === "function" &&
								typeof ds._encodePkParams === "function";
						/* can child layouts have dataSource themselves ? i.e. sth like mashup data source? */
						if (this.options.odata) {
							opts[ i ].dataSource = this._getOdataChildUrl(parentrow, keyspathvar, opts[ i ]);
							if (restSettingsSet === true) {
								this._inheritRestSettings(null, parentrow.attr("data-id"),
									keyspathvar.toLowerCase(), popts, opts[ i ]);
							}
						} else if (this.options.rest === true) {
							if (ds.substr(ds.length - 1) !== "/") {
								ds += "/";
							}
							currPathVar = keyspathvar;
							if (currPathVar.substr(0, 1) !== "/") {
								currPathVar = "/" + currPathVar;
							}
							if (pgridp.attr("data-path") !== undefined && pgridp.attr("data-ids") !== undefined) {
								paths = pgridp.attr("data-path").split(this.options.pathSeparator);
								ids = pgridp.attr("data-ids").split(this.options.pathSeparator);
								for (j = 0; j < paths.length; j++) {
									ds += ids[ j ].split(":")[ 1 ] +  "/" + paths[ j ] + "/";
								}
							}

							pid = parentrow.attr("data-id");
							opts[ i ].dataSource = ds + pid + currPathVar.toLowerCase();
							if (restSettingsSet === true) {
								this._inheritRestSettings(opts[ i ].dataSource, pid,
									keyspathvar.toLowerCase(), popts, opts[ i ]);
							}
						} else if (instanceOfDs) {
							opts[ i ].dataSource = ds.settings.dataSource +
								this._hds._encodeUrlPath(rowid, opts[ i ].key);
						} else {
							//check for  the existence of dataSourceUrl (MVC scenario)
							/* L.A. 28 August 2012 Fixing bug 119708
							When LoadOnDemand = TRUE and the root grid is assigned a DataSourceURL (and no initial source data),
							expanding a root grid row causes JS errors due to incorrect child layout binding.
							The problem is caused because dataSourceUrl is not used anymore. dataSource is used instead.
							*/
							if (opts[ i ].dataSource) {
								opts[ i ].dataSource = $.ig.util.appendToQueryString(
									opts[ i ].dataSource,
									this._hds._encodeUrlPath(rowid, opts[ i ].key)
								);
								opts[ i ].dataSourceType = "remoteUrl";
							} else {
								// 10 Oct. 2011 - Fix for bug #91254
								if ($.ig.util.getType(ds) !== "string") {
									// it is possible ds to be array - check bug 210760
									if ($.ig.util.getType(opts[ i ].dataSource) === "string") {
										opts[ i ].dataSource =  $.ig.util.appendToQueryString(
											opts[ i ].dataSource,
											this._hds._encodeUrlPath(rowid, opts[ i ].key)
										);
										opts[ i ].dataSourceType = "remoteUrl";
									/* M.H. 11 Apr 2017 Fix for bug 235250: Exception is thrown when trying to expand an empty child when load on demand is enabled (initialDataBindDepth : 0) */
									} else if ($.ig.util.getType(childds) === "array") {
										opts[ i ].dataSource = childds;
									}
								} else {
									opts[ i ].dataSource = $.ig.util.appendToQueryString(
										ds,
										this._hds._encodeUrlPath(rowid, opts[ i ].key)
										);
									/* this._hds.populate(rowid, $.proxy(this._populateComplete, this), params); */
								}
							}
							/* M.H. 17 May 2013 Fix for bug #142453: Remote inhereted operations for third layout throw js error (GroupBy, Paging and Sorting) */
							if ($.ig.util.getType(opts[ i ].dataSource) === "string") {
								opts[ i ].dataSourceUrl = opts[ i ].dataSource;
							}
						}
					}
				}
				if (sp) {
					// fire children populating
					noCancel = this._trigger(this.events.childrenPopulating, null, {
						owner: this, parentrow: parentrow, id: rowid
					});
					if (noCancel) {
						// create the grids
						for (i = 0; i < opts.length; i++) {
							// we need to handle the children populated events, and for this reason we need to handle the gridRendered events and
							// fire a single children populated after the last gridRendered is called
							id = parentrow.attr("data-id");
							if (!this._eventQueue[ "id" + id ] || !this._eventQueue[ "id" + id ].length) {
								this._eventQueue[ "id" + id ] = [];
							}
							h =  $.proxy(this._childRendered, this);
							this._eventQueue[ "id" + id ].push({
								grid: childgrids[ i ],
								handler: h, parentrow: parentrow,
								id: rowid
							});
							childgrids[ i ].on("iggridrendered", h);
							if (this.options.autoGenerateLayouts === true) {
								opts[ i ]._recurseSchema = true;
							}
							/* M.H. 10 Dec 2012 Fix for bug #126991 */
							if (isHierarchical) {
								opts[ i ]._isHierarchicalGrid = true;
							}
							pgInstance = parentrow.closest(".ui-iggrid-table").data("igGrid");
							if (pgInstance) {
								opts[ i ].foreignKeyValue = pgInstance._fixPKValue(parentrow.data("id"));
							} else {
								opts[ i ].foreignKeyValue = parentrow.data("id");
							}
							/*M.K. Fix for bug 215707: eventArgs are not correctly set for layouts when there are more than one layout in the ighierarachicalgrid */
							eArgs = {
								owner: this,
								options: opts[ i ],
								element: childgrids[ i ],
								id: rowid,
								path: keyspath + keyspathvar
							};
							/* M.H. 21 Apr 2015 Fix for bug 192978: Event igChildCreating/igChildCreated are not fired when initialDataBindDepth is 0 */
							noCancelChild = $.event.trigger(
								this.events.childGridCreating,
								eArgs, childgrids[ i ][ 0 ]
								);
							noCancelChild = childgrids[ i ].attr("data-create") !== "false" && noCancelChild !== false ;
							if (noCancelChild) {
								childgrids[ i ].igGrid(opts[ i ]);
								childgrids[ i ].attr("data-path", keyspath + keyspathvar);
								childgrids[ i ].attr("data-ids", rowid);
								childgrids[ i ].trigger(this.events.childGridCreated, {
									owner: this,
									element: childgrids[ i ]
								});
								createdChildGrids.push(childgrids[ i ]);
								if (isHierarchical) {
									this._regToggleEvent(childgrids[ i ], this);
								}
							}
						}
					}
				}
				animatec.attr("id", "ac_" + parentrow.attr("data-id"));
				parentrow.attr("c", true);
				parentrow.next().hide();
				animatec.hide();
				this._expand(parentrow, suppressEvents, callback);
			} else {
				// just toggle the visibility
				if (state === "e") {
					// collapse
					this._collapse(parentrow, suppressEvents, callback);
				} else if (state === "c") {
					// expand
					this._expand(parentrow, suppressEvents, callback);
				}
			}
			if (this.indicator) {
				this.indicator.hide();
			}
			parentrow.find(".ui-iggrid-expandbutton").css("visibility", "visible");

			//render separators only for created child grids
			for (i = 1; i < createdChildGrids.length ; i++) {
				tmpgrid = createdChildGrids[ i ].data("igGrid");
				if (tmpgrid) {
					$("<div></div>")
						.insertBefore(tmpgrid.container())
						.addClass(this.css.childGridSeparator);
				}
			}
		},
		_getOdataChildUrl: function (parentrow, keyspathvar, childGridOpts) {
			var popts = parentrow.closest("table").data("igGrid").options,
				ds = this._hdsoptions().dataSource,
				instanceOfDs = ds &&
					typeof ds._xmlToArray === "function" &&
					typeof ds._encodePkParams === "function",
				dsobj = instanceOfDs ? ds.settings.dataSource : ds,
				dsString = (popts.dataSource &&
					typeof popts.dataSource._xmlToArray === "function" &&
					typeof popts.dataSource._encodePkParams === "function") ?
						popts.dataSource.settings.dataSource :
						popts.dataSource,
			childds = parentrow.closest("table").data("igGrid").dataSource.data(),
			tmpkey = parentrow.attr("data-id"),
			k = popts.primaryKey, dsURL, pki, pid, currPathVar;

			/* find the primary column type */
			if (parentrow.closest("table").data("igGrid").columnByKey(k).dataType === "number") {
				tmpkey = parseInt(tmpkey, 10);
			}
			pid = typeof tmpkey === "string" ? "'" + tmpkey + "'" : tmpkey;
			for (pki = 0; pki < childds.length; pki++) {
				if (childds[ pki ][ parentrow.closest("table")
						.data("igGrid").options.primaryKey ] === tmpkey) {
					childds = childds[ pki ][ childGridOpts.key ];
					break;
				}
			}
			if (!childds) {
				// with webapi implementation we need to create the uri similarly to how rest is done
				if (dsString.substr(dsString.length - 1) === "/") {
					dsString = dsString.substring(0, dsString.length - 1);
				}
				currPathVar = keyspathvar;
				if (currPathVar.charAt(0) !== "/") {
					currPathVar = "/" + currPathVar;
				}
				if ($.ig.util.getType(dsobj) === "string" && dsobj !== dsString) {
					dsString = dsobj.substring(0, dsobj.lastIndexOf("/")) +
						dsString.substring(dsString.lastIndexOf("/"));
				}

				//if there is a query string the pid should be appended to the main url not to the end of the url
				dsURL = dsString.indexOf("?") !== -1 ?
					$.ig.util.prependToQueryString(dsString, "(" + pid + ")" + currPathVar) :
					dsString + "(" + pid + ")" + currPathVar;
			} else {
				// the OData spec specifies that all deferred content which hasn't been initially retrieved using $expand
				// should be contained in a __deferred object.
				if (childds.__deferred && childds.__deferred.uri) {
					dsURL = childds.__deferred.uri;
					/* we need to handle the special case when JSONP protocol is used. For that a callback=? is necessary in the URL
					if the original data source contains this fragment, we need to ensure we add it for all dynamically constructed URLs
					for child data sources. The OData spec doesn't say anything about $expand and __deferred syntax having callback
					i.e. it's not inherited from parent URLs.*/
					if (dsobj.indexOf("$callback=?") !== -1) {
						dsURL = $.ig.util.appendToQueryString(dsobj, "$callback=?");
					}
					/* copy $format */
					if (dsobj.indexOf("$format=") !== -1 && dsURL.indexOf("$format=json") === -1) {
						if (dsobj.indexOf("$format=json") !== -1) {
							dsURL = $.ig.util.appendToQueryString(dsURL, "$format=json");
						} else {
							dsURL = $.ig.util.appendToQueryString(dsURL, "$format=atom");
						}
					}
				} else {
					dsURL = $.ig.util.prependToQueryString(
						childGridOpts.dataSourceUrl, "(" + pid + ")/" + keyspathvar
						);
				}
			}
			return dsURL;
		},
		/* parse the hierarchical layout definitions */
		_layouts: function () {
			// traverse the DS and generate the layouts.
			// does autoGenerateLayouts make any sense at all ?
			// traverses the existing data source and auto generates the layouts
			this.element.off("iggriddatarendering", this._databoundHandler);
		},
		_columnsGenerated: function (event, args) {
			// this is necessary cause when columns start to be generated, we want to fill the root layouts.
			// potential optimization: if columns get generated for one child grid, when another child grid from the same layout is expanded,
			// we don't need to generate its own columns - we can put the existing ones in its own options when they are passed to .igGrid(..)
			var layoutKey = args.key, layout;
			if (!layoutKey) {
				return;
			}
			/* search the layout, and if it exists and doesn't have columns, add args.owner.options.columns to it */
			layout = this._findLayout(this.rootWidget().options.columnLayouts, layoutKey);
			if (layout.columns && layout.columns.length && layout.columns.length > 0) {
				return;
			}
			layout.columns = args.owner.options.columns;
		},
		_findLayout: function (layouts, key) {
			var i, layout;
			for (i = 0; layouts && i < layouts.length; i++) {
				if (layouts[ i ].key === key) {
					layout = layouts[ i ];
					break;
				}
				if (!layout && layouts[ i ].columnLayouts) {
					layout = this._findLayout(layouts[ i ].columnLayouts, key);
				}
			}
			return layout;
		},
		_hdsoptions: function () {
			var opts, schema, instanceOfHds;
			opts = {
				responseDataKey: this.options.responseDataKey,
				responseTotalRecCountKey: this.options.responseTotalRecCountKey,
				dataSource: this.options.dataSource,
				primaryKey: this.options.primaryKey,
				localSchemaTransform: this.options.localSchemaTransform,
				autoCommit: this.options.autoCommit,
				odata: this.options.odata,
				serializeTransactionLog: this.options.serializeTransactionLog,
				updateUrl: this.options.updateUrl,
				restSettings: this.options.restSettings,
				initialDataBindDepth: this.options.initialDataBindDepth,
				requestType: this.options.requestType
			};
			if (this.options.dataSourceType !== null) {
				opts.type = this.options.dataSourceType;
			}
			schema = this._hschema();
			instanceOfHds = this.options.dataSource &&
							typeof this.options.dataSource._encodeHierarchicalUrlParams === "function" &&
							this.options.dataSource.settings && this.options.dataSource.settings.hasOwnProperty &&
							this.options.dataSource.settings.hasOwnProperty("initialDataBindDepth");
			if ((instanceOfHds && this.options.dataSource.settings.schema === null) || !instanceOfHds) {
				opts = $.extend(opts, { schema: schema });
			}
			return opts;
		},
		/* M.H. 20 Sep 2012 Fix for bug #121981 */
		_getDataColumns: function (cols) {
			var i, j, res = [], colsLength = cols.length, dCols;

			for (i = 0; i < colsLength; i++) {
				if (cols[ i ].group !== undefined && cols[ i ].group !== null) {
					dCols = this._getDataColumns(this._getDataColumns(cols[ i ].group));
					for (j = 0; j < dCols.length; j++) {
						res.push(dCols[ j ]);
					}
				} else {
					res.push(cols[ i ]);
				}
			}
			return res;
		},
		_hschema: function () {
			// M.H. 20 Sep 2012 Fix for bug #121981
			var schema, i, j, rec, prop, cols = this._getDataColumns(this.options.columns),
				encodedLayouts = [], k, c;
			/* generate top level schema */
			if (cols.length > 0 && !this.options.autoGenerateColumns) {
				// if autoGenerateColumns is true, fields for all columns in the data source must be specified
				schema = {};
				schema.fields = [];
				j = 0;
				for (i = 0; i < cols.length; i++) {
					// M.H. 4 Sep 2012 Fix for bug #120414
					if (cols[ i ].unbound === true) {
						continue;
					}
					schema.fields[ j ] = {};
					schema.fields[ j ].name = cols[ i ].key;
					schema.fields[ j ].type = cols[ i ].dataType;
					j++;
				}
				schema.searchField = this.options.responseDataKey;
			} else if (this.options.autoGenerateColumns) {
				schema = {};
				schema.fields = [];
				if (this.options.dataSource && this.options.dataSource.length &&
						this.options.dataSource.length > 0 &&
						$.ig.util.getType(this.options.dataSource) === "array") {
					rec = this.options.dataSource[ 0 ];
					for (prop in rec) {
						if (rec.hasOwnProperty(prop)) {
							// if the column isn't already defined in the columns collection
							for (k = 0; k < cols; k++) {
								if (cols[ k ].key === prop) {
									c = cols[ k ];
									break;
								}
							}
							if (c === null || c === undefined) {
								schema.fields.push({ name: prop, type: $.ig.getColType(rec[ prop ]) });
							} else {
								// M.H. 4 Sep 2012 Fix for bug #120414
								if (c.unbound === true) {
									continue;
								}
								schema.fields.push({ name: prop, type: c.dataType });
							}
							/* count++; */
						}
					}
				}
			}
			/* for (i = 0; i < this.options.columns.length; i++) { */
			if (this.options.columnLayouts && this.options.columnLayouts.length > 0) {
				for (j = 0; j < this.options.columnLayouts.length; j++) {
					schema.fields.push({
						name: this.options.columnLayouts[ j ].childrenDataProperty === undefined ?
							this.options.columnLayouts[ j ].key :
							this.options.columnLayouts[ j ].childrenDataProperty
					});
				}
			}
			/*}
			encode layouts. Layouts are encoded as part of the settings of the schema of the
			hierarchical data source. They are stored in a hash (normal JS array, which it always a hash)
			where the hey is the "path" of primary keys, such as /Code:<childrenDataProperty>:ID/<level 2 definition ..>
			which means parent col Code => connected to ID as the primary key, and children are stored in the
			<childrenDataProperty. so that we can have multiple layout configurations bound to the same data
			with different settings
			second option is the current layout "path" which is recursively accumulated */
			this._parseLayouts(encodedLayouts, "", this.options);
			schema.layouts = encodedLayouts;
			return schema;
		},
		_parseLayouts: function (layouts, cpath, options) {
			var j, layout, p, cdp = null;
			if (options.columnLayouts && options.columnLayouts.length !== undefined &&
				options.columnLayouts.length > 0) {
				for (j = 0; j < options.columnLayouts.length; j++) {
					layout = options.columnLayouts[ j ];
					cdp = layout.childrenDataProperty === undefined ? layout.key : layout.childrenDataProperty;
					if (!cdp) {
						cdp = this.options.defaultChildrenDataProperty;
					}
					p = cpath + this.options.pathSeparator + cdp + ":" + layout.primaryKey;
					layouts[ p ] = layout;
					this._parseLayouts(layouts, p, layout);
				}
			}
		},
		_batchExpand: function () {
			var crows = [], tmpanim, hgrid;
			hgrid = this.element.closest(".ui-iggrid-root").data("igHierarchicalGrid");
			if (!hgrid) {
				hgrid = this.element.data("igHierarchicalGrid");
			}
			tmpanim = hgrid.options.expandCollapseAnimations;
			hgrid.options.expandCollapseAnimations = false;
			crows = this.element.find("tr[data-id]");
			/* get all rows
			now call off the hierarchical grid object */
			hgrid._batchExpandLevel(crows);
			hgrid.options.expandCollapseAnimations = tmpanim;
		},
		_batchExpandLevel: function (rows) {
			var i;
			for (i = 0; i < rows.length; i++) {
				this.toggle(rows[ i ]);
			}
		},
		_renderExtraHeaderCell: function (row, colgroup, prepend) {
			if (prepend === true) {
				$("<td></td>").prependTo(row).css("border-width", 0).attr("data-skip", true);
			} else {
				$("<td></td>").appendTo(row).css("border-width", 0).attr("data-skip", true);
			}
		},
		_renderExtraFooterCell: function (row, colgroup, prepend, cssClass) {
			if (prepend === true) {
				$("<td></td>").addClass(cssClass).prependTo(row).attr("data-skip", true);
			} else {
				$("<td></td>").addClass(cssClass).appendTo(row).attr("data-skip", true);
			}
		},
		_dataBound: function (sender, args) {
			var senderId = sender.currentTarget.id, ownerId = args.owner.element[ 0 ].id,
				o = args.owner.options;
			if (ownerId !== senderId && ownerId !== senderId + "_table") {
				return;
			}
			if (o.primaryKey === null ||
				o.primaryKey === undefined) {
				this._generatePrimaryKeyValues(args.dataSource.data());
				o.primaryKey = "ig_pk";
			}
		},
		/* M.H. 10 May 2012 Fix for bug #108221 */
		_headerrenderedinternal: function (sender, args) {
			// M.H. 9 Oct 2012 Fix for bug #124072
			if (args.owner.element[ 0 ].id !== sender.currentTarget.id &&
					args.owner.element[ 0 ].id !== sender.currentTarget.id + "_table") {
				return;
			}
			var self = this, flatRenderColgroup = args.owner._renderColgroup, tmpid, $thDataSkip;
			/* M.H. 19 Dec 2016 Fix for bug 229540: Opening the advanced filtering  for a child grid, changing the page size and opening it again for the same child throws error */
			args.owner._cleanupTBody = function () {
				var $tbody = this.element.children("tbody");
				this._fireInternalEvent("_cleanupTBody");
				$tbody.children("tr").remove();
				return $tbody;
			};
			args.owner._renderRecord = $.proxy(this._hierarchicalRenderRecord, args.owner);

			args.owner._getFirstVisibleTR = $.proxy(this._hierarchicalGetFirstVisibleTR, args.owner);
			args.owner._getLastVisibleTR = $.proxy(this._hierarchicalGetLastVisibleTR, args.owner);

			args.owner._renderColgroup = function () {
				self._hierarchicalRenderColgroup
					.apply(args.owner, $.merge([ flatRenderColgroup, self ], arguments));
			};
			args.owner._headerInitCallbacks.push({
				type: "HierarchicalGrid",
				func: $.proxy(this._renderExtraHeaderCell, this)
			});
			args.owner._footerInitCallbacks.push({
				type: "HierarchicalGrid",
				func: $.proxy(this._renderExtraFooterCell, this)
			});
			args.owner._trigger("headerextracellsmodified", null, { owner: args.owner });
			/*args.owner._registerAdditionalEvents = $.proxy(this._registerAdditionalEvents, args.owner); */
			/* insert extra <col> and extra <th> in front */
			/* M.H. 13 Nov 2012 Fix for bug #126991 */
			if (args.table.attr("id") !== args.owner.element.attr("id") &&
					$(args.table).find("colgroup col[data-expander]").length === 0) {
				$("<col></col>").attr("data-skip", "true").attr("data-expander", true)
					.prependTo(args.table.find("colgroup")).width(this.options.expandColWidth);
			}

			$thDataSkip = $("<th></th>");
			$("<span></span>").appendTo($thDataSkip.prependTo(args.table.find("thead tr:first"))
				.addClass(this.css.expandHeaderCell)
				.attr("data-skip", true)).addClass(this.css.expandHeaderCellTriangle);
			if (args.owner._isMultiColumnGrid) {
				$thDataSkip.attr("rowspan", args.owner._maxLevel + 1);
			}
			/* A.T. 4 April 2012 - This isn't necessary any more, because we are doing this generically in grid.framework => dataRender => any col which has data-skip
			increase the container grid width, if there is no grid width defined, but there are column widths defined */
			/*if (args.owner.options.width === null && args.owner.options.columns.length > 0 && args.owner.options.columns[0].width !== null) {
				args.owner.container().width(parseInt(args.owner.container().width(), 10) + parseInt(this.options.expandColWidth, 10));
			} */
			/* M.H. 5 Nov 2012 Fix for bug #126444 */
			if (args.owner._isWrapped) {
				tmpid = args.owner.element.attr("id")
					.substring(0, args.owner.element.attr("id").indexOf("_table"));
				/* M.H. 10 May 2012 Fix for bug #108221 */
				args.owner.container().find("#" + tmpid)
					.off("iggridheaderrenderedinternal", args.owner.element.data("hr"));
				args.owner.container().find("#" + tmpid).removeData("hr");
			} else {
				// M.H. 10 May 2012 Fix for bug #108221
				args.owner.element.off("iggridheaderrenderedinternal", args.owner.element.data("hr"));
				args.owner.element.removeData("hr");
			}
		},
		_checkIsMultiColumnHeader: function (lobj) {
			var i, cols = lobj.columns, colsLength;
			/* M.H. 31 July 2012 Fix for bug #115599 */
			if (cols) {
				colsLength = cols.length;
				for (i = 0; i < colsLength; i++) {
					if (cols[ i ].group !== undefined && cols[ i ].group !== null) {
						return true;
					}
				}
			}
			/* M.H. 16 May 2014 Fix for bug #171779: Cannot sort parent grid columns if child grid has multi column headers and the parent grid does not */
			/*if (columnLayouts) {
				columnLayoutsLength = columnLayouts.length;
				for (i = 0; i < columnLayoutsLength; i++) {
					if (this._checkIsMultiColumnHeader(columnLayouts[ i ]) === true) {
						return true;
					}
				}
			} */

			return false;
		},
		_hierarchicalRenderRecord: function (data, rowIndex) {
			// generate a Tr and append it to the table
			var i, /*ar = this.options.accessibilityRendering, */grid = this, lod, hg, childprop, dstr = "",
				val, markup = "", layouts, hasChildren, noVisibleColumns, layout, temp, cellClass;
			if (rowIndex % 2 !== 0 && this.options.alternateRowStyles) {
				dstr += "<tr class='" + grid.css.recordAltClass + "'";
			} else {
				dstr += "<tr";
			}

			/* data index to which the row is bound */
			dstr += " data-row-idx='" + rowIndex + "'";

			if (!this._hg) {
				hg = this.element.closest(".ui-iggrid-root").data("igHierarchicalGrid");
				if (!hg) {
					hg = this.element.hasClass(".ui-iggrid-root") ? this.element : undefined;
				}
				this._hg = hg;
			} else {
				hg = this._hg;
			}
			/* render row ID, check if the grid has a primary key defined. It is also mandatory to check if the grid has any parents, and append existing "paths" */
			if (this.options.foreignKey) {
				// handle composite keys; they are always separated by comma in the value of foreignKey
				/* jscs:disable */
				dstr += " data-id-fk='" + this._kval_from_key(this.options.foreignKey, data) + "'";
				/* jscs:enable */
			} else {
				if (this.options.primaryKey === null || this.options.primaryKey === undefined) {
					// generate a primary key and put it in the data source in another column called ig_pk
					this.options.primaryKey = "ig_pk";
					val = hg._getVal(data);
					dstr += " data-id-fk='" + val + "'";
				} else if (this.options.primaryKey === "ig_pk") {
					val = hg._getVal(data);
					dstr += " data-id-fk='" + val + "'";
				} else {
					// generate record foreign key ID
					// handle composite keys
					/* jscs:disable */
					dstr += " data-id-fk='" + this._kval_from_key(this.options.primaryKey, data) + "'";
					/* jscs:enable */
				}
			}
			if (this.options.primaryKey === null || this.options.primaryKey === undefined) {
				this.options.primaryKey = "ig_pk";
				val = hg._getVal(data);
				dstr += " data-id='" + val + "'";
			} else if (this.options.primaryKey === "ig_pk") {
				val = hg._getVal(data);
				dstr += " data-id='" + val + "'";
			} else {
				// generate record ID
				/* jscs:disable */
				dstr += " data-id='" + this._kval_from_key(this.options.primaryKey, data) + "'";
				/* jscs:enable */
			}
			/*if (ar) { */
			dstr += " role='row' aria-expanded='false' tabindex='" + this.options.tabIndex + "'>";
			/* } else {
				dstr += '>';
			} */
			/* add hierarchical td
			check if there is child data, and load on demand is not enabled
			first we need to get the layout's childrenDataProperties so that we aren't
			checking all properties which are objects (arrays) */
			layouts = this.options.columnLayouts;
			hasChildren = false;
			lod = hg ? hg.options.initialDataBindDepth > -1 : false;
			if (!lod) {
				for (i = 0; layouts && i < layouts.length; i++) {
					if (data[ layouts[ i ].key ]) {
						childprop = layouts[ i ].key;
						layout = layouts[ i ];
					} else {
						childprop = layouts[ i ].childrenDataProperty;
					}
					/* if (!layout) {
						layout = this.options;
					}*/
					childprop = childprop || this.options.defaultChildrenDataProperty;
					if (childprop) {
						if (layout && layout.responseDataKey) {
							if (data[ childprop ] && data[ childprop ][ layout.responseDataKey ] &&
									data[ childprop ][ layout.responseDataKey ].length !== undefined &&
									(data[ childprop ][ layout.responseDataKey ].length > 0 ||
									this._shouldAlwaysRenderChildIndicator)) {
								hasChildren = true;
								break;
							}
						} else {
							// M.H. 29 May 2014 Fix for bug #170463: A JavaScript exception is thrown when igHierarchicalGrid.childrenDataProperty is used instead of igHierarchicalGrid.key
							// make sure the case where the children also have response key is also considered: || $.ig.util.getType(data[ childprop ]) === "object"
							if (data[ childprop ]) {
								if (data[ childprop ].length !== undefined &&
									(data[ childprop ].length > 0 ||
									this._shouldAlwaysRenderChildIndicator)) {
									hasChildren = true;
									break;
								}
								/* M.H. 29 May 2014 Fix for bug #170463: A JavaScript exception is thrown when igHierarchicalGrid.childrenDataProperty is used instead of igHierarchicalGrid.key */
								if (this.options.responseDataKey && data[ childprop ][ this.options.responseDataKey ] &&
									data[ childprop ][ this.options.responseDataKey ].length !== undefined &&
									(data[ childprop ][ this.options.responseDataKey ].length > 0 ||
									this._shouldAlwaysRenderChildIndicator)) {
									hasChildren = true;
									break;
								}
							}
						}
					}
				}
			} else {
				hasChildren = true;
			}
			if (hasChildren) {
				markup = "<span class='ui-iggrid-expandbuttoncontainer'>" +
					"<span class='ui-iggrid-expandbutton ui-icon ui-icon-plus' " +
					"data-toggle-button='true' " +
					"data-localeid='expandTooltip' data-localeattr='title' " +
					"title='" + hg._getLocaleValue("expandTooltip") + "'></span></span>";
			}
			dstr += "<td tabindex='0' class='ui-iggrid-expandcolumn" + grid._addCellStyle(data, -1)
				.replace(/class=\"/, "").replace(/\"/, "") +
				"' data-parent='" + hasChildren + "'>" + markup + "</td>";
			noVisibleColumns = true;
			$(this.options.columns).each(function (colIndex) {
				var col = grid.options.columns[ colIndex ];
				cellClass = false;
				if (col.hidden) {
					return;
				}
				noVisibleColumns = false;
				/*if (ar) { */
				dstr += "<td role='gridcell'  aria-readonly=" + !!this.readOnly +
					" aria-describedby='" + grid.id() + "_" + this.key +
					"' tabindex='" + grid.options.tabIndex + "'";
				/* } else {
					dstr += '<td';
				} */
				if (data[ this.key ] === undefined) {
					if (this.template && this.template.length) {
						// M.H. 2 Sep 2013 Fix for bug #151051: Template is not working for the unbound column in the root layout in igHierarchicalGrid
						if (col.unbound) {
							temp = grid._renderTemplatedCell(data, this);
						} else {
							temp = grid._renderTemplatedCell(data[ colIndex ], this);
						}
						if (temp.indexOf("<td") === 0) {
							dstr += temp.substring(3);
						} else {
							dstr += ">" + temp;
							cellClass = true;
						}
						dstr = grid._editCellStyle(dstr, data, colIndex, col, cellClass);
					} else {
						dstr += grid._addCellStyle(data, colIndex, col) + ">" +
							grid._renderCell(data[ colIndex ], this, data);
					}
					dstr += "</td>";
				} else {
					if (this.template && this.template.length) {
						temp = grid._renderTemplatedCell(data, this);
						if (temp.indexOf("<td") === 0) {
							dstr += temp.substring(3);
						} else {
							dstr += ">" + temp;
							cellClass = true;
						}
						dstr = grid._editCellStyle(dstr, data, this.key, col, cellClass);
					} else {
						dstr += grid._addCellStyle(data, this.key, col) +
							">" + grid._renderCell(data[ this.key ], this, data);
					}
					dstr += "</td>";
				}
			});
			if (noVisibleColumns) {
				dstr += "<td role='gridcell'></td>";
			}
			dstr += "</tr>";
			return dstr;
		},
		_generatePrimaryKeyValues: function (ds) {
			ds = ds || [  ];
			var i, len = ds.length;
			for (i = 0; i < len; i++) {
				/*jshint -W106*/
				/*jscs:disable*/
				ds[ i ].ig_pk = ds[ i ].ig_pk || $.ig.util.getCheckSumForObject(ds[ i ]);
				/*jscs:enable*/
				/*jshint +W106*/
			}
		},
		_getVal: function (rec) {
			/* jscs:disable */
			rec.ig_pk = rec.ig_pk || $.ig.util.getCheckSumForObject(rec);
			return rec.ig_pk;
			/* jscs:enable */
		},
		_hierarchicalRenderColgroup: function (flatRenderColgroup, hierarchicalGrid, table,
				isHeader, isFooter, autofitLastColumn) {
			var $colgroup;
			flatRenderColgroup.apply(this, [ table, isHeader, isFooter, autofitLastColumn ]);
			$colgroup = $(table).find(">colgroup");
			if ($colgroup.find(">col[data-expander]").length > 0) {
				return;
			}
			$("<col></col>")
				.prependTo($colgroup)
				.css("width", hierarchicalGrid.options.expandColWidth)
				.attr("data-skip", "true")
				.attr("data-expander", true);
		},
		_schemaGenerated: function (event, args) {
			// check the initialDataBindDepth of the root grid, if it is greater than -1 (load on demand), do nothing
			// since we have load on demand and we don't care (on the client), if parent rows have children or not, at this very moment
			var hg, i, rec, schema = args.schema, ds = args.dataSource, $this = args.owner, prop;
			hg = $this.element.closest(".ui-iggrid-root").data("igHierarchicalGrid");
			if (!hg) {
				hg = $this.element.hasClass(".ui-iggrid-root") ? $this.element : undefined;
			}
			if (!hg || hg.options.initialDataBindDepth > -1) {
				return;
			}
			/* add fields which are complex objects (or arrays) */
			for (i = 0; ds && ds.length && $.ig.util.getType(ds) === "array" && i < ds.length; i++) {
				rec = ds[ i ];
				for (prop in rec) {
					if (rec.hasOwnProperty(prop)) {
						if (!$this._fieldExists(prop, schema) &&
							($.ig.util.getType(rec[ prop ]) === "array" ||
							$.ig.util.getType(rec[ prop ]) === "object")) {
							schema.fields.push({ name: prop, type: $.ig.getColType(rec[ prop ]) });
						}
					}
				}
			}
		},
		_childRendered: function (sender, args) {
			// traverse the event queue specified by args.owner.element[ id ] and check if all
			// events have been fired, then fire the populated event
			// MH: if remote load on demand then this._eventQueue[ pid ] will be undefined and we just need to trigger childGridRendered, unbind iggridrendered
			// {grid: childgrids[ i ], handler: h, parentrow: parentrow, id: rowid}
			var ptr = args.owner.element.closest("tr").prev(),
				pid = "id" + ptr.attr("data-id"),
				e = this._eventQueue[ pid ], i, fire = true;
			/* M.H. 21 Apr 2015 Fix for bug 192978: Event igChildCreating/igChildCreated are not fired when initialDataBindDepth is 0 */
			this._trigger(this.events.childGridRendered, null, {
				owner: this,
				parentrow: ptr,
				childgrid: args.owner
			});
			/* it is fired when Load on demand is enabled and this._eventQueue is empty */
			if (!e) {
				args.owner.element.off("iggridrendered.hierarchicalgrid");
				return;
			}
			for (i = 0; e.length !== undefined && i < e.length; i++) {
				if (e[ i ].grid.attr("id") === args.owner.element.attr("id")) {
					// we found the child grid which was just rendered
					e[ i ].done = true;
					/* unbind */
					e[ i ].grid.off("iggridrendered", e[ i ].handler);
					break;
				}
			}
			/* check if all grids are rendered, and if so, fire the populated event */
			for (i = 0; e.length !== undefined && i < e.length; i++) {
				if (!e[ i ].done) {
					fire = false;
					break;
				}
			}
			if (fire) {
				// fire childrenPopulated event
				this._trigger(this.events.childrenPopulated, null, {
					owner: this,
					parentrow: ptr,
					id: e[ 0 ].id
				});
				/* clear queue */
				delete this._eventQueue[ pid ];
			}
		},
		/*
		_registerAdditionalEvents: function () {
			var css = 'ui-state-hover';
			// hovering (Hot Tracking) and unhovering
			$('#' + this.element[ 0 ].id + ' th.ui-state-default').hover(
				function () { $(this).addClass('ui-state-hover'); },
				function () { $(this).removeClass('ui-state-hover'); }
			);
			this.element.on(this._hovEvts = {
				mousemove: function (e) {
					var par, tag, tr = e.target;
					while (tr) {
						par = tr.parentNode;
						if ((tag = tr.nodeName) === 'TR' && par.nodeName === 'TBODY') {
							break;
						}
						tr = (tag === 'TABLE') ? null : par;
					}
					if (_hovTR !== tr) {
						// A.T. crc = child row container. don't hover such rows.
						if (_hovTR && $(_hovTR).attr('crc') !== "true") {
							$('td', _hovTR).removeClass(css);
						}
						if (tr && $(tr).attr('crc') !== "true") {
							$('td', tr).addClass(css);
						}
						_hovTR = tr;
					}
				},
				mouseleave: function (e) {
					if (_hovTR && $(_hovTR).attr('crc') !== "true") {
						$('td', _hovTR).removeClass(css);
						_hovTR = null;
					}
				}
			});
		},
		*/
		/* returns child options given parent options */
		_optsFor: function (popts) {
			var i, j, o = [], layouts;
			if (popts.columnLayouts && popts.columnLayouts.length > 0 &&
				$.ig.util.getType(popts.columnLayouts) === "array") {
				layouts = popts.columnLayouts;
				for (j = 0; j < layouts.length; j++) {
					// handle features inheritance. Parameters passed - parent options and child options
					this._inherit(popts, layouts[ j ]);
					o.push($.extend(true, {}, $.ui.igGrid.prototype.options,
						{
							language: popts.language,
							locale: popts.locale,
							regional: popts.regional
						}, layouts[ j ]));
				}
			}
			/* L.A. 15 January 2013 - Fixing bug #130730 */
			/* When the dataSource of the HGrid is URL the remote features in child layouts do not use the correct Url for their requests. */
			for (i = 0; i < o.length; i++) {
				if (!o[ i ].dataSource) {
					o[ i ].dataSourceUrl = popts.dataSourceUrl;
				} else {
					// L.A. 15 February 2013 - Combined fix for bugs 128891, 130642, 132970
					if (String(popts.initialDataBindDepth) === "-1" || popts.initialDataBindDepth === undefined) {
						o[ i ].dataSourceUrl = o[ i ].dataSource;
					}
				}
			}

			return o;
		},
		_inherit: function (parent, child) {
			// traverse all parent features
			var i, f, j, nowrite;
			if (parent.dataSourceType) {
				child.dataSourceType = parent.dataSourceType;
			}
			if (!parent.features || parent.features.length === undefined || parent.features.length === 0) {
				return;
			}
			if (!child.features || child.features.length === undefined) {
				child.features = [];
			}
			for (i = 0; i < parent.features.length; i++) {
				if (parent.features[ i ].inherit === true) {
					// check if there is a feature with the same name (id) defined on the child layout
					f = null;
					for (j = 0; j < child.features.length; j++) {
						if (child.features[ j ].name === parent.features[ i ].name) {
							f = child.features[ j ];
							break;
						}
					}
					if (f === null || f === undefined) {
						// just copy everything, excluding columnSettings.
						// columnSettings cannot be inherited because of difference of columns !
						child.features.push($.extend(true, {}, parent.features[ i ]));
						child.features[ child.features.length - 1 ].columnSettings = [];
					} else {
						// merge the options with the child ones taking priority (meaning they override the parent ones)
						nowrite = false;
						if (child.features[ j ].columnSettings && child.features[ j ].columnSettings.length > 0) {
							nowrite = true;
						}
						child.features[ j ] = $.extend(true, {}, parent.features[ i ], f);
						if (!nowrite) {
							child.features[ j ].columnSettings = [];
						}
					}
				}
			}
		},
		/* decorates the flat grid with hierarchical functionality */
		_regevents: function (e, context) {
			// M.H. 10 May 2012 Fix for bug #108221
			var headerRenderedInternal, datarendered, schemaGenerated, columnStateChanged;
			/* M.H. 10 May 2012 Fix for bug #108221 */
			headerRenderedInternal = $.proxy(context._headerrenderedinternal, context);
			datarendered = $.proxy(this._handleBatchExpandRender, context);
			schemaGenerated = $.proxy(this._schemaGenerated, context);
			columnStateChanged = $.proxy(this._columnStateChanged, context);
			/* M.H. 10 May 2012 Fix for bug #108221 - bind to this event. It is called even when showHeader is false */
			e.on("iggridheaderrenderedinternal.hierarchicalgrid", headerRenderedInternal);
			e.on("iggriddatarendered.hierarchicalgrid", datarendered);
			e.on("iggridschemagenerated.hierarchicalgrid", schemaGenerated);
			e.on("iggriddatabound.hierarchicalgrid", $.proxy(this._dataBound, this));
			e.on("iggridcolumnscollectionmodified.hierarchicalgrid", columnStateChanged);
			/* A.T. watch out for live()'s perf. AND SELECTORS. */
			/* M.H. 5 Nov 2012 Fix for bug #126444 */
			/* M.H. 10 May 2012 Fix for bug #108221 */
			e.data("hr", headerRenderedInternal);
		},
		_regToggleEvent: function (e, context) {
			var toggle;
			/* M.H. 18 June 2014 Fix for bug #172395: [Hierarchical Grid] 'initialExpandDepth' property is not working */
			/* this is applied as a fix for bug 130025 */
			toggle = $.proxy(context._toggleInternalWithDelay, context);
			/* A.T. 31 Jan 2012 - fix for bug # */
			e.off("mousedown", ".ui-iggrid-expandcolumn > .ui-iggrid-expandbuttoncontainer");
			e.on("mousedown", ".ui-iggrid-expandcolumn > .ui-iggrid-expandbuttoncontainer", toggle);
		},
		commit: function () {
			/* Commits pending transactions to the client data source for main and all child grids.
			```
			$(".selector").%%WidgetName%%("commit");
			```
			*/
			var elem = this.element;
			elem.find(".ui-iggrid-table").each(function () {
				$(this).igGrid("commit");
			});
			elem.igGrid("commit");
		},
		rollback: function (rebind) {
			/* Clears the transaction log (delegates to igDataSource). Note that this does not update the UI. In case the UI must be updated, set the second parameter "updateUI" to true, which will trigger a call to dataBind() to re-render the contents.
				paramType="bool" optional="true" Whether to perform a rebind.
				```
				$(".selector").%%WidgetName%%("rollback", true);
				```
			*/
			var elem = this.element;
			elem.find(".ui-iggrid-table").each(function () {
				$(this).igGrid("rollback", null, rebind);
			});
			elem.igGrid("rollback", null, rebind);
		},
		_addToLog: function (elem, taLog, child) {
			var grid = elem.data("igGrid"),
				ds = grid ? grid.dataSource : null,
				gridLog = ds ? ds.allTransactions() : [], i;
			if (!gridLog.length) {
				return;
			}
			this._dsLog = this._dsLog || [];
			this._dsLog.push(ds);
			for (i = 0; i < gridLog.length; i++) {
				taLog.push($.extend(true, child ? { layoutKey: grid.options.key } : {}, gridLog[ i ]));
			}
		},
		saveChanges: function (success, error) {
			/* posts to the settings.updateUrl using $.ajax, by serializing the changes as url params
			paramType="function" Specifies a custom function to be called when AJAX request to the updateUrl option succeeds(optional)
			paramType="function" Specifies a custom function to be called when AJAX request to the updateUrl option fails(optional)
			```
			//Example 1: Save changes without callbacks
			$(".selector").igHierarchicalGrid("saveChanges");

			// Example 2: Save changes with success and error callbacks
			$(".selector").igHierarchicalGrid("saveChanges", function (data) {
				$("#message").text("Changes were saved successfully").fadeIn(3000).fadeOut(5000);
			},
			function(jqXHR, textStatus, errorThrown) {
				$("#message").text("An error occurred while saving the changes. Error details: " + textStatus).fadeIn(3000).fadeOut(5000);
			});
			```
			*/
			var self = this,
				opts,
				elem = self.element,
				url = self.options.updateUrl,
				taLog = [];
			if ((this.options.rest || this.options.odata) && this.options.restSettings) {
				this._saveChangesForEachGrid(success, error);
				return;
			}
			if (!url || !elem) {
				return;
			}
			delete self._dsLog;
			self._addToLog(elem, taLog);
			self.allChildren().each(function () {
				self._addToLog($(this), taLog, true);
			});
			/* M.H. 17 Feb 2014 Fix for bug #153639: Add successCallback and errorCallback params to the igDataSource.saveChanges API */
			opts = {
				type: "POST",
				url: url,
				data: { "ig_transactions": JSON.stringify(taLog) },
				success: function (data, textStatus, jqXHR) {
					var logs = self._dsLog,
						i = logs ? logs.length : 0;
					while (i-- > 0) {
						logs[ i ]._saveChangesSuccess(data, textStatus, jqXHR);
					}
					if (success) {
						success(data, textStatus, jqXHR);
					}
				},
				error: function (jqXHR, textStatus, errorThrown) {
					var logs = self._dsLog,
						i = logs ? logs.length : 0;
					while (i-- > 0) {
						logs[ i ]._saveChangesError(jqXHR, textStatus, errorThrown);
					}
					if (error) {
						error(jqXHR, textStatus, errorThrown);
					}
				}
			};
			/* post to the Url using $.ajax, by serializing the changes as url params */
			$.ajax(opts);
		},
		_saveChangesForEachGrid: function (success, error) {
			// will call each of the open layouts save changes instead of one full transaction log
			this.rootWidget().saveChanges(success, error);
			$.each(this.allChildrenWidgets(), function () {
				this.saveChanges(success, error);
			});
		},
		/* when there is virtualization enabled, we need to handle the expansion columns in a special way */
		_handleBatchExpandRender: function (sender, args) {
			var level = 0, grid = args.owner, keyspath, ds, hdsData, rowid, popts, pgridp, parentRow, k,
				gridId = grid.element[ 0 ].id, tId = sender.currentTarget.id;
			if (gridId !== tId && gridId !== tId + "_table") {// && (!sender.target || sender.target.id !== gridId)
				return;
			}
			/* render first cells for every data rows
			implementation for initialExpandDepth. The prerequisite is that the initialDataBindDepth
			should always exceed the value of initialExpandDepth
			check level */
			level = parseInt(grid.element.attr("data-level"), 10);
			if (isNaN(level)) {
				level = 0;
				grid.element.attr("data-level", level);
			}
			/* M.H. 27 Mar 2013 Fix for bug #133320: When remote paging and remote filtering are enabled if you filter a column from a child layout and the result is from another page expanding this result makes the grid to throw a js error. */
			/* we should check for each databind and set the proper databind */
			if (level > 0 &&
					this.options.initialDataBindDepth === -1 &&
					this._hds.settings.type === "json" &&
					$.ig.util.getType(grid.options.dataSource) === "string") {
				keyspath = "";
				rowid = "";
				popts = grid.options;
				parentRow = grid.element.closest("tr[data-container]").prev("tr");
				pgridp = parentRow.closest(".ui-iggrid-table");

				keyspath += pgridp.attr("data-path") || "";
				rowid += pgridp.attr("data-ids") || "";

				k = pgridp.data("igGrid").options.primaryKey;
				if (rowid === "") {
					rowid = k + ":" + parentRow.attr("data-id");
				} else {
					rowid += this.options.pathSeparator + k + ":" + parentRow.attr("data-id");
				}

				if (popts.childrenDataProperty === undefined) {
					if (popts.key) {
						keyspath += popts.key;
					}
				} else {
					keyspath += popts.childrenDataProperty;
				}
				hdsData = this._hds.dataAt(rowid, keyspath);
				ds = grid.dataSource;
				if (hdsData[ popts.responseDataKey ]) {
					hdsData[ popts.responseDataKey ] = ds._dataView;
					hdsData.Metadata = ds.metadata();
				}
			}
			if (level > this.options.initialExpandDepth) {
				return;
			}
			if ((this.options.initialDataBindDepth === -1 ||
					this.options.initialDataBindDepth >= this.options.initialExpandDepth) &&
					this.options.initialExpandDepth !== -1) {
				// non blocking UI
				setTimeout($.proxy(this._batchExpand, args.owner), 1);
				/* this._batchExpand(); */
			}
			/* unbind later (at destroy) */
			/* this.element.off('iggriddatarendered', this._renderedHandler); */
		},
		_columnStateChanged: function (sender, args) {
			if (args.owner._initialized) {
				this._handleBatchExpandRender(sender, args);
			}
		},
		_inheritRestSettings: function (path, pid, layout, popts, copts) {
			var crest = copts.restSettings, prest = popts.restSettings, rs, ptmpl, fullpath;
			/* path, parent id, layout name, parent options, child options */
			if (!path) {
				// if we don't have path we need to get it from the parent restSettings and inherit from there
				if (prest.update.template || prest.remove.template) {
					// get the path from the template with higher priority
					path = prest.update.template || prest.remove.template;
					path = path.replace("${id}", pid);
				} else {
					// get the path from the urls
					path = prest.create.url || prest.update.url || prest.remove.url;
					if (path.substr(path.length - 1) !== "/") {
						path += "/";
					}
					path += pid;
				}
				/* e.g [/employees/5] or [/employees(5)] */
				if (layout.substr(0, 1) === "/") {
					layout = layout.substr(1);
				}
				if (path.substr(path.length - 1) !== "/") {
					path += "/";
				}
				/* e.g [/employees/5/] or [/employees(5)/] */
				fullpath = path + layout;
			} else {
				fullpath = path;
			}
			/* urls are easy - they should just equal the generated path + the layout */
			rs = {
				update: {
					url: fullpath
				},
				create: {
					url: fullpath
				},
				remove: {
					url: fullpath
				}
			};
			/* inheriting the templates is trickier */
			if (crest.create.template && prest.create.template) {
				ptmpl = prest.create.template.replace("${id}", pid);
				crest.create.template = ptmpl + "/" + crest.create.template;
			}
			if (crest.remove.template && prest.remove.template) {
				ptmpl = prest.remove.template.replace("${id}", pid);
				crest.remove.template = ptmpl + "/" + crest.remove.template;
			}
			if (crest.update.template && prest.update.template) {
				ptmpl = prest.update.template.replace("${id}", pid);
				crest.update.template = ptmpl + "/" + crest.update.template;
			}
			/* apply the generated settings */
			crest = $.extend(true, crest, rs);
		},
		/* continuous virtualization: gets called each time a row gets expanded to increase the scroller height */
		_rowExpanded: function (args) {
			var rowExpansion, rowHeight, parentGrid, currentHeight, rootGrid;

			rowExpansion = args.parentrow.next();
			if (rowExpansion.length === 0 || !rowExpansion.is("tr[data-container='true']")) {
				return;
			}
			rowHeight = rowExpansion.outerHeight();
			/* I.I. bug fix for 105446 */
			parentGrid = args.parentrow.closest(".ui-iggrid-table").data("igGrid");
			if ((parentGrid.options.virtualization || parentGrid.options.rowVirtualization) &&
					parentGrid.options.virtualizationMode === "continuous") {
				currentHeight = parentGrid._getScrollContainerHeight();
				parentGrid._setScrollContainerHeight(currentHeight + rowHeight);
			}
			/* M.H. 16 Oct 2014 Fix for bug #182885: When continuous virtualization is enabled and all levels are expanded teh scrollbar cannot reach the bottom */
			rootGrid = this.element.closest(".ui-iggrid-root").data("igGrid");
			if (rootGrid.options.rowVirtualization &&
				!parentGrid.options.height &&
				rootGrid.options.height) {
				currentHeight = rootGrid._getScrollContainerHeight();
				rootGrid._setScrollContainerHeight(currentHeight + rowHeight);
			}
		},
		/* continuous virtualization: gets called each time a row gets collapsed to decrease the scroller height */
		_rowCollapsed: function (args) {
			var rowExpansion = args.parentrow.next(), rowHeight, parentGrid, currentHeight, rootGrid;

			if (rowExpansion.length === 0 || !rowExpansion.is("tr[data-container='true']")) {
				return;
			}
			/* rowHeight is already collaped, should be handled partly in the colapsing event */
			rowHeight = rowExpansion.outerHeight();
			/* I.I. bug fix for 105446 */
			parentGrid = args.parentrow.closest(".ui-iggrid-table").data("igGrid");
			if ((parentGrid.options.virtualization || parentGrid.options.rowVirtualization) &&
					parentGrid.options.virtualizationMode === "continuous") {
				currentHeight = parentGrid._getScrollContainerHeight();
				parentGrid._setScrollContainerHeight(currentHeight - rowHeight);
			}
			/* M.H. 16 Oct 2014 Fix for bug #182885: When continuous virtualization is enabled and all levels are expanded teh scrollbar cannot reach the bottom */
			rootGrid = this.element.closest(".ui-iggrid-root").data("igGrid");
			if (rootGrid.options.rowVirtualization &&
				!parentGrid.options.height &&
				rootGrid.options.height) {
				currentHeight = rootGrid._getScrollContainerHeight();
				rootGrid._setScrollContainerHeight(currentHeight - rowHeight);
			}
		},
		/*continuous virtualization: overrides _getFirstVisibleTR of grid.gramework */
		/*returns the first TR in the grid which is partly or fully visible */
		_hierarchicalGetFirstVisibleTR: function (visibleArea) {
			var tableId = "#" + this.element[ 0 ].id, firstVisibleTR;

			firstVisibleTR = $(tableId + " > tbody > tr:not([data-container='true'])").filter(function () {
				return this.offsetTop + $(this).height() > visibleArea.top;
			}).first();

			return firstVisibleTR;
		},
		/*continuous virtualization: overrides _getLastVisibleTR of grid.gramework */
		/*returns the last TR in the grid which is partly or fully visible */
		_hierarchicalGetLastVisibleTR: function (visibleArea) {
			var tableId = "#" + this.element[ 0 ].id, lastVisibleTR;

			lastVisibleTR = $(tableId + " > tbody > tr:not([data-container='true'])").filter(function () {
				return this.offsetTop < visibleArea.bottom;
			}).last();
			return lastVisibleTR;
		},
		_clearVariablesAndEvents: function () {
			// remove internal variables and unbind events
			this.tmpDataSource = null;
			this._rootgrid = null;
			/* M.H. 23 Feb 2016 Fix for bug 214694: iggriddatarendered event is not unbound when destroying igHierarachicalGrid */
			this.element.off(".hierarchicalgrid");
		},
		destroy: function () {
			/* destroys the hierarchical grid by recursively destroying all child grids
			```
			$(".selector").%%WidgetName%%("destroy");
			```
			*/
			this._clearVariablesAndEvents();
			this.rootWidget().destroy();
			this._superApply(arguments);
		}
	});
	$.extend($.ui.igHierarchicalGrid, { version: "<build_number>" });
	return $;// REMOVE_FROM_COMBINED_FILES
}));// REMOVE_FROM_COMBINED_FILES
