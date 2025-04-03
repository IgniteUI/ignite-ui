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
 *	infragistics.util.js
 *	infragistics.ui.widget.js
 *	infragistics.dataSource.js
 *	infragistics.ui.grid.framework.js
 *	infragistics.ui.shared.js
 */

(function (factory) {
	if (typeof define === "function" && define.amd) {

		// AMD. Register as an anonymous module.
		define( [
			"./infragistics.ui.grid.framework"
		], factory );
	} else {

		// Browser globals
		return factory(jQuery);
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
	$.widget("ui.igGridCellMerging", $.ui.igWidget, {
		localeWidgetName: "CellMerging",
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
				$(".selector").%%ParentWidgetName%%({
					features : [
						{
							name : "CellMerging",
							mergeType: "physical"
						}
					]
				});

				//Get
				var mergeType = $(".selector").%%WidgetName%%("option", "mergeType");
			```
			visual type="string" the grid cells will be merged only visually
			physical type="string" the grid cell will be merged physically throughout rowspan
			*/
			mergeType: "visual",
			/* type="sorting|always|never" Defines when merging should be applied.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features : [
							{
								name : "CellMerging",
								mergeOn: "always"
							}
						]
					});

					//Get
					var mergeOn = $(".selector").%%WidgetName%%("option", "mergeOn");

					//Set
					$(".selector").%%WidgetName%%("option", "mergeOn", "always");
				```
				sorting type="string" Only sorted columns will have merging applied
				always type="string" Merging will be applied to all columns always
				never type="string" No merging will be applied
			*/
			mergeOn: "sorting",
			/* type="duplicate|null|function" Defines the rules merging is based on.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features : [
							{
								name : "CellMerging",
								mergeStrategy: "null"
							}
						]
					});

					//Get
					var mergeStrategy = $(".selector").%%WidgetName%%("option", "mergeStrategy");

					//Set
					$(".selector").%%WidgetName%%("option", "mergeStrategy", "null");
				```
				duplicate type="string" Duplicate values in the column will be merged together.
				null type="string" Merging will be applied for each subsequent null value after a non-null value.
				function type="function|string" Merging will be applied based on the provided function (either by reference or by name in which case it should be available as property of window). The function takes arguments 'prevRecord' (the previous record in the chain), 'curRecord' (the current record in the chain) and 'columnKey' which is the key of the column the merging is currently being executed for.
			*/
			mergeStrategy: "duplicate",
			/* type="duplicate|null|function" Defines the rules merging is based on.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features : [
							{
								name : "CellMerging",
								rowMergeStrategy: "null"
							}
						]
					});

					//Get
					var rowMergeStrategy = $(".selector").%%WidgetName%%("option", "rowMergeStrategy");

					//Set
					$(".selector").%%WidgetName%%("option", "rowMergeStrategy", "null");
				```
				duplicate type="string" Duplicate values in the column will be merged together.
				null type="string" Merging will be applied for each subsequent null value after a non-null value.
				function type="function|string" Merging will be applied based on the provided function (either by reference or by name in which case it should be available as property of window). The function takes arguments 'columnKey1' (the column key of the first cell), 'columnKey2' (the column key of the second cell) and 'record' which is the current record for which the merge is being executed.
			*/
			rowMergeStrategy: "duplicate",
			/* type="true|false" Defines the whether the rows will be merged or not.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features : [
							{
								name : "CellMerging",
								mergeRows: true
							}
						]
					});

					//Get
					var mergeRows = $(".selector").%%WidgetName%%("option", "mergeRows");

					//Set
					$(".selector").%%WidgetName%%("option", "mergeRows", false);
				```
			*/
			mergeRows: false,
			/* type="array" A list of column settings that specifies hiding options on a per column basis.
			```
				//Initialize
				$(".selector").%%ParentWidgetName%%({
					features : [
						{
							name : "CellMerging",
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
					/* type="number" Column index. This is a required property in every column setting if columnKey is not set.
					```
						//Initialize
						$(".selector").%%ParentWidgetName%%({
							features: [
								{
									name: "CellMerging",
									columnSettings: [
										{ columnIndex: 0, mergeOn: "always" }
									]
								}
							]
						});
					```
					*/
					columnIndex: -1,
					/* type="string" Column key. This is a required property in every column setting if columnIndex is not set.
					```
						//Initialize
						$(".selector").%%ParentWidgetName%%({
							features: [
								{
									name: "CellMerging",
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
							$(".selector").%%ParentWidgetName%%({
								features : [
									{
										name : "CellMerging",
										columnSettings: [
											{ columnKey: "ProductID", mergeOn: "always" }
										]
									}
								]
							});
						```
						sorting type="string" The column will only be merged when sorted
						always type="string" The column will always be merged
						never type="string" No merging will be applied
					*/
					mergeOn: "sorting",
					/* type="duplicate|null|function" Defines the rules merging is based on.
						```
							//Initialize
							$(".selector").%%ParentWidgetName%%({
								features : [
									{
										name : "CellMerging",
										mergeOn: "always"
									}
								]
							});;
						```
						duplicate type="string" Duplicate values in the column will be merged together.
						null type="string" Merging will be applied for each subsequent null value after a non-null value.
						function type="function|string" Merging will be applied based on the provided function (either by reference or by name in which case it should be available as property of window). The function takes arguments 'prevRecord' (the previous record in the chain), 'curRecord' (the current record in the chain) and 'columnKey' which is the key of the column the merging is currently being executed for.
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

					// Gets the first record in the merging chain that the merge is executed for (only for vertical merging).
					ui.firstRecord;

					// Gets the column key of the first column, where the merging starts (only for horizontal merging).
					ui.firstColumnKey;

					// Gets the next record in the merging chain that the merge is executed for.
					ui.record;

					// Gets the type of merging that is executed
					ui.orientation;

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
				$(document).on("iggridcellmergingcellsmerged", ".selector", function (evt, ui) {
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

					// Gets the first record in the merging chain that the merge is executed for (only for vertical merging).
					ui.firstRecord;

					// Gets the column key of the first column, where the merging starts (only for horizontal merging).
					ui.firstColumnKey;

					// Gets the last record in the merging chain that the merge is executed for.
					ui.record;

					// Get the total count of cells that were merged.
					ui.count;

					// Gets the type of merging that is executed
					ui.orientation;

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
		/*jscs:enable*/
		_createWidget: function () {
			/* !Strip dummy objects from options, because they are defined for documentation purposes only! */
			this.options.columnSettings = [];
			$.Widget.prototype._createWidget.apply(this, arguments);
		},
		_setOption: function (opt) {
			if (opt === "mergeType") {
				throw new Error(this._getLocaleValue("optionChangeNotSupported").replace("{optionName}", opt));
			}
			$.Widget.prototype._setOption.apply(this, arguments);
			switch (opt) {
				case "mergeOn":
				case "mergeStrategy":
				case "columnSettings":
					this._unmergeColumns();
					this._initColumnSettings();
					this._createModel();
					this._mergeColumns();
					break;
				case "mergeRows":
					this._createRowMergeModel();
					this.grid.dataBind();
					break;
			}
		},
		/* public methods */
		changeGlobalLanguage: function () {
			/*@Ignored@*/
		},
		changeGlobalRegional: function () {
			/*@Ignored@*/
		},
		destroy: function () {
			/* Removes all igGridCellMerging UI changes and destroys the widget
			```
				$(".selector").igGridCellMerging("destroy");
			```
			*/

			this._unmergeRows();
			this._unmergeColumns();
			this._unregisterEvents();
			this._superApply(arguments);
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
			var key = this._normalizeColumnId(column);
			if (!this.isMerged(key)) {
				this._mergeColumn(key, raiseEvents);
			}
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
			var key = this._normalizeColumnId(column);
			if (this.isMerged(key)) {
				this._unmergeColumn(key);
				this._mergingModel[ key ].merged = false;
			}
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
			return this._mergingModel[ this._normalizeColumnId(column) ].merged;
		},
		mergeRow: function(id, fireEvents) {
			var pkProp = this.grid.options.primaryKey,
				dv = this.grid._getDataView(),
				sri = this.grid._startRowIndex || 0,
				tbody = this.grid.element.children("tbody"),
				row;

			if (!tbody) {
				tbody = this.grid.fixedTable().children("tbody");
			}

			if (pkProp === null) {
				var index = parseInt(id);
				if (!isNaN(index)) {
					if (index - sri >= 0) {
						row = tbody.find("tr").eq(index - sri);

						this._mergeRow(index, row, fireEvents);
					}

					this._rowMergingModel[ index ] = true;
					return;
				}
			}

			var rowIndex = -1;
			for (var i = 0; i < dv.length; i++) {
				if (dv[ i ][ pkProp ] === id) {
					rowIndex = i;
					break;
				}
			}

			row = tbody.find("tr[data-id='" + id + "']").eq(0);
			this._mergeRow(rowIndex, row, fireEvents);
			this._rowMergingModel[ rowIndex ] = true;
		},
		unmergeRow: function(id, index) {
			var pkProp = this.grid.options.primaryKey,
				dv = this.grid._getDataView(),
				sri = this.grid._startRowIndex || 0,
				tbody = this.grid.element.children("tbody");

			if (!tbody) {
				tbody = this.grid.fixedTable().children("tbody");
			}

			var row = null;
			if (id === null && index !== null && !isNaN(parseInt(index))) {
				if (index - sri >= 0) {
					row = tbody.find("tr").eq(index - sri);

					this._unmergeRow(row);
				}

				this._rowMergingModel[ index ] = false;
				return;
			}

			row = tbody.find("tr[data-id='" + id + "']").eq(0);
			this._unmergeRow(row);

			for (var i = 0; i < dv.length; i++) {
				if (dv[ i ][ pkProp ] === id) {
					this._rowMergingModel[ i ] = false;
					break;
				}
			}
		},
		/* grid event handlers */
		_gridRendered: function () {
			this._mergeColumns();
			/* on grid rendered the model needs to be reset */
			this._rowMergingModel = null;
			this._mergeRows();
		},
		_rrn: function () {
			this._mergeColumns();
			this._unmergeRows();
			this._mergeRows();
		},
		_rcn: function () {
			this._mergeColumns();
			this._unmergeRows();
			this._mergeRows();
		},
		_columnsCollectionModified: function () {
			this._mergeColumns();
			this._mergeRows();
		},
		_sortedColumnsChanging: function (expressions) {
			var key,
				settings = this._columnSettings,
				model = this._mergingModel,
				prevColumns = this._prevSortedColumns,
				sortedColumns = this._getSortedColumns(expressions);
			for (key in sortedColumns) {
				if (sortedColumns.hasOwnProperty(key) &&
					!prevColumns[ key ] &&
					settings[ key ].mergeOn === "sorting") {
					model[ key ].merged = true;
				}
			}
			for (key in prevColumns) {
				if (prevColumns.hasOwnProperty(key) &&
					!sortedColumns[ key ] &&
					settings[ key ].mergeOn === "sorting") {
					model[ key ].merged = false;
				}
			}
			this._prevSortedColumns = sortedColumns;
		},
		_internalRowAdded: function () {
			this._unmergeRows();
			this._unmergeColumns();
			this._mergeColumns();
			this._mergeRows();
		},
		_internalRowDeleted: function () {
			this._unmergeRows();
			this._unmergeColumns();
			this._mergeColumns();
			this._mergeRows();
		},
		_internalCellUpdated: function (args) {
			var column = this.grid.getColumnByTD(args.cell);

			if (column && column.column) {
				this._unmergeColumn(column.column.key);
				if (this._mergingModel[ column.column.key ].merged) {
					this._mergeColumn(column.column.key, true);
				}
			}
		},
		_internalRowUpdated: function () {
			this._unmergeRows();
			this._unmergeColumns();
			this._mergeColumns();
			this._mergeRows();
		},
		_rowExpanded: function () {
			this._unmergeRows();
			this._unmergeColumns();
			this._mergeColumns();
			this._mergeRows();
		},
		_rowCollapsed: function () {
			this._unmergeRows();
			this._unmergeColumns();
			this._mergeColumns();
			this._mergeRows();
		},
		/* private methods */
		_createModel: function () {
			var cols = this.grid.options.columns, key,
				colSetting, columnModel, i,
				mergingModel = this._mergingModel = {},
				sortedColumns = this._getSortedColumns();
			for (i = 0; i < cols.length; i++) {
				key = cols[ i ].key;
				columnModel = mergingModel[ key ] = {};
				colSetting = this._columnSettings[ key ];
				if (colSetting.mergeOn === "always" ||
					(colSetting.mergeOn === "sorting" && sortedColumns[ key ])) {
					columnModel.merged = true;
				} else {
					columnModel.merged = false;
				}
				if ($.ig.util.getType(colSetting.mergeStrategy) === "function") {
					columnModel.fn = colSetting.mergeStrategy;
				} else {
					switch (colSetting.mergeStrategy) {
						case "duplicate":
							columnModel.fn = this._mergeDuplicate;
							break;
						case "null":
							columnModel.fn = this._mergeNull;
							break;
						default:
							if ($.ig.util.getType(window[ colSetting.mergeStrategy ]) === "function") {
								columnModel.fn = $.proxy(window[ colSetting.mergeStrategy ], this);
								break;
							}
							throw new Error(this._getLocaleValue("mergeStrategyNotAFunction"));
					}
				}
			}
		},
		_createRowMergeModel: function() {
			var dv = this.grid._getDataView(), i;
			this._rowMergingModel = [];
			for (i = 0; i < dv.length; i++) {
				this._rowMergingModel[ i ] = this.options.mergeRows;
			}
		},
		_initColumnSettings: function () {
			var i, columns, columnSettings, columnSetting, settings, setting, o = this.options;
			columns = this.grid.options.columns;
			columnSettings = o.columnSettings;
			settings = this._columnSettings = {};
			/* Pre-define all settings to global values  */
			for (i = 0; i < columns.length; i++) {
				settings[ columns[ i ].key ] = {
					mergeStrategy: o.mergeStrategy,
					mergeOn: o.mergeOn
				};
			}
			/* Apply per-column setting to override the defaults */
			for (i = 0; i < columnSettings.length; i++) {
				columnSetting = columnSettings[ i ];
				if (columnSetting.columnKey) {
					setting = settings[ columnSetting.columnKey ];
				} else if ($.ig.util.getType(columnSetting.columnIndex)) {
					setting = settings[ columns[ columnSetting.columnIndex ].key ];
				} else {
					continue;
				}
				setting.mergeOn = columnSetting.mergeOn || setting.mergeOn;
				setting.mergeStrategy = columnSetting.mergeStrategy || setting.mergeStrategy;
			}
		},
		_getSortedColumns: function (expressions) {
			var i,
				sExp = expressions || this.grid.dataSource.settings.sorting.expressions,
				sortedColumns = {};
			for (i = 0; i < sExp.length; i++) {
				sortedColumns[ sExp[ i ].fieldName ] = true;
			}
			return sortedColumns;
		},
		_normalizeColumnId: function (column) {
			return $.ig.util.getType(column) === "number" ? this.grid.options.columns[ column ].key : column;
		},
		_hasVirtualization: function () {
			return this.grid.options.virtualization ||
				this.grid.options.rowVirtualization ||
				this.grid.options.columnVirtualization;
		},
		_hasGroupedColumns: function () {
			var groupBy = this.grid.element.data("igGridGroupBy");
			return groupBy && groupBy.options && groupBy.options.groupedColumns &&
				groupBy.options.groupedColumns.length > 0;
		},
		_dataRows: function (fixed, both) {
			var table;
			if (both) {
				table = this.grid.element.add(this.grid.fixedTable());
			} else {
				table = fixed ? this.grid.fixedTable() : this.grid.element;
			}
			return table.children("tbody").children(
				"tr:not([data-container='true'],[data-grouprow='true'],[data-summaryrow='true'])"
			);
		},
		_addDummyGroupElements: function (dv, elements) {
			var i,
				startIndex = this.grid._startRowIndex || 0,
				endIndex = startIndex + this.grid._virtualRowCount || dv.length,
				visibleDv = dv.slice(startIndex, endIndex);

			// When there is virtualization _startRowIndex and _virtualRowCount will be populated, otherwise use all data
			for (i = 0; i < visibleDv.length; i++) {
				if (visibleDv[ i ].__gbRecord || visibleDv[ i ].__gbSummaryRecord) {
					elements.splice(i, 0, $());
				}
			}
		},
		_addDummyChildGridElements: function (tbody, dv, elements) {
			var childGridContainerRows = tbody.children("tr[data-container]:visible"), i, row, index,
			allVisibleRows = tbody.children("tr:visible");
			for (i = 0; i < childGridContainerRows.length; i++) {
				row = childGridContainerRows.eq(i);
				index = allVisibleRows.index(row);
				elements.splice(index, 0, $());
				dv.splice(index, 0, $());
			}
		},
		/* predefined merge strategy funcs */
		_mergeDuplicate: function (prevRec, curRec, columnKey) {
			if ($.ig.util.getType(prevRec[ columnKey ]) === "string" &&
				$.ig.util.getType(curRec[ columnKey ]) === "string" &&
				this.grid.dataSource.settings.sorting.caseSensitive === false) {
				return prevRec[ columnKey ].toLowerCase() === curRec[ columnKey ].toLowerCase();
			}

			var column = this.grid.columnByKey(columnKey);
			if (column.dataType === "time") {
				return this._mergeDuplicateTime(prevRec, curRec, columnKey);
			}

			return prevRec[ columnKey ] === curRec[ columnKey ];
		},
		_mergeDuplicateTime: function (prevRec, curRec, columnKey) {
			/* Cell merging for time columns is done by comparing cells' text representation in the grid
			   because this is what the user sees and depends on the given format. */
			var dataSourcePrimaryKey = this.grid.options.primaryKey,
				prevRecCellText = this.grid.getCellText(prevRec[ dataSourcePrimaryKey ], columnKey),
				curRecCellText = this.grid.getCellText(curRec[ dataSourcePrimaryKey ], columnKey);

			return prevRecCellText === curRecCellText;
		},
		_mergeNull: function (prevRec, curRec, columnKey) {
			return curRec[ columnKey ] === null;
		},
		/* predefined row merge strategy funcs */
		_rowMergeDuplicate: function(columnKey1, columnKey2, record) {
			if (!record) {
				return false;
			}

			if ($.ig.util.getType(record[ columnKey1 ]) === "string" &&
				$.ig.util.getType(record[ columnKey2 ]) === "string" &&
				this.grid.dataSource.settings.sorting.caseSensitive === false) {
				return record[ columnKey1 ].toLowerCase() === record[ columnKey2 ].toLowerCase();
			}
			return record[ columnKey1 ] === record[ columnKey2 ];
		},
		_rowMergeNull: function (columnKey1, columnKey2, record) {
			return record[ columnKey2 ] === null;
		},
		_isCellVerticallyMerged: function(cell) {
			return cell.hasClass(this.css.mergedCellsTop) ||
			cell.hasClass(this.css.mergedCellsBottom) ||
			cell.hasClass(this.css.mergedCell) ||
			cell.hasClass(this.css.physicallyMergedCell);
		},
		_mergeRows: function() {
			var sri = this.grid._startRowIndex || 0,
				frows, rows, i;
			if (!this.options.mergeRows) {
				return;
			}
			if (!this._rowMergingModel) {
				this._createRowMergeModel();
			}
			rows = this._dataRows(false);
			frows = this._dataRows(true);
			for (i = 0; i < rows.length; i++) {
				if (this._rowMergingModel[ i + sri ]) {
					this._mergeRow(i, rows.eq(i), true);
					if (frows.length) {
						this._mergeRow(i, frows.eq(i), true);
					}
				}
			}
		},
		_mergeRow: function(i, row, fireEvents) {
			var curRec, noCancel, rms,
				pkProp = this.grid.options.primaryKey,
				dv = this.grid._getDataView(),
				sri = this.grid._startRowIndex || 0,
				visibleColumns = this.grid._visibleColumns(),
				colspan, cellsToMerge;

			switch (this.options.rowMergeStrategy) {
				case "duplicate":
					rms = this._rowMergeDuplicate;
					break;
				case "null":
					rms = this._rowMergeNull;
					break;
				default:
					if (typeof this.options.rowMergeStrategy === "function") {
						rms = this.options.rowMergeStrategy;
						break;
					}
					throw new Error(this._getLocaleValue("mergeStrategyNotAFunction"));
			}

			var cells = $(row).find("td:not([data-skip='true'],td[data-parent])");
			for (var j = 0; j < cells.length - 1; j++) {
				var currentCell = cells.eq(j);
				var nextCell = cells.eq(j + 1);

				colspan = 1;
				cellsToMerge = [];
				curRec = dv[ i + sri ];

				if (rms.apply(this, [ visibleColumns[ j ].key, visibleColumns[ j + colspan ].key, curRec ]) &&
					nextCell.css("display") !== "none" &&
					!this._isCellVerticallyMerged(currentCell) &&
					!this._isCellVerticallyMerged(nextCell)) {

					while (j + colspan < visibleColumns.length &&
						rms.apply(this, [ visibleColumns[ j ].key, visibleColumns[ j + colspan ].key, curRec ]) &&
						currentCell.css("display") !== "none" &&
						nextCell.css("display") !== "none" &&
						!this._isCellVerticallyMerged(currentCell) &&
						!this._isCellVerticallyMerged(nextCell)) {

						cellsToMerge.push(nextCell);
						colspan++;
						nextCell = cells.eq(j + colspan);
					}

					var args = {
						orientation: "horizontal",
						owner: this,
						row: currentCell.parent(),
						rowIndex: i,
						rowId: pkProp ? curRec[ pkProp ] : null,
						firstColumnKey: visibleColumns[ j ].key,
						columnKey: visibleColumns[ j + colspan - 1 ].key,
						record: curRec
					};

					if (fireEvents) {
						noCancel = this._trigger(this.events.cellsMerging, null, args);
					}

					if (noCancel === false) {
						continue;
					}

					for (var k = 0; k < cellsToMerge.length; k++) {
						cellsToMerge[ k ].attr("aria-rowmerged", "true");
						cellsToMerge[ k ].css("display", "none");
					}
					currentCell.attr("colspan", colspan);
					if (fireEvents) {
						args.count = colspan;
						this._trigger(this.events.cellsMerged, null, args);
					}
				}
			}
		},
		_unmergeRows: function() {
			var rows = this._dataRows(null, true), i;
			for (i = 0; i < rows.length; i++) {
				this._unmergeRow(rows.eq(i));
			}
		},
		_unmergeRow: function(row) {
			var cells = row.find("td");
			cells.each(function(i, c) {
				var cell = $(c);
				if (typeof cell.attr("colspan") !== "undefined") {
					cell.removeAttr("colspan");
					return;
				}

				if (typeof cell.attr("aria-rowmerged") !== "undefined") {
					cell.removeAttr("aria-rowmerged");
					cell.css("display", "table-cell");
				}
			});
		},
		_mergeColumns: function () {
			var i, key, visibleColumns = this.grid._visibleColumns();
			if (this.options.mergeType === "physical" &&
				this._hasVirtualization() &&
				this.grid.options.virtualizationMode === "fixed") {
				this._unmergeColumns();
			}
			for (i = 0; i < visibleColumns.length; i++) {
				key = visibleColumns[ i ].key;
				if (this._mergingModel[ key ].merged) {
					this._mergeColumn(key, true);
				}
			}
		},
		_mergeColumn: function (key, raiseEvents) {
			var cellAria = this.grid.id() + "_" + key, dv = this.grid._getDataView(),
				cells, startCell, merging = false, count = 0, i, tbody,
				args, noCancel, prevRec, curRec, prevCell, curCell,
				pkProp = this.grid.options.primaryKey,
				sri = this.grid._startRowIndex || 0,
				vrc = this.grid._virtualRowCount || dv.length;
			if (this.grid.hasFixedColumns() && this.grid.isFixedColumn(key)) {
				tbody = this.grid.fixedTable().children("tbody");
			} else {
				tbody = this.grid.element.children("tbody");
			}
			cells = tbody.find("tr>td[aria-describedby=\'" + cellAria + "\']:not([gbsummarycell])");
			if (this._hasGroupedColumns()) {
				this._addDummyGroupElements(dv, cells);
			}
			if (this.grid._isHierarchicalGrid) {
				/*use copy of data view*/
				dv = dv.slice(0);
				this._addDummyChildGridElements(tbody, dv, cells);
			}
			i = sri > 0 ? sri - 1 : 0;
			prevCell = this.options.mergeType === "visual" ?
				(i - sri < 0 ? $() : cells.eq(i - sri)) : cells.eq(0);
			prevRec = dv[ i++ ];
			for (i; i < dv.length && i < sri + vrc + 1; i++) {
				curRec = dv[ i ];
				curCell = cells.eq(i - sri);
				/* prevCell = cells.eq(i - sri - 1); */
				if (this._mergingModel[ key ].fn.apply(this, [ prevRec, curRec, key ])) {
					if (!merging) {
						/* a new merged group is being created */
						args = {
							orientation: "vertical",
							owner: this,
							row: prevCell.parent(),
							rowIndex: i - sri,
							rowId: pkProp ? prevRec[ pkProp ] : null,
							columnKey: key,
							firstRecord:prevRec,
							record: curRec
						};
						if (raiseEvents) {
							noCancel = this._trigger(this.events.cellsMerging, null, args);
						}
						/*	cancelling the event will result in moving to the next pair */
						if (noCancel === false) {
							prevCell = curCell;
							prevRec = curRec;
							continue;
						}
						/* first pass applies group start styles */
						if (this.options.mergeType === "visual" && prevCell.length) {
							prevCell.addClass(this.css.mergedCellsTop);
						}
						if (prevCell[ 0 ] === curCell[ 0 ]) {
							count = 0;
						} else {
							count = 1;
						}
						startCell = prevCell;
					}
					prevCell = curCell;
					prevRec = curRec;
					count++;
					merging = true;
					if (this.options.mergeType === "visual") {
						curCell.addClass(this.css.mergedCell);
					} else if (this.options.mergeType === "physical") {
						curCell.css("display", "none");
					}
					if (i < dv.length - 1 && i < sri + vrc) {
						continue;
					}
				}
				/* if we had a merged cells group before add the merged
				cells bottom class and throw merged event */
				if (merging) {
					args.count = count;
					args.record = prevRec;
					if (raiseEvents) {
						this._trigger(this.events.cellsMerged, null, args);
					}
					if (this.options.mergeType === "visual") {
						prevCell.addClass(this.css.mergedCellsBottom);
					} else if (this.options.mergeType === "physical") {
						/* Set the rowspan for the first cell in the merged group for physical merging */
						startCell.css("display", "");
						startCell.attr("rowspan", count);
						startCell.addClass(this.css.physicallyMergedCell);
					}
					merging = false;
				}
				prevRec = curRec;
				prevCell = curCell;
			}
		},
		_unmergeColumn: function (key) {
			var dataRows, cells;
			dataRows = this._dataRows(this.grid.hasFixedColumns() && this.grid.isFixedColumn(key));
			cells = dataRows.children("td[aria-describedby='" +
				this.grid.id() + "_" + key + "']:not([gbsummarycell])");
			this._removeMergingFromCells(cells);
		},
		_unmergeColumns: function () {
			var dataRows, cells;
			dataRows = this._dataRows(null, true);
			cells = dataRows.children("td:not([gbsummarycell])");
			this._removeMergingFromCells(cells);
		},
		_removeMergingFromCells: function (cells) {
			if (this.options.mergeType === "physical") {
				cells
					.removeAttr("rowspan")
					.removeClass(this.css.physicallyMergedCell)
					.css("display", "table-cell");
			} else {
				cells
					.removeClass(this.css.mergedCellsTop)
					.removeClass(this.css.mergedCell)
					.removeClass(this.css.mergedCellsBottom);
			}
		},
		_createHandlers: function () {
			this._virtualRowsHandler = $.proxy(this._rrn, this);
			this._virtualColumnsHandler = $.proxy(this._rcn, this);
			this._columnsCollectionModifiedHandler = $.proxy(this._columnsCollectionModified, this);
			this._rowExpandedHandler = $.proxy(this._rowExpanded, this);
			this._rowCollapsedHandler = $.proxy(this._rowCollapsed, this);
		},
		_registerEvents: function () {
			this.grid.element.on({
				"iggridvirtualrecordsrender.cellmerging": this._virtualRowsHandler,
				"iggridvirtualhorizontalscroll.cellmerging": this._virtualColumnsHandler,
				"iggridcolumnscollectionmodified.cellmerging": this._columnsCollectionModifiedHandler,
				"ighierarchicalgridrowexpanded.cellmerging": this._rowExpandedHandler,
				"ighierarchicalgridrowcollapsed.cellmerging": this._rowCollapsedHandler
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
			/* cache sorted columns for future comparisons */
			this._prevSortedColumns = this._getSortedColumns();
		}
	});
	$.extend($.ui.igGridCellMerging, { version: "<build_number>" });
	return $;// REMOVE_FROM_COMBINED_FILES
}));// REMOVE_FROM_COMBINED_FILES
