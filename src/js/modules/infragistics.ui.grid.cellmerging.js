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
			/* type="duplicate|null|function" Defines the rules merging is based on.
				```
					//Initialize
					$(".selector").igGrid({
						features : [
							{
								name : "CellMerging",
								mergeOn: "null"
							}
						]
					});

					//Get

				```
				duplicate type="string"
				null type="string"
				function type="function"
			*/
			mergeStrategy: "equal",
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
						sorting type="string" The column will only be merged when sorted
						always type="string" The column will always be merged
						never type="string" No merging will be applied
					*/
					mergeOn: "sorting",
					/* type="duplicate|null|function" Defines the rules merging is based on.

						duplicate type="string"
						null type="string"
						function type="function"
					*/
					mergeStrategy: "duplicate"
				}
			],
			/* type="bool" Enables/disables feature inheritance for the child layouts. NOTE: It only applies for igHierarchicalGrid. */
			inherit: false
		},
		events: {
			/* cancel="true" Event fired before a new merged cells group is created.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets reference to igGridCellMerging.
			eventArgument="ui.owner.grid" argType="object" Gets a reference to the igGrid the igGridCellMerging are initialized for.
			eventArgument="ui.row" argType="$" Gets a reference to the row the merged group starts in if available in the DOM.
			eventArgument="ui.rowIndex" argType="number" Gets the data index of the row the merged group starts in.
			eventArgument="ui.rowId" argType="string|number" Gets the PK of the row the merged group starts in if available.
			eventArgument="ui.columnKey" argType="string" Gets the column key the merge is being executed for.
			eventArgument="ui.firstRecord" argType="object" Gets the first record in the merging chain that the merge is executed for.
			eventArgument="ui.record" argType="object" Gets the next record in the merging chain that the merge is executed for.
			```
				//Bind after initialization
				$(document).on("iggridcellmergingcellsmerging", ".selector", function (evt, ui) {
					//return the triggered event
					evt;

					// Gets reference to the igGridCellMerging widget.
					ui.owner;

					// Gets reference to the igGrid the igGridCellMerging is initialized for.
					ui.owner.grid;

					// Gets a reference to the row the merged group starts in if available in the DOM.
					ui.row;

					// Gets the data index of the row the merged group starts in.
					ui.rowIndex;

					// Gets the PK of the row the merged group starts in if available.
					ui.rowId;

					// Gets the column key the merge is being executed for.
					ui.columnKey;

					// Gets the first record in the merging chain that the merge is executed for.
					ui.firstRecord;

					// Gets the next record in the merging chain that the merge is executed for.
					ui.record;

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
			eventArgument="ui.owner" argType="object" Gets reference to igGridCellMerging.
			eventArgument="ui.owner.grid" argType="object" Gets a reference to the igGrid the igGridCellMerging are initialized for.
			eventArgument="ui.row" argType="$" Gets a reference to the row the merged group starts in if available in the DOM.
			eventArgument="ui.rowIndex" argType="number" Gets the data index of the row the merged group starts in.
			eventArgument="ui.rowId" argType="string|number" Gets the PK of the row the merged group starts in if available.
			eventArgument="ui.columnKey" argType="string" Gets the column key the merge is being executed for.
			eventArgument="ui.firstRecord" argType="object" Gets the first record in the merging chain that the merge is executed for.
			eventArgument="ui.record" argType="object" Gets the last record in the merging chain that the merge is executed for.
			eventArgument="ui.count" argType="number" Gets the total count of cells that were merged.
			```
				//Bind after initialization
				$(document).delegate(".selector", "iggridcellmergingcellsmerged", function (evt, ui) {
					//return the triggered event
					evt;

					// Gets reference to the igGridCellMerging widget.
					ui.owner;

					// Gets reference to the igGrid the igGridCellMerging is initialized for.
					ui.owner.grid;

					// Gets a reference to the row the merged group starts in if available in the DOM.
					ui.row;

					// Gets the data index of the row the merged group starts in.
					ui.rowIndex;

					// Gets the PK of the row the merged group starts in if available.
					ui.rowId;

					// Gets the column key the merge is being executed for.
					ui.columnKey;

					// Gets the first record in the merging chain that the merge is executed for.
					ui.firstRecord;

					// Gets the last record in the merging chain that the merge is executed for.
					ui.record;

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
			var ms = this.options.mergeStrategy;
			if ($.type(ms) === "function") {
				this._shouldMerge = ms;
			} else {
				switch (ms) {
					case "duplicate":
						this._shouldMerge = this._mergeDuplicate;
						break;
					case "null":
						this._shouldMerge = this._mergeNull;
						break;
					default:
						if ($.type(window[ ms ]) === "function") {
							this._shouldMerge = $.proxy(window[ ms ], this);
							break;
						}
						throw new Error($.ig.igGridCellMerging.locale.mergeStrategyNotAFunction);
				}
			}
		},
		_setOption: function (opt, val) {
			// TODO
			switch (opt) {
				case "mergeType":
					throw new Exception()
				case "mergeOn":
					//
					break;
				case "mergeStrategy":
					//
					break;
				case "columnSettings":
					//
					break;
				default: return;
			}
		},
		// public methods
		destroy: function () {
			/* Removes all igGridCellMerging UI changes and destroys the widget
			```
				$(".selector").igGridCellMerging("destroy");
			```
			*/
			this._unmergeCells();
			this._unregisterEvents();
			$.Widget.prototype.destroy.call(this);
			return this;
		},
		mergeColumn: function (column, raiseEvents) {
			/* Merges the specified column unless it is already merged.
			paramType="string|number" The column index or column key to merge.
			paramType="bool" Specifies if the operation should raise merging-related events.
			returnType="$" Returns the widget element.
			```
				$(".selector").igGridCellMerging("mergeColumn", "ProductNumber", false);
			```
			*/
			this._mergeCells(this._normalizeColumnId(column), raiseEvents);
			return this.element;
		},
		unmergeColumn: function (column) {
			/* Restores the column to its unmerged state. Does nothing if the column is not merged.
			paramType="string|number" The column index or column key to unmerge.
			returnType="$" Returns the widget element.
			```
				$(".selector").igGridCellMerging("unmergeColumn", "ProductNumber");
			```
			*/
			this._unmergeCells(this._normalizeColumnId(column));
			return this.element;
		},
		isMerged: function (column) {
			/* Returns the merge state of a column.
			paramType="string|number" The column index or column key to get the state for.
			returnType="bool" Returns 'true' if the column is merged and 'false' otherwise.
			```
				var isMerged = $(".selector").igGridCellMerging("isMerged", "ProductNumber");
			```
			*/
			return this._mergedColumns[ this._normalizeColumnId(column) ];
		},
		// grid event handlers
		_gridRendered: function () {
			var key, index, i, j, colSetting,
				visibleColumns = this.grid._visibleColumns(),
				sortedColumns = this._getSortedColumns();
			if (this.options.mergeType === "physical" &&
				this.grid.options.virtualizationMode === "fixed") {
				this._unmergeCells();
			}
			for (i = 0; i < visibleColumns.length; i++) {
				colSetting = this._columnSettings[ visibleColumns[ i ].key ];
				if (colSetting.mergeOn === "never") {
					continue;
				}
				if (colSetting.mergeOn === "always" ||
					(colSetting.mergeOn === "sorting" && sortedColumns[ visibleColumns[ i ].key ])) {
					this._mergeCells(visibleColumns[ i ].key, true);
					this._mergingModel[ visibleColumns[ i ].key ] = true;
				}
			}
		},
		_rrn: function () {
			this._gridRendered();
		},
		_rcn: function () {
			this._gridRendered();
		},
		_columnsCollectionModified: function () {
			this._gridRendered();
		},
		// private methods
		_createModel: function () {
			var cols = this.grid.options.columns,
				colSetting, o = this.options,
				visibleColumns = this.grid._visibleColumns();
			for (var i = 0; i < cols.length; i++) {
				colSetting = this._columnSettings[ visibleColumns[ i ].key ];
				if (colSetting.mergeOn === "never") {
					continue;
				}
				if ((o.mergeOn === "always" ||
					(o.mergeOn === "sorting" && sortedColumns[ visibleColumns[ i ].key ])) ||
					(colSetting.mergeOn === "always" ||
					(colSetting.mergeOn === "sorting" && sortedColumns[ visibleColumns[ i ].key ]))) {
					this._mergingModel[ visibleColumns[ i ].key ] = true;
				}
			}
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
				if (!columnSettings[ i ].columnKey) {
					continue;
				}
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
		_getVisibleRowIndex: function (row) {
			return row.closest("tbody")
				.children("tr:not([data-container='true'],[data-grouprow='true'],[data-summaryrow='true'])")
				.index(row) + (this.grid._startRowIndex || 0);
		},
		_areMerged: function (prvRec, curRec, columnKey) {

		},
		_normalizeColumnId: function (column) {
			return $.type(column) === "number" ? this.grid.options.columns[ column ].key : column;
		},
		// predefined merge strategy funcs
		_mergeDuplicate: function (prevRec, curRec, columnKey) {
			if ($.type(prevRec[ columnKey ]) === "string" &&
				$.type(curRec[ columnKey ]) === "string" &&
				this.grid.dataSource.settings.sorting.caseSensitive === false) {
				return prevRec[ columnKey ].toLowerCase() === curRec[ columnKey ].toLowerCase();
			}
			return prevRec[ columnKey ] === curRec[ columnKey ];
		},
		_mergeNull: function (prevRec, curRec, columnKey) {
			return curRec[ columnKey ] === null;
		},
		_mergeCells: function (key, raiseEvents) {
			var cellAria = this.grid.id() + "_" + key,
				dv = this.grid._getDataView(),
				tbodyParent,	// the tbody parent of the column
				cells,			// all cells to be painted
				startCell,		// the cell at the start of a merge group
				prvCell,		// the cell from the previous pass
				curCell,		// the cell from the current pass
				prvCellTxt,		// the text of the prvCell
				curCellTxt,		// the text of the curCell
				first = true,	// marks the firt pass
				str = false,	// marks group being constructed through passes
				hasFixedCols = this.grid.hasFixedColumns(), // check whether there are fixed columns
				count = 0,		// keeps count of merged cells in group to use in events
				i,				// cell iterator
				args,			// event arguments
				cval,			// current repeating value
				noCancel,
				prevRec,
				curRec,
				sri = this.grid._startRowIndex || 0,
				vrc = this.grid._virtualRowCount || dv.length;		// event cancelled
			if (hasFixedCols && this.grid.isFixedColumn(key)) {
				tbody = this.grid.fixedTable().children("tbody");
			} else {
				tbody = this.grid.element.children("tbody");
			}
			cells = tbody.find("tr>td[aria-describedby=\'" + cellAria + "\']:not([gbsummarycell])");
			i = sri > 0 ? sri - 1 : 0;
			prevRec = dv[ i++ ];
			for (i; i < dv.length && i < sri + vri; i++) {
				curRec = dv[ i ];
				curCell = cells.eq(i - sri);
				if (this._shouldMerge(prevRec, curRec, key)) {
					if (str === false) {
						/* a new merged group is being created */
						args = {
							owner: this,
							row: X,
							rowIndex: Y,
							rowId: X,
							columnKey: "",
							firstRecord: "",
							record: xx
						};
						if (raiseEvents) {
							noCancel = this._trigger(this.events.cellsMerging, this, args);
						}
						/*	cancelling the event will result in moving to the next pair */
						if (noCancel === false) {
							cval = prvCellTxt;
							prvCell = curCell;
							continue;
						}
					}
					/* clearing cancelled values */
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
		_unmergeCells: function (key) {
			var cellAria = this.grid.id() + "_" + key,
				tbody;
			var dataRows = this.grid.element
				.children("tbody")
				.children("tr:not([data-container='true'],[data-grouprow='true'],[data-summaryrow='true'])"),
				cells, i, isPhysical = this.options.mergeType === "physical",
				sel = columnKey ? "td[aria-describedby='" + this.grid.id() + "_" + columnKey + "']" : "td";
				if (hasFixedCols && this.grid.isFixedColumn(key)) {
			tbody = this.grid.fixedTable().children("tbody");
		} else {
			tbody = this.grid.element.children("tbody");
		}
		cells = tbody.find("tr>td[aria-describedby=\'" + cellAria + "\']");
			cells = dataRows.children(sel);
			if (isPhysical) {
				cells = cells.filter("td[rowspan], td:hidden");
			} else {
				cells = cells.filter("td." + this.css.mergedCellsTop + ", td." + this.css.mergedCell);
			}
			for (i = 0; i < cells.length; i++) {
				if (isPhysical) {
					$(cells[ i ])
						.removeAttr("rowspan")
						.removeClass(this.css.physicallyMergedCell)
						.css("display", "table-cell");
				} else {
					$(cells[ i ])
						.removeClass(this.css.mergedCellsTop)
						.removeClass(this.css.mergedCell)
						.removeClass(this.css.mergedCellsBottom);
				}
			}
			if (columnKey) {
				this._mergingModel[ columnKey ] = false;
			} else {
				for (key in this._mergingModel) {
					if (this._mergingModel.hasOwnProperty(key)) {
						this._mergingModel[ key ] = false;
					}
				}
			}
		},
		_createHandlers: function () {
			this._virtualRowsHandler = $.proxy(this._rrn, this);
			this._virtualColumnsHandler = $.proxy(this._rcn, this);
			this._columnsCollectionModifiedHandler = $.proxy(this._columnsCollectionModified, this);
		},
		_registerEvents: function () {
			this.grid.element.on({
				"iggridvirtualrecordsrender.cellmerging": this._virtualRowsHandler,
				"iggridvirtualhorizontalscroll.cellmerging": this._virtualColumnsHandler,
				"iggridcolumnscollectionmodified.cellmerging": this._columnsCollectionModifiedHandler
			});
		},
		_unregisterEvents: function () {
			this.grid.element.off(".cellmerging");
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
		}
	});
	$.extend($.ui.igGridCellMerging, { version: "<build_number>" });
	return $.ui.igGridCellMerging;// REMOVE_FROM_COMBINED_FILES
}));// REMOVE_FROM_COMBINED_FILES
