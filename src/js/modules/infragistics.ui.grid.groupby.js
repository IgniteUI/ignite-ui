/*!@license
* Infragistics.Web.ClientUI Outlook GroupBy feature <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
* Depends on:
*	jquery-1.9.1.js
*	jquery.ui.core.js
*	jquery.ui.widget.js
*	jquery.ui.mouse.js
*	jquery.ui.draggable.js
*	jquery.ui.droppable.js
*	infragistics.ui.widget.js
*	infragistics.ui.grid.framework.js
*	infragistics.ui.grid.shared.js
*	infragistics.ui.grid.featurechooser.js
*/

/*jscs:disable*/
/*global MSApp*/
(function (factory) {
	if (typeof define === "function" && define.amd) {

		// AMD. Register as an anonymous module.
		define( [
			"./infragistics.ui.grid.featurechooser",
			"./infragistics.ui.tree"
		], factory );
	} else {

		// Browser globals
		return factory(jQuery);
	}
}
(function ($) {
	"use strict";
	$.widget("ui.igGridGroupBy", $.ui.igWidget, {
		css: {
			/* Classes applied to the markup that's being dragged*/
			dragMarkup: "ui-iggrid-dragMarkup",
			/* classes applied to the group by area, where column headers can be dropped */
			groupByArea: "ui-iggrid-groupbyarea",
			/* classes applied to the text container in the group by area */
			groupByAreaText: "ui-iggrid-groupbyareatext",
			/* classes applied to every group row TR */
			groupedRow: "ui-iggrid-groupedrow",
			/* classes applied to every summary row TR */
			summaryRow: "ui-iggrid-summaryrow",
			/* classes applied to the special group by cell rendered in the header (the small empty first cell) */
			expandHeaderCellGroupBy: "ui-iggrid-header ui-widget-header",
			/* classes applied to the group by expander span element, when the group row is expanded */
			groupByExpandCellExpanded: "ui-icon ui-iggrid-expandbutton ui-iggrid-expandbuttonexpanded ui-icon-minus",
			groupBySummaryIcon: "ui-icon ui-icon-calculator ui-iggrid-groupsummary-icon",
			/* classes applied to the group by expander span element, when the group row is collapsed */
			groupByExpandCellCollapsed: "ui-icon ui-iggrid-expandbutton ui-icon-plus",
			/* class applied when we are dragging a label and we are over a GroupBy area, before it's dropped */
			groupByAreaDropHover: "ui-iggrid-groupbyareahover",
			/* classes applied to the groupBy expander TD cell */
			groupByExpandColumn: "ui-iggrid-expandcolumn",
			/* classes applied to the groupBy summary TD cell */
			groupBySummaryColumn: "ui-iggrid-summarycolumn",
			/* classes applied to the groupBy summary icon TD cell */
			groupBySummaryIconColumn: "ui-iggrid-summaryiconcolumn",
			/* classes applied to the groupBy summary empty TD cell */
			groupBySummaryEmptyCellColumn: "ui-iggrid-summaryemptycellcolumn",
			/* classes applied to every cell that's rendered in front of a data cell, which is not a grouped row. this is necessary so that data rows and grouped rows align well */
			nonGroupRowEmptyCell: "ui-iggrid-nongrouprowemptycell",
			/* classes applied to the LI which is rendered in the GroupBy area, when a column header is dropped there */
			groupedColumnLabel: "ui-iggrid-groupedcolumnlabel ui-state-default",
			/* classes applied to the text in the group by label */
			groupedColumnLabelText: "ui-iggrid-groupedcolumnlabeltext",
			/* classses applied to the remove button that appears for every column label that's dropped in the groupBy area. The button appears on hover */
			groupByRemoveButton: "ui-icon ui-icon-circle-close ui-iggrid-groupbyremovebutton",
			/* classes applied to the right edge of the groupBy area bread-crumb labels, when there are no more labels to the right. so that it appears as triangle */
			groupedColumnLabelRightEdgeEnd: "ui-iggrid-groupbylabelrightedgeend",
			/* classes applied to the right edge of a groupBy column label, when it's in the middle of the bread-crumb */
			groupedColumnLabelRightEdge: "ui-iggrid-groupbylabelrightedge",
			/* classes apppled to the text container, which specifies the columnLayout name in front of the groupBy column label, in case the grid is hierarchical */
			groupedColumnLayoutLabel: "ui-iggrid-groupbylayoutlabel",
			/* classes which are applied to the extra rendered cell in the header */
			headerExtraCell: "ui-iggrid-expandheadercellgb",
			/* M.H. 17 Oct. 2011 Fix for bug 90815 - add css class for footer cell */
			/* classes which are applied to the extra rendered cell in the footer */
			footerExtraCell: "ui-widget-content ui-iggrid-footerextracell",
			/* classes which are applied to the feature chooser GroupBy item */
			featureChooserIconClass: "ui-icon ui-iggrid-icon-groupby",
			/* classes which are applied to container of grouped columns the GroupBy Dialog */
			dialogGroupedColumns: "ui-iggrid-groupby-dialog-groupedcolumns",
			/* classes which are applied to container of columns which are not grouped the GroupBy Dialog */
			dialogUnroupedColumns: "ui-iggrid-groupby-dialog-ungroupedcolumns",
			/* classes which are applied to each of grouped columns in the GroupBy Dialog */
			dialogGroupedItem: "ui-widget-content",
			/* classes which are applied to each of columns(NOT grouped) in the GroupBy Dialog */
			dialogUngroupedItem: "ui-widget-content",
			/* classes which are applied to GroupBy button of columns(NOT grouped) in the GroupBy Dialog */
			dialogUngroupedColumnsGroupByButton: "ui-iggrid-dialog-groupby-button",
			/* classes which are applied to each column name container of columns(NOT grouped) in the GroupBy Dialog */
			dialogUngroupedColumnsText: "ui-iggrid-dialog-text",
			/* classes which are applied to indicator for ascending sorted columns in the GroupBy Dialog */
			dialogButtonAsc: "ui-button ui-corner-all ui-button-icon-only ig-sorting-indicator",
			/* classes which are applied to icon indicator for ascending sorted columns in the GroupBy Dialog */
			dialogButtonAscIcon: "ui-button-icon-primary ui-icon ui-icon-arrowthick-1-n",
			/* classes which are applied to indicator for descending sorted columns in the GroupBy Dialog */
			dialogButtonDesc: "ui-button ui-corner-all ui-button-icon-only ig-sorting-indicator",
			/* classes which are applied to icon indicator for descending sorted columns in the GroupBy Dialog */
			dialogButtonDescIcon: "ui-button-icon-primary ui-icon ui-icon-arrowthick-1-s",
			/* classes which are applied to button which ungroup columns in the GroupBy Dialog */
			dialogButtonUngroup: "ui-iggrid-dialog-groupedbuttons ui-button ui-widget ui-state-default ui-corner-all ui-button-icon-only ui-igbutton ui-widget-content ui-igbutton-remove",
			/* classes which are applied to container which holds all columns(NOT grouped) in the GroupBy Dialog */
			dialogButtonUngroupContainer: "ui-button-icon-primary ui-icon ui-icon-circle-close",
			/* classes which are applied to column name container for each grouped column in the GroupBy Dialog */
			dialogGroupedColumnTextContainer: "ui-iggrid-dialog-text",
			/* classes which are applied to the list of grouped columns in the GroupBy Dialog */
			dialogListGroupedColumns: "ui-iggrid-dialog-list-groupedcolumns",
			/* classes which are applied to the list of columns(NOT grouped) in the GroupBy Dialog */
			dialogListUngroupedColumns: "ui-iggrid-dialog-list-ungroupedcolumns",
			/* classes which are applied to the layers dropdown button in the GroupBy Dialog */
			dialogLayoutsDDButton: "ui-icon ui-icon-triangle-1-s ui-iggrid-dialog-layouts-dd-button",
			/* classes which are applied to the container which holds layouts tree in the GroupBy Dialog */
			dropDownLayoutsContainer: "ui-iggrid-featurechooser-dropdown-dialog ui-widget ui-widget-content ui-corner-all",
			/* classes which are applied to the layouts dropdown field in the GroupBy Dialog */
			dialogLayoutsDDField: "ui-iggrid-dialog-layouts-dd-field",
			/* classes which are applied to the container which holds layouts dropdown in the GroupBy Dialog*/
			dialogLayoutsDD: "ui-iggrid-dialog-layouts-dd ui-widget-content ui-corner-all ig-combo-icon-container",
			/*			dialogButtonSlide: "ui-iggrid-sorting-dialog-button-slide ui-button ui-widget ui-state-default ui-corner-bottom ui-button-icon-only",
						dialogButtonSlideContainer: "ui-button-icon-primary ui-icon ui-icon-triangle-1-n",
						dialogButtonSlideUp: "ui-icon-triangle-1-s",
						dialogSlideArea: "ui-iggrid-multiplesorting-dialog-slide ui-widget-content",
						dialogSlideAreaContainer: "ui-iggrid-multiplesorting-dialog-slide-button-container", */
			/* classes which are applied to the container of layout tree in GroupBy Dialog */
			modalDialogTreeContainer: "ui-iggrid-groupby-dialog-tree",
			/* classes which are applied to the layouts container in the GroupBy Dialog */
			modalDialogLayoutsContainer: "ui-iggrid-groupby-dialog-layoutscontainer",
			/* classes which are applied to hover state of buttons */
			dialogButtonsHover: "ui-state-hover",
			/* classes which are added to the last empty cell before expander cell */
			groupByLastEmptyCell: "ui-iggrid-last-emptycell"
		},
		renderInFeatureChooser: false,
		options: {
			/* type="top|hidden|bottom" Sets the place in the grid where the GroupBy area will be
			```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						groupByAreaVisibility: "bottom"
					}]
				});

				//	Get
				var opValue = $(".selector").igGridGroupBy("option", "groupByAreaVisibility");

				//	Set
				$(".selector").igGridGroupBy("option", "groupByAreaVisibility", "hidden");
			```
			top type="string" the GroupBy area will be rendered above the grid headers
			hidden type="string" the GroupBy area will not be rendered
			bottom type="string" the GroupBy area will be rendered below the grid footer (and above the pager, if any)
			*/
			groupByAreaVisibility: "top",
			/* type="bool" Specifies if after grouping, the grouped rows will be initially expanded or collapsed.
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name: "GroupBy",
							initialExpand: false
						}
					]
				});

				//	Get
				var opValue = $(".selector").igGridGroupBy("option", "initialExpand");

				//	Set
				$(".selector").igGridGroupBy("option", "initialExpand", false);
			```
			*/
			initialExpand: true,
			/* type="allRecords|dataRecordsOnly" Specifies when paging is applied and there is at least one grouped column which records should be included in page processing.
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name: "GroupBy",
							pagingMode: "dataRecordsOnly"
						}
					]
				});

				//	Get
				var opValue = $(".selector").igGridGroupBy("option", "pagingMode");
			```
			allRecords type="string" All records are included in page processing - data records and group-by metadata records
			dataRecordsOnly type="string" Only data records are included in page processing(metadata group-by records are ignored)
			*/
			pagingMode: "allRecords",
			/* type="bool" Specifies if grouped rows will have an expander image that will allow end users to expand and collapse them. This option can be set only at initialization.
			```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						expansionIndicatorVisibility: true
					}]
				});

				//	Get
				var opValue = $(".selector").igGridGroupBy("option", "expansionIndicatorVisibility");
			```
			*/
			expansionIndicatorVisibility: true,
			/* type="number" By default, the column width for the header is taken. If this is specified it's used for all headers.
			```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						groupByLabelWidth: 100
					}]
				});

				//	Get
				var opValue = $(".selector").igGridGroupBy("option", "groupByLabelWidth");

				//	Set
				$(".selector").igGridGroupBy("option", "groupByLabelWidth", 100);
			```
			*/
			groupByLabelWidth: null,
			/* type="number" Specifies the opacity of the drag markup, while a column header is being dragged. The value must be between 0 and 1.
			```
				//Initialize
				$(".selector").igGrid({
						features: [
							{
								name: "GroupBy",
								labelDragHelperOpacity: 0.75
							}
						]
				});

				//	Get
				var opValue = $(".selector").igGridGroupBy("option", "labelDragHelperOpacity");

				//	Set
				$(".selector").igGridGroupBy("option", "labelDragHelperOpacity", 0.75);
			```
			*/
			labelDragHelperOpacity: 0.5,
			/* type="number" specifies the indentation for a grouped row. If several columns are grouped, the total indentation will grow
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name: "GroupBy",
							indentation: 50
						}
					]
				});

				//	Get
				var opValue = $(".selector").igGridGroupBy("option", "indentation");

				//	Set
				$(".selector").igGridGroupBy("option", "indentation", 50);
			```
			*/
			indentation: 30,
			/* type="asc|desc" default sort order - ascending or descending
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name: "GroupBy",
							defaultSortingDirection: "desc"
						}
					]
				});

				//	Get
				var defaultDirection = $(".selector").igGridGroupBy("option", "defaultSortingDirection");

				//	Set
				$(".selector").igGridGroupBy("option", "defaultSortingDirection", "desc");
			```
			asc type="string" The group is sorted in ascending order.
			desc type="string" The group is sorted in descending order.
			*/
			defaultSortingDirection: "asc",
			/* type="array" Returns the list of currently grouped columns. The option is read-only and cannot be set at initialization or at runtime.
			```
				//	Get
				var groupedColumns = $(".selector").igGridGroupBy("option", "groupedColumns");

				//	Enumerates all grouped columns
				for(i = 0; i < groupedColumns.length; i++) {
					//	Get column object
					var col = groupedColumns[i].col;

					//	Get the sort order for this column
					var dir = groupedColumns[i].dir;

					//	Get the key of the grouped column
					var key = groupedColumns[i].key;

					//	Get the key of the columnLayour if this is hierarchical view
					var layout = groupedColumns[i].layout;
				}
			```
			*/
			groupedColumns: [
				{
					/* type="string" key of the column that's grouped */
					key: null,
					/* type="asc|desc" sort order - ascending or descending
					```
						//	Get
						var groupedColumns = $(".selector").igGridGroupBy("option", "groupedColumns");

						//	Enumerates all grouped columns
						for(i = 0; i < groupedColumns.length; i++) {
							//	Get the sort order for this column
							var dir = groupedColumns[i].dir;
						}
					```
					*/
					dir: "asc",
					/* type="string" key of the columnLayout, if the grid is hierarchical
					```
						//	Get
						var groupedColumns = $(".selector").igGridGroupBy("option", "groupedColumns");

						//	Enumerates all grouped columns
						for(i = 0; i < groupedColumns.length; i++) {
							//	Get the key of the columnLayour if this is hierarchical view
							var layout = groupedColumns[i].layout;
						}
					```
					*/
					layout: null,
					/* type="object" [column](ui.iggrid#options:columns) object for the column that is grouped
					```
						//	Get
						var groupedColumns = $(".selector").igGridGroupBy("option", "groupedColumns");

						//	Enumerates all grouped columns
						for(i = 0; i < groupedColumns.length; i++) {
							//	Get column object
							var col = groupedColumns[i].col;
						}
					```
					*/
					col: null
				}
			],
			/* type="string" Specifies a key to get group by data from the remote response.
			```
				//	Get
				var opValue = $(".selector").igGridGroupBy("option", "resultResponseKey");

				//	Set
				$(".selector").igGridGroupBy("option", "resultResponseKey", "Cost");
			```
			*/
			resultResponseKey: null,
			/* type="string" Template for the grouped row's text. Variables available for the template are ${key}, ${val} and ${count}.
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name: "GroupBy",
							groupedRowTextTemplate: "Cost $ ${val} (Count: ${count})"
						}
					]
				});

				//	Get
				var opValue = $(".selector").igGridGroupBy("option", "groupedRowTextTemplate");

				//	Set
				$(".selector").igGridGroupBy("option", "groupedRowTextTemplate", "Cost $ ${val} (Count: ${count})");
			```
			*/
			groupedRowTextTemplate: "${key}: ${val} (${count})",
			/* type="remote|local" Specifies whether the GroupBy operation takes place locally on client-side or remotely on server-side.
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name: "GroupBy",
							type: "local"
						}
					]
				});

				//	Get
				var opValue = $(".selector").igGridGroupBy("option", "type");

				//	Set
				$(".selector").igGridGroupBy("option", "type", "local");
			```
			local type="string" Execute the GroupBy operation locally on client-side.
			remote type="string" Execute the GroupBy operation by a request to the server.
			*/
			type: null,
			/* type="string" URL param name which specifies a GroupBy [expression](ig.datasource#options:settings.sorting.expressions). When groupByUrlKey, [groupByUrlKeyAscValue](ui.iggridgroupby#options:groupByUrlKeyAscValue) and [groupByUrlKeyDescValue](ui.iggridgroupby#options:groupByUrlKeyDescValue) are set the request looks like: ?<groupByUrlKey>(<columnKey>)=<groupByUrlKeyAscValue/groupByUrlKeyDescValue> (Example: ?groupby(col1)=asc). Otherwise the OData conventions for sorting params are used.
			```
				//Initialize
				$(".selector").igGrid({
					features : [
						{
							name : "GroupBy",
							groupByUrlKey: "myCustomGroupBy",
							groupByUrlKeyAscValue : "myAsc",
							groupByUrlKeyDescValue : "myDesc"
						}
					]
				});

				//Get
				var groupByUrlKey = $(".selector").igGridGroupBy("option", "groupByUrlKey");

				//Set
				$(".selector").igGridGroupBy("option", "groupByUrlKey", "myGroupBy");
			```
			*/
			groupByUrlKey: null,
			/* type="string" URL param value denoting ascending grouping. When [groupByUrlKey](ui.iggridgroupby#options:groupByUrlKey), groupByUrlKeyAscValue and [groupByUrlKeyDescValue](ui.iggridgroupby#options:groupByUrlKeyDescValue) are set the request looks like: ?<groupByUrlKey>(<columnKey>)=<groupByUrlKeyAscValue/groupByUrlKeyDescValue> (Example: ?groupby(col1)=asc). Otherwise the OData conventions for sorting params are used.
			```
				//Initialize
				$(".selector").igGrid({
					features : [
						{
							name : "GroupBy",
							groupByUrlKey: "myCustomGroupBy",
							groupByUrlKeyAscValue : "myAsc",
							groupByUrlKeyDescValue : "myDesc"
						}
					]
				});

				//Get
				var groupByAsc = $(".selector").igGridGroupBy("option", "groupByUrlKeyAscValue");

				//Set
				$(".selector").igGridGroupBy("option", "groupByUrlKeyAscValue", "myAsc");
			```
			*/
			groupByUrlKeyAscValue: null,
			/* type="string" URL param value denoting descending grouping. When [groupByUrlKey](ui.iggridgroupby#options:groupByUrlKey), [groupByUrlKeyAscValue](ui.iggridgroupby#options:groupByUrlKeyAscValue) and groupByUrlKeyDescValue are set the request looks like: ?<groupByUrlKey>(<columnKey>)=<groupByUrlKeyAscValue/groupByUrlKeyDescValue> (Example: ?groupby(col1)=asc). Otherwise the OData conventions for sorting params are used.
			```
				//Initialize
				$(".selector").igGrid({
					features : [
						{
							name : "GroupBy",
							groupByUrlKey: "myCustomGroupBy",
							groupByUrlKeyAscValue : "myAsc",
							groupByUrlKeyDescValue : "myDesc"
						}
					]
				});

				//Get
				var groupByDesc = $(".selector").igGridGroupBy("option", "groupByUrlKeyDescValue");

				//Set
				$(".selector").igGridGroupBy("option", "groupByUrlKeyDescValue", "myDesc");
			```
			*/
			groupByUrlKeyDescValue: null,
			/* type="object" Specifies the settings for GroupBy summaries.
			```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
			summarySettings: {
							multiSummaryDelimiter: " | ",
							summaryFormat: "#0.00"
						}
					}]
				});

				//	Get
				var opValue = $(".selector").igGridGroupBy("option", "summarySettings");

				//	Set
				$(".selector").igGridGroupBy("option", "summarySettings", {
					multiSummaryDelimiter: " | ",
					summaryFormat: "#0.00"
				});
			```
			*/
			summarySettings: {
				/* type="string" Specifies the delimiter for multiple summaries.
				```
					//Initialize
					$(".selector").igGrid({
						features: [{
							name: "GroupBy",
							summarySettings: {
								multiSummaryDelimiter: " | "
							}
						}]
					});

					//	Get
					var summarySettings = $(".selector").igGridGroupBy("option", "summarySettings");
					//	Get the value of multiSummaryDelimiter
					summarySettings.multiSummaryDelimiter

					//	Set
					//	Get current summary settings and set a new value to multiSummaryDelimiter
					var summarySettings = $(".selector").igGridGroupBy("option", "summarySettings");
					summarySettings.multiSummaryDelimiter = " | ";
					//	Set the new value to the widget
					$(".selector").igGridGroupBy("option", "summarySettings", summarySettings);
				```
				*/
				multiSummaryDelimiter: ",",
				/* type="string" Format of the summary value. By default, two digits are shown after the decimal place. Checkout [Formatting Dates, Numbers and Strings](http://www.igniteui.com/help/formatting-dates-numbers-and-strings) for details on the valid formatting specifiers.
				```
					//Initialize
					$(".selector").igGrid({
						features: [{
							name: "GroupBy",
							summarySettings: {
								summaryFormat: "#0.00"
							}
						}]

						//	Get
						var summarySettings = $(".selector").igGridGroupBy("option", "summarySettings");
						//	Get the value of summaryFormat
						summarySettings.summaryFormat

						//	Set
						//	Get current summary settings and set a new value to summaryFormat
						var summarySettings = $(".selector").igGridGroupBy("option", "summarySettings");
						summarySettings.summaryFormat = "#0.00";
						//	Set the new value to the widget
						$(".selector").igGridGroupBy("option", "summarySettings", summarySettings);
					});
				```
				*/
				summaryFormat: "#.00"
			},
			/* type="object" Configures individual column settings.
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name: "GroupBy",
							columnSettings: [
								{ columnKey: "Name", isGroupBy: true },
								{ columnKey: "BoxArt", allowGrouping: false }
							]
						}
					]
				});

				//Get
				var arrayOfColumnSettings = $(".selector").igGridGroupBy("option", "columnSettings");
			```
			*/
			columnSettings: [
				{
					/* type="bool" Enables/disables grouping a column from the UI. By default all columns can be grouped.
					```
						//Initialize
						$(".selector").igGrid({
							features: [
								{
									name: "GroupBy",
									columnSettings: [
										{ columnKey: "Name", allowGrouping: false }
									]
								}
							]
						});

						//Get
						var groupBySettings = $(".selector").igGridGroupBy("option", "columnSettings");
						var allowGroupingFirstColumn = groupBySettings[0].allowGrouping;
					```
					*/
					allowGrouping: true,
					/* type="bool" Specifies the initial column grouped state.
					```
						//Initialize
						$(".selector").igGrid({
							features: [
								{
									name: "GroupBy",
									columnSettings: [
										{ columnKey: "Name", isGroupBy: true }
									]
								}
							]
						});
					```
					*/
					isGroupBy: false,
					/* type="string|function" Reference/name of a function (string or function) used for custom comparison.
					```
						//Initialize
						$(".selector").igGrid({
							features: [
								{
									name: "GroupBy",
									columnSettings: [
										{
											columnKey: "ProductID",
											isGroupBy: true,
											compareFunc: function(val1, val2, recordsData) {
												return val1 > val2 ? 1 : val1 < val2 ? -1 : 0;
											}
										}
								]
								}
							]
						});
					```
					string type="string" the name of the function as a string located in the global window object.
					function type="function" function which will be used for custom comparison.
					The function accepts the following arguments:
					val1 - the first value to compare
					val2 - the second value to compare
					recordsData - an object having three properties: fieldName - the name of the sorted field; record1 - first record to compare; record2 - second record to compare
					The function returns the following numeric value:
					0 - indicating that values are equal
					1 - indicating that val1 > val2
					-1 - indicating that val1 < val2
					*/
					compareFunc: null,
					/* @Deprecated@ type="function" specifies a custom group by function, which accepts the column setting, the first and the second value to compare and returns bool. This option is deprecated - please use option [compareFunc](ui.iggridgroupby#options:columnSettings.compareFunc) instead.*/
					groupComparerFunction: null,
					/* type="string|function" Reference/name of a function (string or function) which will be used for formatting the cell values. The function should accept a value from the grouped column and return the new formatted value in the label of the row.
					```
						//Initialize
						$(".selector").igGrid({
							features: [
								{
									name: "GroupBy",
									columnSettings: [{
										columnKey: "Name",
										groupLabelFormatter: function(val) {return (val === 1)? "Yes" : "No";}
									}]
								}
							]
						});

						//Get
						var groupBySettings = $(".selector").igGridGroupBy("option", "columnSettings");
						var labelFormatterFirstColumn = groupBySettings[0].groupLabelFormatter;
					```
					string type="string" the name of the function as a string located in the global window object.
					function type="function" which will be used for formatting the cell values.
					*/
					groupLabelFormatter: null,
					/* type="asc|desc" Specifies the sort order - ascending or descending when the column is initially grouped ([isGroupBy](ui.iggridgroupby#options:columnSettings.isGroupBy) = true).
					```
						//Initialize
						$(".selector").igGrid({
							features: [
								{
									name: "GroupBy",
									columnSettings: [
										{ columnKey: "Name", isGroupBy: true, dir: "desc" }
									]
								}
							]
						});
					```
					*/
					dir: "asc",
					/* type="object" A list of aggregation functions to calculate on the column values for each group. When not specified the default aggregate function is "count".
					```
						//Initialize
						$(".selector").igGrid({
							features: [
								{
									name: "GroupBy",
									columnSettings: [
										//	The code in this example specifies that data must be grouped by
										//	the ListPrice column and the average, the minimum and the maximum
										//	must be calculated and displayed for each group.
										{
											columnKey: "ListPrice",
											isGroupBy: true,
					summaries: [
						{
													summaryFunction: "avg", text: " Average:"
												},
												{
													summaryFunction: "min", text: " Minimum:"
												},
												{
													summaryFunction: "max", text: " Maximum:"
												}
											]
										}
									]
								}
							]
						});
					```
							*/
					summaries: [
						{
							/* type="avg|min|max|sum|count|custom" the summary function key
							```
								//Initialize
								$(".selector").igGrid({
									features: [{
										name: "GroupBy",
										columnSettings: [{
											columnKey: "ListPrice",
											summaries: [{
												summaryFunction: "avg"
											}]
										}]
									}]
								});
							```
							avg type="string" average summary function
							min type="string" minimum summary function
							max type="string" maximum summary function
							sum type="string" sum summary function
							count type="string" count summary function
							custom type="string" custom summary summary function
							*/
							summaryFunction: "avg",
							/* type="string" Specifies the summary text that will be shown before the value
							```
								//Initialize
								$(".selector").igGrid({
									features: [{
										name: "GroupBy",
										columnSettings: [{
											columnKey: "ListPrice",
											summaries: [{
												summaryFunction: "Avg",
												text: "Average:"
											}]
										}]
									}]
								});
							```
							*/
							text: null,
							/* type="string|function" Specifies a custom summary function, which is called for each group, it should return the custom summary result.
							It takes as argument object with the following signature: {dataRecords: [], array: [], key: "", allGroupData: []} where,
							dataRecords - array of grouped (for the [data view](ig.datasource#methods:dataView)) data records,
							array - array of cell values for the specified column,
							key - key of the grouped column,
							allGroupData - array of data records for the group(for the whole data source - not only for the data view)
							```
								//Initialize
								$(".selector").igGrid({
									features: [
										{
											name: "GroupBy",
											columnSettings: [
												{
													columnKey: "Color",
													isGroupBy: true
												},
												{
													columnKey: "ListPrice",
													isGroupBy: true,
													summaries: [
														{
															//	Set average price summary value
															summaryFunction: "avg", text: " Average:"
														},
														{
															//	Set a custom function to calculate the difference between
															//	the minimum and the maximum values in the group
															summaryFunction: "custom",
															text: " Delta:",
															customSummary: function(data) {
																//	Initialize minmum and maximum values with the first element
																var valuesList = data.array, min = valuesList[0], max = valuesList[0];
																//	Iterate all values in the list and find minimum and maximum
																for(i = 1; i < valuesList.length; i++) {
																	if(valuesList[i] < min)	min = valuesList[i];
																	if(valuesList[i] > max)	max = valuesList[i];
																}
																//	Return difference between minimum and maximum
																return (max - min);
															}
														}
													]
												}
											]
										}
									]
								});
							```
							string type="string" the name of the function as a string located in the global window object.
							function type="function" which will be used for calculating the summary value.
							*/
							customSummary: null
						}
					],
					/* type="bool|array" Enables/disables default summaries per group data island or specifies summaries that are applied to specific column no matter the group.
					```
						//Initialize
						$(".selector").igGrid({
							features: [
								{
									name: "GroupBy",
									groupSummariesPosition: "top",
									groupSummaries:  
									[
										{
											summaryFunction: "Sum",
											label: "Sum = ",
											format: ".##"
										}
									],
									columnSettings: [
										{
											columnKey: "State",
											isGroupBy: true,
											groupSummaries: [
												{
													summaryFunction: "Count",
													label: "Custom label",
													summaryTemplate: "{label} : {value}"
												}
											]
										},

									]
								}
							]
						});
					```
					bool type="bool" Enables/disable summaries per group data island. If enabled the default summaries for the specific column will be applied.
					array type="array" Specifies certain summaries for a specific column.
					*/
					groupSummaries: [
						{
						    /* type="string|function" Specifies the summary name or function that will be applied. If the name is not found in $.ig.util.defaultSummaryMethods and if a function with the same name is defined inside the window, it will use it instead.
							```
								//Initialize
								$(".selector").igGrid({
									features: [
										{
											name: "GroupBy",
											columnSettings: [
												{
													columnKey: "Color",
													isGroupBy: true
												},
												{
													columnKey: "ListPrice",
													isGroupBy: true,
													groupSummaries: [
														{
															summaryFunction: "avg", label: "Average = "
														},
														{
															//	Set a custom function to calculate the difference between
															//	the minimum and the maximum values in the group
															//	The fullData contains the data for all records inside the group
															summaryFunction: function(data, dataType, fullData) {
																var valuesList = data.array, min = valuesList[0], max = valuesList[0];
																for(i = 1; i < valuesList.length; i++) {
																	if(valuesList[i] < min)	min = valuesList[i];
																	if(valuesList[i] > max)	max = valuesList[i];
																}
																return (max - min);
															},
															label: "Delta = "
														}
													]
												}
											]
										}
									]
								});
							```
							string type="string" the name of the summary that will be used. All summaries are defined in $.ig.util.defaultSummaryMethods. 
							function type="function" custom function that will be used as a summary.
							*/
							summaryFunction: null,
							/* type="string" Label for the summary result.
							```
								//Initialize
								$(".selector").igGrid({
									features: [{
										name: "GroupBy",
										columnSettings: [{
											columnKey: "ListPrice",
											groupSummaries: [{
												summaryFunction: "Avg",
												label: "Average = "
											}]
										}]
									}]
								});
							```
							*/
							label: "",
							/* type="string" Template specifying how the label and the result from the summary should be displayed.
							```
								//Initialize
								$(".selector").igGrid({
									features: [{
										name: "GroupBy",
										columnSettings: [{
											columnKey: "ListPrice",
											groupSummaries: [{
												summaryFunction: "Count",
												label: " in stock",
												summaryTemplate: "{result}{label}"
											}]
										}]
									}]
								});
							```
							*/
							summaryTemplate: "{label}{result}",
						    /* type="string" Applies format for the summary value.
                                This format option is null by default and is not taken into account, but if column format is specified, it will take that into consideration.
                                If neither this option and a column format are specified, depending on the [autoFormat](ui.iggrid#options:autoFormat) option, it will decide if it should take the regional settings.
							```
								//Initialize
								$(".selector").igGrid({
									features: [{
										name: "GroupBy",
										columnSettings: [{
											columnKey: "ListPrice",
											groupSummaries: [{
												summaryFunction: "Sum",
												format: "currency"
											}]
										}]
									}]
								});
							```
							*/
							format: null
						}
					]
				}
			],
			/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release.
			Specifies the expand indicator tooltip for grouped rows. Use option [locale.expandTooltip](ui.iggridgroupby#options:locale.expandTooltip).*/
			expandTooltip: undefined,
			/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release.
			Specifies the collapse indicator tooltip for grouped rows. Use option [locale.collapseTooltip](ui.iggridgroupby#options:locale.collapseTooltip).*/
			collapseTooltip: undefined,
			/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release.
			Specifies the tooltip for the remove button. Use option [locale.removeButtonTooltip](ui.iggridgroupby#options:locale.removeButtonTooltip).*/
			removeButtonTooltip: undefined,
			/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release.
			Specifies the text of GroupBy button in the GroupBy Dialog. Use option [locale.modalDialogGroupByButtonText](ui.iggridgroupby#options:locale.modalDialogGroupByButtonText).
			*/
			modalDialogGroupByButtonText: undefined,
			/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release.
			Specifies caption for each descending sorted column in GroupBy Dialog. Use option [locale.modalDialogCaptionButtonDesc](ui.iggridgroupby#options:locale.modalDialogCaptionButtonDesc).
			*/
			modalDialogCaptionButtonDesc: undefined,
			/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release.
			Specifies caption for each ascending sorted column in GroupBy Dialog. Use option [locale.modalDialogCaptionButtonAsc](ui.iggridgroupby#options:locale.modalDialogCaptionButtonAsc). */
			modalDialogCaptionButtonAsc:undefined,
			/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release.
			Specifies caption button ungroup in GroupBy Dialog. Use option [locale.modalDialogCaptionButtonUngroup](ui.iggridgroupby#options:locale.modalDialogCaptionButtonUngroup).*/
			modalDialogCaptionButtonUngroup: undefined,
			/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release.
			Specifies caption text for the GroupBy Dialog. Use option [locale.modalDialogCaptionText](ui.iggridgroupby#options:locale.modalDialogCaptionText).*/
			modalDialogCaptionText: undefined,
			/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release.
			Specifies label for layouts dropdown in the GroupBy Dialog.  Use option [locale.modalDialogDropDownLabel](ui.iggridgroupby#options:locale.modalDialogDropDownLabel).*/
			modalDialogDropDownLabel: undefined,
			/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release.
			Specifies caption of layouts dropdown button in the GroupBy Dialog. Use option [locale.modalDialogRootLevelHierarchicalGrid](ui.iggridgroupby#options:locale.modalDialogRootLevelHierarchicalGrid).*/
			modalDialogRootLevelHierarchicalGrid: undefined,
			/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. 
			Specifies caption of layouts dropdown button in the GroupBy Dialog. Use option [locale.modalDialogDropDownButtonCaption](ui.iggridgroupby#options:locale.modalDialogDropDownButtonCaption).*/
			modalDialogDropDownButtonCaption: undefined,
			/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. 
			Specifies label for "Clear all" button in the GroupBy Dialog. Use option [locale.modalDialogClearAllButtonLabel](ui.iggridgroupby#options:locale.modalDialogClearAllButtonLabel).*/
			modalDialogClearAllButtonLabel: undefined,
			/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. 
			Specifies caption for the hyperlink which opens the GroupBy Dialog. Use option [locale.emptyGroupByAreaContentSelectColumnsCaption](ui.iggridgroupby#options:locale.emptyGroupByAreaContentSelectColumnsCaption).*/
			emptyGroupByAreaContentSelectColumnsCaption: undefined,
			/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release.
			Specifies text of button which cancel changes in the GroupBy Dialog. Use option [locale.modalDialogButtonApplyText](ui.iggridgroupby#options:locale.modalDialogButtonApplyText).*/
			modalDialogButtonApplyText: undefined,
			/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release.
			Specifies text of button which cancel changes in the GroupBy Dialog. Use option [locale.modalDialogButtonCancelText](ui.iggridgroupby#options:locale.modalDialogButtonCancelText).*/
			modalDialogButtonCancelText: undefined,
			locale: {
				/* type="string" Specifies the group by area text.
				```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						locale: {
							emptyGroupByAreaContent: "Group By"
						}
					}]
				});

				//	Get
				var text = $(".selector").igGridGroupBy("option", "locale").emptyGroupByAreaContent;

				//	Set
				$(".selector").igGridGroupBy("option", "locale", { emptyGroupByAreaContent: "Group By" });
				```
				*/
				emptyGroupByAreaContent: undefined,
				/* type="string" Specifies the text for the hyperlink which opens the GroupBy Dialog.
				```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						locale: {
							emptyGroupByAreaContentSelectColumns: "Select Columns to Group By"
						}
					}]
				});

				//	Get
				var text = $(".selector").igGridGroupBy("option", "locale").emptyGroupByAreaContentSelectColumns;

				//	Set
				$(".selector").igGridGroupBy("option", "locale", { emptyGroupByAreaContentSelectColumns: "Select Columns to Group By" });
				```
				*/
				emptyGroupByAreaContentSelectColumns: undefined,
				/* type="string" Specifies the caption for the hyperlink which opens the GroupBy Dialog.
				```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						locale: {
							emptyGroupByAreaContentSelectColumnsCaption: "Select Columns to Group By"
						}
					}]
				});

				//	Get
				var text = $(".selector").igGridGroupBy("option", "locale").emptyGroupByAreaContentSelectColumnsCaption;

				//	Set
				$(".selector").igGridGroupBy("option", "locale", { emptyGroupByAreaContentSelectColumnsCaption: "Select Columns to Group By" });
				```
				*/
				emptyGroupByAreaContentSelectColumnsCaption: undefined,
				/* type="string" Specifies the expand groups button tooltip.
				```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						locale: {
							expandTooltip: "Expand"
						}
					}]
				});

				//	Get
				var text = $(".selector").igGridGroupBy("option", "locale").expandTooltip;

				//	Set
				$(".selector").igGridGroupBy("option", "locale", { expandTooltip: "Expand" });
				```
				*/
				expandTooltip: undefined,
				/* type="string" Specifies the collapse groups button tooltip.
				```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						locale: {
							collapseTooltip: "Collapse"
						}
					}]
				});

				//	Get
				var text = $(".selector").igGridGroupBy("option", "locale").collapseTooltip;

				//	Set
				$(".selector").igGridGroupBy("option", "locale", { collapseTooltip: "Collapse" });
				```
				*/
				collapseTooltip: undefined,
				/* type="string" Specifies the remove group button tooltip.
				```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						locale: {
							removeButtonTooltip: "Remove"
						}
					}]
				});

				//	Get
				var text = $(".selector").igGridGroupBy("option", "locale").removeButtonTooltip;

				//	Set
				$(".selector").igGridGroupBy("option", "locale", { removeButtonTooltip: "Remove" });
				```
				*/
				removeButtonTooltip: undefined,
				/* type="string" Specifies caption for each descending sorted column in GroupBy Dialog.
				```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						locale: {
							modalDialogCaptionButtonDesc: "Descending"
						}
					}]
				});

				//	Get
				var text = $(".selector").igGridGroupBy("option", "locale").modalDialogCaptionButtonDesc;

				//	Set
				$(".selector").igGridGroupBy("option", "locale", { modalDialogCaptionButtonDesc: "Descending" });
				```
				*/
				modalDialogCaptionButtonDesc: undefined,
				/* type="string" Specifies caption for each descending sorted column in GroupBy Dialog.
				```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						locale: {
							modalDialogCaptionButtonAsc: "Ascending"
						}
					}]
				});

				//	Get
				var text = $(".selector").igGridGroupBy("option", "locale").modalDialogCaptionButtonAsc;

				//	Set
				$(".selector").igGridGroupBy("option", "locale", { modalDialogCaptionButtonAsc: "Ascending" });
				```
				*/
				modalDialogCaptionButtonAsc: undefined,
				/* type="string" Specifies caption for ungroup button in GroupBy Dialog.
				```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						locale: {
							modalDialogCaptionButtonUngroup: "Ascending"
						}
					}]
				});

				//	Get
				var text = $(".selector").igGridGroupBy("option", "locale").modalDialogCaptionButtonUngroup;

				//	Set
				$(".selector").igGridGroupBy("option", "locale", { modalDialogCaptionButtonUngroup: "Ascending" });
				```
				*/
				modalDialogCaptionButtonUngroup: undefined,
				/* type="string" Specifies text for group button in GroupBy Dialog.
				```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						locale: {
							modalDialogGroupByButtonText: "Ascending"
						}
					}]
				});

				//	Get
				var text = $(".selector").igGridGroupBy("option", "locale").modalDialogGroupByButtonText;

				//	Set
				$(".selector").igGridGroupBy("option", "locale", { modalDialogGroupByButtonText: "Ascending" });
				```
				*/
				modalDialogGroupByButtonText: undefined,
				/* type="string" Specifies caption text for the GroupBy Dialog.
				```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						locale: {
							modalDialogCaptionText: "Dialog Caption"
						}
					}]
				});

				//	Get
				var text = $(".selector").igGridGroupBy("option", "locale").modalDialogCaptionText;

				//	Set
				$(".selector").igGridGroupBy("option", "locale", { modalDialogCaptionText: "Dialog Caption" });
				```
				*/
				modalDialogCaptionText: undefined,
				/* type="string" Specifies label for layouts dropdown in the GroupBy Dialog.
				```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						locale: {
							modalDialogDropDownLabel: "Layouts"
						}
					}]
				});

				//	Get
				var text = $(".selector").igGridGroupBy("option", "locale").modalDialogDropDownLabel;

				//	Set
				$(".selector").igGridGroupBy("option", "locale", { modalDialogDropDownLabel: "Layouts" });
				```
				*/
				modalDialogDropDownLabel: undefined,
				/* type="string" Specifies label for "Clear all" button in the GroupBy Dialog.
				```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						locale: {
							modalDialogClearAllButtonLabel: "Clear All"
						}
					}]
				});

				//	Get
				var text = $(".selector").igGridGroupBy("option", "locale").modalDialogClearAllButtonLabel;

				//	Set
				$(".selector").igGridGroupBy("option", "locale", { modalDialogClearAllButtonLabel: "Clear All" });
				```
				*/
				modalDialogClearAllButtonLabel: undefined,
				/* type="string" Specifies name of the root layout which is shown for the layouts in the modal dialog tree.
				```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						locale: {
							modalDialogRootLevelHierarchicalGrid: "Clear All"
						}
					}]
				});

				//	Get
				var text = $(".selector").igGridGroupBy("option", "locale").modalDialogRootLevelHierarchicalGrid;

				//	Set
				$(".selector").igGridGroupBy("option", "locale", { modalDialogRootLevelHierarchicalGrid: "Clear All" });
				```
				*/
				modalDialogRootLevelHierarchicalGrid: undefined,
				/* type="string" Specifies caption of layouts dropdown button in the GroupBy Dialog.
				```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						locale: {
							modalDialogDropDownButtonCaption: "Clear All"
						}
					}]
				});

				//	Get
				var text = $(".selector").igGridGroupBy("option", "locale").modalDialogDropDownButtonCaption;

				//	Set
				$(".selector").igGridGroupBy("option", "locale", { modalDialogDropDownButtonCaption: "Clear All" });
				```
				*/
				modalDialogDropDownButtonCaption: undefined,
				/* type="string" Specifies text of button which apply changes in modal dialog.
				```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						locale: {
							modalDialogButtonApplyText: "Apply"
						}
					}]
				});

				//	Get
				var text = $(".selector").igGridGroupBy("option", "locale").modalDialogButtonApplyText;

				//	Set
				$(".selector").igGridGroupBy("option", "locale", { modalDialogButtonApplyText: "Apply" });
				```
				*/
				modalDialogButtonApplyText: undefined,
				/* type="string" Specifies text of button which cancel changes in modal dialog.
				```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						locale: {
							modalDialogButtonCancelText: "Cancel"
						}
					}]
				});

				//	Get
				var text = $(".selector").igGridGroupBy("option", "locale").modalDialogButtonCancelText;

				//	Set
				$(".selector").igGridGroupBy("option", "locale", { modalDialogButtonCancelText: "Cancel" });
				```
				*/
				modalDialogButtonCancelText: undefined,
				/* type="string" Specifies the summary row title.
				```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						locale: {
							summaryRowTitle: "Grouping summary row"
						}
					}]
				});

				//	Get
				var text = $(".selector").igGridGroupBy("option", "locale").summaryRowTitle;

				//	Set
				$(".selector").igGridGroupBy("option", "locale", { summaryRowTitle: "Grouping summary row" });
				```
				*/
				summaryRowTitle: undefined,
				/* type="string" Specifies the summary icon title.
				```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						locale: {
							summaryIconTitle: "Summary for {0}: {1}"
						}
					}]
				});

				//	Get
				var text = $(".selector").igGridGroupBy("option", "locale").summaryIconTitle;

				//	Set
				$(".selector").igGridGroupBy("option", "locale", { summaryIconTitle: "Summary for {0}: {1}" });
				```
				*/
				summaryIconTitle: undefined
			},
			/* type="bool" Enables/disables immediate column grouping/ungrouping. When false operation is delayed until after "Apply" button is clicked by the user.
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name: "GroupBy",
							modalDialogGroupByOnClick: true
						}
					]
				});

				//	Get
				var onClick = $(".selector").igGridGroupBy("option", "modalDialogGroupByOnClick");

				//	Set
				$(".selector").igGridGroupBy("option", "modalDialogGroupByOnClick", true);
			```
			*/
			modalDialogGroupByOnClick: false,
			/* type="number" Specifies width of layouts dropdown in the GroupBy Dialog
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name: "GroupBy",
							modalDialogDropDownWidth: 300
						}
					]
				});

				//	Get
				var width = $(".selector").igGridGroupBy("option", "modalDialogDropDownWidth");

				//	Set
				$(".selector").igGridGroupBy("option", "modalDialogDropDownWidth", 300);
			```
			*/
			modalDialogDropDownWidth: 200,
			/* type="number" Specifies width of layouts dropdown in the GroupBy Dialog
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name: "GroupBy",
							modalDialogDropDownAreaWidth: 300
						}
					]
				});

				//	Get
				var width = $(".selector").igGridGroupBy("option", "modalDialogDropDownAreaWidth");

				//	Set
				$(".selector").igGridGroupBy("option", "modalDialogDropDownAreaWidth", 300);
			```
			*/
			modalDialogDropDownAreaWidth: null,
			/* type="number" Specifies time in milliseconds for animation duration to show/hide modal dialog
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name: "GroupBy",
							modalDialogAnimationDuration: 300
						}
					]
				});

				//	Get
				var duration = $(".selector").igGridGroupBy("option", "modalDialogAnimationDuration");

				//	Set
				$(".selector").igGridGroupBy("option", "modalDialogAnimationDuration", 200);
			```
			*/
			modalDialogAnimationDuration: 200,
			/* type="string|number" Specifies width of the GroupBy Dialog
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name: "GroupBy",
							modalDialogWidth: 300
						}
					]
				});

				//	Get
				var width = $(".selector").igGridGroupBy("option", "modalDialogWidth");

				//	Set
				$(".selector").igGridGroupBy("option", "modalDialogWidth", 300);
			```
				string type="string" The dialog width can be set in pixels (px) or percentage (%). Example values: "800px", "800" (defaults to pixels), "100%".
				number type="number" The dialog width can be set in pixels as a number. Example values: 800, 700.
			*/
			modalDialogWidth: 400,
			/* type="string|number" Specifies height of the GroupBy Dialog
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name: "GroupBy",
							modalDialogHeight: 500
						}
					]
				});

				//	Get
				var height = $(".selector").igGridGroupBy("option", "modalDialogHeight");

				//	Set
				$(".selector").igGridGroupBy("option", "modalDialogHeight", 500);
			```
				string type="string" The dialog height can be set in pixels (px) or percentage (%). Example values: "800px", "800" (defaults to pixels), "100%".
				number type="number" The dialog height can be set in pixels as a number. Example values: 800, 700.
			*/
			modalDialogHeight: "",
			/* type="bool" Format grouped column using the formatter set in [igGrid.columns.formatter](ui.iggrid#options:columns.formatter) or [igGrid.columns.format](ui.iggrid#options:columns.format).
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name: "GroupBy",
							useGridColumnFormatter: false
						}
					]
				});

				//	Get
				var useGridColumnFormatter = $(".selector").igGridGroupBy("option", "useGridColumnFormatter");

				//	Set
				$(".selector").igGridGroupBy("option", "useGridColumnFormatter", false);
			```
			*/
			useGridColumnFormatter: true,
			/* type="bool" Enables / disables GroupBy persistence between states. Checkout the [GroupBy Persistence](http://www.igniteui.com/help/iggrid-groupby-overview#groupBy-persistence) topic for details.
			```
				//Initialize
				$(".selector").igGrid({
					features : [
						{
							name : "GroupBy",
							persist : false
						}
					]
				});

				//Get
				var persist = $(".selector").igGridGroupBy("option", "persist");

				//Set
				$(".selector").igGridGroupBy("option", "persist", false);
			```
			*/
			persist: true,
			/* type="owner|window" Controls containment behavior for the GroupBy Dialog.
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name : "GroupBy",
							groupByDialogContainment : "window"
						}
					]
				});

				//Get
				var groupByDialogContainment = $(".selector").igGridGroupBy("option", "groupByDialogContainment");
			```
				owner type="string" The GroupBy Dialog will be draggable only in the grid area
				window type="string" The GroupBy Dialog will be draggable in the whole window area
			*/
			groupByDialogContainment: "owner",
			/* type="string" Name of the dialog widget to be used. It should inherit from $.ui.igGridModalDialog. Checkout the [Extending igGrid Modal Dialog](http://www.igniteui.com/help/extending-iggrid-modal-dialog) topic for details.
			```
				//create dialog widget that inherits from $.ui.igGridModalDialog
				$.widget("ui.CustomDialog", $.ui.igGridModalDialog, {});
				//Initialize
				$(".selector").igGrid({
					features : [
						{
							name : "GroupBy",
						dialogWidget: "CustomDialog"
						}
					]
				});

				//Get
				var dialogWidget = $(".selector").igGridGroupBy("option", "dialogWidget");
			```
			*/
			dialogWidget: "igGridModalDialog",
			/* type="bool" Enables/disables feature inheritance for the child layouts. NOTE: It only applies for igHierarchicalGrid. */
			inherit: false,
			/* type="true|false|array"  Specifies default summaries that will appear when grouping by a column on the bottom of each group as a row.
				This option has a lower priority than the groupSummaries defined under columnSettings for each column.
				All default summaries are defined under $.ig.util.defaultSummaryMethods 
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name : "GroupBy",
							groupSummaries : true
						}
					]
				});
			```
			true type="bool" The default summary methods for each column will be applied, unless specifically set under columnSettings for a column.
			false type="bool" Default value. No summaries are applied to any of the columns, unless specifically set under columnSettings for a column.
			Array type="array" A subset of the default summaries that will be applied to each possible column, depending on the settings defined under $.ig.util.defaultSummaryMethods for type of column.
			*/
			groupSummaries: [
				{
					/* type="string|function" Specifies the summary name that will be applied to the appropriate column.
					```
						//Initialize
						$(".selector").igGrid({
							features: [{
								name: "GroupBy",
								groupSummaries: [
									{
										summaryFunction: "Sum",	label: "Sum = "
									},
									{
										summaryFunction: "Count", label: "Count = "
									}
								]
							}]
						});
					```
					count type="string" Calculate the number of records in the group. Corresponding function: $.ig.util.summaries.count
					min type="string"  Calculate the minimum value for column in the group. Corresponding function: $.ig.util.summaries.min
					max type="string" Calculate the minimum value for column in the group. Corresponding function: $.ig.util.summaries.max
					sum type="string" Calculate the sum of the elements for column in the group. Corresponding function: $.ig.util.summaries.sum
					avg type="string" Calculate the avarage value for column in the group. Corresponding function: $.ig.util.summaries.avg
					function type="function" Custom summary function that will be appliled to all columns.
					*/
					summaryFunction: "",
					/* type="string" Label for the summary result.
					```
						//Initialize
						$(".selector").igGrid({
							features: [{
								name: "GroupBy",
								groupSummaries: [{
									summaryFunction: "Avg",
									label: "Average = "
								}]
							}]
						});
					```
					*/
					label: "",
					/* type="string" Template specifying how the label and the result from the summary should be displayed.
					```
						//Initialize
						$(".selector").igGrid({
							features: [{
								name: "GroupBy",
								groupSummaries: [{
									summaryFunction: "Count",
									label: " in stock",
									summaryTemplate: "{result}{label}"
								}]
							}]
						});
					```
					*/
					summaryTemplate: "{label}{value}",
				    /* type="string" Applies format for the summary value.
                        This format option is null by default and is not taken into account, but if column format is specified, it will take that into consideration.
                        If neither this option and a column format are specified, depending on the [autoFormat](ui.iggrid#options:autoFormat) option, it will decide if it should take the regional settings.
					```
						//Initialize
						$(".selector").igGrid({
							features: [{
								name: "GroupBy",
								groupSummaries: [{
									summaryFunction: "Sum",
									format: "currency"
								}]
							}]
						});
					```
					*/
					format: null
				}
			],
			/* type="top|bottom|both" Specifies the groupSummaries postion inside each group.
			```
				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						groupSummariesPosition: "top"
					}]
				});
			```
			top type="string" One summary row will be displayed at the top for each group
			bottom type="string"  One summary row will be displayed at the bottom for each group
			both type="string" Two summary rows will be be display for each group. One on the top and one on the bottom.
			*/
			groupSummariesPosition: "bottom"
		},
		events: {
			/* cancel="true" Event which is fired when the grouped columns collection is about to change. This event is fired even when button OK is clicked from the modal dialog(after event modalDialogButtonApplyClick is fired)
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets access the GroupBy widget object.
			eventArgument="ui.owner.grid" argType="object" Gets access the grid widget option.
			eventArgument="ui.groupedColumns" argType="array" Gets a reference to the current groupedColumns.
			eventArgument="ui.newGroupedColumns" argType="object" Gets the object of the new grouped columns that should be applied.(it is set ONLY if called from modal dialog)
			eventArgument="ui.key" argType="string" Gets a reference to the current column's key that's being grouped(not set if called from modal dialog).
			eventArgument="ui.layout" argType="object" Gets a reference to the current layout object, if any(not set if called from modal dialog).
			eventArgument="ui.grid" argType="object" Gets a reference to the current child grid element, in case it's an hierarchical grid(not set if called from modal dialog).
			eventArgument="ui.triggeredBy" argType="string" Gets which user interaction triggers the event - possible options are dragAndDrop|modalDialog|sortStateChanged|removeButton|regroup.
			```
				//Bind after initialization
				$(document).on("iggridgroupbygroupedcolumnschanging", ".selector", function (evt, ui) {
					//return browser event
					evt.originalEvent;

					//	Get a reference to the igGridGroupBy widget that fired the event
					ui.owner;

					//	Get a reference to the igGrid widget to which the igGridGroupBy is bound
					ui.owner.grid;

					//	Get a reference to the list of currently grouped columns
					ui.groupedColumns;

					//	Get a reference to the current grouped column"s key
					ui.key;

					//	Get a reference to the current layout object, if any
					ui.layout;

					//	Get a reference to the current child grid element, in case it"s a hierarchical grid
					ui.grid;
				});

				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						groupedColumnsChanging: function (evt, ui) { ... }
					}]
				});
			```
			*/
			groupedColumnsChanging: "groupedColumnsChanging",
			/* event which is fired when the groupedColumns collection has changed. This event is fired also when group/ungroup from GroupBy modal dialog but key, layout and grid are not set
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets access the GroupBy widget object.
			eventArgument="ui.owner.grid" argType="object" Gets access the grid widget option.
			eventArgument="ui.groupedColumns" argType="array" Gets a reference to the current groupedColumns.
			eventArgument="ui.key" argType="string" Gets a reference to the current column's key that's being grouped(not set if called from modal dialog).
			eventArgument="ui.layout" argType="object" Gets a reference to the current layout object, if any(not set if called from modal dialog).
			eventArgument="ui.grid" argType="object" Gets a reference to the current child grid element, in case it's an hierarchical grid(not set if called from modal dialog).
			eventArgument="ui.triggeredBy" argType="string" Gets which user interaction triggers the event - possible options are dragAndDrop|modalDialog|sortStateChanged|removeButton|regroup.
			```
				//Bind after initialization
				$(document).on("iggridgroupbygroupedcolumnschanged", ".selector", function (evt, ui) {
					//return browser event
					evt.originalEvent;

					//	Get a reference to the igGridGroupBy widget that fired the event
					ui.owner;

					//	Get a reference to the igGrid widget to which the igGridGroupBy is bound
					ui.owner.grid;

					//	Get a reference to the list of currently grouped columns
					ui.groupedColumns;

					//	Get a reference to the current grouped column"s key
					ui.key;

					//	Get a reference to the current layout object, if any
					ui.layout;

					//	Get a reference to the current child grid element, in case it"s a hierarchical grid
					ui.grid;
				});

				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						groupedColumnsChanged: function (evt, ui) { ... }
					}]
				});
			```
			*/
			groupedColumnsChanged: "groupedColumnsChanged",
			/* cancel="false" Event fired every time the GroupBy Dialog changes its position.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets access the GroupBy widget object.
			eventArgument="ui.owner.grid" argType="object" Gets access the grid widget option.
			eventArgument="ui.modalDialogElement" argType="$" Gets a reference to the modal dialog element. This is a jQuery object.
			eventArgument="ui.originalPosition" argType="object" Gets the original position of the GroupBy Dialog div as { top, left } object, relative to the page.
			eventArgument="ui.position" argType="object" Gets the current position of the GroupBy Dialog div as { top, left } object, relative to the page.
			```
				//Bind after initialization
				$(document).on("iggridgroupbymodaldialogmoving", ".selector", function (evt, ui) {
					//return browser event
					evt.originalEvent;

					//	Get a reference to the igGridGroupBy widget that fired the event.
					ui.owner;

					//	Get a reference to the igGrid widget to which the igGridGroupBy is bound.
					ui.owner.grid;

					//	Get a reference to the modal dialog element. This is a jQuery object.
					ui.modalDialogElement;

					//	Get the original position of the GroupBy Dialog div as { top, left } object, relative to the page.
					ui.originalPosition;

					//	Get the current position of the GroupBy Dialog div as { top, left } object, relative to the page.
					ui.position;
				});

				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						modalDialogMoving: function (evt, ui) { ... }
					}]
				});
			```
			*/
			modalDialogMoving: "modalDialogMoving",
			/* cancel="true" event fired before the modal dialog is closed.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets access the GroupBy widget object.
			eventArgument="ui.owner.grid" argType="object" Gets access the grid widget option.
			eventArgument="ui.modalDialogElement" argType="$" Gets a reference to the modal dialog element. This is a jQuery object.
			```
				//Bind after initialization
				$(document).on("iggridgroupbymodaldialogclosing", ".selector", function (evt, ui) {
					//return browser event
					evt.originalEvent;

					//	Get a reference to the igGridGroupBy widget that fired the event.
					ui.owner;

					//	Get a reference to the igGrid widget to which the igGridGroupBy is bound.
					ui.owner.grid;

					//	Get a reference to the modal dialog element. This is a jQuery object.
					ui.modalDialogElement;
				});

				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						modalDialogClosing: function (evt, ui) { ... }
					}]
				});
			```
			*/
			modalDialogClosing: "modalDialogClosing",
			/* event fired after the modal dialog has been closed.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets access the GroupBy widget object.
			eventArgument="ui.owner.grid" argType="object" Gets access the grid widget option.
			eventArgument="ui.modalDialogElement" argType="$" Gets a reference to the modal dialog element. This is a jQuery object.
			```
				//Bind after initialization
				$(document).on("iggridgroupbymodaldialogclosed", ".selector", function (evt, ui) {
					//return browser event
					evt.originalEvent;

					//	Get a reference to the igGridGroupBy widget that fired the event.
					ui.owner;

					//	Get a reference to the igGrid widget to which the igGridGroupBy is bound.
					ui.owner.grid;

					//	Get a reference to the modal dialog element. This is a jQuery object.
					ui.modalDialogElement;
				});

				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						modalDialogClosed: function (evt, ui) { ... }
					}]
				});
			```
			*/
			modalDialogClosed: "modalDialogClosed",
			/* cancel="true" event fired before the modal dialog is opened.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets access the GroupBy widget object.
			eventArgument="ui.owner.grid" argType="object" Gets access the grid widget option.
			eventArgument="ui.modalDialogElement" argType="$" Gets a reference to the modal dialog element. This is a jQuery object.
			```
				//Bind after initialization
				$(document).on("iggridgroupbymodaldialogopening", ".selector", function (evt, ui) {
					//return browser event
					evt.originalEvent;

					//	Get a reference to the igGridGroupBy widget that fired the event.
					ui.owner;

					//	Get a reference to the igGrid widget to which the igGridGroupBy is bound.
					ui.owner.grid;

					//	Get a reference to the modal dialog element. This is a jQuery object.
					ui.modalDialogElement;
				});

				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						modalDialogOpening: function (evt, ui) { ... }
					}]
				});
			```
			*/
			modalDialogOpening: "modalDialogOpening",
			/* event fired after the modal dialog is already opened.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets access the GroupBy widget object.
			eventArgument="ui.owner.grid" argType="object" Gets access the grid widget option.
			eventArgument="ui.modalDialogElement" argType="$"Gets a reference to the modal dialog element. This is a jQuery object.
			```
				//Bind after initialization
				$(document).on("iggridgroupbymodaldialogopened", ".selector", function (evt, ui) {
					//return browser event
					evt.originalEvent;

					//	Get a reference to the igGridGroupBy widget that fired the event.
					ui.owner;

					//	Get a reference to the igGrid widget to which the igGridGroupBy is bound.
					ui.owner.grid;

					//	Get a reference to the modal dialog element. This is a jQuery object.
					ui.modalDialogElement;
				});

				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						modalDialogOpened: function (evt, ui) { ... }
					}]
				});
			```
			*/
			modalDialogOpened: "modalDialogOpened",
			/* cancel="true" event fired before the contents of the modal dialog are rendered.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets access the GroupBy widget object.
			eventArgument="ui.owner.grid" argType="object" Gets access the grid widget option.
			eventArgument="ui.modalDialogElement" argType="$" Gets a reference to the modal dialog element. This is a jQuery object.
			```
				//Bind after initialization
				$(document).on("iggridgroupbymodaldialogcontentsrendering", ".selector", function (evt, ui) {
					//return browser event
					evt.originalEvent;

					//	Get a reference to the igGridGroupBy widget that fired the event.
					ui.owner;

					//	Get a reference to the igGrid widget to which the igGridGroupBy is bound.
					ui.owner.grid;

					//	Get a reference to the modal dialog element. This is a jQuery object.
					ui.modalDialogElement;
				});

				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						modalDialogContentsRendering: function (evt, ui) { ... }
					}]
				});
			```
			*/
			modalDialogContentsRendering: "modalDialogContentsRendering",
			/* event fired after the contents of the modal dialog are rendered.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets access the GroupBy widget object.
			eventArgument="ui.owner.grid" argType="object" Gets access the grid widget option.
			eventArgument="ui.modalDialogElement" argType="$" Gets a reference to the modal dialog element. This is a jQuery object.
			```
				//Bind after initialization
				$(document).on("iggridgroupbymodaldialogcontentsrendered", ".selector", function (evt, ui) {
					//return browser event
					evt.originalEvent;

					//	Get a reference to the igGridGroupBy widget that fired the event.
					ui.owner;

					//	Get a reference to the igGrid widget to which the igGridGroupBy is bound.
					ui.owner.grid;

					//	Get a reference to the modal dialog element. This is a jQuery object.
					ui.modalDialogElement;
				});

				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						modalDialogContentsRendered: function (evt, ui) { ... }
					}]
				});
			```
			*/
			modalDialogContentsRendered: "modalDialogContentsRendered",
			/* cancel="true" event fired when the button is Apply is clicked.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets access the GroupBy widget object.
			eventArgument="ui.owner.grid" argType="object" Gets access the grid widget option.
			eventArgument="ui.modalDialogElement" argType="$" Gets a reference to the modal dialog element. This is a jQuery object.
			eventArgument="ui.groupedColumns" argType="array" Gets the array of grouped columns.
			eventArgument="ui.groupedColumnLayouts" argType="array" Gets the array of column layouts.
			eventArgument="ui.sortingExpr" argType="array" Gets the array of sorted columns.
			```
				//Bind after initialization
				$(document).on("iggridgroupbymodaldialogbuttonapplyclick", ".selector", function (evt, ui) {
					//return browser event
					evt.originalEvent;

					//	Get a reference to the igGridGroupBy widget that fired the event.
					ui.owner;

					//	Get a reference to the igGrid widget to which the igGridGroupBy is bound.
					ui.owner.grid;

					//	Get a reference to the modal dialog element. This is a jQuery object.
					ui.modalDialogElement;

					//	Get a reference to the list of currently grouped columns.
					ui.groupedColumns;

					//	Get a reference to the list of currently grouped layouts.
					ui.groupedColumnLayouts;

					//	Get a reference to the array of currently sorted columns.
					ui.sortingExpr;
				});

				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						modalDialogButtonApplyClick: function (evt, ui) { ... }
					}]
				});
			```
			*/
			modalDialogButtonApplyClick: "modalDialogButtonApplyClick",
			/* cancel="true" event fired when reset button is clicked.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets access the GroupBy widget object.
			eventArgument="ui.owner.grid" argType="object" Gets access the grid widget option.
			eventArgument="ui.modalDialogElement" argType="$" Gets a reference to the modal dialog element. This is a jQuery object.
			```
				//Bind after initialization
				$(document).on("iggridgroupbymodaldialogbuttonresetclick", ".selector", function (evt, ui) {
					//return browser event
					evt.originalEvent;

					//	Get a reference to the igGridGroupBy widget that fired the event.
					ui.owner;

					//	Get a reference to the igGrid widget to which the igGridGroupBy is bound.
					ui.owner.grid;

					//	Get a reference to the modal dialog element. This is a jQuery object.
					ui.modalDialogElement;
				});

				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						modalDialogButtonResetClick: function (evt, ui) { ... }
					}]
				});
			```
			*/
			modalDialogButtonResetClick: "modalDialogButtonResetClick",
			/* cancel="true" event fired when column in modal dialog is clicked to be grouped.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets access the GroupBy widget object.
			eventArgument="ui.owner.grid" argType="object" Gets access the grid widget option.
			eventArgument="ui.key" argType="string" The key of the column to be grouped.
			eventArgument="ui.layout" argType="object" Gets a reference to the current layout object, if any.
			```
				//Bind after initialization
				$(document).on("iggridgroupbymodaldialoggroupingcolumn", ".selector", function (evt, ui) {
					//return browser event
					evt.originalEvent;

					//	Get a reference to the igGridGroupBy widget that fired the event.
					ui.owner;

					//	Get a reference to the igGrid widget to which the igGridGroupBy is bound.
					ui.owner.grid;

					//	Get the key of the column to be grouped.
					ui.key;

					//	Get a reference to the current layout object, if any.
					ui.layout;
				});

				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						modalDialogGroupingColumn: function (evt, ui) { ... }
					}]
				});
			```
			*/
			modalDialogGroupingColumn: "modalDialogGroupingColumn",
			/* event fired when column in modal dialog is clicked to be grouped.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets access the GroupBy widget object.
			eventArgument="ui.owner.grid" argType="object" Gets access the grid widget option.
			eventArgument="ui.key" argType="string" The key of the column to be grouped.
			eventArgument="ui.groupedColumns" argType="array" Gets a reference to the current groupedColumns.
			eventArgument="ui.layout" argType="object" Gets a reference to the current layout object, if any.
			```
				//Bind after initialization
				$(document).on("iggridgroupbymodaldialoggroupcolumn", ".selector", function (evt, ui) {
					//return browser event
					evt.originalEvent;

					//	Get a reference to the igGridGroupBy widget that fired the event.
					ui.owner;

					//	Get a reference to the igGrid widget to which the igGridGroupBy is bound.
					ui.owner.grid;

					//	Get the key of the column to be grouped.
					ui.key;

					//	Get a reference to the list of currently grouped columns.
					ui.groupedColumns;

					//	Get a reference to the current layout object, if any.
					ui.layout;
				});

				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						modalDialogGroupColumn: function (evt, ui) { ... }
					}]
				});
			```
			*/
			modalDialogGroupColumn: "modalDialogGroupColumn",
			/* cancel="true" event fired when column in modal dialog is clicked to be ungrouped.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets access the GroupBy widget object.
			eventArgument="ui.owner.grid" argType="object" Gets access the grid widget option.
			eventArgument="ui.key" argType="string" The key of the column to be grouped.
			eventArgument="ui.layout" argType="string" Get a reference to the current layout object, if any.
			```
				//Bind after initialization
				$(document).on("iggridgroupbymodaldialogungroupingcolumn", ".selector", function (evt, ui) {
					//return browser event
					evt.originalEvent;

					//	Get a reference to the igGridGroupBy widget that fired the event.
					ui.owner;

					//	Get a reference to the igGrid widget to which the igGridGroupBy is bound.
					ui.owner.grid;

					//	Get the key of the column to be grouped.
					ui.key;

					//	Get a reference to the current layout object, if any.
					ui.layout;
				});

				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						modalDialogUngroupingColumn: function (evt, ui) { ... }
					}]
				});
			```
			*/
			modalDialogUngroupingColumn: "modalDialogUngroupingColumn",
			/* event fired when column in modal dialog is clicked to be ungrouped.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets access the GroupBy widget object.
			eventArgument="ui.owner.grid" argType="object" Gets access the grid widget option.
			eventArgument="ui.groupedColumns" argType="array" Gets a reference to the current groupedColumns.
			eventArgument="ui.key" argType="string" gets the key of the column to be grouped.
			eventArgument="ui.layout" argType="object" Get a reference to the current layout object, if any.
			```
				//Bind after initialization
				$(document).on("iggridgroupbymodaldialogungroupcolumn", ".selector", function (evt, ui) {
					//return browser event
					evt.originalEvent;

					//	Get a reference to the igGridGroupBy widget that fired the event.
					ui.owner;

					//	Get a reference to the igGrid widget to which the igGridGroupBy is bound.
					ui.owner.grid;

					//	Get the key of the column to be grouped.
					ui.key;

					//	Get a reference to the list of currently grouped columns.
					ui.groupedColumns;

					//	Get a reference to the current layout object, if any.
					ui.layout;
				});

				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						modalDialogUngroupColumn: function (evt, ui) { ... }
					}]
				});
			```
			*/
			modalDialogUngroupColumn: "modalDialogUngroupColumn",
			/* cancel="true" event fired when column in modal dialog is sorted.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets access the GroupBy widget object.
			eventArgument="ui.owner.grid" argType="object" Gets access the grid widget option.
			eventArgument="ui.key" argType="string" Gets the key of the column to be grouped.
			eventArgument="ui.layout" argType="object" Get a reference to the current layout object, if any.
			eventArgument="ui.isAsc" argType="bool" Gets whether column should be sorted ascending or descending.
			```
				//Bind after initialization
				$(document).on("iggridgroupbymodaldialogsortgroupedcolumn", ".selector", function (evt, ui) {
					//return browser event
					evt.originalEvent;

					//	Get a reference to the igGridGroupBy widget that fired the event.
					ui.owner;

					//	Get a reference to the igGrid widget to which the igGridGroupBy is bound.
					ui.owner.grid;

					//	Get a reference to the modal dialog element. This is a jQuery object.
					ui.modalDialogElement;

					//	Get the key of the column to be grouped.
					ui.key;

					//	Get a reference to the current layout object, if any.
					ui.layout;

					// Get whether column should be sorted ascending or descending.
					ui.isAsc;
				});

				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "GroupBy",
						modalDialogSortGroupedColumn: function (evt, ui) { ... }
					}]
				});
			```
			*/
			modalDialogSortGroupedColumn: "modalDialogSortGroupedColumn"
		},
		/*jscs:enable*/
		_create: function () {
			/* A.T. 21 March 2012 - fix for #91992 */
			this._orderedGroupedCols = [  ];
		},
		_createWidget: function () {
			/* !Strip dummy objects from options, because they are defined for documentation purposes only! */
			this.options.columnSettings = [  ];
			this.options.groupedColumns = [  ];
			this.options.groupSummaries = false;
			this._tempSortingExpr = [  ];
			this._tempGroupedColumns = [  ];
			/* M.H. 23 March 2012 Fix for bug #105946 */
			this._tempOrderedGroupedCols = [  ];
			this._tempOptions = {};
			this._currentTreeLayer = null;
			this._isInitFC = false;
			this._modalSelectedLayout = null;
			$.Widget.prototype._createWidget.apply(this, arguments);
		},
		_getModalDialog: function () {
			return this.grid._rootContainer()
					.find("#" + this.grid.id() + "_groupby_modalDialog");
		},
		changeGlobalLanguage: function () {
			/*@Ignored@*/
		},
		changeGlobalRegional: function () {
			/*@Ignored@*/
		},
		/* change locale */
		changeLocale: function () {
			/* changes the all locales into the widget element to the language specified in [options.language](ui.iggridgroupby#options:language)
			Note that this method is for rare scenarios, see [language](ui.iggridgroupby#options:language) or [locale](ui.iggridgroupby#options:locale) option setter
			```
				$(".selector").%%WidgetName%%("changeLocale");
			```
			*/
			var $dialog = this._getModalDialog(), self = this, colHeaderText;
			this._setGroupAreaTextContent(
				$(".ui-iggrid-groupbyarea .ui-iggrid-groupbyareatext",
				this.grid.container()
				));
			this._super($(".ui-iggrid-grouparealist",
				this.grid.container()
			));

			this._super($("tbody>tr.ui-iggrid-groupedrow",
				this.grid.container()
			));

			/* reapply the template to the group summary rows */
			this.grid.container().find("tr.ui-iggrid-summaryrow>td[gbsummaryiconcell]")
				.each(function () {
					$(this).attr("title",
						self._getSummaryIconTitle($(this).data("colheader"), $(this).data("groupval"))
					);
				});

			if ($dialog.length) {
				$dialog[ this.options.dialogWidget ]("option", "locale", {
					modalDialogCaptionText: this._getLocaleValue("modalDialogCaptionText"),
					buttonApplyText: this._getLocaleValue("modalDialogButtonApplyText"),
					buttonCancelText: this._getLocaleValue("modalDialogButtonCancelText")
				});
				this._super($dialog);
				/* change the locales in aria-label attributes */
				$dialog.find("a[data-localeid='modalDialogGroupByButtonText']")
					.each(function () {
						colHeaderText = $(this).parent().next("span.ui-iggrid-dialog-text").text();
						$(this).attr("aria-label",
							self._getLocaleValue("modalDialogGroupByButtonText") + " " + colHeaderText);
					});
				$dialog.find("button[data-localeid='modalDialogCaptionButtonUngroup']")
					.each(function () {
						colHeaderText = $(this).prev("span.ui-iggrid-dialog-text").text();
						$(this).attr("aria-label",
							self._getLocaleValue("modalDialogCaptionButtonUngroup") + " " + colHeaderText);
					});
			}
		},
		_registerWidget: $.noop,
		_unregisterWidget: $.noop,
		/* // change locale */
		/* change regional */
		changeRegional: function () {
			/* changes the the regional settings of widget element to the language specified in [options.regional](ui.iggridgroupby#options:regional)
			Note that this method is for rare scenarios, use [regional](ui.iggridgroupby#options:regional) option setter
			```
				$(".selector").%%WidgetName%%("changeRegional");
			```
			*/
			var html;

			// TO DO: re-render ONLY grouby and group-by summary records
			if (this.options.groupedColumns.length > 0) {
				html = this._generateGroupByRowsMarkup(this._getDataView(),
														this._startRowIndex,
														this._endRowIndex);
				this.grid.element
					.find(">tbody")
					.empty()
					.html(html);
			}
		},
		/* // change regional */
		_setOption: function (key, value) {
			var modalDialog = this._getModalDialog();
			this._super(key, value);
			if (key === "expansionIndicatorVisibility") {
				throw new Error(this._getLocaleValue("optionChangeNotSupported").replace("{optionName}", key));
			}
			/* M.H. 14 March 2012 Fix for bug #104700 */
			switch (key) {
				case "modalDialogGroupByOnClick":
					this._getModalDialog().remove();
					this._renderGroupByDialog();
					break;
				case "modalDialogAnimationDuration":
					modalDialog[ this.options.dialogWidget ]("option", "animationDuration", value);
					break;
				case "modalDialogWidth":
					modalDialog[ this.options.dialogWidget ]("option", "modalDialogWidth", value);
					break;
				case "modalDialogHeight":
					modalDialog[ this.options.dialogWidget ]("option", "modalDialogHeight", value);
					break;
				case "groupByAreaVisibility":
					this._setGroupByAreaVisibility(value);
					break;
				default:
					break;
			}
		},
		_setGroupByAreaVisibility: function (groupByAreaVisibility) {
			var groupby = this, $footer, caption,
				groupbyarea = $("#" + this.grid.element.attr("id") + "_groupbyarea"),
				init = this.grid._initialized,
				$cntnr = this.grid.container();
			/* M.H. 31 May 2014 Fix for bug #172881: When groupByAreaVisibility ="hidden" the openGroupByDialog API method is not working */
			groupbyarea.remove();
			if (groupByAreaVisibility === "top") {
				caption = this.grid._caption();
				groupbyarea = caption.length ?
								$("<div></div>").insertAfter(caption) :
								$("<div></div>").prependTo($cntnr);
			} else if (groupByAreaVisibility === "bottom") {
				/*Fixes for bugs 223077, 223073*/
				/* M.H. 5 Aug 2016 Fix for bug 223073: igGroupBy.groupByAreaVisibility = "bottom" is not consistent when set at runtime and Paging is enabled */
				$footer = $cntnr.find(".ui-iggrid-footer").last();
				if (init && $footer.length && $footer.is(":visible")) {
					groupbyarea = $("<div></div>").insertBefore($footer);
				} else {
					groupbyarea = $("<div></div>").appendTo($cntnr);
				}
			} else if (groupByAreaVisibility === "hidden") {
				if (init) {
					this.grid._initializeHeights();
			}
				return; /* group area is not visible */
			}
			groupbyarea
				.attr("id", this.grid.element.attr("id") + "_groupbyarea")
				.addClass(this.css.groupByArea);
			this._setGroupAreaTextContent($("<span></span>")
				.appendTo(groupbyarea)
				.addClass(this.css.groupByAreaText)
			);
			groupbyarea.droppable({
				accept: "th:not([ groupby-disabled ])",
				hoverClass: groupby.css.groupByAreaDropHover,
				drop: function (event, ui) {
					var accepted, isdescendant;
					isdescendant = ui.draggable.closest(".ui-iggrid-root").attr("id") === groupby.grid.id() ||
						ui.draggable.closest(".ui-iggrid").find(".ui-iggrid-root").length > 0;
					if (!groupby.grid.element.hasClass("ui-iggrid-root")) {
						isdescendant = true;
					}
					accepted = ui.draggable.hasClass("ui-iggrid-header") && isdescendant;
					if (accepted) {
						/* invoke group by */
						groupby._groupBy(event, ui.draggable);
					}
				}
			});
			/* M.H. 11 July 2012 Fix for bug #115984 */
			if (this.grid._isMultiColumnGrid) {
				groupbyarea.droppable("option", "tolerance", "touch");
			}
			if (init) {
				this.grid._initializeHeights();
				/* M.H. 5 Aug 2016 Fix for bug 223072: Setting igGridGroupBy.groupByAreaVisibility option when there is already grouped column */
				this._groupAreaList();
			}
		},
		_headerRendered: function (event, args) {
			/* render the groupby area on top of the grid */
			if (args.owner.id() !== this.grid.id()) {
				return;
			}
			if (args.owner.element.attr("data-childgrid")) {
				return;
			}
			this._renderGroupByDialog();
			this._setGroupByAreaVisibility(this.options.groupByAreaVisibility);
		},
		_renderGroupByDialog: function () {
			var $buttonOK, containment,
				self = this,
				o = this.options,
				$captionButtonContainer,
				modalDialog;
			if (this.options.groupByDialogContainment === "owner") {
				containment = this.grid.container();
			} else {
				containment = "window";
			}
			modalDialog = $("<div></div>")
					.appendTo(this.grid._rootContainer())
					.attr("id", this.grid.id() + "_groupby_modalDialog");
			modalDialog[ this.options.dialogWidget ]({
				renderFooterButtons: !o.modalDialogGroupByOnClick,
				modalDialogWidth: o.modalDialogWidth,
				modalDialogHeight: o.modalDialogHeight,
				animationDuration: o.modalDialogAnimationDuration,
				/* M.H. 9 March 2012 Fix for bug #103978 */
				locale: {
					modalDialogCaptionText: self._getLocaleValue("modalDialogCaptionText"),
					buttonApplyText: self._getLocaleValue("modalDialogButtonApplyText"),
					buttonCancelText: self._getLocaleValue("modalDialogButtonCancelText")
				},
				/* M.H. 8 May 2012 Fix for bug #110344 */
				containment: containment,
				gridContainer: this.grid.container(),
				modalDialogOpening: function (event, args) {
					return self._groupByDialogOpening(event, args);
				},
				modalDialogOpened: function () {
					self._trigger(self.events.modalDialogOpened, null,
						{
							modalDialogElement: modalDialog,
							owner: self
						});
				},
				/* M.H. 13 March 2012 Fix for bug #104549 */
				modalDialogMoving: function (e, ui) {
					self._trigger(self.events.modalDialogMoving, null,
						{
							modalDialogElement: e.target,
							owner: self,
							originalPosition: ui.originalPosition,
							position: ui.position
						});
				},
				modalDialogClosing: function () {
					/* M.H. 13 March 2012 Fix for bug #104549 */
					return self._trigger(self.events.modalDialogClosing, null,
						{ modalDialogElement: modalDialog, owner: self });
				},
				modalDialogClosed: function () {
					/* M.H. 13 March 2012 Fix for bug #104549 */
					self._trigger(self.events.modalDialogClosed, null,
						{ modalDialogElement: modalDialog, owner: self });
				}
			});
			if (o.modalDialogGroupByOnClick) {
				/* show close button */
				$captionButtonContainer = modalDialog[ this.options.dialogWidget ]("getCaptionButtonContainer");
				$("<span></span>")
					.addClass("ui-icon ui-icon-closethick")
					.appendTo(
						$("<a></a>")
							.appendTo($captionButtonContainer)
							.attr({
								"title": this._getLocaleValue("columnChooserCloseButtonTooltip"),
								"href": "#",
								"role": "button",
								"data-localeid": "columnChooserCloseButtonTooltip",
								"data-localeattr": "title"
							})
							.on("click.hiding", function (event) {
								modalDialog[ o.dialogWidget ]("closeModalDialog", true, event);
								event.preventDefault();
								event.stopPropagation();
								return false;
							})
							.addClass("ui-dialog-titlebar-close ui-corner-all")
					);
			} else {
				$captionButtonContainer = modalDialog[ this.options.dialogWidget ]("getCaptionButtonContainer");
				$buttonOK = this.grid.container()
					.find("#" + this.grid.id() + "_groupby_modalDialog_footer_buttonok");
				$buttonOK.on("igbuttonclick", function (e) { self._groupByDialogButtonOKClick(e); });
			}
		},
		openGroupByDialog: function () {
			/* Open groupby modal dialog
			```
				$(".selector").igGridGroupBy("openGroupByDialog");
			```
			*/
			var modalDialog = this._getModalDialog();
			modalDialog[ this.options.dialogWidget ]("openModalDialog");
		},
		closeGroupByDialog: function () {
			/* Close groupby modal dialog
			```
				$(".selector").igGridGroupBy("closeGroupByDialog");
			```
			*/
			var modalDialog = this._getModalDialog();
			modalDialog[ this.options.dialogWidget ]("closeModalDialog");
		},
		_groupByDialogOpening: function () {
			var noCancel,
				modalDialog = this._getModalDialog();
			noCancel = this._trigger(this.events.modalDialogOpening, null,
				{ modalDialogElement: modalDialog, owner: this });
			if (noCancel) {
				this.renderGroupByModalDialog();
			}
			return noCancel;
		},
		renderGroupByModalDialog: function () {
			/* Render groupby modal dialog and its content
			```
				$(".selector").igGridGroupBy("renderGroupByModalDialog");
			```
			*/
			var $content, i,
				self = this,
				o = this.options,
				css = this.css,
				modalDialog = this._getModalDialog(),
				noCancel,
				$groupedColumns,
				$ungroupedColumns;

			noCancel = this._trigger(this.events.modalDialogContentsRendering, null,
				{ modalDialogElement: modalDialog, owner: this });
			if (noCancel) {
				$content = modalDialog[ this.options.dialogWidget ]("getContent");
				$content.empty();
				self._tempGroupedColumns = o.groupedColumns.slice(0);
				/* M.H. 23 March 2012 Fix for bug #105946 */
				self._tempOrderedGroupedCols = self._orderedGroupedCols.slice(0);
				/* M.H. 12 March 2012 Fix for bug #104507 */
				self._tempSortingExpr = self.grid.dataSource.settings.sorting.expressions.slice(0);
				self._tempOptions = { columnLayouts: [  ] };
				/* M.H. 20 March 2012 Fix for bug #105271 */
				if (this.grid.options.columnLayouts && this.grid.options.columnLayouts.length > 0) {
					for (i = 0; i < this.grid.options.columnLayouts.length; i++) {
						self._tempOptions.columnLayouts.push(
							$.extend(true, {}, this.grid.options.columnLayouts[ i ])
							);
					}
					this._renderLayoutsDropDown();
				}
				$groupedColumns = $("<div></div>")
					.attr("id", this.grid.id() + "_groupby_modalDialog_groupedcolumns")
					.addClass(css.dialogGroupedColumns)
					.appendTo($content);
				$ungroupedColumns = $("<div></div>")
					.attr("id", this.grid.id() + "_groupby_modalDialog_ungroupedcolumns")
					.addClass(css.dialogUnroupedColumns)
					.appendTo($content);

				$("<ul></ul>")
					.addClass(css.dialogListGroupedColumns)
					.appendTo($groupedColumns);
				$("<ul></ul>")
					.addClass(css.dialogListUngroupedColumns)
					.appendTo($ungroupedColumns);

				this._renderColumnsDialog(this.grid.options.columns);
				this._currentTreeLayer = null;
				if (this._isToRenderClearAllButton()) {
					this._renderDialogButtonClearAll();
				} else {
					/* M.H. 8 March 2012 Fix for bug #103675 */
					this.grid.container().find("#" + this.grid.id() + "_groupbydialog_reset_button").remove();
				}
				this._trigger(this.events.modalDialogContentsRendered, null,
					{ modalDialogElement: modalDialog, owner: this });
			}
		},
		_renderLayoutsDropDown: function () {
			var o = this.options, fn, w, dW, $ddField,
				self = this,
				css = this.css,
				modalDialog = this._getModalDialog(),
				$content = modalDialog[ this.options.dialogWidget ]("getContent"),
				cancelFunc,
				htmlLayouts,
				$buttonDD,
				$dropDown,
				$tree,
				dropDownId = this.grid.id() + "_groupby_modalDialog_layoutsDD",
				modalDialogDropDownAreaWidth = o.modalDialogDropDownAreaWidth || o.modalDialogDropDownWidth,
				columnLayoutsData = this.grid.options.columnLayouts.slice(0),
				$layoutsContainer;

			$layoutsContainer = $("<div></div>")
				.attr("id", this.grid.id() + "_groupby_modalDialog_layoutsContainer")
				.addClass(css.modalDialogLayoutsContainer)
				.appendTo($content);

			htmlLayouts = "<div style='float: left;'>" +
				this._getLocaleValue("modalDialogDropDownLabel") + "</div>" +
				"<div class='" + css.dialogLayoutsDD + "'>" +
				"	<div id='" + this.grid.id() + "_groupby_modalDialog_layoutsDDField' class='" +
				css.dialogLayoutsDDField + "'>" +
				this._getLocaleValue("modalDialogRootLevelHierarchicalGrid") + "</div>" +
				"	<span id='" + this.grid.id() +
				"_groupby_modalDialog_layoutsDDButton' style='float:right;'>^</span>" +
				"	<div style='clear: both;'></div>" +
				"</div>" +
				"<div style='clear: both;'></div>";

			$layoutsContainer.html(htmlLayouts);
			$buttonDD = this.grid.container()
				.find("#" + this.grid.id() + "_groupby_modalDialog_layoutsDDButton");
			$buttonDD.wrap("<a href='#' title='" +
			this._getLocaleValue("modalDialogDropDownButtonCaption") + " '></a>");
			cancelFunc = function (e) { e.preventDefault(); e.stopPropagation(); };

			$buttonDD.closest("div").on({
				mousedown: function (event) {
					self._toggleDropDown(event, false);
				},
				mouseup: cancelFunc,
				click: cancelFunc
			});

			$buttonDD.addClass(css.dialogLayoutsDDButton);
			if (this._checkIsGroupByInherit(this.grid.options) === false) {
				columnLayoutsData = this._getEnabledGroupByLayouts(columnLayoutsData);
			}
			if (columnLayoutsData.length > 0 || this._checkIsGroupByEnabled(this.grid.options)) {
				$dropDown = this.grid.container().find("#" + dropDownId);
				$dropDown.remove();

				/* check whether dropdown container is initialized and if not - initialize */
				$dropDown = $("<div></div>");
				$dropDown
					.attr("id", dropDownId).css({ "position": "absolute", "display": "none", "z-index": "1000" })
					.addClass(this.css.dropDownLayoutsContainer)
					.appendTo(this.grid.container().find("#" + this.grid.id() + "_groupby_modalDialog_content"))
					.on({
						/* M.H. 26 Mar 2014 Fix for bug #160244: When clicking the scrollbar of the dropdown in GrouBy it closes before selecting an item from the tree */
						mousedown: function () {
							clearTimeout(self._dropDownTimeout);
							setTimeout(function () {
								$buttonDD.closest("a").trigger("focus");
							}, 10);
						}
					});
				if (o.modalDialogDropDownWidth) {
					$buttonDD.closest("div").width(o.modalDialogDropDownWidth);
				}
				if (modalDialogDropDownAreaWidth) {
					$dropDown.width(modalDialogDropDownAreaWidth);
				}
				/* M.H. 26 Mar 2014 Fix for bug #160241: Long text exceeds the size of the dropdown in GroupBy modal dialog */
				if (o.modalDialogDropDownWidth &&
					(!o.modalDialogDropDownWidth.indexOf || o.modalDialogDropDownWidth.indexOf("%") === -1)) {
					w = $buttonDD.closest("div").width() - $buttonDD.outerWidth();
					$ddField = this.grid.container()
						.find("#" + this.grid.id() + "_groupby_modalDialog_layoutsDDField");
					$ddField.width(w);
					dW = $ddField.outerWidth() - w;
					if (dW > 0) {
						w -= dW;
						$ddField.width(w - 2);
					}
				}
				$tree = $("<div></div>")
					.attr("id", this.grid.id() + "_groupby_modal_treeLayouts")
					.addClass(css.modalDialogTreeContainer);
				$tree.appendTo($dropDown);
				columnLayoutsData = [ { key: "Root", columnLayouts: columnLayoutsData, isRoot: true } ];

				$tree.igTree({
					dataSourceType: "json",
					pathSeparator: "/",
					dataSource: columnLayoutsData,
					initialExpandDepth: 1000000,
					bindings: {
						textKey: "key",
						childDataProperty: "columnLayouts"
					},
					nodeClick: function (event, args) {
						var data = args.node.data, keyLayout = data.key,
							$groupedUL = self.grid.container()
							.find("#" + self.grid.id() + "_groupby_modalDialog_groupedcolumns ul"),
							$ungroupedUL = self.grid.container()
							.find("#" + self.grid.id() + "_groupby_modalDialog_ungroupedcolumns ul");
						/* M.H. 13 March 2012 Fix for bug #104646 */
						if (data.dislabledGroupBy === true) {
							return;
						}
						$groupedUL.empty();
						$ungroupedUL.empty();
						self.grid.container()
							.find("#" + self.grid.id() + "_groupby_modalDialog_layoutsDDField").text(keyLayout);
						if (args.node.path.length === 1) {
							self._renderColumnsDialog(self.grid.options.columns);
							self._currentTreeLayer = null;
						} else {
							self._currentTreeLayer = keyLayout;
							self._renderColumnsDialog(data.columns, keyLayout);
						}
						self._toggleDropDown();
					}
				});

				/* M.H. 14 March 2012 Fix for bug #104647 */
				fn = function () {
					self._dropDownTimeout = setTimeout(function () {
						self.closeDropDown();
					}, 200);
				};
				$buttonDD.closest("a").on({
					focus: function () {
						self._igTreeHasFocus = true;
						clearTimeout(self._dropDownTimeout);
					},
					blur: function () {
						self._igTreeHasFocus = false;
						fn();
					}
				});
				/* M.H. 14 March 2012 Fix for bug #104647 */
				$tree.find("a").on({
					focus: function () {
						clearTimeout(self._dropDownTimeout);
					},
					blur: function () {
						fn();
					}
				});

				$tree.find("span.ui-igtree-expander.ui-icon").on({
					click: function () {
						clearTimeout(self._dropDownTimeout);
						setTimeout(function () {
							$buttonDD.closest("a").trigger("focus");
						}, 10);
					}
				});
			}
		},
		openDropDown: function () {
			/* Open layouts dropdown
			```
				$(".selector").igGridGroupBy("openDropDown");
			```
			*/
			var $dropDown = this.grid.container()
				.find("#" + this.grid.id() + "_groupby_modalDialog_layoutsDD");
			if ($dropDown.is(":visible") === false) {
				this._toggleDropDown();
			}
		},
		closeDropDown: function () {
			/* Close layouts dropdown
			```
				$(".selector").igGridGroupBy("closeDropDown");
			```
			*/
			var $dropDown = this.grid.container()
				.find("#" + this.grid.id() + "_groupby_modalDialog_layoutsDD");
			if ($dropDown.is(":visible") === true) {
				this._toggleDropDown();
			}
		},
		/* M.H. 13 March 2012 Fix for bug #104646 */
		_getEnabledGroupByLayouts: function (layouts) {
			/* get only those layouts which are groupby enabled(also inherit can be applied) */
			var resultLayouts = [  ], i, tempChildLayouts, layout;
			if (layouts) {
				for (i = 0; i < layouts.length; i++) {
					tempChildLayouts = null;
					/* M.H. 14 March 2012 Fix for bug #104823 */
					layout = $.extend(true, {}, layouts[ i ]);

					if (layout.columnLayouts && this._checkIsGroupByInherit(layout) === false) {
						tempChildLayouts = this._getEnabledGroupByLayouts(layout.columnLayouts);
						if (tempChildLayouts && tempChildLayouts.length > 0) {
							/* M.H. 15 March 2012 Fix for bug #104646 */
							layout.columnLayouts = tempChildLayouts;
						} else {
							/* M.H. 15 March 2012 Fix for bug #104646 */
							layout.columnLayouts = null;
						}
					}
					if (this._checkIsGroupByEnabled(layout)) {
						resultLayouts.push(layout);
					} else if (layout.columnLayouts !== null && layout.columnLayouts !== undefined) {
						layout.dislabledGroupBy = true;
						resultLayouts.push(layout);
					}
				}
			}

			return resultLayouts;
		},
		_checkIsGroupByInherit: function (layout) {
			var i;

			if (layout && layout.features) {
				for (i = 0; i < layout.features.length; i++) {
					if (layout.features[ i ].name === "GroupBy" && layout.features[ i ].inherit === true) {
						return true;
					}
				}
			}
			return false;
		},
		_checkIsGroupByEnabled: function (layout) {
			var i;

			if (layout && layout.features) {
				for (i = 0; i < layout.features.length; i++) {
					if (layout.features[ i ].name === "GroupBy") {
						return true;
					}
				}
			}
			return false;
		},
		_toggleDropDown: function () {
			/* show/hide feature chooser dialog */
			var $button = this.grid.container()
				.find("#" + this.grid.id() + "_groupby_modalDialog_layoutsDDButton").parent(),
				$modalDialogContent = this.grid.container()
				.find("#" + this.grid.id() + "_groupby_modalDialog_content"),
				$layoutsDDField = this.grid.container()
				.find("#" + this.grid.id() + "_groupby_modalDialog_layoutsDDField").parent(),
				left = 0,
				top = 0,
				$dropDown = this.grid.container().find("#" + this.grid.id() + "_groupby_modalDialog_layoutsDD"),
				isVisible = ($dropDown.is(":visible") === true),
				self = this;
			if ($dropDown.data("isAnimating") === true) {
				return;
			}
			if (!isVisible) {
				/* M.H. 3 April 2012 Fix for bug #104645 */
				top = $layoutsDDField.igOffset().top -
					$modalDialogContent.igOffset().top + $layoutsDDField.height() + 1;
				left = $layoutsDDField.igOffset().left - $modalDialogContent.igOffset().left;
				$dropDown.css({ "top": top, "left": left });
			}
			$dropDown.data("isAnimating", true);
			$dropDown.slideToggle(
				400,
				function () {
					var $layoutsDD = self.grid.container()
						.find("#" + self.grid.id() + "_groupby_modalDialog_layoutsDD"),
						$tree = self.grid.container()
						.find("#" + self.grid.id() + "_groupby_modal_treeLayouts");
					if ($dropDown.is(":visible") === true) {
						$button.trigger("focus");
						self._activeDropdown = $dropDown;
						if (!self.options.modalDialogDropDownAreaWidth && !self.options.modalDialogDropDownWidth) {
							if ($layoutsDD.width() !== $tree.width()) {
								$layoutsDD.width($tree.width());
							}
						}
						/* $button.children("span:first").addClass(self.css.headerButtonIconSelected); */
					} else {
						self._activeDropdown = null;
						/* $button.children("span:first").removeClass(self.css.headerButtonIconSelected); */
					}
					$dropDown.data("isAnimating", false);
				}
			);
		},
		_groupByDialogButtonOKClick: function (e) {
			var noCancel, noCancelGroupBy, i, j, len, tempGroupedCol, copy, o = this.options, $hTable,
				modalDialog = this._getModalDialog(),
				isToCallGroupedColumnsChanged = false;
			this._tempGroupedColumns = this._tempGroupedColumns || [];
			/* M.H. 13 March 2012 Fix for bug #104524 */
			noCancel = this._trigger(this.events.modalDialogButtonApplyClick, null,
				{
					modalDialogElement: modalDialog,
					owner: this, groupedColumns: this._tempGroupedColumns,
					groupedColumnLayouts: this._tempOptions.columnLayouts,
					sortingExpr: this._tempSortingExpr
				});
			if (noCancel) {
				noCancelGroupBy = this._trigger(this.events.groupedColumnsChanging, e, {
					owner: this,
					groupedColumns: o.groupedColumns,
					newGroupedColumns: {
						columns: this._tempGroupedColumns,
						layouts: this._tempOptions.columnLayouts
					},
					triggeredBy: "modalDialog"
				});
				if (noCancelGroupBy) {
					/* M.H. 4 April 2012 Fix for bug #106390 */
					if (this._orderedGroupedCols.length !== this._tempOrderedGroupedCols.length) {
						isToCallGroupedColumnsChanged = true;
					} else {
						len = this._orderedGroupedCols.length;
						for (i = 0; i < len; i++) {
							tempGroupedCol = this._tempOrderedGroupedCols[ i ];
							for (j = 0; j < len; j++) {
								if (tempGroupedCol.key === this._orderedGroupedCols[ j ].key &&
										tempGroupedCol.layout === this._orderedGroupedCols[ j ].layout) {
									break;
								}
							}
							if (j === len) {
								isToCallGroupedColumnsChanged = true;
								break;
							}
						}
					}
					/* M.H. 23 March 2012 Fix for bug #105946
					/* M.H. 28 March 2012 Fix for bug #106980 */
					/*if (this._hierarchical) { */
					this._orderedGroupedCols = this._tempOrderedGroupedCols;
					/*} */
					if (o.groupedColumns) {
						o.groupedColumns = this._tempGroupedColumns;
					}
					if (this.grid.options.columnLayouts) {
						this.grid.options.columnLayouts = this._tempOptions.columnLayouts;
					}
					if (this.grid.dataSource.settings.sorting.expressions) {
						/* M.H. 22 Mar 2017 Fix for bug 228981: When grouping by a column in the child layout via the modal dialog and the data source is remote the groups are not properly sorted */
						this.grid.dataSource.settings.sorting.expressions =
							!this.grid._isHierarchicalGrid ||
							(this.options.type === "remote" && !this.grid.options.odata) ?
								this._tempSortingExpr :
								this._filterExpressionsByLayout(this._tempSortingExpr);
					}
					this._setExprFormatter(this.grid.dataSource.settings.sorting.expressions);
					/* M.H. 20 March 2012 Fix for bug #105273 */
					if (this._isToRenderClearAllButton() === false) {
						if ($(".ui-iggrid-groupbyarea", this.grid.container()).find("ul li").length === 0) {
							this._isgroup = null;
						} else {
							this._isgroup = false;
						}
					} else {
						this._isgroup = true;
					}
					$hTable = this.grid.headersTable();
					/* M.H. 15 March 2012 Fix for bug #104507 */
					if (o.groupedColumns.length === 0 &&
						$hTable.find("thead tr").children().first().hasClass("ui-iggrid-expandheadercellgb")) {
						/* M.H. 16 July 2015 Fix for bug 201937: When width is 100% and you group and ungroup columns in IE width of the grid is not properly calculated */
						if ($.ig.util.isIE) {
							this.grid.element.children("tbody").hide();
							$hTable.hide();
						}
						this.grid.element.find("colgroup").children().first().remove();
						if (this.grid.options.fixedHeaders) {
							$hTable.find("colgroup").children().first().remove();
						}
						/* M.H. 12 Oct. 2011 Fix for bug #90815 */
						if (this.grid.options.fixedFooters && this.grid.options.height !== null) {
							this.grid.footersTable().find("colgroup").children().first().remove();
						}
						/* L.A. 04 January 2013 - Fixing bug #129797 A column"s header cell is removed instead
						 of the group-by expander header cell when ungrouping is performed (either through the UI or programatically)
						 while a column is being grouped (remote GroupBy) */
						$hTable.find("thead tr").children("[ data-skip ]").first().remove();
					}
					/* M.H. 30 Oct 2012 Fix for bug #117396*/
					copy = this._orderedGroupedCols.slice(0);
					this._orderedGroupedCols = [  ];
					this._ensureLabelsOrder(copy, this._orderedGroupedCols, this.grid.options);
					this._rebind();
					this._clearSortingSettings(this._tempGroupedColumns);
					if ($.ig.util.isIE && !$hTable.is(":visible")) {
						$hTable.show();
					}
					/* M.H. 29 May 2012 Fix for bug #112881 */
					if (this.grid.options.width !== null && this.grid.options.width !== undefined) {
						this.grid._updateGridContentWidth();
					}
					this.grid._trigger("headerExtraCellsModified", null, { owner: this });

					/* M.H. 4 April 2012 Fix for bug #106390
					 M.H. 6 April 2012 Fix for bug #108338*/
					if (isToCallGroupedColumnsChanged === true) {
						this.grid._onGroupedColumnsChanged(this._tempGroupedColumns);
						this._trigger(this.events.groupedColumnsChanged, e, {
							owner: this,
							groupedColumns: this._tempGroupedColumns,
							triggeredBy: "modalDialog"
							/*key: key,
							layout: layout,
							grid: cgrid */
						});
					}
				}
				e.preventDefault();
				e.stopPropagation();
				modalDialog[ this.options.dialogWidget ]("closeModalDialog", null, e);
			}
		},
		_clearSortingSettings: function (keys) {
			/* If igGridSorting is enabled - clear sorting settings for spesified column keys - fix for bugs 226015, 226012.
			When grouping sorted column - sorting indicator should be removed from the column header and after ungrouping this column sorted styles should NOT be applied.
			keys - array of strings(column keys) OR array of objects(each object should have property 'key') */
			if (!keys || !keys.length) {
				return;
			}
			var i, key, sorting = this.grid.element.data("igGridSorting");
			if (sorting) {
				for (i = 0; i < keys.length; i++) {
					key = $.ig.util.getType(keys[ i ]) !== "object" ? keys[ i ] : keys[ i ].key;
					sorting._clearSortStateByColKey(key, true);
				}
				sorting._clearActiveHeader();
				sorting._curColKey = null;
				sorting._currentActiveHeader = null;
				sorting._saveSortingExpressions();
			}
		},
		_setSortingTempExpr: function (key, dir, layout) {
			var i, layouts, found = -1, j, gc = this._tempGroupedColumns, gcTemp, sexpr,
				s = this._tempSortingExpr, settings, lobj;
			sexpr = { fieldName: key, dir: dir, layout: layout, isGroupBy: true };
				for (j = 0; j < s.length; j++) {
					if (s[ j ].fieldName === key &&
						(s[ j ].layout === layout ||
								(!layout && !s[ j ].layout))) {
						found = j;
						break;
					}
				}
			/* M.H. 19 March 2012 Fix for bug #104507 - remove sorting when dir is not specified(when it is "")*/
			if (dir === "") {
				// remove sorting expression
				if (found > -1) {
					s.splice(found, 1);
				}
				return;
			} else {
				/* if there is sorting expression with the specifed key/layout then
				1. If expression is isGroupBy update it with the new sorting direction
				2. If there is such expression but is added from sorting then remove it and add it as groupby expression
				3. if there isn''t such expression - add it */
				if (found > -1) {
					if (s[ found ].isGroupBy) {
						s[ found ] = sexpr;
					} else {
						s.splice(found, 1);
						this._addSortingExpression(s, sexpr);
			}
				} else {
					this._addSortingExpression(s, sexpr);
				}
			}
			if (gc.length === 0 && !layout) {
				/* if we are inside of changeSortState and the count is zero, get all grouped cols)*/
				gcTemp = this._tempGroupedColumns.slice(0);
				this._allGroupedCols(gcTemp);
				gc = gcTemp.slice(0);
			}
				/* M.H. 28 March 2012 Fix for bug #106952*/
				for (i = 0; i < this._tempOrderedGroupedCols.length; i++) {
					if (this._tempOrderedGroupedCols[ i ].key === key &&
							((this._tempOrderedGroupedCols.layout && this._tempOrderedGroupedCols.layout === layout) ||
						(!this._tempOrderedGroupedCols.layout && !layout))) {
						this._tempOrderedGroupedCols[ i ].dir = dir;
						break;
					}
				}
			if (layout) {
				/* find the layout and change the settings */
				layouts = [  ];
				this._findLayout(layout, this._tempOptions, layouts);
				lobj = layouts[ 0 ];
				for (i = 0; lobj.features && i < lobj.features.length; i++) {
					if (lobj.features[ i ].name === "GroupBy") {
						/* find the col setting in order to change the sort direction */
						settings = lobj.features[ i ].columnSettings;
						for (j = 0; j < settings.length; j++) {
							if (settings[ j ].columnKey === key) {
								settings[ j ].dir = dir;
								break;
							}
						}
						break;
					}
				}
			}
		},
		_setGroupByTempExpr: function (key, isGroupBy, dir, layout) {
			var i, gexpr, expr, lobj, c, fcs, setting, layouts;

			if (layout) {
				layouts = [  ];
				this._findLayout(layout, this._tempOptions, layouts);
				lobj = layouts[ 0 ];
				/* lobj = $.extend(true, {}, layouts[ 0 ]); */
				c = this._getColumnByLayoutKey(key, lobj.columns);
			} else {
				lobj = this.grid.options;
				c = this.grid.columnByKey(key);
			}
			if (layout) {
				if (!lobj.features) {
					lobj.features = [  ];
					lobj.features.push({ name: "GroupBy", columnSettings: [  ] });
					fcs = lobj.features[ 0 ].columnSettings;
				} else {
					for (i = 0; i < lobj.features.length; i++) {
						if (lobj.features[ i ].name === "GroupBy") {
							fcs = lobj.features[ i ].columnSettings;
							if (!fcs) {
								lobj.features[ i ].columnSettings = [  ];
								fcs = lobj.features[ i ].columnSettings;
							}
							break;
						}
					}
				}
				for (i = 0; i < fcs.length; i++) {
					if (fcs[ i ].columnKey === key) {
						if (!isGroupBy) {
							fcs.splice(i, 1);
						} else {
							setting = fcs[ i ];
						}
						break;
					}
				}

				if (isGroupBy) {
					if (!setting) {
						fcs.push({ columnKey: key, isGroupBy: isGroupBy, dir: dir });
					} else {
						setting.isGroupBy = isGroupBy;
						setting.dir = dir;
					}
				}
			}
			/* if the layout is defined we need to store that layout in the data source, and set the group expression to the layout"s settings
			 where it belongs to*/
			gexpr = { key: key, dir: dir, layout: layout, col: c, isGroupBy: isGroupBy };
			if (!layout) {
				expr = this._tempGroupedColumns;

				for (i = 0; i < expr.length; i++) {
					if (expr[ i ].key === key) {
						expr.splice(i, 1);
						break;
					}
				}
				if (isGroupBy) {
					expr = expr.concat(gexpr);
				}
				this._tempGroupedColumns = expr;
			}
			if (isGroupBy) {
				this._tempOrderedGroupedCols.push(gexpr);
			} else {
				for (i = 0; i < this._tempOrderedGroupedCols.length; i++) {
					if (this._tempOrderedGroupedCols[ i ].key === key &&
							((this._tempOrderedGroupedCols.layout && this._tempOrderedGroupedCols.layout === layout) ||
						!this._tempOrderedGroupedCols.layout)) {
						$.ig.removeFromArray(this._tempOrderedGroupedCols, i);
						break;
					}
				}
			}
			/* M.H. 19 March 2012 Fix for bug #104507 */
			this._setSortingTempExpr(key, dir, layout);
		},
		/* M.H. 19 Sep 2013 Fix for bug #131441: checkColumnIsGrouped API doesn't work */
		_checkColumnIsGroupedInternal: function (key, layout, groupedColumns, options) {
			var isGrouped = false, i, j, layouts, lobj, fcs;

			if (!layout) {
				for (i = 0; i < groupedColumns.length; i++) {
					if (groupedColumns[ i ].key === key) {
						isGrouped = true;
						break;
					}
				}
			} else {
				layouts = [  ];
				this._findLayout(layout, options, layouts);
				lobj = layouts[ 0 ];
				if (lobj && lobj.features) {
					for (i = 0; i < lobj.features.length; i++) {
						if (lobj.features[ i ].name === "GroupBy") {
							fcs = lobj.features[ i ].columnSettings;
							if (fcs) {
								for (j = 0; j < fcs.length; j++) {
									if (fcs[ j ].columnKey === key) {
										if (fcs[ j ].isGroupBy) {
											isGrouped = true;
										}
										break;
									}
								}
							}
							break;
						}
					}
				}
			}
			return isGrouped;
		},
		checkColumnIsGrouped: function (key, layout) {
			/* Check whether column with specified key and layout is grouped
			```
				$(".selector").igGridGroupBy("checkColumnIsGrouped", "ProductID", "Product");
			```
			paramType="string" key of the column
			paramType="string" layout name
			*/
			return this._checkColumnIsGroupedInternal(
				key,
				layout,
				this.options.groupedColumns,
				this.grid.options
				);
		},
		_getAllColumns: function (columns, columnsRes) {
			var i, columnsLength = columns.length;

			for (i = 0; i < columnsLength; i++) {
				if (columns[ i ].group) {
					this._getAllColumns(columns[ i ].group, columnsRes);
				} else {
					columnsRes.push(columns[ i ]);
				}
			}
		},
		_renderColumnsDialog: function (columns, layout) {
			/* render columns in dialog for the specified layout
			if layout is not specified => root layout*/
			var self = this, columnsRes = [  ], groupedCols;
			if (this.grid._isMultiColumnGrid) {
				this._getAllColumns(columns, columnsRes);
			} else {
				columnsRes = columns;
			}
			/* get all grouped columns for the specified layout(they are in proper order)
			grouped columns for the specified layout */
			groupedCols = (self._tempOrderedGroupedCols || [ ]).filter(function (col) {
				if (col.layout === layout || (!col.layout && !layout)) {
					self._renderDialogGroupedColumn(col.col, layout);
					return true;
				}
			});
			/* render NOT grouped columns */
			columnsRes.forEach(function (col) {
				var cs, colKey = col.key, i, gcLength = groupedCols.length;
				for (i = 0; i < gcLength; i++) {
					if (groupedCols[ i ].key === colKey) {
						return true;
					}
				}
				if (self.options.type === "remote" && (col.unboundDS === true || col.unbound === true)) {
					return true;
				}
				cs = self._getColumnSettingByKey(col.key);
				if (!cs || cs.allowGrouping) {
					self._renderDialogUngroupedColumn(col, layout);
				}
			});
		},
		_clearAllGroupedColumns: function () {
			this._tempGroupedColumns = [  ];
			this._clearAllGroupedColumnsLayout(this._tempOptions);
		},
		_clearAllGroupedColumnsLayout: function (layout) {
			var i, fcs;
			if (layout !== null && layout.features) {
				for (i = 0; i < layout.features.length; i++) {
					if (layout.features[ i ].name === "GroupBy") {
						fcs = layout.features[ i ].columnSettings;
						if (fcs) {
							layout.features[ i ].columnSettings = [  ];
						}
					}
				}
			}

			for (i = 0; layout.columnLayouts && i < layout.columnLayouts.length; i++) {
				this._clearAllGroupedColumnsLayout(layout.columnLayouts[ i ]);
			}
		},
		_isToRenderClearAllButton: function () {
			/* M.H. 8 March 2012 Fix for bug #103407 */
			if (this.options.modalDialogGroupByOnClick ||
				this._tempGroupedColumns.length > 0 ||
				this._checkRenderLayoutsClearAll(this.grid.options)) {
				return true;
			}
			return false;
		},
		_checkRenderLayoutsClearAll: function (layout) {
			var i, j, fcs;
			if (layout !== null && layout.features) {
				for (i = 0; i < layout.features.length; i++) {
					if (layout.features[ i ].name === "GroupBy") {
						fcs = layout.features[ i ].columnSettings;
						if (fcs) {
							for (j = 0; j < fcs.length; j++) {
								if (fcs[ j ].isGroupBy) {
									return true;
								}
							}
						}
					}
				}
			}

			for (i = 0; layout.columnLayouts && i < layout.columnLayouts.length; i++) {
				if (this._checkRenderLayoutsClearAll(layout.columnLayouts[ i ]) === true) {
					return true;
				}
			}
			return false;
		},
		_renderDialogGroupedColumn: function (column, layout) {
			var i, j, s, $li, liHTML, $buttonUngroup,
				o = this.options,
				self = this,
				css = this.css,
				key = column.key,
				$ul = this.grid.container()
				.find("#" + this.grid.id() + "_groupby_modalDialog_groupedcolumns ul"),
				buttonAscDescId = this.grid.id() + "_" + key + "_groupbydialog_groupedcolumns_buttonascdesc",
				buttonUngroupId = this.grid.id() + "_" + key + "_groupbydialog_groupedcolumns_buttonungroup",
				dir = "asc",
				gc = null;
			/* L.A. 03 October 2012 - Fixing bug #122446 - Group by dialog doesn"t look right when you group a couple of columns in IE8.
			 The cruel idea is to cause the IE8 to flush the dialog rendering by just reading the width value */
			this.grid.container().find("#" + this.grid.id() + "_groupby_modalDialog").css("width");
			if (!layout) {
				for (i = 0; i < self._tempGroupedColumns.length; i++) {
					if (self._tempGroupedColumns[ i ].key === key) {
						gc = self._tempGroupedColumns[ i ];
						dir = gc.dir;
						break;
					}
				}
			} else {
				s = self._tempSortingExpr;
				for (j = 0; j < s.length; j++) {
					if (s[ j ].fieldName === key &&
							(s[ j ].layout === layout ||
									(!layout && !s[ j ].layout))) {
						dir = s[ j ].dir;
						break;
					}
				}
			}
			$li = $("<li tabIndex='0'></li>")
				.attr("id", self.grid.id() + "_" + key + "_groupbydialog_grouped_li")
				.addClass(css.dialogGroupedItem);
			$li.appendTo($ul);
			/*this._insertColumnModalDialog($ul, $li, columnSetting.columnIndex); */
			liHTML = "<span id='" + buttonAscDescId + "' class='" +
				css.dialogButtonAsc + "' role='button' title='" +
				self._getLocaleValue("modalDialogCaptionButtonAsc") + "'" +
				" data-localeid='modalDialogCaptionButtonAsc' data-localeattr='title'>" +
				"	<span class='" + css.dialogButtonAscIcon + "'></span>" +
				"</span>" +
				"<span class='" + css.dialogGroupedColumnTextContainer + "'>" +
				column.headerText + "</span>" +
				"<button type='button' id='" + buttonUngroupId + "' class='" + css.dialogButtonUngroup +
				"' role='button' title='" + self._getLocaleValue("modalDialogCaptionButtonUngroup") + "'" +
				" data-localeid='modalDialogCaptionButtonUngroup' data-localeattr='title' aria-label='" +
				self._getLocaleValue("modalDialogCaptionButtonUngroup") + " " + column.headerText + "' >" +
				"	<span class='" + css.dialogButtonUngroupContainer + "'></span>" +
				"	<span class='ui-button-text' data-localeid='modalDialogCaptionButtonUngroup'>" +
					self._getLocaleValue("modalDialogCaptionButtonUngroup") + "</span>" +
				"</button>";
			$li.html(liHTML);
			$buttonUngroup = this.grid.container().find("#" + buttonUngroupId);
			self._setDialogButtonAscDesc((dir === "asc"), key);

			$li.on({
				keydown: function (e) {
					if (e.keyCode === $.ui.keyCode.ENTER || e.keyCode === $.ui.keyCode.SPACE) {
						$li.click();
						e.preventDefault();
						e.stopPropagation();
					}
				},
				click: function () {
					self._dialogButtonAscDescClick(key, layout);
				}
			});
			$buttonUngroup.on({
				keydown: function (e) {
					if (e.keyCode === $.ui.keyCode.ENTER || e.keyCode === $.ui.keyCode.SPACE) {
						e.target.click();
						e.preventDefault();
						e.stopPropagation();
					}
				},
				click: function (e) {
					var noCancel, $nextLi;
					/* M.H. 15 March 2012 Fix for bug #104449 */
					noCancel = self._trigger(self.events.modalDialogUngroupingColumn, e,
						{ key: key, layout: layout, owner: self });
					if (noCancel) {
						$li.remove();
						if (o.modalDialogGroupByOnClick === true) {
							self.ungroupByColumn(key, layout);
						} else {
							self._setGroupByTempExpr(key, false, "", layout);
						}
						$nextLi = self._renderDialogUngroupedColumn(column, layout);
						$nextLi.find(":focusable").first().trigger("focus");
						/* M.H. 19 March 2012 Fix for bug #105102 */
						if (self.grid.container().find("#" +
							self.grid.id() + "_groupby_modalDialog_groupedcolumns ul li").length === 0 &&
								self._isToRenderClearAllButton() === false) {
							self.grid.container().find("#" + self.grid.id() + "_groupbydialog_reset_button").remove();
						}
						/* M.H. 15 March 2012 Fix for bug #104449 */
						self._trigger(self.events.modalDialogUngroupColumn, e,
							{ key: key, layout: layout, owner: self, groupedColumns: self._tempGroupedColumns });
					}
					e.preventDefault();
					e.stopPropagation();
				},
				mouseover: function () {
					if (!$(this).hasClass(css.dialogButtonsHover)) {
						$(this).addClass(css.dialogButtonsHover);
					}
				},
				mouseout: function () {
					if ($(this).hasClass(css.dialogButtonsHover)) {
						$(this).removeClass(css.dialogButtonsHover);
					}
				}
			});
			return $li;
		},
		_dialogButtonAscDescClick: function (key, layout) {
			var o = this.options, noCancel,
				$buttonAscDesc = this.grid.container().find("#" + this.grid.id() + "_" +
				key + "_groupbydialog_groupedcolumns_buttonascdesc"),
				modalDialog = this._getModalDialog(),
				isAsc = $buttonAscDesc.data("isAsc"),
				dir = isAsc ? "desc" : "asc";
			/* M.H. 13 March 2012 Fix for bug #104705 */
			noCancel = this._trigger(this.events.modalDialogSortGroupedColumn, null,
				{ modalDialogElement: modalDialog, owner: this, key: key, isAsc: !isAsc, layout: layout });
			if (noCancel) {
					if (o.modalDialogGroupByOnClick === true) {
					this._setSortingTempExpr(key, dir, layout);
					this.grid.dataSource.settings.sorting.expressions =
						this._filterExpressionsByLayout(this._tempSortingExpr);
					this._setExprFormatter(this.grid.dataSource.settings.sorting.expressions);
						this._rebind();
					} else {
					this._setSortingTempExpr(key, dir, layout);
					}
				this._setDialogButtonAscDesc(!isAsc, key);
			}
		},
		_setDialogButtonAscDesc: function (isAsc, key) {
			var css = this.css,
				$buttonAscDesc = this.grid.container().find("#" + this.grid.id() + "_" +
				key + "_groupbydialog_groupedcolumns_buttonascdesc"),
				$spanIcon = $buttonAscDesc.find("span:eq(0)"),
				caption, localeAttrId;
			if (isAsc === true) {
				$buttonAscDesc
					.removeClass(css.dialogButtonDesc)
					.addClass(css.dialogButtonAsc);
				$spanIcon
					.removeClass(css.dialogButtonDescIcon)
					.addClass(css.dialogButtonAscIcon);
				caption = this._getLocaleValue("modalDialogCaptionButtonAsc");
				localeAttrId = "modalDialogCaptionButtonAsc";
			} else {
				$buttonAscDesc
					.removeClass(css.dialogButtonAsc)
					.addClass(css.dialogButtonDesc);
				$spanIcon
					.removeClass(css.dialogButtonAscIcon)
					.addClass(css.dialogButtonDescIcon);
				caption = this._getLocaleValue("modalDialogCaptionButtonDesc");
				localeAttrId = "modalDialogCaptionButtonDesc";
			}
			/* M.H. 13 March 2012 Fix for bug #104509 */
			$buttonAscDesc.data("isAsc", isAsc).attr("title", caption)
				.attr("data-localeid", localeAttrId);
		},
		_renderDialogButtonClearAll: function () {
			/* M.H. 8 March 2012 Fix for bug #103407 */
			if (this.options.modalDialogGroupByOnClick === true) {
				return;
			}
			var self = this,
				resetButtonId = self.grid.id() + "_groupbydialog_reset_button",
				modalDialog = this._getModalDialog(),
				$captionButtonContainer,
				$resetButton;
			if (this.grid.container().find("#" + resetButtonId).length === 0) {
				$captionButtonContainer = modalDialog[ this.options.dialogWidget ]("getCaptionButtonContainer");
				$resetButton = $("<button type='button'></button>")
					.attr("id", resetButtonId)
					.attr("data-localeid", "modalDialogClearAllButtonLabel")
					.appendTo($captionButtonContainer);
				$resetButton.igButton({
					labelText: self._getLocaleValue("modalDialogClearAllButtonLabel"),
					click: function (e) {
						var noCancel, $groupedUL, $ungroupedUL, layouts = [  ];
						noCancel = self._trigger(self.events.modalDialogButtonResetClick, e,
							{ modalDialogElement: modalDialog, owner: self });
						if (noCancel) {
							self._clearAllGroupedColumns();
							/* M.H. 12 March 2012 Fix for bug #104507 */
							self._tempSortingExpr = self.grid.dataSource.settings.sorting.expressions.slice(0);
							$groupedUL = self.grid.container()
								.find("#" + self.grid.id() + "_groupby_modalDialog_groupedcolumns ul");
							$ungroupedUL = self.grid.container()
								.find("#" + self.grid.id() + "_groupby_modalDialog_ungroupedcolumns ul");
							$groupedUL.empty();
							$ungroupedUL.empty();
							/* M.H. 22 March 2012 Fix for bug #105360 */
							self._tempSortingExpr = [  ];
							/* M.H. 23 March 2012 Fix for bug #105946 */
							self._tempOrderedGroupedCols = [  ];

							if (!self._currentTreeLayer) {
								self._renderColumnsDialog(self.grid.options.columns);
							} else {
								self._findLayout(self._currentTreeLayer, self._tempOptions, layouts);
								if (layouts.length > 0) {
									self._renderColumnsDialog(layouts[ 0 ].columns, self._currentTreeLayer);
								}
							}
							$(this).remove();
						}
					}
				});
			}
		},
		_renderDialogUngroupedColumn: function (column, layout) {
			var self = this, $li, $a,
				key = column.key,
				o = this.options,
				css = this.css,
				$ul = this.grid.container()
				.find("#" + this.grid.id() + "_groupby_modalDialog_ungroupedcolumns ul");
			$li = $("<li></li>")
				.attr("id", self.grid.id() + "_" + key + "_groupbydialog_grouped_li")
				.addClass(css.dialogUngroupedItem)
				.append("<span class='" + css.dialogUngroupedColumnsGroupByButton +
				"'><a href='#'></a></span> <span class='" + css.dialogUngroupedColumnsText +
				"'>" + column.headerText + "</span>");
			/*this._insertColumnModalDialog($ul, $li, columnSetting.columnIndex); */
			$li.appendTo($ul);
			$a = $li.find("a:first");
			$a.addClass(css.modalDialogSortByColumn);
			$a.html(self._getLocaleValue("modalDialogGroupByButtonText"));
			$a.attr("data-localeid", "modalDialogGroupByButtonText");
			$a.attr("aria-label", self._getLocaleValue("modalDialogGroupByButtonText") +
			" " + column.headerText);
			$li.on({
				click: function (e) {
					var noCancel, $nextLi;
					/* M.H. 15 March 2012 Fix for bug #104449 */
					noCancel = self._trigger(self.events.modalDialogGroupingColumn,
						e, { key: key, layout: layout, owner: self });
					if (noCancel) {
						$li.remove();
						if (o.modalDialogGroupByOnClick) {
							self.groupByColumn(key, layout);
						} else {
							/* M.H. 11 Mar 2014 Fix for bug #162907: GroupBy does not have option to set sort direction */
							self._setGroupByTempExpr(key, true, o.defaultSortingDirection, layout);
						}
						self._renderDialogButtonClearAll();
						$nextLi = self._renderDialogGroupedColumn(column, layout);
						$nextLi.find(":focusable").first().trigger("focus");
						self._renderDialogButtonClearAll();
						/* M.H. 15 March 2012 Fix for bug #104449 */
						self._trigger(self.events.modalDialogGroupColumn, e,
							{ key: key, layout: layout, owner: self, groupedColumns: self._tempGroupedColumns });
					}
					e.preventDefault();
					e.stopPropagation();
				}
			});
			return $li;
		},
		_setGroupAreaTextContent: function ($area) {
			var text = this._getLocaleValue("emptyGroupByAreaContent"),
				linkText = this._getLocaleValue("emptyGroupByAreaContentSelectColumns"),
				linkTextCaption = this._getLocaleValue("emptyGroupByAreaContentSelectColumnsCaption"),
				$a, self = this;

			/* modalDialog[ this.options.dialogWidget ]("openModalDialog"); */
			text = text.replace("{0}", "<a href='#' id='" + this.grid.id() +
				"_link_selectcolumns' title='" + linkTextCaption +
				"' data-localeid='emptyGroupByAreaContentSelectColumns' data-localeattr='title'>" +
				linkText + "</a>");
			$area.html(text);
			$a = this.grid.container().find("#" + this.grid.id() + "_link_selectcolumns");
			$a.on({
				click: function (e) {
					self.openGroupByDialog();
					e.preventDefault();
					e.stopPropagation();
				}
			});
		},
		_headerCellDragCancel: function () {
			/* we should always cancel the "cancelling" of the draggability of headers, done by features such as sorting */
			return false;
		},
		_headerCellRendered: function (event, args) {
			var groupby = this, cs, hg, hgTemp, isMultiColumnHeaderGrid = this.grid._isMultiColumnGrid;
			if (args.owner.id() !== this.grid.id()) {
				return;
			}
			/* M.H. 2 July 2012 Fix for bug #115940 */
			if (args.isMultiColumnHeader === true) {
				return;
			}
			/* M.H. 11 June 2012 Fix for bug #114220 */
			hg = groupby.grid.element.hasClass("ui-iggrid-root") ?
				groupby.grid.container() : groupby.grid.element.closest(".ui-iggrid-root");
			if (hg.length === 0) {
				hg = groupby.grid.container();
			} else {
				hgTemp = hg.closest(".ui-widget");
				if (hgTemp.length > 0) {
					hg = hgTemp;
				}
			}
			/* take all TH elements and attach draggable to them individually
			 take the column key and check if the column is allowed to participate in grouping */
			cs = this._getColumnSettingByKey(args.columnKey);
			/* M.H. 22 June 2015 Fix for bug 190689: On Ie8 when the feature chooser is enabled the header spans for two rows- one with the text and another for the feature chooser icon
			 in IE8 width 100 causes the header spans for 2 rows*/
			if (!$.ig.util.isIE || $.ig.util.browserVersion >= 9) {
				args.th.find(".ui-iggrid-headertext").css("width", "100%");
			}
			if ((cs && cs.allowGrouping) || !cs) {
				args.th.draggable({
					containment: hg,
					appendTo: hg,
					distance: 5,
					revert: "invalid",
					scroll: false,
					/* M.H. 12 Oct. 2011 Fix for bug #91090 */
					cancel: "div.ui-iggrid-indicatorcontainer",
					helper: function (event) {
						var th, helperDOM;
						if ($(event.target).is("span")) {
							groupby._spanDragging = true;
						} else {
							groupby._spanDragging = false;
						}
						th = $(event.target).closest("th");
						/* M.H. 11 July 2012 Fix for bug #115984 */
						helperDOM = th.clone()
						/* A.Y. Bug 91597. Adding "overflow: hidden" so that hiding indicators
						are not visible when dragging a column header */
							.css("overflow", "hidden")
							.width(th.width())
							.addClass("ui-widget ui-iggrid")
							/* M.H. 16 May 2012 Fix for bug #111507
							 L.A. 31 July 2012 Fixing bug #115961
							When the grid has width bigger than the screen and when you drag a column that was outside the initially visible area
							it appears smaller while you drag it to the drop area. */
							.wrap($("<div class='" + groupby.css.dragMarkup + "'/>").width(th.outerWidth()));
						if (isMultiColumnHeaderGrid) {
							helperDOM.height(th.height());
						}
						return helperDOM.parent();
					},
					opacity: groupby.options.labelDragHelperOpacity,
					/*
					cursorAt: {
					bottom: -5,
					top: 5,
					},
					*/
					drag: function (event, ui) {
						var groupbyarea;
						groupby._isDragging = true;
						groupbyarea = $(".ui-iggrid-groupbyarea", hg);
						if (!groupbyarea.hasClass("ui-iggrid-groupbyareahover") && !groupby._movingEnabled) {
							/* change mouse cursor to red (stop) */
							if (groupby._spanDragging) {
								ui.helper.find("span").css("cursor", "no-drop");
							} else {
								ui.helper.css("cursor", "no-drop");
							}
						} else {
							if (groupby._spanDragging) {
								ui.helper.find("span").css("cursor", "move");
							} else {
								ui.helper.css("cursor", "move");
							}
						}
					},
					stop: function () {
						groupby._isDragging = false;
					}
				}).on({
					mouseover: groupby._headerMouseOverHandler,
					mouseout: groupby._headerMouseOutHandler
				});
				/* if this is a child grid TH that we are dropping, we also need to encode
				 the layout key as a data-* attribute */
				if (args.owner.element.attr("data-childgrid")) {
					args.th
						.attr("data-layout", args.owner.options.key)
						.attr("data-grid-id", args.owner.element.attr("id"));
				}
			}
		},
		_getColumnSettingByKey: function (key) {
			var i;
			for (i = 0; i < this.options.columnSettings.length; i++) {
				if (this.options.columnSettings[ i ].columnKey === key) {
					return this.options.columnSettings[ i ];
				}
			}
		},
		/* intercepting renderRecords directly*/
		_renderRecords: function (ui, args) {
			if (args.owner.id() !== this.grid.id()) {
				return;
			}
			if (this.options.groupedColumns.length > 0) {
				/* we are going to render the rows ourselves */
				this._renderRecordsInternal(args);
			} else {
				return true;
			}
			return false;
		},
		_recordsRendered: function (ui, args) {
			var currentScrollTop = $(window).scrollTop();
			if (!args.tbody.is(":visible")) {
				args.tbody.css("display", "");
			}
			if (this._scrolltop !== 0 && currentScrollTop !== 0 && this._scrolltop !== currentScrollTop) {
				$(window).scrollTop(this._scrolltop); /* restore the scrolltop */
			}
		},
		_generateGroupByRowsMarkup: function (ds, start, end) {
			var i, html = "", dsRow, rowHtml, idx, pre, app, grid = this.grid, dataRecCount = 0;
			for (i = start; i <= end; i++) {
				dsRow = ds[ i ];
				if (!dsRow.__gbRecord && !dsRow.__gbSummaryRecord) {
					rowHtml = grid._renderRecord(dsRow, i, false, dataRecCount);
					dataRecCount++;
					idx = rowHtml.indexOf(">") + 1;
					pre = rowHtml.substring(0, idx);
					app = rowHtml.substring(idx);
					html += pre + "<td class=\"" + this.css.nonGroupRowEmptyCell +
									"\" data-skip=\"true\" tabindex=\"" + this.grid.options.tabIndex + "\"></td>" + app;
				} else if (!dsRow.__gbRecord) {
					html += this._renderSummaryRecord(dsRow, i);
				} else {
					html += this._renderGroupRow(dsRow, i);
				}
			}
			return html;
		},
		_renderRecordsInternal: function (args) {
			/* iterate all records in the data source instead of rendered table rows */
			var grid = this.grid, ds, noCancel = true, dataSkipWidth = 0, scrollContainer,
				start, end, vrtWnd,
				tbody = grid.element.children("tbody"), html, $thDataSkip;
			/* M.H. 8 Oct 2014 Fix for bug #182146: When Grouping in the hierarchical grid, rowsRendered is fired before rowsRendering */
			noCancel = grid._trigger(grid.events.rowsRendering, null, args);
			if (noCancel) {
				ds = this._getDataView();
				if (this._colspan === undefined || this._colspan === null) {
					this._determineColspan();
				}
				/* we need to insert group by rows and indentation cells based on the group #
				 iterate through all rendered TRs */
				if (!grid.headersTable().find("thead tr th").hasClass("ui-iggrid-expandheadercellgb")) {
					$thDataSkip = $("<th></th>").prependTo(grid.headersTable().find("thead tr:nth-child(1)"))
						.addClass(this.css.expandHeaderCellGroupBy)
						.addClass(this.css.headerExtraCell)
						.attr("data-skip", true);
					if (grid._isMultiColumnGrid) {
						$thDataSkip.attr("rowspan", grid._maxLevel + 1);
					}
				}
				tbody.show();
				/*Verify bounds - start*/
				if (this.grid.options.virtualization) {
					vrtWnd = args.vrtWnd;
					start = vrtWnd.start;
					end = vrtWnd.end;
					if (start === undefined) { //no params => render all
						start = 0;
						end = ds.length - 1;
							}
					if (start !== undefined && end === undefined) {
						end = start;
						if (end > ds.length - 1) {
							end = ds.length - 1;
						}
						start = 0;
						}
					if (start < 0 || start > ds.length - 1) {
						start = 0;
						grid._startRowIndex = 0;
						}
					if (!start) {
						grid._virtualRowCount = grid._determineVirtualRowCount();
						if (grid._virtualRowCount > ds.length) {
							grid._virtualRowCount = ds.length;
						}
						end = grid._virtualRowCount;
					} else if (start >= end) {
						/* M.H. 13 Jun 2016 Fix for bug 222905: Expand and collapse grouped rows when virtualization is enabled causes data to disappear */
						grid._virtualRowCount = grid._determineVirtualRowCount();
						end = start + grid._virtualRowCount;
					}
					if (end > ds.length - 1) {
						end = ds.length - 1;
									}
					if (!start && !end && ds.length) {
						grid._virtualRowCount = grid._determineVirtualRowCount();
						grid._totalRowCount = grid._getTotalRowCount();
						if (grid._virtualRowCount > grid._totalRowCount) {
							grid._virtualRowCount = grid._totalRowCount;
					}
						end = grid._virtualRowCount - 1;
					}
						} else {
					start = 0;
					end = ds.length - 1;
							}
				this._startRowIndex = start;
				this._endRowIndex = end;
				/*Verify bounds - end*/
				html = this._generateGroupByRowsMarkup(ds, start, end);
				this._expandedRowCount = 0;
					if (window.MSApp === undefined) {
						tbody.html(html);
					} else {
						MSApp.execUnsafeLocalFunction(function () {
							tbody.html(html);
						});
					}
					/*A.Y. when the grid has no width the container width should be recalculated
					to account for the extra cell that is added for the group by */
					if (grid.options.width === null) {
						grid._setContainerWidth(grid.container());
					} else {
						grid._updateGridContentWidth();
					}

					/*M.K. persist virtual scroll top */
					if (grid._persistVirtualScrollTop && grid._prevFirstVisibleTROffset) {
						if (grid.options.virtualization !== true &&  grid.options.rowVirtualization !== true) {
						grid.scrollContainer()[ 0 ].scrollTop = grid._prevFirstVisibleTROffset;
					}
				}

				scrollContainer = grid._virtualcontainer().length > 0 ?
					grid._virtualcontainer() : grid.scrollContainer();
				/* M.K. Fix for bug 186470: Horizontal scrollbar is not updated when grouping columns with continuous virtualization enabled */
				if (this.options.groupedColumns.length > 0 && scrollContainer.length > 0 &&
					grid.element.width() > scrollContainer.width() &&
					(grid.options.virtualization === true || grid.options.rowVirtualization === true)) {
					$(grid.element).find(">colgroup>col[ data-skip=true ]").each(function () {
						dataSkipWidth += parseInt(this.style.width, 10);
					});
					grid._setGridContentWidth(grid._calculateContainerWidth(false) + dataSkipWidth);
				}
				tbody.find("[data-id='" + this._focusCellId + "']")
					.find(">td[gbexpandcell]")
					.trigger("focus");
				this._focusCellId = null;
				/* M.H. 1 Dec 2016 Fix for bug 229411: When GroupBy and Virtualization is enabled and rows are added/deleted the scrollbar does not update */
				grid._buildVirtualDomForContinuousVirtualization();
				/* S.S. Bug #107178 After rendering all rows GroupBy should throw rowsRendered event
				 for the grid so other features can do rendering-specific actions*/
				this.grid._trigger(this.grid.events.rowsRendered, null, { owner: this.grid, tbody: tbody });
			}
		},
		_encodeSummaryParams: function (owner, params) {
			var cs = this.options.columnSettings, i, j, key;
			for (i = 0; i < cs.length; i++) {
				if (cs[ i ].summaries && cs[ i ].summaries.length > 0) {
					for (j = 0; j < cs[ i ].summaries.length; j++) {
						key = "gs(" + cs[ i ].columnKey + ")";
						if (params.extraParams[ key ]) {
							params.extraParams[ key ] = params.extraParams[ key ] +
								"," + cs[ i ].summaries[ j ].summaryFunction;
						} else {
							params.extraParams[ key ] = cs[ i ].summaries[ j ].summaryFunction;
						}
					}
				}
			}
		},
		_getCountFromMetadata: function (contents, gcval, idval) {
			var n, mdata = this.grid.dataSource.metadata(this.options.resultResponseKey),
				k, nVal, mul = 1, t;
			if (mdata && mdata[ gcval ]) {
				k = mdata[ gcval ];
				for (n in k) {
					if (k.hasOwnProperty(n)) {
						/* we need to convert the metadata value based on the column"s type
							bool and number are the ones that are tricky. */
						t = this.grid.columnByKey(gcval).dataType;
						nVal = n;
						if ($.ig.util.getType(n) === "string") {
							if (t === "bool") {
								nVal = n.toLowerCase() === "true" ? true : false;
							} else if (t === "number") {
								nVal = mul * n;
							}
						}
						if ((idval !== null && idval !== undefined && !idval.length && (idval === nVal * mul)) ||
							nVal === idval) {
							contents = contents.replace(new RegExp("__sum__", "g"), k[ n ]);
						}
					}
				}
			}
			return contents;
		},
		_calcRealSummary: function (contents, gcval, idval, subdata, allGroupData) {
			var n, k, i, cs, j, mdata = this.grid.dataSource.metadata(this.options.resultResponseKey),
				o, str = contents, val, found = false, mul = 1, t, kVal;
			n = this.grid.dataSource.data();
			/* scenario 1. check if summaries aren"t coming from the server*/
			if (mdata) {
				str = this._getCountFromMetadata(str, gcval, idval);
				cs = this.options.columnSettings;
				for (i = 0; i < cs.length; i++) {
					for (j = 0; j < cs[ i ].summaries.length; j++) {
						/* get the summary from the metadata */
						o = mdata[ cs[ i ].columnKey + "_" + cs[ i ].summaries[ j ].summaryFunction ];
						/* find the object whose key is equal to idval*/
						for (k in o) {
							if (o.hasOwnProperty(k)) {
								/* we need to convert the metadata value based on the column"s type
								 bool and number are the ones that are tricky. */
								t = this.grid.columnByKey(gcval).dataType;
								if (t === "bool" && $.ig.util.getType(k) === "string") {
									kVal = k.toLowerCase() === "true" ? true : false;
								} else if (t === "number" && $.ig.util.getType(k) === "string") {
									kVal = mul * k;
								} else {
									kVal = k;
								}
								if ((idval !== null && !idval.length && (idval === kVal * mul)) || kVal === idval) {
									val = o[ k ];
									val = $.ig.formatter(val, "number", this.options.summarySettings.summaryFormat);
									/* ensure that we support mixed summaries - both remote (coming in metadata from the server), as well as local
									str = str.replace(cs[ i ].columnKey + cs[ i ].summaries[ j ].summaryFunction + "$$value$$", val);
									 custom summaries may only exist and be calculated on the client*/
									if (cs[ i ].summaries[ j ].customSummary === undefined ||
										cs[ i ].summaries[ j ].customSummary === null) {
										/*found = true;*/
										str = str.replace(cs[ i ].columnKey +
											cs[ i ].summaries[ j ].summaryFunction + "$$value$$", val);
									}
								}
							}
						}
					}
				}
				/* ensure that we support mixed summaries - both remote (coming in metadata from the server), as well as local
				if (found) {
					return str;
				}*/
			}
			if (!found || (this.grid._getDataView().length < n.length)) {
				/* we still need to call this, cause there may be local summaries to consider. the difference to the previous implementation */
				/* is that we have already replaced th ones calculated on the server, so this is safe.  */
				return this._summaries(str, subdata, gcval, allGroupData);
			}
		},
		getGroupedData: function (data, colKey, idval) {
			/* Get grouped data by value for the specific column. NOTE: Before calling this function the data(that is passed as an argument) should be sorted by colKey.

			```
				// Sort the data in the grid's data source
				var ds = $(".selector").data("igGrid").dataSource, records;
				ds.sort([{fieldName: "MakeFlag"}], "asc");

				// Get all the records that have MakeFlag=true
				records = $(".selector").igGridGroupBy("getGroupedData", ds.dataView(), "MakeFlag", true);
			```
			paramType="array" optional="false" data (sorted by colKey) that is used to get the records from.
			paramType="string" optional="false" key of the column for which grouping will be applied.
			paramType="string" optional="true" value of the column by which grouping will be applied.
			returnType="array" returns array of data records grouped by the column's value.			*/
			var i, len, res, ds = this.grid.dataSource,
				gbData = ds.groupByData(),
				vgbData = ds.visibleGroupByData();
			res = ds._generateGroupByData(data,
					[{ fieldName: colKey, isGroupBy: true }]);
			if (idval !== undefined) {
				len = res.length;
				for (i = 0; i < len; i++) {
					if (res[ i ].val === idval) {
						res = res[ i ].recs;
					break;
				}
			}
				}
			this._gbData = gbData;
			this._vgbData = vgbData;
			return res;
		},
		_settingFromKey: function (key) {
			var cs, j;
			for (j = 0; j < this.options.columnSettings.length; j++) {
				if (this.options.columnSettings[ j ].columnKey === key) {
					cs = this.options.columnSettings[ j ];
				}
			}
			return cs;
		},
		_renderGroupRow: function (gbRec, rowInd) {
			var expcell, textcell, col, tr,
				val = gbRec.val,
				classAttr = this.grid._addCellStyle(gbRec),
				collapsed = gbRec.collapsed,
				field = gbRec.fieldName,
				indent = gbRec.level,
				colCustomSetting  = this._settingFromKey(field),
				customName = colCustomSetting.customGroupName,
				margin = indent > 0 ? parseInt(this.options.indentation, 10) * indent : 0,
				cscol, htext, text, state, css, i, cs = this.options.columnSettings,
				shtml = "", tmpl, title, j, hide = false;
			if (!collapsed) {
				css = this.css.groupByExpandCellExpanded;
				title = this._getLocaleValue("collapseTooltip");
			} else {
				css = this.css.groupByExpandCellCollapsed;
				title = this._getLocaleValue("expandTooltip");
				if (indent > 0 && !this.grid.options.virtualization) {
					hide = true;
				}
			}
			if (this.options.expansionIndicatorVisibility) {
				/*L.A. 04 May 2012 - Fixing bug #Bug 107316 - The icon in the expander cell is misaligned to the left side of the cell*/
				expcell = "<td class='" + this.css.groupByExpandColumn +
						classAttr.replace(/class=\"/, "").replace(/\"/, "") +
					"' gbexpandcell='1'" +
					" tabindex='" + this.grid.options.tabIndex +
					"'><span class='ui-iggrid-expandbuttoncontainer-group-by' style='margin-left:" +
					margin + "px;'><span class='" + css + "' title='" + title + "'" +
					"data-localeid='" + (collapsed ? "expandTooltip" : "collapseTooltip") + "'" +
					"data-localeattr='title'" +
					"></span></span></td>";
			} else {
				expcell = "<td class='" + this.css.groupByExpandColumn +
							classAttr.replace(/class=\"/, "").replace(/\"/, "") +
							"' gbexpandcell='1'></td>";
			}
			/*text = this.grid.columnByKey(field).headerText + ": " + val + " (__sum__)";
			 default template:  "${key}: ${val} (${count})"*/
			tmpl = this.options.groupedRowTextTemplate;
			/* M.H. 15 May 2012 Fix for bug #111450*/
			col = this.grid.columnByKey(field);
			if (colCustomSetting && colCustomSetting.groupLabelFormatter) {
				if (typeof (colCustomSetting.groupLabelFormatter) === "function") {
					val = colCustomSetting.groupLabelFormatter(val);
				} else {
					val = window[ colCustomSetting.groupLabelFormatter ](val);
				}
			} else if (this.options.useGridColumnFormatter === true) {
				/* L.A. 17 October 2012 - Fixing bug #123215 The group rows of a grouped checkbox column are too large*/
				val = this.grid._renderCell(val,
											col,
											gbRec.recs && gbRec.recs.length ? gbRec.recs[ 0 ] : null,
											" ");
			}
			/* M.H. 6 Mar 2015 Fix for bug 189752: groupedRowTextTemplate template tokens are only evaluated once*/
			tmpl = tmpl.replace(new RegExp("\\$\\{key\\}", "g"), col.headerText);
			if (customName) {
				text = tmpl.replace(new RegExp("\\$\\{val\\}", "g"), customName)
							.replace(new RegExp("\\$\\{count\\}", "g"), "__sum__");
			} else {
				text = tmpl.replace(new RegExp("\\$\\{val\\}", "g"), val)
					.replace(new RegExp("\\$\\{count\\}", "g"), "__sum__");
			}
			if (!collapsed) {
				state = "expanded";
			} else {
				state = "collapsed";
			}
			/* we need to check if there are summaries, and if renderSummariesInGroupRow = true
			if (this.options.summarySettings.renderSummariesInGroupRow) {
			 create a template for the summaries*/
			for (i = 0; i < cs.length; i++) {
				/* M.H. 19 Apr 2016 Fix for bug 218306: Column key is displayed instead of column header text  in the grouping summary row when summaries are enabled*/
				if (cs[ i ].columnKey !== field) {
					cscol = this.grid.columnByKey(cs[ i ].columnKey);
					htext = cscol ? cscol.headerText : cs[ i ].columnKey;
				} else {
					htext = col.headerText;
				}
				for (j = 0; j < cs[ i ].summaries.length; j++) {
					shtml += " " + htext + " " +
						(cs[ i ].summaries[ j ].text || cs[ i ].summaries[ j ].summaryFunction) + " " +
						cs[ i ].columnKey + cs[ i ].summaries[ j ].summaryFunction + "$$value$$";
					if (j !== cs[ i ].summaries.length - 1) {
						shtml += this.options.summarySettings.multiSummaryDelimiter;
					}
				}
			}
			text += shtml;
			textcell = "<td data-gbsummary='true' colspan='" + this._colspan +
				"' tabindex='" + this.grid.options.tabIndex + "'" +
				classAttr + ">" + text + "</td>";
			tr = "<tr class='" + this.grid.css.recordClass +
				" " + this.css.groupedRow + "' data-grouprow='true' data-state='" +
				state + "' data-glevel='" + indent + "'" + //(hide ? " style='display:none;'" : "") +
				" aria-expanded='" + (!collapsed ? "true" : "false") + "'" +
				" aria-describedby='" + this.grid.id() + "_" + col.key + "'" +
				" title='" + this._getLocaleValue("summaryRowTitle") + "'" +
				" data-localeid='summaryRowTitle'" +
				" data-localeattr='title'" +
				" data-id='" + gbRec.id + "'" +
				" data-row-idx='" + rowInd + "'" +
							" tabindex='" + this.grid.options.tabIndex +
				"' >" + expcell + textcell + "</tr>";
			tr = this._calcRealSummary(tr, gbRec.fieldName, gbRec.val, gbRec.recs, gbRec.recs);
			tr = tr.replace(new RegExp("__sum__", "g"), gbRec.recs.length);
			return tr;
		},
		_getSummaryIconTitle: function (colHeader, groupVal) {
			return this._getLocaleValue("summaryIconTitle")
				.replace("{0}", colHeader)
				.replace("{1}", groupVal);
		},
		_renderSummaryRecord: function (gbRec, rowInd) {
			var grid = this.grid,
				cols = grid.options.columns,
				indent = gbRec.level - 1,
				margin = indent > 0 ? parseInt(this.options.indentation, 10) * indent : 0,
				tr = "",
				groupVal = gbRec.groupValue,
				colIndex, summIndex, summLabel, summValue, colSetting, i,
				emptyCells, compareFunc, col, cscol, colKey, colHeader, summaryIconTitle;

			tr += "<tr class='" + this.grid.css.recordClass + " " + this.css.summaryRow + "'" +
					" role='row'" +
					" aria-describedby='" + this.grid.id() + "_" + gbRec.id.split(":")[ indent * 2 ] + "'" +
					" aria-label='summaryrow" + "'" +
					" data-summaryrow='true' " +
					" data-glevel='" + (gbRec.level - 1) + "'" +
					" data-id='" + gbRec.id + "_" + gbRec.position + "Summary" + "'" +
					" data-row-idx='" + rowInd + "'" +
					" tabindex='" + grid.options.tabIndex + "'" +
					">";

			/* Get group column header and group value */
			colKey = gbRec.id.split(":")[ indent * 2 ];
			cscol = this.grid.columnByKey(colKey);
			colHeader = cscol ? cscol.headerText : colKey;
			if (cscol && (cscol.dataType === "date" || cscol.dataType === "time")) {
				groupVal = new Date(parseInt(groupVal, 10));
			}
			groupVal = this.grid._renderCell(groupVal, cscol);
			summaryIconTitle = this._getSummaryIconTitle(colHeader, groupVal);

			/* Add icon cell */
			tr += "<td class='" + this.css.groupBySummaryIconColumn + "'" +
					" gbsummaryiconcell='1" + "'" +
					" tabindex='" + this.grid.options.tabIndex + "'" +
					" title='" + summaryIconTitle + "'" +
					" data-skip='true'" +
					" data-colheader='" + colHeader + "'" +
					" data-groupval='" + groupVal + "'" +
					">" +
						"<span class='ui-iggrid-summaryiconcontainer-group-by'>" +
							"<span class='" + this.css.groupBySummaryIcon + "' style='margin-left:" + margin + "px;'>" +
							"</span>" +
						"</span>" +
					"</td>";

			/* Add empty cells between the icon cell(already data-skip) and the summary cells. For example in case of RowSelectors colspan doesn't work with ColumnMoving. */
			emptyCells = this.grid.headersTable().find("colgroup").children("[ data-skip ]").length - 1;
			for (i = 0; i < emptyCells; i++) {
				tr += "<td class='" + this.css.groupBySummaryEmptyCellColumn + "'" +
						" gbsummaryemptycell='1'" +
						" tabindex='" + this.grid.options.tabIndex + "'></td>";
			}

			compareFunc = function (target) {
				return target.columnKey === col.key;
			};
			for (colIndex = 0; colIndex < cols.length; colIndex++) {
				col = cols[ colIndex ];
				if (col.hidden) {
					continue;
				}

				tr += "<td class='" + this.css.groupBySummaryColumn + "'" +
						" role='gridcell'" +
						" aria-describedby='" + this.grid.id() + "_" + cols[ colIndex ].key + "'" +
						" gbsummarycell='1'" +
						" tabindex='" + grid.options.tabIndex + "'>";

				if (!gbRec.summaries[ col.key ]) {
					/* There are no summaries for this column */
					tr += "</td>";
					continue;
				}

				for (summIndex = 0; summIndex < gbRec.summaries[ col.key ].length; summIndex++) {
					colSetting = this.options.columnSettings.filter(compareFunc);

					summValue = gbRec.summaries[ col.key ][ summIndex ];
					summLabel = colSetting[ 0 ].groupSummaries[ summIndex ].label;

					/* Before we apply format and the column type is 'date'/'time' we need to transform the value */
					if ((col.dataType === "date" || col.dataType === "time") &&
						colSetting[ 0 ].groupSummaries[ summIndex ].applyFormat) {
						summValue = new Date(parseInt(summValue, 10));
					}
					/* Apply format if it is enabled for the summary */
					if (colSetting[ 0 ].groupSummaries[ summIndex ].applyFormat &&
							!colSetting[ 0 ].groupSummaries[ summIndex ].format) {
						summValue = this.grid._renderCell(summValue, col);
					} else if (colSetting[ 0 ].groupSummaries[ summIndex ].applyFormat &&
								colSetting[ 0 ].groupSummaries[ summIndex ].format) {
						summValue = $.ig.formatter(summValue,
													col.dataType,
													colSetting[ 0 ].groupSummaries[ summIndex ].format);
					}

					/* Apply template */
					tr += "<div style='margin: 0'>" +
								colSetting[ 0 ].groupSummaries[ summIndex ].summaryTemplate
									.replace("{label}", summLabel)
									.replace("{value}", summValue) +
							"</div>";
				}
				tr += "</td>";
			}
			tr += "</tr>";

			return tr;
		},
		_renderNewRow: function (rec) {
			var tbody = this.grid.element.children("tbody"),
				dataRows = tbody.children("tr:not([ data-container='true' ],[ data-grouprow='true' ])"),
				index = dataRows.length, row;
			row = $(this.grid._renderRecord(rec, index));
			dataRows.last().find("td." + this.css.nonGroupRowEmptyCell)
				.removeClass(this.css.groupByLastEmptyCell);
			if (this.groupByColumns().length > 0) {
				$("<td></td>")
					.addClass(this.css.nonGroupRowEmptyCell)
					.addClass(this.css.groupByLastEmptyCell)
					.attr("tabindex", this.grid.options.tabIndex)
					.attr("data-skip", true)
					.prependTo(row);
			}
			/* M.H. 1 Dec 2016 Fix for bug 229411: When GroupBy and Virtualization is enabled and rows are added/deleted the scrollbar does not update */
			if (this.grid.options.virtualization) {
				this.grid._buildVirtualDomForContinuousVirtualization();
			}
			/* K.D. October 8th, 2013 Bug #154311 Exception when adding new row into grouped table in WinJS*/
			MSApp.execUnsafeLocalFunction(function () {
				tbody.append(row);
			});
		},
		_summaries: function (contents, data, gcval, allGroupData) {
			var i, j, cs = this.options.columnSettings, s, ret = contents, arr, val, argsData;
			/* check what summaries need to be applied
			 the format is: columnKey_summaryFunction$$value$$
			 nothing to calculate*/
			if (contents && contents.indexOf && contents.indexOf("$$value$$") === -1) {
				return contents;
			}
			for (i = 0; i < cs.length; i++) {
				/*if (cs[ i ].columnKey === gcval) {*/
				s = cs[ i ].summaries;
				if (s.length > 0) {
					arr = this._arr(cs[ i ].columnKey, data);
					for (j = 0; j < s.length; j++) {
						if (s[ j ].summaryFunction === "custom") {
							argsData = {
								dataRecords: data,
								array: arr,
								key: gcval,
								allGroupData: allGroupData
							};
						} else {
							argsData = arr;
						}
						val = $.ig.calcSummaries(s[ j ].summaryFunction, argsData, s[ j ].customSummary);
						var dType = this.grid.columnByKey(cs[ i ].columnKey).dataType;
						switch (dType) {
							case "date":
								val = $.ig.formatter(new Date(val), "date", $.ig.regional.defaults.datePattern);
								break;
							case "time":
								val = $.ig.formatter(new Date(val), "time", $.ig.regional.defaults.timePattern);
								break;
							case "dateTime":
								val = $.ig.formatter(new Date(val), "dateTime", $.ig.regional.defaults.dateTimePattern);
								break;
							default: val = $.ig.formatter(val, "number", this.options.summarySettings.summaryFormat);
						}
						ret = ret.replace(cs[ i ].columnKey + s[ j ].summaryFunction + "$$value$$", val);
					}
				}
				/*}*/
			}
			return ret;
		},
		_arr: function (key, data) {
			var arr = [  ], i;
			for (i = 0; i < data.length; i++) {
				arr.push(data[ i ][ key ]);
			}
			return arr;
		},
		/* dataEmpty follows dataRendering and is invoked when the tbody is emptied
		 this is necessary because jQuery automatically "shows" the elements that have been
		 emptied, which is not correct. */
		_dataEmpty: function (event, args) {
			var indent = 0, indentation = parseInt(this.options.indentation, 10),
				$cntnr,
				gcols = this.options.groupedColumns;
			if (args.owner.id() !== this.grid.id()) {
				return;
			}
			if (gcols.length > 0) {
				/*args.tbody.hide(); */
				indent += indentation * this.options.groupedColumns.length;
				/* M.H. 25 Sep 2013 Fix for bug #153365: GroupBy option "indentation" does not work with percentages */
				if (this.options.indentation && this.options.indentation.indexOf &&
						this.options.indentation.indexOf("%") >= 0) {
					indent = this.options.indentation;
				}
				this._indent = indent;
				/* M.H. 6 Apr 2016 Fix for bug 217266: [ IgGrid ] rowVirtualization property is not compatible with Hidden column*/
				this._addOrUpdateDataSkipCol(indent);
			}
			$cntnr = this.grid.container();
			if (this._isgroup !== null && this._isgroup !== undefined &&
				$cntnr.length && $cntnr[ 0 ].style.width && !this.grid.options.width) {
				if (this._isgroup === true) {
					/* M.H. 11 April 2012 Fix for bug #108399 */
					if (this.grid.options.virtualization !== true) {
						$cntnr.width(parseInt($cntnr.width(), 10) + indentation);
					}
					/*} else if (this.options.groupedColumns.length > 0) {*/
				} else {
					$cntnr.width(parseInt($cntnr.width(), 10) - indentation);
					indentation *= -1;
				}

				/*I.I. bug fix for 107222*/
				if (this.grid.options.virtualization === true &&
					this.grid.options.virtualizationMode === "continuous") {
					this.grid._setDisplayContainerWidth(this.grid._getDisplayContainerWidth() + indentation);
					this.grid._setVHeadersWidth(this.grid._getVHeadersWidth() + indentation);
				}

				this._isgroup = null;
			}
			this._tbody = args.tbody;
			if (!this._isgroup && this.groupByColumns().length > 0) {
				this._groupAreaList();
			}
			event.stopPropagation();
		},
		_checkGroupExists: function (key) {
			var exists = false, i;
			for (i = 0; i < this.options.groupedColumns.length; i++) {
				if (this.options.groupedColumns[ i ].key === key) {
					exists = true;
					break;
				}
			}
			return exists;
		},
		_groupBy: function (event, th) {
			/* fire groupedColumnsChanging*/
			var noCancel, key, layout, cgrid, eArgs, exists = false;
			/* check for the data-layout attribute*/
			layout = th.attr("data-layout");
			if (layout) {
				/*I.I. bug fix for 108342 */
				/* find the layout object. layouts must have unique keys */
				cgrid = this.grid.container().find("#" + th.attr("data-grid-id")).data("igGrid");
				key = cgrid.options.columns[ th.data("columnIndex") ].key;
			} else {
				/* M.H. 13 Feb 2013 Fix for bug #131796 */
				if (th.data("columnIndex") === null || th.data("columnIndex") === undefined) {
					return;
				}
				key = this.grid.options.columns[ th.data("columnIndex") ].key;
				cgrid = this.grid;
			}
			/* check if the groupedColumns collection doesn"t already contain that entry */
			if (!layout) {
				exists = this._checkGroupExists(key);
			}
			if (exists) {
				return;
			}
			eArgs = {
				owner: this,
				groupedColumns: this.options.groupedColumns,
				key: key,
				layout: layout,
				grid: cgrid,
				triggeredBy: "dragAndDrop"
			};
			noCancel = this._trigger(this.events.groupedColumnsChanging, event, eArgs);
			if (noCancel) {
				this.groupByColumn(key, layout);
				/* fire groupedColumnsChanged */
				this._trigger(this.events.groupedColumnsChanged, event, eArgs);
			}
		},
		groupByColumns: function () {
			/* Adds a column to the group by columns list, executes the group by operation and updates the view.
			```
				var groupedColumns = $(".selector").igGridGroupBy("groupByColumns");
			```
			returnType="object" returns the currently grouped columns collection
			*/
			/*A.T. 12 March 2012 - fix for bug #101236 */
			var gc = [  ];
			if (this._hierarchical) {
				/*this._allGroupedCols(gc); */
				/* we need to preserve the order in which columns were dragged */
				/*A.T. 21 March 2012 - bug #91992 - we want to preserve the original order of dragging to the groupby area or grouping programmatically */
				gc = this._orderedGroupedCols;
			} else {
				gc = this.options.groupedColumns;
			}
			return gc;
		},
		/*A.T. 28 March 2012 - fix for Bug #106918 */
		/* ensure order is correct both within the hierarchy as well as the layouts themselves */
		_ensureLabelsOrder: function (from, to, layout) {
			var i, key = layout ? layout.key : null;
			for (i = 0; i < from.length; i++) {
				if ((from[ i ].layout === key || (!from[ i ].layout && !key)) && !this._exists(to, from[ i ])) {
					to.push(from[ i ]);
				}
			}
			for (i = 0; layout.columnLayouts && i < layout.columnLayouts.length; i++) {
				this._ensureLabelsOrder(from, to, layout.columnLayouts[ i ]);
			}
		},
		_exists: function (arr, layout) {
			var i;
			for (i = 0; i < arr.length; i++) {
				if ((arr[ i ].layout === layout.layout || (!arr[ i ].layout && !layout.layout)) &&
					arr[ i ].key === layout.key) {
					return true;
				}
			}
			return false;
		},
		_findLayout: function (layout, opts, layouts) {
			var i;
			if (opts.key === layout) {
				/*return opts; */
				layouts.push(opts);
			} else if (!layout) {
				layouts.push(this.grid.options);
			} else {
				for (i = 0; opts.columnLayouts && i < opts.columnLayouts.length; i++) {
					this._findLayout(layout, opts.columnLayouts[ i ], layouts);
				}
			}
			/*return opts; */
		},
		_isGroupColumn: function (key, layout, gc) {
			/* check in collection gc - grouped columns whether there is such column with the specified key and layout */
			var i, gcLen = gc.length;
			for (i = 0; i < gcLen; i++) {
				if (gc[ i ].key === key && gc[ i ].layout === layout) {
					return true;
				}
			}
			return false;
		},
		_allGroupedCols: function (gc) {
			var i, j, key, layout, isToAdd;
			for (i = 0; i < this.options.groupedColumns.length; i++) {
				key = this.options.groupedColumns[ i ].key;
				layout = this.options.groupedColumns[ i ].layout;
				isToAdd = true;
				for (j = 0; j < gc.length; j++) {
					if (key === gc[ j ].key && layout === gc[ j ].layout) {
						this.options.groupedColumns[ i ] = gc[ j ];
						isToAdd = false;
						break;
					}
				}
				if (isToAdd) {
					gc.push(this.options.groupedColumns[ i ]);
				}
			}
			this._addGroupsRecursive(gc, this.grid.options.columnLayouts);
		},
		_addGroupsRecursive: function (gc, layouts) {
			var i, j, gb, col, k, persist;
			if (!layouts) {
				return;
			}
			for (i = 0; i < layouts.length; i++) {
				for (j = 0; layouts[ i ].features && j < layouts[ i ].features.length; j++) {
					if (layouts[ i ].features[ j ].name === "GroupBy") {
						gb = layouts[ i ].features[ j ];
						break;
					}
				}
				if (gb) {
					persist = (gb.persist || this.options.persist);
					for (j = 0; gb.columnSettings && gb.columnSettings.length &&
						j < gb.columnSettings.length; j++) {
						if (gb.columnSettings[ j ].isGroupBy) {
							/* M.H. 27 Feb 2014 Fix for bug #165349: Grouping a column in child layout with persitance enabled cause the grouping of the same column to be done twice */
							/* we should ensure that there isn"t added the same grouped column(with the same key and layout) twice in gc collection */
							if (persist && gb.columnSettings[ j ].columnKey) {
								if (this._isGroupColumn(gb.columnSettings[ j ].columnKey, layouts[ i ].key, gc)) {
									continue;
								}
							}
							for (k = 0; k < layouts[ i ].columns.length; k++) {
								if (layouts[ i ].columns[ k ].key === gb.columnSettings[ j ].columnKey ||
									gb.columnSettings[ j ].columnIndex === k) {
									col = layouts[ i ].columns[ k ];
									break;
								}
							}
							gc.push({
								key: gb.columnSettings[ j ].columnKey || col.key,
								layout: layouts[ i ].key,
								dir: gb.columnSettings[ j ].dir,
								col: col
							});
						}
					}
				}
				gb = null;
				this._addGroupsRecursive(gc, layouts[ i ].columnLayouts);
			}
		},
		_getColumnByLayoutKey: function (key, columns) {
			var c, i;

			if (this.grid._isMultiColumnGrid) {
				for (i = 0; i < columns.length; i++) {
					if (columns[ i ].key === key) {
						c = columns[ i ];
						break;
					}
					if (columns[ i ].group !== undefined && columns[ i ].group !== null) {
						c = this._getColumnByLayoutKey(key, columns[ i ].group);
						if (c !== undefined && c !== null) {
							break;
						}
					}
				}
			} else {
				for (i = 0; i < columns.length; i++) {
					if (columns[ i ].key === key) {
						c = columns[ i ];
						break;
					}
				}
			}
			return c;
		},
		groupByColumn: function (key, layout, sortingDirection) {
			/* Groups by a column
			```
				$(".selector").igGridGroupBy("groupByColumn", "columnKey", "layout");
			```
			paramType="string" optional="false" Column Key - group by the column with the specified key
			paramType="string" optional="true" layout is an optional parameter. if set it means the grouped column is not in the root level but is a child layout column
			paramType="asc|desc" optional="true" if not set it is taken from option defaultSortingDirection
			*/
			/* set sorting expressions for the key for the current grid"s data source */
			/* then call dataBind() */
			/* check if we haven"t already grouped by this col */
			var i, expr, gexpr, lobj, c, fcs, setting, layouts,
				exists = this._checkGroupExists(key), copy, dir = "asc";
			this.grid._onGroupedColumnsChanging(this.options.groupedColumns);
			if (sortingDirection !== undefined && sortingDirection !== null) {
				dir = sortingDirection;
			} else if (this.options.defaultSortingDirection !== undefined) {
				dir = this.options.defaultSortingDirection;
			}
			/* already grouped by that column */
			if (!layout && exists) {
				return;
			}
			if (layout) {
				layouts = [  ];
				this._findLayout(layout, this.grid.options, layouts);
				lobj = layouts[ 0 ];

				c = this._getColumnByLayoutKey(key, lobj.columns);
			} else {
				lobj = this.grid.options;
				c = this.grid.columnByKey(key);
			}
			if (layout) {
				if (!lobj.features) {
					lobj.features = [  ];
					lobj.features.push({ name: "GroupBy", columnSettings: [  ] });
					fcs = lobj.features[ 0 ].columnSettings;
				} else {
					for (i = 0; i < lobj.features.length; i++) {
						if (lobj.features[ i ].name === "GroupBy") {
							fcs = lobj.features[ i ].columnSettings;
							if (!fcs) {
								lobj.features[ i ].columnSettings = [  ];
								fcs = lobj.features[ i ].columnSettings;
							}
							break;
						}
					}
				}
				for (i = 0; i < fcs.length; i++) {
					if (fcs[ i ].columnKey === key) {
						if (fcs[ i ].isGroupBy) {
							return;
						}
						setting = fcs[ i ];
						break;
					}
				}
				if (!setting) {
					fcs.push({ columnKey: key, isGroupBy: true, dir: dir });
				} else {
					setting.isGroupBy = true;
				}
			}
			/* if the layout is defined we need to store that layout in the data source, and set the group expression to the layout"s settings  */
			/* where it belongs to */
			expr = { fieldName: key, dir: dir, layout: layout, isGroupBy: true };
			gexpr = { key: key, dir: dir, layout: layout, col: c };
			if (!layout) {
				this.options.groupedColumns.push(gexpr);
			}
			/*A.T. 21 March 2012 - bug #91992 - we want to preserve the original order of dragging to the groupby area or grouping programmatically */
			this._orderedGroupedCols.push(gexpr);
			copy = this._orderedGroupedCols.slice(0);
			this._orderedGroupedCols = [  ];
			this._ensureLabelsOrder(copy, this._orderedGroupedCols, this.grid.options);
			/* firing this event tells all subscribers that they need to re-render their header extra cells */
			/* this could happen in the case when a column is grouped, and it adds extra cell to the header */
			/* therefore features such as filtering or sorting also need to add extra headers, etc.  */
			this.grid._trigger("headerExtraCellsModified", null, { owner: this });
			/* M.H. 17 May 2012 Fix for bug #111331 */
			if (!layout || (this.options.type === "remote" && !this.grid.options.odata)) {
				this._addSortingExpression(this.grid.dataSource.settings.sorting.expressions, expr);
			}
			if (!layout) {
				this._clearSortingSettings([ key ]);
				this._isgroup = true;
			}
			this._setExprFormatter(this.grid.dataSource.settings.sorting.expressions);
			this._rebind();
			this.grid._onGroupedColumnsChanged(this.options.groupedColumns);
		},
		_setExprFormatter: function (exprs) {
			// set formatters for sorting expressions
			this.grid
				._getSortingExpressionsManager()
				.setFormattersForSortingExprs(exprs, this.grid);
		},
		_addSortingExpression: function (se, expr) {
			/* insert expr at the first position of the se (sorting expressions) if there are not any other expressions with flag group by
			 otherwise if there are such expressions inserts after the last */
			return this.grid
					._getSortingExpressionsManager()
					.addSortingExpression(se, expr, this);
		},
		ungroupByColumn: function (key, layout) {
			/* Removes the specified column from the group by columns list, executes the group by operation and updates the view.
			```
				$(".selector").igGridGroupBy("ungroupByColumn", "columnKey", "layout");
			```
			paramType="string" optional="false" Column Key - ungroup by the column with the specified key
			paramType="string" optional="true" Layout is an optional parameter. If set it means the grouped column is not in the root level but is a child layout column.
			*/
			var i, j, self = this, fcs, lobj, layouts = [],
				exprs = this.grid.dataSource.settings.sorting.expressions,
				exists = this._checkGroupExists(key), copy;
			if (!layout && !exists) {
				return;
			}
			this.grid._onGroupedColumnsChanging(this.options.groupedColumns);
			if (!layout) {
				for (i = 0; i < this.options.groupedColumns.length; i++) {
					if (this.options.groupedColumns[ i ].key === key) {
						/*A.T. 8 March 2012 - Fix for bug #104244  */
						/*this.options.groupedColumns.remove(i); */
						$.ig.removeFromArray(this.options.groupedColumns, i);
						break;
					}
				}
			} else {
				/* M.H. 20 Sep 2016 Fix for bug 225789: It is not possible to ungroup a column from child layout */
				this._findLayout(layout, this.grid.options, layouts);
				lobj = layouts[ 0 ];
				if (lobj) {
					lobj.features = lobj.features || [];
					for (i = 0; i < lobj.features.length; i++) {
						if (lobj.features[ i ].name === "GroupBy") {
							fcs = lobj.features[ i ].columnSettings || [];
							for (j = 0; j < fcs.length; j++) {
								if (fcs[ j ].columnKey === key) {
									$.ig.removeFromArray(fcs, j);
									break;
								}
							}
							break;
					}
				}
				}
			}
			/* remove from the ordered expressions */
			for (i = 0; i < this._orderedGroupedCols.length; i++) {
				if (this._orderedGroupedCols[ i ].key === key &&
						((this._orderedGroupedCols[ i ].layout && this._orderedGroupedCols[ i ].layout === layout) ||
							(!this._orderedGroupedCols[ i ].layout && (layout === "" || layout === undefined)))) {
					$.ig.removeFromArray(this._orderedGroupedCols, i);
					break;
				}
			}
			/*} */
			for (i = 0; i < exprs.length; i++) {
				if (exprs[ i ].fieldName === key && (!layout || (layout && layout === exprs[ i ].layout))) {
					/*A.T. 8 March 2012 - Fix for bug #104244  */
					/*exprs.remove(i); */
					if (exprs[ i ].isSorting) {
						exprs[ i ].isGroupBy = undefined;
					} else {
						$.ig.removeFromArray(exprs, i);
					}
				}
			}
			copy = this._orderedGroupedCols.slice(0);
			this._orderedGroupedCols = [  ];
			this._ensureLabelsOrder(copy, this._orderedGroupedCols, this.grid.options);
			/*this._refreshHeaderHandlers(); */
			this.grid._trigger("headerExtraCellsModified", null, { owner: this });
			/* we also need to ensure that we clear the UI from any unnecessary cols and headers, if there are no more */
			/* grouped rows in groupedColumns */
			/*if (parseInt(this.grid.container().width(), 10) > 0 && !this.grid.options.width) { */
			/*	this.grid.container().width(parseInt(this.grid.container().width(), 10) - parseInt(this.options.indentation, 10)); */
			/*} */
			this.grid.element.children("tbody").hide();
			/* L.A. 29 October 2012 - Fixing bug #123405 - Ungrouping in sample cause shrinking of columns in IE8 */
			if (document.documentMode === 8) {
				this.grid.element.hide();
				this.grid.headersTable().hide();
			}
			if (!layout && this.options.groupedColumns.length === 0) {
				this.grid.element.find("colgroup").children().first().remove();
				if (this.grid.options.fixedHeaders) {
					this.grid.headersTable().find("colgroup").children().first().remove();
				}
				/* M.H. 12 Oct. 2011 Fix for bug #90815 */
				if (this.grid.options.fixedFooters && this.grid.options.height !== null) {
					this.grid.footersTable().find("colgroup").children().first().remove();
				}
				/* L.A. 04 January 2013 - Fixing bug #129797 A column"s header cell is removed instead  */
				/* of the group-by expander header cell when ungrouping is performed (either through the UI or programatically)   */
				/* while a column is being grouped (remote GroupBy) */
				this.grid.headersTable().find("thead tr").children("[ data-skip ]").first().remove();
			}
			if (!layout) {
				this._isgroup = false;
			}
			this._rebind();
			/* L.A. 29 October 2012 - Fixing bug #123405 - Ungrouping in sample cause shrinking of columns in IE8 */
			if (document.documentMode === 8) {
				this.grid.headersTable().show();
				this.grid.element.show();
			}
			/* decrease the grid width accordingly */
			if (this.options.groupedColumns.length === 0) {
				/* M.H. 23 Oct 2013 Fix for bug #155756: Group and ungroup when there is an unbound column causes the summaries of the unbound column to disapear in Firefox */
				/* when summaries are enabled then we should refresh hide and then show footers table in FF(version 22, 23, 24) so the layout engine to be forced to refresh UI and show properly columns */
				if (window.mozInnerScreenX !== undefined && self.grid.options.fixedFooters === true) {
					self.grid.footersTable().hide();
					setTimeout(function () {
						self.grid.footersTable().show();
					}, 0);
				}
				this._setGroupAreaTextContent(
					$(".ui-iggrid-groupbyarea .ui-iggrid-groupbyareatext",
					this.grid.container()
					));
				/* M.H. 29 May 2012 Fix for bug #112881 */
				/* M.H. 7 Aug 2012 Fix for bug #113954 */
				if (this.grid.options.width !== null && this.grid.options.width !== undefined) {
					this.grid._updateGridContentWidth();
				}
			}
			this.grid._onGroupedColumnsChanged(this.options.groupedColumns);
		},
		_clearSettings: function (layouts) {
			var i, j, cs, k;
			for (i = 0; i < layouts.length; i++) {
				if (layouts[ i ].features && layouts[ i ].features.length) {
					for (j = 0; j < layouts[ i ].features.length; j++) {
						if (layouts[ i ].features[ j ].name === "GroupBy") {
							cs = layouts[ i ].features[ j ].columnSettings;
							/* A.T. 2 April 2012 fix for #105052 */
							if (cs) {
								for (k = 0; k < cs.length; k++) {
									cs[ k ].isGroupBy = false;
								}
							}
						}
					}
				}
				if (layouts[ i ].columnLayouts) {
					this._clearSettings(layouts[ i ].columnLayouts);
				}
			}
		},
		expand: function (rowId) {
			/* Expand group row with specified id
			```
				var groupRows = $(".selector").find("tr[data-grouprow]");
				groupRows.each(function() {
					$(".selector").igGridGroupBy("expand", $(this).attr("data-id"));
				});
			```
			paramType="string" data-id attribute of the group row in the DOM
			*/
			this._expandCollapseRow(rowId, true);
		},
		collapse: function (rowId) {
			/* Expand group row with specified id
			```
				var groupRows = $(".selector").find("tr[data-grouprow]");
				groupRows.each(function() {
					$(".selector").igGridGroupBy("collapse", $(this).attr("data-id"));
				});
			```
			paramType="string" data-id attribute of the group row in the DOM
			*/
			this._expandCollapseRow(rowId, false);
		},
		ungroupAll: function () {
			/* Clears the group by columns list and updates the view.
			```
				$(".selector").igGridGroupBy("ungroupAll");
			```
			*/
			var indent = 0, i, layouts = this.grid.options.columnLayouts,
				cols = this.groupByColumns(), hasRoot = false;
			/* do nothing if there"s nothing grouped */
			/*A.T. 14 March 2012 - Fix for #101231  */
			if (cols.length === 0) {
				/*if (this.options.groupedColumns.length === 0) { */
				return;
			}
			/* M.H. 15 Apr 2014 Fix for bug #170091: When Updating is enabled "Add new row" gets displaced after calling the groupByColumn API */
			this.grid._onGroupedColumnsChanging(this.options.groupedColumns);
			for (i = 1; i < this.options.groupedColumns.length; i++) {
				indent += parseInt(this.options.indentation, 10);
			}
			if (parseInt(this.grid.container().width(), 10) > 0 && !this.grid.options.width) {
				this.grid.container().width(parseInt(this.grid.container().width(), 10) - indent);
			}
			this.grid.dataSource.settings.sorting.expressions = [  ];
			this.options.groupedColumns = [  ];
			this._orderedGroupedCols = [  ];
			if (!this._hierarchical) {
				cols = [  ];
			} else {
				for (i = 0; i < cols.length; i++) {
					if (!cols[ i ].layout) {
						hasRoot = true;
						break;
					}
				}
				if (hasRoot) {
					cols = [  ];
				}
			}
			if (layouts) {
				/* we need to iterate over all column layouts and check the column settings as well */
				this._clearSettings(layouts);
			}
			/*A.T. 14 March 2012 - do the below only of both are 0, otherwise we will remove the columns cols */
			/* do this only if we are ungrouping ROOT (current) level columns, not child ones  */
			if (this.options.groupedColumns.length === 0 && cols.length === 0) {
				this.grid.element.find("colgroup").children().first().remove();
				if (this.grid.options.fixedHeaders) {
					this.grid.headersTable().find("colgroup").each(function () {
						/* M.H. 24 Sep 2012 Fix for bug #122404 */
						$(this).children("[ data-skip ]").first().remove();
					});
				}
				/* M.H. 12 Oct. 2011 Fix for bug #90815 */
				if (this.grid.options.fixedFooters) {
					this.grid.footersTable().find("colgroup").each(function () {
						/* M.H. 24 Sep 2012 Fix for bug #122404 */
						$(this).children("[ data-skip ]").first().remove();
					});
				}
				this.grid.headersTable().find("thead tr").each(function () {
					/* M.H. 24 Sep 2012 Fix for bug #122404 */
					$(this).children("[ data-skip ]").first().remove();
				});
				/* M.H. 1 Nov. 2011 Fix for bug #95004 */
				this.grid.footersTable().find("tfoot tr").each(function () {
					/* M.H. 24 Sep 2012 Fix for bug #122404 */
					$(this).children("[ data-skip ]").first().remove();
				});
			}
			this._isgroup = false;
			this._rebind();
			/* L.A. 07 January 2013 - Fixing bug #128970, 130443 */
			/* When the grid has width and height, every column has a width, you group by a column and then click "Clear Filter"  */
			/* option from filtering dropdown the columns change their original width.			 */
			/* Just adding similar fix from ungroupByColumn method */
			/* decrease the grid width accordingly */
			if (this.options.groupedColumns.length === 0) {
				/* M.H. 29 May 2012  Fix for bug #112881 */
				/* M.H. 7 Aug 2012 Fix for bug #113954 */
				if (this.grid.options.width !== null && this.grid.options.width !== undefined) {
					this.grid._updateGridContentWidth();
				}
			}
			/* M.H. 15 Apr 2014 Fix for bug #170091: When Updating is enabled "Add new row" gets displaced after calling the groupByColumn API */
			this.grid._onGroupedColumnsChanged([  ]);
		},
		_regroup: function () {
			var items = $(".ui-iggrid-groupbyarea", this.grid.container()).find("ul li"),
				groupby = this, i, copy, gbObj, eArgs, noCancel, sExprs = [  ], gbExprs = [  ];
			this.options.groupedColumns = [  ];
			this.grid.dataSource.settings.sorting.expressions =
				this.grid.dataSource.settings.sorting.expressions.filter(
					function (expr) {
						return !!expr.isSorting;
					}
				);
			copy = this._orderedGroupedCols.slice(0);
			this._orderedGroupedCols = [  ];
			items.each(function () {
				var direction, k, layout, c, lobj, layouts = [  ], sExpr;
				k = $(this).attr("data-key");
				layout = $(this).attr("data-layout");
				direction = $(this).find(".ui-iggrid-asc").length > 0 ? "asc" : "desc";
				if (layout) {
					groupby._findLayout(layout, groupby.grid.options, layouts);
					lobj = layouts[ 0 ];
					for (i = 0; lobj && i < lobj.columns.length; i++) {
						if (lobj.columns[ i ].key === k) {
							c = lobj.columns[ i ];
							break;
						}
					}
				} else {
					c = groupby.grid.columnByKey(k);
				}
				/* M.H. 10 Nov 2014 Fix for bug #175903: Dragging a grouped column to position 0 is not possible */
				gbObj = { key: k, dir: direction, col: c, layout: layout };
				sExpr = { fieldName: k, dir: direction, isGroupBy: true };
				if (layout) {
					/* don"t do anything, the column is already marked as grouped */
					/*groupby.grid.dataSource.settings.sorting.expressions.push({ fieldName: k, dir: direction, layout: layout }); */
					/* M.H. 17 May 2012 Fix for bug #111331 */
					sExpr.layout = layout;
				}
				/* it should be fired first event groupedColumnsChanging and if it is not canceled then  */
				/* arrays of grouped columns(gbExprs) and sorted columns(sExprs) should update the internal collections of GroupBy */
				gbExprs.push(gbObj);
				sExprs.push(sExpr);
			});
			eArgs = {
				owner: this,
				groupedColumns: gbExprs,
				triggeredBy: "regroup"
			};
			noCancel = this._trigger(this.events.groupedColumnsChanging, null, eArgs);
			if (noCancel) {
				for (i = 0; i < gbExprs.length; i++) {
					groupby._addSortingExpression(
						groupby.grid.dataSource.settings.sorting.expressions,
						sExprs[ i ]
						);
					groupby._orderedGroupedCols.push(gbExprs[ i ]);
					if (!gbExprs[ i ].layout) {
						groupby.options.groupedColumns.push(gbExprs[ i ]);
					}
				}
				groupby._setExprFormatter(groupby.grid.dataSource.settings.sorting.expressions);
				groupby._ensureLabelsOrder(copy, groupby._orderedGroupedCols,
					groupby.grid.options); // ensure we don"t allow layouts to preceed higher level layouts or root ones
				this.grid._loadingIndicator.show();
				this._saveSortingExpressions();
				this._rebindDataSource();
				/* fire groupedColumnsChanged */
				this._trigger(this.events.groupedColumnsChanged, null, eArgs);
			}
		},
		_rebind: function () {
			/* get the scrolltop of the browser window */
			this._scrolltop = $(window).scrollTop();
			this.grid._loadingIndicator.show();
			this._saveSortingExpressions();
			this._rebindDataSource();
			/* add group by list */
			this._groupAreaList();
		},
		_rebindDataSource: function () {
			var ds = this.grid.dataSource, root, gb, cols, layout = this.grid.options.key;
			/* configure groupby datasource settings */
			if (this.options.groupedColumns && this.options.groupedColumns.length) {
				ds.settings.groupby.defaultCollapseState = !this.options.initialExpand;
			}
			if (this.options.type === "remote") {
				ds.dataBind();
			} else {
				/* M.H. 15 March 2012 Fix for bug #104535 */
				/* L.A. 11 September 2012 Fixing bug #120131  */
				/* Ungrouping when Type = local makes request to the remote dataSource */
				/*M.K. 3/31/2015 Fix for bug 190697: When grouped columns are removed the data is sorted according to the last set of grouped column(s) */
				if (ds.settings.sorting.expressions.length === 0) {
					/* M.H. 29 Sep 2016 Fix for bug 225847: Expansion state for grouped record in child layouts is not persisted after databinding hierarchical grid */
					if (layout) {
						root = this.element.closest(".ui-iggrid-root");
						if (root && root.data("igGridGroupBy")) {
							gb = root.data("igGridGroupBy");
							cols = $.map(gb._orderedGroupedCols || [],
									function (e) { return e.layout === layout; });
							if (cols.length) {
								return;
							}
						}
					}
					ds._resetGroupByCollapseStates();
					this._saveCollapseStates();
					this.grid.dataBind();
				} else {
					ds.sort(ds.settings.sorting.expressions);
					this.grid._renderData();
				}
			}
		},
		_onKeyDownGroup: function (event) {
			var $target;
			if (event.keyCode === $.ui.keyCode.ENTER || event.keyCode === $.ui.keyCode.SPACE) {
				$target = $(event.target);
				this._toggleGroup(event);
				event.preventDefault();
				event.stopPropagation();
				$target.trigger("focus");
			}
		},
		_hidingFinishing: function () {
			this._colspan = null;
		},
		_expandCollapseRow: function (rowId, exp, grid, $row) {
			grid = grid || this.grid;
			var $scrCntnr, scrTop, avgRowHeight;
			/* M.H. 19 Sep 2016 Fix for bug 225656: When expand/collapse grouped record window is scrolled */
			this._scrolltop = $(window).scrollTop();
			if ($row && $row.length) {
			/* L.A. Fixing bug #108470 Only the first grouped row is collapsed with initialExpand: false */
			/* All collapsed/expanded children will not preserve their states and their child states */
			/* L.A. 04 May 2012 - Fixing bug #107316 - The icon in the expander cell is misaligned to the left side of the cell */
				if (!exp) {
					$row
					.attr("data-state", "collapsed")
					.attr("aria-expanded", "false")
					.find(".ui-iggrid-expandbutton")
					.attr("title", this._getLocaleValue("expandTooltip"))
						.removeClass(this.css.groupByExpandCellExpanded)
						.addClass(this.css.groupByExpandCellCollapsed);
			} else {
					$row.attr("data-state", "expanded")
					.attr("aria-expanded", "true")
					.find(".ui-iggrid-expandbutton")
					.attr("title", this._getLocaleValue("collapseTooltip"))
						.removeClass(this.css.groupByExpandCellCollapsed)
						.addClass(this.css.groupByExpandCellExpanded);
					}
					}
			grid.container()
				.find(".ui-iggrid-footer .ui-iggrid-results")
				.data("overrideLabel", 0);
			grid.dataSource.toggleGroupByRecord(rowId, !exp);
			if (grid.options.virtualization) {
				avgRowHeight = grid._avgRowHeight;
				grid._avgRowHeight = null;
				grid._rerenderVirtualRecordsContinuous();
				grid._updateVirtualScrollContainer();
				/* M.H. 18 Aug 2016 Fix for bug 223771: When there's a large amount of group rows, you've scrolled to the bottom and you expand a row the grid scrolls up and the expanded row is no longer in view. */
				grid._oldScrollTop = grid._scrollContainer().scrollTop();
				/*Fix for bug 223771: The scrollbar position is now updated, however after the row is expanded the scrollbar height is not updated. Curently when you expand the last row, the child data row is not visible and you cannot scroll to it since the scrollbar appears to be scrolled to the bottom.*/
				if (avgRowHeight > grid._avgRowHeight) {
					grid._avgRowHeight = avgRowHeight;
					grid._updateVirtualScrollContainer();
				}
			} else {
				$scrCntnr = grid.scrollContainer();
				scrTop = $scrCntnr.scrollTop();
				grid._renderData();
				$scrCntnr.scrollTop(scrTop);
			}
			/* M.H. 10 May 2012 Fix for bug #110952 */
			/* M.H. 29 May 2012 Fix for bug #112865 */
			this.grid._adjustLastColumnWidth(false);
			this._saveCollapseStates(grid);
		},
		_toggleGroup: function (event) {
			/* get the grouped row */
			/* find all trs between two grouped rows */
			/* change their visibility / display attributes */
			var parentrow = $(event.target).closest("tr"), grid,
				exp = (parentrow.attr("data-state") !== "expanded");
			if (this._hierarchical) {
				grid = parentrow.closest(".ui-iggrid-table").data("igGrid");
			} else {
				grid = this.grid;
			}
			this._focusCellId = parentrow.attr("data-id");
			/* L.A. Fixing bug #108470 Only the first grouped row is collapsed with initialExpand: false */
			/* All collapsed/expanded children will not preserve their states and their child states */
			/* L.A. 04 May 2012 - Fixing bug #107316 - The icon in the expander cell is misaligned to the left side of the cell */
			this._expandCollapseRow(parentrow.attr("data-id"), exp, grid, parentrow);
			event.stopPropagation();
		},
		_groupAreaList: function () {
			var area = $(".ui-iggrid-groupbyarea", this.grid.container()),
				layout, allgrouped = [  ], dropFunc, mousedownFunc,
				list = area.find("ul"), i, groupby = this, css, key, item,
				itemEdge, helperFunc, overFunc, outFunc, text;
			/*this._allGroupedCols(allgrouped); */
			allgrouped = this.groupByColumns();
			if (list.length > 0) {
				list.empty();
			} else {
				/* A.T. 15 Sept 2011 - Fix for bug #87562. Removing float:left from the UL, because it increases the overall height of teh group by area, unnecessarily */
				/* list = $("<ul></ul>").appendTo(area).addClass("ui-iggrid-grouparealist").css("float", "left").sortable({ */
				list = $("<ul></ul>").appendTo(area).addClass("ui-iggrid-grouparealist");
			}
			helperFunc = function (event) {
				var li = null;
				if ($(event.target).is("li")) {
					li = $(event.target);
				} else {
					li = $(event.target).closest("li");
				}
				li = li.clone();
				li.find(".ui-iggrid-groupbylabelrightedgeend").remove();
				li.find(".ui-iggrid-groupbylabelrightedge").remove();
				li.find(".ui-iggrid-groupbyremovebutton").remove();
				li.attr("data-dragging", true);
				return li;
			};
			overFunc = function (event, ui) {
				var $li;
				if (!ui.draggable.hasClass("ui-iggrid-groupedcolumnlabel")) {
					return false;
				}
				if (ui.draggable.attr("data-key") === $(this).attr("data-key")) {
					return false;
				}
				if (groupby._thOver) {
					$li = ui
							.draggable
							.closest("ul")
							.find("li[ data-key=" + groupby._thOver + " ]");

					if ($li.length > 0 && $li.hasClass("ui-iggrid-groupbydroppableedge")) {
						$li.removeClass("ui-iggrid-groupbydroppableedge");
					}
				}
				groupby._thOver = $(event.target).attr("data-key");
				$(event.target).addClass("ui-iggrid-groupbydroppableedge");
			};
			outFunc = function (event, ui) {
				if (!ui.draggable.hasClass("ui-iggrid-groupedcolumnlabel")) {
					return false;
				}
				if (ui.draggable.attr("data-key") === $(this).attr("data-key")) {
					return false;
				}
				$(event.target).removeClass("ui-iggrid-groupbydroppableedge");
			};
			dropFunc = function (event, ui) {
				var parent, $dragged, $target;
				$(this).removeClass("ui-iggrid-groupbydroppableedge");
				if (!ui.draggable.hasClass("ui-iggrid-groupedcolumnlabel")) {
					return;
				}
				if (ui.draggable.attr("data-key") !== $(this).attr("data-key")) {
					/* regroup */
					/* reorder items, first find the original of the cloned one */
					parent = $(this).closest("ul");
					$target = $(this);
					$dragged = ui.draggable;
					if ($dragged.index() > $target.index()) {
						$dragged.insertBefore($target);
					} else {
						$dragged.insertAfter($target);
					}
					/*dragged = parent.find("li[ data-key=" + ui.draggable.attr("data-key") + " ]").first(); */
					/*dragged.insertAfter(this); */
					parent.find("li[ data-dragging=true ]").remove();
					parent.find("li").removeClass("ui-iggrid-groupbydroppableedge");
					groupby._regroup();
					groupby._groupAreaList();
					event.preventDefault();
					event.stopPropagation();
					return false;
				}

				return;
			};
			mousedownFunc = function (event) {
				event.preventDefault();
				event.stopPropagation();
				return false;
			};
			for (i = 0; i < allgrouped.length; i++) {
				key = allgrouped[ i ].key;
				layout = allgrouped[ i ].layout;
				text = allgrouped[ i ].col.headerText;
				if (allgrouped[ i ].dir === "asc") {
					css = "ui-iggrid-asc ui-icon ui-icon-arrowthick-1-n";
				} else {
					css = "ui-iggrid-desc ui-icon ui-icon-arrowthick-1-s";
				}
				/*w = allgrouped[ i ].col ? allgrouped[ i ].col.width : ""; */
				item = $("<li></li>").appendTo(list).addClass(this.css.groupedColumnLabel)
					.css("float", "left")
					.attr("data-key", key).attr("data-layout", layout || "")
					.on({
						mouseup: $.proxy(this._changeSortState, this)
						/*mousedown: $.proxy(this._changeSortState, this) */
					}).draggable({
						containment: "body",
						appendTo: "parent",
						distance: 5,
						revert: "invalid",
						helper: helperFunc
						/*opacity: groupby.options.labelDragHelperOpacity */
					}).droppable({
						accept: "li",
						tolerance: "touch",
						/*activeClass: "ui-iggrid-groupbydroppableedge", */
						over: overFunc,
						out: outFunc,
						drop: dropFunc
					});
				if (this.options.groupByLabelWidth !== null) {
					item.width(this.options.groupByLabelWidth);
				}
				/* append triangle item (which is not a label). It should have the rightEdgeEnd class applied */
				itemEdge = $("<span></span>").appendTo(item).css({ "float": "right" })
					.addClass(this.css.groupedColumnLabel).addClass(this.css.groupedColumnLabelRightEdgeEnd);
				itemEdge.attr("data-marker", "edge");
				/*itemEdge.css("border-color", area.css("border-color")); */
				/* now get the previous item, if any, and change its class from "rightEdgeEnd" to "rightEdge" */
				item.prev().find("span[ data-marker ]")
					.removeClass(this.css.groupedColumnLabelRightEdgeEnd)
					.addClass(this.css.groupedColumnLabelRightEdge);
				/*$("<span></span>").appendTo($("<a></a>").appendTo(item).attr("href", "#").css("text-decoration", "none")).text(key); */
				if (layout) {
					$("<span>" + text + "</span>").appendTo(item).addClass(this.css.groupedColumnLabelText);
					$("<span>" + layout + "</span>").prependTo(item)
						.addClass(this.css.groupedColumnLayoutLabel);
				} else {
					$("<span>" + text + "</span>").appendTo(item);
				}
				$("<span></span>").appendTo(item).addClass(css);
				/* M.H. 15 March 2012 Fix for bug #104811 */
				if (!$.ig.util.isTouch) {
					/* create remove button */
					$("<span></span>").appendTo(item).addClass("ui-iggrid-groupbyremovebutton")
						.attr("data-localeid", "removeButtonTooltip")
						.attr("data-localeattr", "title")
						.attr("title", groupby._getLocaleValue("removeButtonTooltip")).on({
							mouseup: $.proxy(groupby._removeButtonClick, groupby),
							mousedown: mousedownFunc
							/*							mouseover: $.proxy(groupby._removeButtonHover, groupby), */
							/*							mouseout: $.proxy(groupby._removeButtonUnhover, groupby) */
						});
				}
				/* add a Li that won"t be a grouped one but will show an arrow */
				/* the "magic" value is required so that it leaves space for the icon plus the paddings/borders/margins */
				/* so that when we hover, the item doesn"t change its width dynamically */
				/* L.A. 05 October 2012 - Fixing bug #119933 - Groupby bar and show records per page style appear wrong in IE7, MVC4 */
				/* Specific patch for IE7 width defaults */
				if ($.ig.util.isIE7 && item.width() > 300) {
					item.width(260);
				} else {
					item.width(Math.ceil(item.width()) + 22);
				}
			}
			/* attach events */
			list.children().on({
				"mouseover": $.proxy(this._showRemoveButton, this),
				"mouseout": $.proxy(this._hideRemoveButton, this)
			});
		},
		_changeSortState: function (event) {
			var li = $(event.target).closest("li"), key = li.attr("data-key"),
				i, layout = li.attr("data-layout"), layouts, eArgs,
				j, gc = this._orderedGroupedCols,
				s = this.grid.dataSource.settings.sorting.expressions, settings, lobj, noCancel;
			/*if (gc.length === 0 && !layout) { */
			/* if we are inside of changeSortState and the count is zero, get all grouped cols) */
			/*this._allGroupedCols(gc); */
			/* } */
			for (i = 0; i < gc.length; i++) {
				if (gc[ i ].key === key && ((layout && layout === gc[ i ].layout) || !layout)) {
					if (gc[ i ].dir === "asc") {
						gc[ i ].dir = "desc";
					} else {
						gc[ i ].dir = "asc";
					}
					for (j = 0; j < s.length; j++) {
						if (s[ j ].fieldName === key && ((layout && layout === s[ j ].layout) || !layout)) {
							s[ j ].dir = gc[ i ].dir;
							break;
						}
					}
					eArgs = { owner: this, groupedColumns: gc, key: gc[ i ].key, triggeredBy: "sortStateChanged" };
					noCancel = this._trigger(this.events.groupedColumnsChanging, event, eArgs);
					if (noCancel) {
						/* rebind */
						this._rebind();
						this._trigger(this.events.groupedColumnsChanged, event, eArgs);
					}
					/* this._groupAreaList(); */
					break;
				}
			}
			if (layout) {
				/* find the layout and change the settings */
				layouts = [  ];
				this._findLayout(layout, this.grid.options, layouts);
				lobj = layouts[ 0 ];
				for (i = 0; lobj.features && i < lobj.features.length; i++) {
					if (lobj.features[ i ].name === "GroupBy") {
						/* find the col setting in order to change the sort direction */
						settings = lobj.features[ i ].columnSettings;
						for (j = 0; j < settings.length; j++) {
							if (settings[ j ].columnKey === key) {
								settings[ j ].dir = settings[ j ].dir === "asc" ? "desc" : "asc";
								break;
							}
						}
						break;
					}
				}
			}
			/* li.removeClass("ui-state-highlight").find("[ data-marker ]").removeClass("ui-state-highlight"); */
		},
		_showRemoveButton: function (event) {
			var button = $(event.target).closest("li").find(".ui-iggrid-groupbyremovebutton"),
				key = $(event.target).closest("li").attr("data-key"),
				layout = $(event.target).closest("li").attr("data-layout");
			if (!key) {
				return;
			}
			/* position it and change its attribute */
			button.attr("data-key", key)
				.attr("data-layout", layout)
				.addClass("ui-icon ui-icon-circle-close");
			/* remove hovering for the items based on Lucia"s request */
			/*$(event.target).closest("li").addClass("ui-state-hover"); */
		},
		_hideRemoveButton: function (event) {
			var button = $(event.target).closest("li").find(".ui-iggrid-groupbyremovebutton");
			/*if (!button.hasClass("ui-state-hover")) { */
			button.removeClass("ui-icon ui-icon-circle-close");
			$(event.target).closest("li").removeClass("ui-state-hover");
			/*} */
		},
		_removeButtonClick: function (event) {
			var key = $(event.target).attr("data-key"), noCancel, layout, eArgs;//, area = $(".ui-iggrid-groupbyarea", this.grid.container())
			if (this._isDragging) {
				return;
			}
			eArgs = {
				owner: this,
				groupedColumns: this.options.groupedColumns,
				key: key,
				triggeredBy: "removeButton"
			};
			noCancel = this._trigger(this.events.groupedColumnsChanging, event, eArgs);
			if (noCancel) {
				layout = $(event.target).attr("data-layout");
				this.ungroupByColumn(key, layout);
				/* remove the actual list element */
				/* $(event.target).hide(); */
				/*area.find("ul li[ data-key="" + key + "" ][ data-layout="" + layout + "" ]").remove(); */
				this._trigger(this.events.groupedColumnsChanged, event, eArgs);
			}
			event.preventDefault();
			event.stopPropagation();
			return false;
		},
		destroy: function () {
			/*
			Destroys the group by feature object.
			```
				$(".selector").igGridGroupBy("destroy");
			```
			*/
			var modalDialog = this._getModalDialog();
			/* remove the groupby area */
			this.grid.container().find(".ui-iggrid-groupbyarea").remove();
			this._removeInitCallbacks();
			/* rebind the grid */
			/* remove any sorting expressions from the data source (this means that if a column has been sorted, that state will be lost when */
			/* GroupBy is destroyed */
			/* M.H. 13 Mar 2014 Fix for bug #166844: When the grouping is initial and you ungroup through modal dialog the grid remain grouped */
			if (this.grid._initialized && !this.grid._destroyed) {
				this.ungroupAll();
			}
			/* M.H. 8 May 2012 Fix for bug #107895 */
			this._detachEvents(true);
			modalDialog[ this.options.dialogWidget ]("getCaptionButtonContainer");
			modalDialog.remove();
			this._removeOverridenFunctions();
			/* call base destroy */
			this._superApply(arguments);
			return this;
		},
		_detachEvents: function (isDestroyDraggable) {
			var ths = this.grid.headersTable().find("th"), i;
			/* M.H. 8 May 2012 Fix for bug #107895 */
			/* when it is called from destroy it should be removed destroy functionallity. Otherwise when databind method of the grid is called then draggable should not be removed */
			if (isDestroyDraggable === true) {
				/* L.A. 20 February 2013 - jQuery 1.9 compatibility */
				/* Error: cannot call methods on draggable prior to initialization; attempted to call method "destroy" */
				for (i = 0; i < ths.length; ++i) {
					if ($(ths[ i ]).data().draggable) {
						$(ths[ i ]).draggable("destroy");
					}
				}
			}
			ths.off("mouseover", this._headerMouseOverHandler)
				.off("mouseout", this._headerMouseOutHandler);
			/* M.H. 26 April 2012 Fix for bug #105949 */
			/*this.grid.element.undelegate("td[ gbexpandcell=1 ]", "mousedown", this._toggleGroupHandler); */
			/* M.H. 26 Sep 2013 Fix for bug #153447: It is not possible to collapse a group row when columns are autogenerated and selection is enabled */
			$(document).off("mouseup",
				"#" + this.grid.id() + "_container td[ gbexpandcell=1 ]", this._toggleGroupHandler);
			$(document).off("keydown",
				"#" + this.grid.id() + "_container td[ gbexpandcell=1 ]", this._onKeyDownGroupHandler);
			/*this.grid.container().off("iggridheaderrendering", this._headerRenderingHandler); */
			/* M.H. 10 May 2012 Fix for bug #108221 */
			this.grid.element.off("iggridheaderrenderedinternal", this._headerRenderedHandler);
			this.grid.element.off("iggriddataempty", this._dataRenderingHandler);
			this.grid.element.off("iggrid_rowsrendering", this._rowsRenderingHandler);
			this.grid.element.off("iggridrowsrendered", this._rowsRenderedHandler);
			this.grid.element.off("iggridheadercellrendered", this._headerCellRenderedHandler);
			this.grid.element.off("iggridheadercelldragcancel", this._headerDragCancelHandler);
			this.grid.element.off("iggriduidirty", this._uiDirtyHandler);
			this.grid.element.off("iggriddatabound", this._dataBoundHandler);
			/* M.H. 12 Feb 2014 Fix for bug #164195: igGrid header/column misalignment when data source is changed at runtime, and grouping and hiding are applied */
			if (this._columnsCollectionModifiedHandler) {
				this.grid.element.off("iggridcolumnscollectionmodified",
					this._columnsCollectionModifiedHandler);
			}
			/* M.H. 29 Oct 2012 Fix for bug #120642 */
			if (isDestroyDraggable === true) {
				delete this._dataRenderingHandler;
				delete this._rowsRenderingHandler;
				delete this._rowsRenderedHandler;
				delete this._headerCellRenderedHandler;
				delete this._headerDragCancelHandler;
				delete this._uiDirtyHandler;
				delete this._columnsCollectionModifiedHandler;
			}
		},
		_initDefaultSettings: function () {
			var settings = [  ], key,
				cs = this.options.columnSettings, i, j, allowGroupBy,
				isToCheckUnboundColumns =
				(this.grid._hasUnboundColumns === true && this.options.type === "remote");
			this._orderedColumnSettings = [  ];
			/* initialize */
			if (this.grid.options.columns && this.grid.options.columns.length > 0) {
				for (i = 0; i < this.grid.options.columns.length; i++) {
					allowGroupBy = true;
					if (isToCheckUnboundColumns &&
						this.grid.getUnboundColumnByKey(this.grid.options.columns[ i ].key) !== null) {
						allowGroupBy = false;
					}
					settings[ i ] = {
						"columnIndex": i,
						"columnKey": this.grid.options.columns[ i ].key,
						"allowGrouping": allowGroupBy,
						"summaries": [  ],
						"groupSummaries": null,
						isGroupBy: false
					};
				}
			}
			/* M.H. 24 Mar 2014 Fix for bug #165993: Sorting is not working with initial sorting, autogenerate column and no columns definition */
			/* default expressions are applied ONLY IF column key is properly defined */
			if (settings.length === 0 &&
				this.grid.options.autoGenerateColumns &&
				cs.length > 0) {
				for (i = 0; i < cs.length; i++) {
					if (!cs[ i ].columnKey) {
						continue;
					}
					if (!cs[ i ].dir) {
						cs[ i ].dir = this.options.defaultSortingDirection || "asc";
					}
					this._orderedColumnSettings.push(cs[ i ]);
				}
			} else {
				for (i = 0; i < cs.length; i++) {
					for (j = 0; j < settings.length; j++) {
						if (settings[ j ].columnKey === cs[ i ].columnKey ||
							settings[ j ].columnIndex === cs[ i ].columnIndex) {
							break;
						}
					}
					if (j === settings.length) {
						continue;
					}

					for (key in cs[ i ]) {
						if (cs[ i ].hasOwnProperty(key) && key !== "columnKey" && key !== "columnIndex") {
							settings[ j ][ key ] = cs[ i ][ key ];
						}
					}
					/* M.H. 5 Mar 2014 Fix for bug #162907: GroupBy does not have option to set sort direction */
					if (settings[ j ].dir === undefined && this.options.defaultSortingDirection) {
						settings[ j ].dir = this.options.defaultSortingDirection;
					}
					this._orderedColumnSettings.push(settings[ j ]);
				}
			}
			/* copy */
			this.options.columnSettings = settings;
		},
		_renderExtraFooterCells: function (row, colgroup, prepend) {
			/* M.H. 12 Oct. 2011 Fix for bug #91479 */
			/* its how many grouped columns we have, the cell is only one */
			/* also mark the extra cell with a data-skip attribute so that features can do their  */
			/* calculations based on this */

			if (this.options.groupedColumns.length > 0) {
				if (prepend === true) {
					/* M.H. 17 Oct. 2011 Fix for bug 90815 - remove border-width and add css class */
					$("<td></td>").addClass(this.css.footerExtraCell).prependTo(row).attr("data-skip", true);
				} else {
					/* M.H. 17 Oct. 2011 Fix for bug 90815 */
					$("<td></td>").addClass(this.css.footerExtraCell).appendTo(row).attr("data-skip", true);
				}
			}
		},
		_renderExtraHeaderCells: function (row, colgroup, prepend) {
			/* its how many grouped columns we have, the cell is only one */
			/*for (i = 0; i < this.options.groupedColumns.length; i++) { */
			/* also mark the extra cell with a data-skip attribute so that features can do their  */
			/* calculations based on this */
			if (this.options.groupedColumns.length > 0) {
				if (prepend === true) {
					$("<td></td>").prependTo(row)
						.addClass(this.css.headerExtraCell).attr("data-skip", true);
					if (colgroup) {
						$("<col />").prependTo(colgroup)
							.attr("data-skip", true).css("width", this.options.indentation);
					}
				} else {
					$("<td></td>").appendTo(row)
						.addClass(this.css.headerExtraCell).attr("data-skip", true);
					if (colgroup) {
						$("<col />").appendTo(colgroup)
							.attr("data-skip", true).css("width", this.options.indentation);
					}
				}
			}
		},
		_addOrUpdateDataSkipCol: function (width) {
			/* add groupby data-skip <col> in <colgroup> for (data table, headers table, footers table) if there isn't and set its width.
			If there is such col in colgroup update its width. The element has attribute "data-groupby-col" */
			var $colgroup, attrs, $col,
				$htbl = this.grid.headersTable(),
				$ftbl = this.grid.footersTable();
			/* L.A. 27 April 2012 Fixed bug #110760 When in child layout autoGenerateColumns is true and group by a column it is not possible to resize layout columns */
			/* _registeredCol flag is saved now directly in the element */
			$colgroup = this.grid.element.children("colgroup");
			$col = $colgroup.children("[data-groupby-col]");
			if (!$col.length) {// it should be added groupby data-skip column
				/* M.H. 14 May 2013 Fix for bug 142258: Grouping column cause the last column to disappear and a wider expand button container in jquery 2.0.0 */
				attrs = { "data-skip": "true", "data-groupby-col": "true" };
				$("<col />").prependTo($colgroup).attr(attrs).width(width);
				if ($htbl.attr("id") !== this.grid.element.attr("id")) {
					/*A.Y. bug 93426. If we have a separate table for the data  */
					/*we need to add a col to the data table colgroup as well. */
					/* M.H. 14 May 2013 Fix for bug 142258: Grouping column cause the last column to disappear and a wider expand button container in jquery 2.0.0 */
					$("<col />").prependTo($htbl.children("colgroup")).attr(attrs).width(width);
				}
				if ($ftbl.attr("id") !== this.grid.element.attr("id")) {
					/* M.H. 14 May 2013 Fix for bug 142258: Grouping column cause the last column to disappear and a wider expand button container in jquery 2.0.0 */
					$("<col />").prependTo($ftbl.children("colgroup")).attr(attrs).width(width);
				}
			} else {// there is groupby data-skip col
				$col.width(width);
				$htbl.find(">colgroup>col[data-groupby-col]").width(width);
				$ftbl.find(">colgroup>col[data-groupby-col]").width(width);
			}
		},
		_columnsCollectionModified: function (event, args) {
			/* M.H. 4 April 2012 Fix for bug #107199 */
			if (args.owner.id() !== this.grid.id()) {
				return;
			}
			args.tbody = this.grid.element.children("tbody");
			if (this.options.groupedColumns.length > 0) {
				/* M.H. 6 Apr 2016 Fix for bug 217266: [ IgGrid ] rowVirtualization property is not compatible with Hidden column */
				this._addOrUpdateDataSkipCol(this._indent);
				if (this.grid.options.width === null) {
					/*A.Y. if grid has no width we need to adjust the container width to account for the special columns */
					/*it is done in the _setHiddenColumns function but the groupby column is not yet rendered */
					/*so we need to do it here again */
					this.grid._setContainerWidth(this.grid.container());
				} else {
					this.grid._updateGridContentWidth();
				}
			}
			this._dataEmpty(event, args);
		},
		_onUIDirty: function () {
			if (this.options.persist) {
				return;
			}
			/* reset groups */
			this.ungroupAll();
		},
		_saveSortingExpressions: function () {
			if (this.options.persist) {
				this.grid._savePersistenceData(this.grid.dataSource.settings.sorting.expressions, "sorting");
				/* M.H. 26 Feb 2014 Fix for bug #165340: Initially grouped columns are not persisted on data bind */
				this._groupedColumns = this._orderedGroupedCols;
				this._optionsGC = this.options.groupedColumns;
			}
			/* S.K. Bug 243606 Due to sorting expressions not being updated in cell merging when grouping cell merging isn't applied on sorted columns. */
			this.grid._fireInternalEvent("_sortedColumnsChanging",
				this.grid.dataSource.settings.sorting.expressions);
		},
		_saveCollapseStates: function (grid) {
			grid = grid || this.grid;
			grid._savePersistenceData(grid.dataSource._gbCollapsed, "gbCollapsed", grid.element[ 0 ].id);
		},
		_getSortingExpressions: function () {
			return this.grid._getPersistenceData("sorting");
		},
		_restoreGroupBy: function () {
			/* M.H. 26 Feb 2014 Fix for bug #165340: Initially grouped columns are not persisted on data bind */
			var se = this._getSortingExpressions(), col, layouts, lobj, i, key, nse = [];
			/* restore groupby collapse states*/
			/* M.H. 17 Aug 2016 Fix for bug 223603: GroupBy expansion states are not persisted when dataBind is called. */
			this.grid.dataSource._gbCollapsed =
				this.grid._getPersistenceData("gbCollapsed", this.grid.element[ 0 ].id);
			if (this._groupedColumns) {
				this._orderedGroupedCols = this._groupedColumns;
			}
			if (this._optionsGC) {
				this.grid.dataSource.settings.sorting.expressions = se;
				this.grid.dataSource.settings.sorting.defaultFields = se;
				this.options.groupedColumns = this._optionsGC;
				/* M.H. 11 Mar 2014 Fix for bug #166528: Sorting and Filtering does not persist its state, when they are applied to unbound column */
				if (this.grid._hasUnboundColumns && this.options.type === "local") {
					nse = [];
					for (i = 0; i < se.length; i++) {
						if (se[ i ].layout) {
							layouts = [];
							this._findLayout(se[ i ].layout, this.grid.options, layouts);
							lobj = layouts[ 0 ];
							col = this._getColumnByLayoutKey(se[ i ].fieldName, lobj.columns);
						} else {
							col = this.grid.columnByKey(se[ i ].fieldName);
						}
						if (col && !col.unbound) {
							nse.push(se[ i ]);
						}
					}
					se = nse;
					this.grid.dataSource.settings.sorting.expressions = se;
					this.grid.dataSource.settings.sorting.defaultFields = se;

					for (i = 0; i < this._optionsGC.length; i++) {
						key = this._optionsGC[ i ].key;
						if (this._optionsGC[ i ].layout) {
							layouts = [  ];
							this._findLayout(this._optionsGC[ i ].layout, this.grid.options, layouts);
							lobj = layouts[ 0 ];

							col = this._getColumnByLayoutKey(key, lobj.columns);
						} else {
							col = this.grid.columnByKey(key);
						}
						if (col && col.unbound) {
							this.ungroupByColumn(key, this._optionsGC[ i ].layout);
						}
					}
				}
			}
			if (se) {
				this.grid.dataSource.settings.sorting.expressions = se;
				this.grid.dataSource.settings.sorting.defaultFields = se;
			}
		},
		_onDataBound: function () {
			if (this.options.groupedColumns.length > 0 && this.grid._isDataBoundCalled) {
				/* M.H. 9 Nov 2012 Fix for bug #126509 */
				this.grid._trigger("headerExtraCellsModified", null, { owner: this });
			}
		},
		_filterExpressionsByLayout: function (exprs, layout) {
			// if layout is null or is NOT specified - filter by ROOT layout
			exprs = exprs || [];
			layout = !layout || layout === "" ? null : layout;
			var i, len = exprs.length, res = [];
			for (i = 0; i < len; i++) {
				exprs[ i ].layout = exprs[ i ].layout === "" ?
									null :
									exprs[ i ].layout;
				if (exprs[ i ].layout === layout ||
					(!layout && !exprs[ i ].layout)) {
					res.push(exprs[ i ]);
				}
			}
			return res;
		},
		_determineColspan: function () {
			if (this.grid._isMultiColumnGrid) {
				/* M.H. 25 Sep 2015 Fix for bug 206738: Length of the data rows when hiding a multicolumn header in igGrid does not get updated in Mozilla Firefox */
				this._colspan = this.grid.container().find("#" + this.grid.id() +
					" colgroup:first>col:not([ data-hiding ])").length - 1;
			} else {
				if (this.grid.options.showHeader) {
					this._colspan = this.grid.headersTable().find("thead > tr:first")
						.children("th:not(.ui-iggrid-expandheadercellgb)").length;
				} else {
					this._colspan = this.grid.container()
						.find("#" + this.grid.id() + " colgroup:first>col").length - 1;
				}
			}
		},
		/* override grid framework functions */
		_removeOverridenFunctions: function () {
			if (this._getDataViewHandler) {
				this.grid._getDataView = this._getDataViewHandler;
			}
			if (this._renderRecordsForVirtRowCountHandler) {
				this.grid._renderRecordsForVirtRowCount = this._renderRecordsForVirtRowCountHandler;
			}
			if (this._renderNewRowHandler) {
				this.grid.renderNewRow = this._renderNewRowHandler;
			}
		},
		_overrideFunctions: function () {
			if (!this._getDataViewHandler) {
				this._getDataViewHandler = $.proxy(this.grid._getDataView, this.grid);
				this.grid._getDataView = $.proxy(this._getDataView, this);
			}
			if (!this._renderRecordsForVirtRowCountHandler) {
				this._renderRecordsForVirtRowCountHandler =
					$.proxy(this.grid._renderRecordsForVirtRowCount, this.grid);
				this.grid._renderRecordsForVirtRowCount = $.proxy(this._renderRecordsForVirtRowCount, this);
			}

			if (!this._renderNewRowHandler) {
				this._renderNewRowHandler =  $.proxy(this.grid.renderNewRow, this.grid);
				this.grid.renderNewRow = $.proxy(this._renderNewRow, this);
			}
		},
		_renderRecordsForVirtRowCount: function (ds, rowNumber, rrFunc) {
            var data = ds.slice(0, rowNumber), html;
            if (this.options.groupedColumns.length > 0) {
                if (this._colspan === undefined || this._colspan === null) {
                    this._determineColspan();
				}
				html = this._generateGroupByRowsMarkup(data, 0, data.length - 1);
            } else {
                html = this._renderRecordsForVirtRowCountHandler.call(this, ds, rowNumber, rrFunc);
            }
            return html;
        },
		_getDataView: function () {
			if (this.options.groupedColumns.length > 0) {
				return this.grid.dataSource.groupByDataView();
			}
			return this._getDataViewHandler();
		},
		_removeInitCallbacks: function () {
			var i;
			/* remove the header and footer init callbacks if they exist */
			for (i = 0; this.grid._headerInitCallbacks && i < this.grid._headerInitCallbacks.length; i++) {
				if (this.grid._headerInitCallbacks[ i ].type === "GroupBy") {
					/*A.T. 8 March 2012 - Fix for bug #104244  */
					/*this.grid._headerInitCallbacks.remove(i); */
					$.ig.removeFromArray(this.grid._headerInitCallbacks, i);
					break;
				}
			}
			for (i = 0; this.grid._footerInitCallbacks && i < this.grid._footerInitCallbacks.length; i++) {
				if (this.grid._footerInitCallbacks[ i ].type === "GroupBy") {
					/*A.T. 8 March 2012 - Fix for bug #104244  */
					/*this.grid._footerInitCallbacks.remove(i); */
					$.ig.removeFromArray(this.grid._footerInitCallbacks, i);
					break;
				}
			}
		},
		_addInitCallbacks: function () {
			this._removeInitCallbacks();
			/* we must check if those entries don"t exist yet (or remove them in destroy) */
			this.grid._headerInitCallbacks.push({
				type: "GroupBy",
				func: $.proxy(this._renderExtraHeaderCells, this)
			});
			/* M.H. 12 Oct. 2011 Fix for bug #91479 */
			this.grid._footerInitCallbacks.push({
				type: "GroupBy",
				func: $.proxy(this._renderExtraFooterCells, this)
			});
		},
		_getDefaultSummaries: function (colType, defaultSummaries) {
			var i,
				summaryFunctions = [];

			for (i = 0; i < defaultSummaries.length; i++) {
				if (defaultSummaries[ i ].active &&
					(defaultSummaries[ i ].dataType === "any" ||
						defaultSummaries[ i ].dataType.indexOf(colType) !== -1)) {
					summaryFunctions.push({
						summaryFunction: defaultSummaries[ i ].summaryFunction,
						label: defaultSummaries[ i ].label,
						summaryTemplate: "{label}{value}",
						applyFormat: defaultSummaries[ i ].applyFormat
					});
				}
			}

			return summaryFunctions;
		},
		_getApplicableSummaries: function (colType, summaries, defaultSummaries) {
			var i, defaultSummary, defaultSummarySetting, customSummarySetting, getDefaultSummaryByName,
				summaryFunctions = [];

			getDefaultSummaryByName = function (name) {
				return defaultSummaries.filter(function (target) {
					return target.name.toLowerCase() === name.toLowerCase();
				});
			};

			for (i = 0; i < summaries.length; i++) {
				if (typeof summaries[ i ].summaryFunction === "function") {
					customSummarySetting = {
						summaryFunction: summaries[ i ].summaryFunction,
						label: "Custom = ",
						summaryTemplate: "{label}{value}",
						applyFormat: false
					};

					summaryFunctions.push($.extend(customSummarySetting, summaries[ i ]));
				} else if (typeof summaries[ i ].summaryFunction === "string") {
					defaultSummary = getDefaultSummaryByName(summaries[ i ].summaryFunction);
					if (!defaultSummary.length) {
						customSummarySetting = {
							label: "Custom = ",
							summaryTemplate: "{label}{value}",
							applyFormat: false
						};

						customSummarySetting = $.extend(customSummarySetting, summaries[ i ]);
						customSummarySetting.summaryFunction = window[ summaries[ i ].summaryFunction ];
						summaryFunctions.push(customSummarySetting);
					} else if (defaultSummary[ 0 ].dataType === "any" ||
								defaultSummary[ 0 ].dataType.indexOf(colType) !== -1) {
						defaultSummarySetting = {
							label: defaultSummary[ 0 ].label,
							summaryTemplate: "{label}{value}",
							applyFormat: defaultSummary[ 0 ].applyFormat
						};

						defaultSummarySetting = $.extend(defaultSummarySetting, summaries[ i ]);
						defaultSummarySetting.summaryFunction = defaultSummary[ 0 ].summaryFunction;
						summaryFunctions.push(defaultSummarySetting);
					}
				}
			}

			return summaryFunctions;
		},
		_generateSummariesSettings: function () {
			var i, columnDefault, columnSetting, summaries, resSummariesSettings, getColSettingsByKey,
				bEmptySummaries = true,
				cols = this.grid.options.columns,
				colSettings = this.options.columnSettings ? this.options.columnSettings : [],
				defaultSummaries = $.ig.util.defaultSummaryMethods;

			/* Order the default summaries by priority */
			defaultSummaries.sort(function (a, b) {
				return a.order - b.order;
			});

			/* Generated summaries setting that store all needed data for later use */
			resSummariesSettings = {};

			/* Generate the default summaries take from the groupSummaries setting in the main level */
			for (i = 0; i < cols.length; i++) {
				columnDefault = {
					groupSummaries: []
				};

				/* If the groupSummaries option is true use the default summaries */
				if (this.options.groupSummaries === true) {
					bEmptySummaries = false;
					summaries = this._getDefaultSummaries(cols[ i ].dataType, defaultSummaries);
					columnDefault.groupSummaries = summaries;
				} else if (Array.isArray(this.options.groupSummaries) &&
					this.options.groupSummaries.length > 0) {
					/* Only specific default summaries are set */
					bEmptySummaries = false;
					summaries = this._getApplicableSummaries(cols[ i ].dataType,
															this.options.groupSummaries,
															defaultSummaries);
					columnDefault.groupSummaries.push.apply(columnDefault.groupSummaries, summaries);
				}

				/*  Store the summaries by col key because they might be not in the same order as the columnSettings */
				resSummariesSettings[ cols[ i ].key ] = columnDefault;
			}

			/* Take into account the groupSummaries from the columnSettings for each column */
			getColSettingsByKey = function (colKey) {
				return colSettings.filter(function (target) {
					return target.columnKey === colKey;
				});
			};

			for (i = 0; i < cols.length; i++) {
				columnSetting = getColSettingsByKey(cols[ i ].key);

				/* If there are not column settings for that column skip and use the default ones */
				if (!columnSetting.length) {
					continue;
				}
				columnSetting = columnSetting[ 0 ];

				if (columnSetting.groupSummaries === true) {
					/* When in general summaries are disable but we want summary only for that column */
					bEmptySummaries = false;
					summaries = this._getDefaultSummaries(cols[ i ].dataType, defaultSummaries);
					resSummariesSettings[ cols[ i ].key ].groupSummaries = summaries;
				} else if (columnSetting.groupSummaries === false) {
					/* Summaries are disabled no matter what */
					resSummariesSettings[ cols[ i ].key ].groupSummaries = [];
				} else if (Array.isArray(columnSetting.groupSummaries) &&
					columnSetting.groupSummaries.length > 0) {
					/* Array with at least one summary */
					bEmptySummaries = false;
					summaries = this._getApplicableSummaries(cols[ i ].dataType,
															columnSetting.groupSummaries,
															defaultSummaries);
					resSummariesSettings[ cols[ i ].key ].groupSummaries = summaries;
				} else if (Array.isArray(columnSetting.groupSummaries)) {
					/* Empty array */
					resSummariesSettings[ cols[ i ].key ].groupSummaries = [];
				}
			}

			/* Assuming that default column settings are initialized */
			for (i = 0; i < this.options.columnSettings.length; i++) {
				this.options.columnSettings[ i ].groupSummaries =
					resSummariesSettings[ this.options.columnSettings[ i ].columnKey ].groupSummaries;
			}
			return bEmptySummaries;
		},
		_initGroupSummaries: function () {
			var i, j, noSummaries, columnRes, colSettings,
				summariesRes = [],
				ds = this.grid.dataSource;

			noSummaries = this._generateSummariesSettings();
			if (noSummaries) {
				return;
			}

			colSettings = this.options.columnSettings;
			/* Parse through column settings and convert the columnSettings format to dataSource format */
			for (i = 0; i < colSettings.length; i++) {
				columnRes = {
					field: colSettings[ i ].columnKey,
					summaryFunctions: []
				};

				if (colSettings[ i ].groupSummaries && colSettings[ i ].groupSummaries.length > 0) {
					for (j = 0; j < colSettings[ i ].groupSummaries.length; j++) {
						if (typeof colSettings[ i ].groupSummaries[ j ].summaryFunction === "string") {
							columnRes.summaryFunctions.push(colSettings[ i ].groupSummaries[ j ].summaryFunction);
						} else {
							columnRes.summaryFunctions.push(colSettings[ i ].groupSummaries[ j ].summaryFunction);
						}
					}
				}

				summariesRes.push(columnRes);
			}

			ds.settings.groupby.summaries = summariesRes;
			ds.settings.groupby.summariesPosition = this.options.groupSummariesPosition;
			if (this.grid.options.autoGenerateColumns) {
				ds._generateGroupByData(ds._filter ? ds._filteredData : ds._data,
					ds.settings.sorting.expressions);
			}
		},
		_injectGrid: function (gridInstance) {
			var i, gc, gcsort, s, root = null, orderedGrouped = null, layoutGrouped = null;
			this.grid = gridInstance;

			/*M.K. 1/9/2015 187174:Errors should be thrown when the grid is initialized with unsupported configurations */
			this._checkGridNotSupportedFeatures();

			if (this.options.type === null) {
				/* infer type */
				this.options.type = this.grid._inferOpType();
			}
			root = this.element.closest(".ui-iggrid-root");
			/* M.H. 8 Sep 2014 Fix for bug #167839: Remote filtering, sorting or group by are not persisted when applied to the child and root layout */
			if (this.options.persist && this.options.type === "remote" &&
				root.data("igGrid")) {
				this.options.persist = false;
			}
			if (root.is("div")) {
				root = root.find("#" + root.attr("id") + "_table");
			}
			root = root.data("igGridGroupBy");
			if (root) {
				orderedGrouped = root._orderedGroupedCols;
				if (orderedGrouped && orderedGrouped.length > 0 && this.grid.options.key) {
					layoutGrouped = [  ];
					for (i = 0; i < orderedGrouped.length; i++) {
						if (this.grid.options.key === orderedGrouped[ i ].layout) {
							layoutGrouped.push(orderedGrouped[ i ]);
						}
					}
				}
			}
			for (i = 0; i < this.grid.options.features.length; i++) {
				if (this.grid.options.features[ i ].name === "ColumnMoving") {
					this._movingEnabled = true;
					break;
				}
			}
			this._dataBoundHandler = $.proxy(this._onDataBound, this);
			/*this._headerRenderingHandler = $.proxy(this._headerRendering, this); */
			this._headerRenderedHandler = $.proxy(this._headerRendered, this);
			this._dataRenderingHandler = $.proxy(this._dataEmpty, this);
			this._toggleGroupHandler = $.proxy(this._toggleGroup, this);
			this._onKeyDownGroupHandler = $.proxy(this._onKeyDownGroup, this);
			this._rowsRenderingHandler = $.proxy(this._renderRecords, this);
			this._rowsRenderedHandler = $.proxy(this._recordsRendered, this);
			this._headerCellRenderedHandler = $.proxy(this._headerCellRendered, this);
			this._headerDragCancelHandler = $.proxy(this._headerCellDragCancel, this);

			/*A.T. 23 Nov Fix for bug #96602 The grouped row can"t be expanded when bind the data after init and initialExpand is set to false */
			this._detachEvents();
			/* M.H. 10 May 2012 Fix for bug #108221 */
			this.grid.element.on("iggridheaderrenderedinternal", this._headerRenderedHandler);
			this.grid.element.on("iggriddataempty", this._dataRenderingHandler);
			this.grid.element.on("iggrid_rowsrendering", this._rowsRenderingHandler);
			this.grid.element.on("iggridrowsrendered", this._rowsRenderedHandler);
			this.grid.element.on("iggridheadercellrendered", this._headerCellRenderedHandler);
			this.grid.element.on("iggriddatabound", this._dataBoundHandler);
			/* we need to cancel the "drag cancelling" done by features such as sorting, because GroupBy needs to be able to drag the headers */
			/* into the groupby area */
			this.grid.element.on("iggridheadercelldragcancel", this._headerDragCancelHandler);

			this._headerMouseOverHandler = function (event) {
				$(event.currentTarget).addClass("ui-state-hover");
			};
			this._headerMouseOutHandler = function (event) {
				$(event.currentTarget).removeClass("ui-state-hover");
			};
			this._overrideFunctions();
			/* group by works on sorting */
			/* this.grid.dataSource.settings.sorting.sortUrlKey = "sort"; */
			/* this.grid.dataSource.settings.sorting.sortUrlAscValueKey = "asc"; */
			/* this.grid.dataSource.settings.sorting.sortUrlDescValueKey = "desc"; */
			/* A.T. 3 May - fix for bug 105720 */
			this.grid.dataSource.settings.sorting.sortUrlKey = this.options.groupByUrlKey;
			this.grid.dataSource.settings.sorting.sortUrlAscValueKey = this.options.groupByUrlKeyAscValue;
			this.grid.dataSource.settings.sorting.sortUrlDescValueKey = this.options.groupByUrlKeyDescValue;
			this.grid.dataSource.settings.sorting.enabled = true;
			this.grid.dataSource.settings.sorting.type = this.options.type || "remote";
			this.grid.dataSource.settings.encodeExtraParams = $.proxy(this._encodeSummaryParams, this);
			this.grid.dataSource.settings.groupby.defaultCollapseState = !this.options.initialExpand;
			this.grid.dataSource.settings.groupby.pagingMode = this.options.pagingMode;
			if (!this.grid._initialized) {
				this._addInitCallbacks();
				this._initDefaultSettings();
				this.options.groupedColumns = [  ];
				if (!this.grid.options.key && (layoutGrouped === null || layoutGrouped.length === 0)) {
					for (i = 0; i < this._orderedColumnSettings.length; i++) {
						if (this._orderedColumnSettings[ i ].isGroupBy) {
							s = this._orderedColumnSettings[ i ];
							gc = { key: s.columnKey, dir: s.dir || "asc", col: this.grid.columnByKey(s.columnKey) };
							this.options.groupedColumns.push(gc);
							/* M.H. 17 May 2012 Fix for bug #111331 */
							gcsort = {
								fieldName: s.columnKey,
								dir: s.dir || "asc",
								layout: this.grid.options.key || null,
								isGroupBy: true
							};
							if (this.options.type === "local") {
								this._addSortingExpression(this.grid.dataSource.settings.sorting.defaultFields, gcsort);
							}
							/*this.grid.dataSource.settings.sorting.expressions.push(gcsort); */
							/* M.H. 17 May 2012 Fix for bug #111331 */
							this._addSortingExpression(this.grid.dataSource.settings.sorting.expressions, gcsort);
						}
					}
				} else {
					for (i = 0; layoutGrouped !== null && i < layoutGrouped.length; i++) {
						this.options.groupedColumns.push(layoutGrouped[ i ]);
						gcsort = {
							fieldName: layoutGrouped[ i ].key,
							dir: layoutGrouped[ i ].dir || "asc",
							layout: this.grid.options.key || null,
							isGroupBy: true };
						if (this.options.type === "local") {
							this._addSortingExpression(this.grid.dataSource.settings.sorting.defaultFields, gcsort);
						}
						/*this.grid.dataSource.settings.sorting.expressions.push(gcsort); */
						/* M.H. 17 May 2012 Fix for bug #111331 */
						this._addSortingExpression(this.grid.dataSource.settings.sorting.expressions, gcsort);
					}
				}
				this._saveSortingExpressions();
			}
			/* We have to reinitialize the summaries every time when grouping, otherwise they don't get readded. Also after the default settings are initialized. */
			this._initGroupSummaries();
			/* M.H. 20 Sep 2016 Fix for bug 225790: User can expand/collapse row when expansionIndicatorVisibility: false */
			if (this.options.expansionIndicatorVisibility &&
				(this.grid.element.closest(".ui-iggrid-root").length === 0 ||
				this.grid.element.hasClass("ui-iggrid-root") || this.grid._isWrapped)) {
				/* M.H. 26 April 2012 Fix for bug #105949 - attach mousedown to TD */
				/*this.grid.element.delegate("td[ gbexpandcell=1 ]", "mousedown", this._toggleGroupHandler); */
				/* M.H. 26 Sep 2013 Fix for bug #153447: It is not possible to collapse a group row when columns are autogenerated and selection is enabled */
				$(document).on("mouseup",
					"#" + this.grid.id() + "_container td[ gbexpandcell=1 ]", this._toggleGroupHandler);
				$(document).on("keydown",
					"#" + this.grid.id() + "_container td[ gbexpandcell=1 ]", this._onKeyDownGroupHandler);
			}
			this._columnsCollectionModifiedHandler = $.proxy(this._columnsCollectionModified, this);
			this.grid.element.on("iggridcolumnscollectionmodified",
				this._columnsCollectionModifiedHandler);
			this._uiDirtyHandler = $.proxy(this._onUIDirty, this);
			this.grid.element.on("iggriduidirty", this._uiDirtyHandler);
			if (this.grid.element.igGridFeatureChooser !== undefined) {
				this.grid.element.igGridFeatureChooser();
			}
			/* M.H. 14 June 2012 Fix for bug #114327 */
			this._hierarchical = this.grid._isHierarchicalGrid;
			/*A.T. 21 March 2012 */
			if (this.options.persist) {
				/* M.H. 26 Feb 2014 Fix for bug #165340: Initially grouped columns are not persisted on data bind */
				this._restoreGroupBy();
				/*this._groupAreaList(); */
				/*this.grid._renderData(); */
			}
			this._indent = this.options.indentation;
			this._allGroupedCols(this._orderedGroupedCols);
		},
		_colgroupsRerendered: function () {
			/* M.H. 1 Aug 2017 Fix for bug 239804: Autosizing is not working when there is an intially grouped column */
			if (this.options.groupedColumns.length > 0) {
				this._addOrUpdateDataSkipCol(this._indent);
			}
		},
		_checkGridNotSupportedFeatures: function () {
			/* Throw an exception for unsupported integration scenarios */
			var gridOptions = this.grid.options;
			if ((gridOptions.virtualization === true || gridOptions.rowVirtualization === true ||
				gridOptions.columnVirtualization === true) && gridOptions.virtualizationMode === "fixed") {
				/*Grouping not working with fixed virtualization */
				throw new Error(this._getLocaleValue("fixedVirualizationNotSupported"));
			}
		}
	});
	$.extend($.ui.igGridGroupBy, { version: "<build_number>" });
	return $;// REMOVE_FROM_COMBINED_FILES
}));// REMOVE_FROM_COMBINED_FILES
