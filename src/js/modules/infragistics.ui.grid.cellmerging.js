/*!@license
 * Infragistics.Web.ClientUI Grid Merged Cells <build_number>
 *
 * Copyright (c) 2011-<year> Infragistics Inc.
 *
 * http://www.infragistics.com/
 *
 * Depends on:
 * Depends on:
 *	jquery-1.9.1.js
 *	jquery.ui.core.js
 *	jquery.ui.widget.js
 *	infragistics.ui.grid.framework.js
 *	infragistics.ui.shared.js
 *	infragistics.dataSource.js
 *	infragistics.util.js
 */

(function (factory) {
	if (typeof define === "function" && define.amd) {

		// AMD. Register as an anonymous module.
		define( [
			"jquery",
			"jquery-ui",
			"./infragistics.util",
			"./infragistics.ui.grid.framework"
		], factory );
	} else {

		// Browser globals
		factory(jQuery);
	}
}
(function ($) {
	/*
		igGridCellMerging widget.
		The widget is pluggable to the element where the grid is instantiated and the actual igGrid object doesn't know about this.
		The merged cells widget just attaches its functionality to the grid.
		The widget is used for applying specific "merged" styles to the grid cells when their value is repeated multiple times
		in subsequent cells. Usually used after sorting for making groups of values more distinguishable for the end-user.
	*/
	"use strict";
	$.widget("ui.igGridCellMerging", {
		css: {
			/* Classes applied to the top cell of a visually merged group */
			mergedCellsTop: "ui-iggrid-mergedcellstop",
			/* Classes applied to the bottom cell of a visually merged group */
			mergedCellsBottom: "ui-iggrid-mergedcellsbottom",
			/* Classes applied to every cell of a visually merged group */
			mergedCell: "ui-iggrid-mergedcell",
			/* Classes applied to every cell of a physically merged group*/
			physicallyMergedCell: "ui-iggrid-physicalmergedcell"
		},
		options: {
			/* type="visual|physical" Defines the type of merging.
			```
				//Initialize
				$(".selector").igGrid({
					features : [
						{
							name : "CellMerging",
							mergeType: "physical"
						}
					]
				});

				//Get
				var mergeType = $(".selector").igGridCellMerging("option", "mergeType");
			```
			visual type="string" the grid cells will be merged only visually
			physical type="string" the grid cell will be merged physically throughout rowspan
			*/
			mergeType: "visual",
			/* type="sorting|always|never" Defines when merging should be applied.
				```
					//Initialize
					$(".selector").igGrid({
						features : [
							{
								name : "CellMerging",
								mergeOn: "always"
							}
						]
					});

					//Get
					var mergeOn = $(".selector").igGridCellMerging("option", "mergeOn");
				```
				sorting type="string" Only sorted columns will have merging applied
				always type="string" Merging will be applied to all columns always
				never type="string" No merging will be applied
			*/
			mergeOn: "sorting",
			/* type="array" A list of column settings that specifies hiding options on a per column basis.
			```
				//Initialize
				$(".selector").%%ParentWidgetName%%({
					features : [
						{
							name : "Hiding",
							columnSettings: [
								{ columnKey: "ProductID", mergeOn: "always" }
							]
						}
					]
				});
				//Get
				var columnSettings = $(".selector").%%WidgetName%%("option", "columnSettings");
			```
			*/
			columnSettings: [
				{
					/* type="string" Column key. this is a required property in every column setting if columnIndex is not set.
					```
						//Initialize
						$(".selector").%%ParentWidgetName%%({
							features: [
								{
									name: "Hiding",
									columnSettings: [
										{ columnKey: "ProductID", mergeOn: "always" }
									]
								}
							]
						});
					```
					*/
					columnKey: null,
					/* type="sorting|always|never" Defines when merging should be applied.
						```
							//Initialize
							$(".selector").igGrid({
								features : [
									{
										name : "CellMerging",
										mergeOn: "always"
									}
								]
							});

							//Get
							var mergeOn = $(".selector").igGridCellMerging("option", "mergeOn");
						```
						sorting type="string"
						always type="string"
						never type="string"
					*/
					mergeOn: "sorting"
				}
			],
			/* type="bool" Enables/disables feature inheritance for the child layouts. NOTE: It only applies for igHierarchicalGrid. */
			inherit: false
		},
		events: {
			/* cancel="true" Event fired before a new merged cells group is created.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.row" argType="$" Gets a reference to the row the merged group starts in.
			eventArgument="ui.rowIndex" argType="number" Gets the index of the row the merged group starts in.
			eventArgument="ui.rowKey" argType="object" Gets the key of the row the merged group starts in.
			eventArgument="ui.owner" argType="object" Gets reference to igGridCellMerging.
			eventArgument="ui.grid" argType="object" Gets a reference to the igGrid the igGridCellMerging are initialized for.
			eventArgument="ui.value" argType="object" Gets the cells value which is repeated and caused the merged group to be created.
			```
				//Bind after initialization
				$(document).delegate(".selector", "iggridcellmergingcellsmerging", function (evt, ui) {
					//return the triggered event
					evt;

					// Get reference to the row the merged group starts in.
					ui.row;

					// Get the index of the row the merged group starts in.
					ui.rowIndex;

					// Get the key of the row the merged group starts in.
					ui.rowKey;

					// Get reference to igGridCellMerging widget.
					ui.owner;

					// Get reference to the igGrid the igGridCellMerging are initialized for.
					ui.grid;

					// Get the cells value which is repeated and caused the merged group to be created.
					ui.value;

					// Get the total count of cells that were merged.
					ui.count;

				});

				//Initialize
				$(".selector").igGrid({
					features : [
						{
							name : "CellMerging",
							cellsMerging: function(evt, ui){ ... }
						}
					]
				});
			```
			*/
			cellsMerging: "cellsMerging",
			/*
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.row" argType="$" Gets a reference to the row the merged group starts in.
			eventArgument="ui.rowIndex" argType="number" Gets the index of the row the merged group starts in.
			eventArgument="ui.rowKey" argType="object" Gets the key of the row the merged group starts in.
			eventArgument="ui.owner" argType="object" Gets reference to igGridCellMerging.
			eventArgument="ui.grid" argType="object" Gets a reference to the igGrid the igGridCellMerging are initialized for.
			eventArgument="ui.value" argType="object" Gets the cells value which is repeated and caused the merged group to be created.
			eventArgument="ui.count" argType="number" Gets the total count of cells that were merged.
			```
				//Bind after initialization
				$(document).delegate(".selector", "iggridcellmergingcellsmerged", function (evt, ui) {
					//return the triggered event
					evt;

					// Get reference to the row the merged group starts in.
					ui.row;

					// Get the index of the row the merged group starts in.
					ui.rowIndex;

					// Get the key of the row the merged group starts in.
					ui.rowKey;

					// Get reference to igGridCellMerging widget.
					ui.owner;

					// Get reference to the igGrid the igGridCellMerging are initialized for.
					ui.grid;

					// Get the cells value which is repeated and caused the merged group to be created.
					ui.value;

					// Get the total count of cells that were merged.
					ui.count;

				});

				//Initialize
				$(".selector").igGrid({
					features : [
						{
							name : "CellMerging",
							cellsMerged: function(evt, ui){ ... }
						}
					]
				});
			```
			*/
			cellsMerged: "cellsMerged"
		},
		_create: function () {
			this._sortingRequested = false;
			this._v = false;
			this._mergingModel = {};
		},
		_createModel: function () {
			var cols = this.grid.options.columns,
				colSetting, o = this.options,
				sortedColumns = this._getSortedColumns(),
				visibleColumns = this.grid._visibleColumns();
			for (var i = 0; i < cols.length; i++) {
				colSetting = this._columnSettings[ visibleColumns[ i ].key ];
				if (colSetting.mergeOn === "never") { continue; }
				if ((o.mergeOn === "always" ||
					(o.mergeOn === "sorting" && sortedColumns[ visibleColumns[ i ].key ])) ||
					(colSetting.mergeOn === "always" ||
					(colSetting.mergeOn === "sorting" && sortedColumns[ visibleColumns[ i ].key ]))) {
					this._mergingModel[ visibleColumns[ i ].key ] = true;
				}
			}
		},
		_setOptions: function (options) {
			var self = this,
				initSettings = false;
			this._unmergeColumns();

			$.each(options, function (key, value) {
				self._setOption(key, value);
				if (key === "mergeOn" ||
					key === "columnSettings") {
					initSettings = true;
				}
			});

			if (initSettings) {
				this._initColumnSettings();
			}
			this._mergeColumns();
		},
		_initColumnSettings: function () {
			/* Take the configured columns settings, and for the rest use the default settings while ordering the as well */
			var i, defaultSettings,
				columns = this.grid.options.columns,
				columnSettings = this.options.columnSettings;
			this._columnSettings = [];
			/* Initialize the default settings */
			for (i = 0; i < columns.length; i++) {
				this._columnSettings[ columns[ i ].key ] = {
					mergeOn: this.options.mergeOn ? this.options.mergeOn : "sorting"
				};
			}
			/* Merge the columSettings with the default ones */
			for (i = 0; i < columnSettings.length; i++) {
				if (!columnSettings[ i ].columnKey) { continue; }

				defaultSettings = this._columnSettings[ columnSettings[ i ].columnKey ];
				this._columnSettings[ columnSettings[ i ].columnKey ] =
					$.extend(defaultSettings, columnSettings[ i ]);
				/* The columnKey would be in two places if columnSettings for col are set, but that's the side effect of using object for easy access of settings */
			}
		},
		/* Return oject with keys the columns that are sorted */
		_getSortedColumns: function () {
			var i,
				sExp = this.grid.dataSource.settings.sorting.expressions,
				sortedColumns = {};
			for (i = 0; i < sExp.length; i++) {
				sortedColumns[ sExp[ i ].fieldName ] = true;
			}
			return sortedColumns;
		},
		_mergeColumns: function () {
			var i, colSetting,
				visibleColumns = this.grid._visibleColumns(),
				sortedColumns = this._getSortedColumns();
			if (this.options.mergeType === "physical" &&
				this.grid.options.virtualizationMode === "fixed") {
					this._unmergeColumns();
			}
			for (i = 0; i < visibleColumns.length; i++) {
				colSetting = this._columnSettings[ visibleColumns[ i ].key ];
				if (colSetting.mergeOn === "never") { continue; }
				if (colSetting.mergeOn === "always" ||
					(colSetting.mergeOn === "sorting" && sortedColumns[ visibleColumns[ i ].key ])) {
				    this._mergeColumn(visibleColumns[ i ].key, true);
                    this._mergingModel[ visibleColumns[ i ].key ] = true;
				}
			}
		},
		_gridRendered: function () {
			this._mergeColumns();
		},
		_rrn: function () {
			this._mergeColumns();
		},
		_rcn: function () {
			this._mergeColumns();
		},
		_columnsCollectionModified: function () {
			this._mergeColumns();
		},
		_mergeColumn: function (key, raiseEvents) {
			var cellAria = this.grid.id() + "_" + key,
				cells,			// all cells to be painted
				startCell,		// the cell at the start of a merge group
				prvCell,		// the cell from the previous pass
				curCell,		// the cell from the current pass
				prvCellTxt,		// the text of the prvCell
				curCellTxt,		// the text of the curCell
				nextRow,		// the next row element based on curCell
				first = true,	// marks the firt pass
				str = false,	// marks group being constructed through passes
				hasFixedCols = this.grid.hasFixedColumns(), // check whether there are fixed columns
				count = 0,		// keeps count of merged cells in group to use in events
				i,				// cell iterator
				args,			// event arguments
				cval,			// current repeating value
				noCancel;		// event cancelled
			if (hasFixedCols && this.grid.isFixedColumn(key)) {
				// M.H. 23 Aug 2013 Fix for bug #150006: When row selectors are enabled and you sort a fixed column the cell merging is applied to the wrong column.
				cells = this.grid.container()
					.find("#" + this.grid.id() + "_fixed tbody tr>td[aria-describedby=\'" + cellAria + "\']");
			} else {
				cells = this.grid.container()
					.find("#" + this.grid.id() + " tbody tr>td[aria-describedby=\'" + cellAria + "\']");
			}
			/* the function will add fictive cells to the start and end of the cell array
			representing the data of the cell above and below the visible arrea of a hierarchical grid */
			this._addVirtualBorderCells(cells, key);
			prvCell = cells.eq(0);
			for (i = 1; i < cells.length; i++) {
				curCell = cells.eq(i);
				prvCellTxt = this._getComparableCellText(prvCell);
				curCellTxt = this._getComparableCellText(curCell);
				nextRow = prvCell.parent().next();
				if (prvCellTxt === curCellTxt &&
					prvCellTxt !== cval &&
					!nextRow.attr("data-summaryrow") &&
					!nextRow.attr("data-grouprow")) {
					/* a new merged group is being created */
					if (str === false) {
						args = this._getEventArgsForCell(prvCell);
						if (raiseEvents) {
						    noCancel = this._trigger(this.events.cellsMerging, this, args);
						}
					    /*	canceling the event cause the whole group to not be grouped */
						if (noCancel === false) {
						    cval = prvCellTxt;
						    prvCell = curCell;
						    continue;
						}
					}
					/* clearing cancelled values */
					cval = null;
					str = true;
					if (first === true) {
						if (this.options.mergeType === "visual" && !cells.eq(i - 1)[ 0 ].fictive) {
							cells.eq(i - 1).addClass(this.css.mergedCellsTop);
						} else if (this.options.mergeType === "physical" && cells.eq(i - 1)[ 0 ].fictive) {
							/* The previous cell is fictive so we can make that start cell of the merged group when physical and apply rowspan, go to the next one */
							str = false;
							prvCell = curCell;
							continue;
						}
						startCell = prvCell;
						first = false;
						count++;
					}
					if (this.options.mergeType === "visual") {
						if (!curCell[ 0 ].fictive) {
							curCell.addClass(this.css.mergedCell);
						}
					} else if (this.options.mergeType === "physical") {
						curCell.css("display", "none");
					}
					count++;
				} else {
					/* if we had a merged cells group before add the merged
					cells bottom class and throw merged event */
					if (str === true) {
						args.count = count;
						this._trigger(this.events.cellsMerged, this, args);
						if (this.options.mergeType === "visual") {
							/* this will never be fictive so we don't need to check */
							cells.eq(i - 1).addClass(this.css.mergedCellsBottom);
						} else if (this.options.mergeType === "physical") {
							/* Set the rowspan for the first cell in the merged group for physical merging */
							startCell.attr("rowspan", count);
							startCell.addClass(this.css.physicallyMergedCell);
						}
						count = 0;
						str = false;
					}
					first = true;
				}
				prvCell = curCell;
			}
			if (str === true) {
				args.count = count;
				if (this.options.mergeType === "visual" && !cells.eq(cells.length - 1)[ 0 ].fictive) {
					cells.eq(cells.length - 1).addClass(this.css.mergedCellsBottom);
				} else if (this.options.mergeType === "physical") {
					/* Set the rowspan for the first cell in the merged group for physical merging */
					startCell.attr("rowspan", count);
					startCell.addClass(this.css.physicallyMergedCell);
				}
				if (raiseEvents) {
				    this._trigger(this.events.cellsMerged, this, args);
				}
            }
		    this._mergingModel[ key ] = true;
		},
		_addVirtualBorderCells: function (list, key) {
			var ds = this.grid._getDataView();
			if (this._v === true) {
				/* check if there is a row above the displayed ones */
				if (this.grid._startRowIndex > 0) {
					list.splice(0, 0,
						{ txt: String(ds[ this.grid._startRowIndex - 1 ][ key ]), fictive: true }
						);
				}
				/* check if there is a row below the displayed ones */
				if (this.grid._startRowIndex + this.grid._virtualRowCount <
					this.grid._getDataView().length) {
					list.splice(list.length, 0,
						{
							txt: String(ds[ this.grid._startRowIndex + this.grid._virtualRowCount ][ key ]),
							fictive: true
						}
					);
				}
			}
		},
		_getSystemFixedColumnsCount: function () {
			var firstRow = this.grid.fixedContainer()
				.find("tbody>tr:not([data-container='true'],[data-grouprow='true'],[data-summaryrow]):first");
			return firstRow.children("[data-parent='true'],[data-skip='true'],th").length;
		},
		_getSystemColumnsCount: function () {
			var firstRow = this.grid.container()
				.find("#" + this.grid.id() +
				" tbody>tr:not([data-container='true'],[data-grouprow='true'],[data-summaryrow]):first");
			return firstRow.children("[data-parent='true'],[data-skip='true'],th").length;
		},
		_getEventArgsForCell: function (cell) {
			var args, row, rKey, rIdx, val;
			if (cell[ 0 ].fictive) {
				// fictive cell
				row = null;
				rKey = null;
				rIdx = this.grid._startRowIndex ? this.grid._startRowIndex - 1 : -1;
				val = cell[ 0 ].txt;
			} else {
				row = cell.closest("tr");
				rKey = row.attr("data-id");
				rIdx = this._getVisibleRowIndex(row);
				if (rKey === "" || rKey === null || rKey === undefined) {
					rKey = rIdx;
				}
				val = cell.html();
			}
			args = {
				owner: this,
				row: row,
				rowIndex: rIdx,
				rowKey: rKey,
				grid: this.grid,
				value: val
			};
			return args;
		},
		_getComparableCellText: function (cell) {
			var text = cell[ 0 ].fictive ? cell[ 0 ].txt : cell.html().replace(/^&nbsp;$/, ""); // removing empty cell's &nbsp; markup
			if (this.grid.dataSource.settings.sorting.caseSensitive === false) {
				text = text.toLowerCase();
			}
			return text;
		},
		_getVisibleRowIndex: function (row) {
			return row.closest("tbody")
				.children("tr:not([data-container='true'],[data-grouprow='true'],[data-summaryrow='true'])")
				.index(row) + (this.grid._startRowIndex || 0);
		},
		_unmergeColumns: function (columnKey) {
			var dataRows = this.grid.element
				.children("tbody")
				.children("tr:not([data-container='true'],[data-grouprow='true'],[data-summaryrow='true'])"),
				cells, i, isPhysical = this.options.mergeType === "physical",
				sel = columnKey ? "td[aria-describedby='" + this.grid.id() + "_" + columnKey + "']" : "td",
				self = this;
			cells = dataRows.children(sel);
			if (isPhysical) {
				cells = cells.filter("td[rowspan], td:hidden");
			} else {
				cells = cells.filter("td." + self.css.mergedCellsTop + ", td." + self.css.mergedCell);
			}
			for (i = 0; i < cells.length; i++) {
				if (isPhysical) {
					$(cells[ i ])
						.removeAttr("rowspan")
						.removeClass(self.css.physicallyMergedCell)
						.css("display", "table-cell");
				} else {
					$(cells[ i ])
						.removeClass(self.css.mergedCellsTop)
						.removeClass(self.css.mergedCell)
						.removeClass(self.css.mergedCellsBottom);
				}
			}
			if (columnKey) {
			    self._mergingModel[columnKey] = false;
			} else {
			    $.each(self._mergingModel, function (key) {
			        self._mergingModel[key] = false
			    });
			}
		},
		_createHandlers: function () {
			this._virtualRowsHandler = $.proxy(this._rrn, this);
			this._virtualColumnsHandler = $.proxy(this._rcn, this);
			this._columnsCollectionModifiedHandler = $.proxy(this._columnsCollectionModified, this);
		},
		_registerEvents: function () {
			this.grid.element.bind({
				"iggridsortingcolumnsorted": this._sortingHandler,
				"iggridvirtualrecordsrender": this._virtualRowsHandler,
				"iggridvirtualhorizontalscroll": this._virtualColumnsHandler,
				"iggridcolumnscollectionmodified": this._columnsCollectionModifiedHandler
			});
		},
		_unregisterEvents: function () {
			var tbl = this.grid.element;
			tbl.unbind("iggridsortingcolumnsorted", this._sortingHandler);
			tbl.unbind("iggridvirtualrecordsrender", this._virtualRowsHandler);
			tbl.unbind("iggridvirtualhorizontalscroll", this._virtualColumnsHandler);
			tbl.unbind("iggridcolumnscollectionmodified", this._columnsCollectionModifiedHandler);
		},
		_injectGrid: function (gridInstance) {
			this.grid = gridInstance;
			/* merged cells need to know if the grid is virtual */
			this._v = this.grid.options.virtualization === true ||
				this.grid.options.rowVirtualization === true;
			this._createHandlers();
			this._unregisterEvents();
			this._registerEvents();
			this._initColumnSettings();
            			this._createModel();
		},
		/* Public API */
		mergeColumn: function (column, raiseEvents) {
			var colKey;
			if ($.type(column) === "number") {
				colKey = this.grid.options.columns[column].key;
			} else {
				colKey = column;
			}

			this._mergeColumn(colKey, raiseEvents);
		},
		unmergeColumn: function (column) {
			var colKey;
			if ($.type(column) === "number") {
				colKey = this.grid.options.columns[column].key;
			} else {
				colKey = column;
			}

			this._unmergeColumns(colKey);
		},
		isMerged: function (column) {
			var colKey;
			colKey = $.type(column) === "number" ? this.grid.options.columns[column].key : column;
			return this._mergedColumns[ colKey ];
		},
		destroy: function () {
			/*
			```
				$(".selector").igGridCellMerging("destroy");
			```
			*/
			this._unmergeColumns();
			this._unregisterEvents();
			$.Widget.prototype.destroy.call(this);
			return this;
		}
	});
	$.extend($.ui.igGridCellMerging, { version: "<build_number>" });
	return $.ui.igGridCellMerging;// REMOVE_FROM_COMBINED_FILES
}));// REMOVE_FROM_COMBINED_FILES
