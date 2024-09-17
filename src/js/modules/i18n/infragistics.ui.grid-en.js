/*!@license
* Infragistics.Web.ClientUI Grid localization resources <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
*/

/*global define, jQuery */
(function (factory) {
	if (typeof define === "function" && define.amd) {
		define( ["jquery"], factory );
	} else {
		return factory(jQuery);
	}
}
(function ($) {
	$.ig = $.ig || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.en = $.ig.locale.en || {};

	$.ig.Grid = $.ig.Grid || {};
	$.ig.locale.en.Grid = {
			noSuchWidget: "{featureName} was not recognized. Verify that such a feature exists and the spelling is correct.",
			autoGenerateColumnsNoRecords: "autoGenerateColumns is enabled, but there are no records in the data source. Load a data source with records to be able to determine the columns.",
			optionChangeNotSupported: "{optionName} cannot be edited after initialization. Its value should be set during initialization.",
			optionChangeNotScrollingGrid: "{optionName} cannot be edited after initialization because your grid initially does not scroll and full re-rendering will be required. This option should be set during initialization.",
			widthChangeFromPixelsToPercentagesNotSupported: "Cannot change dynamically option width of the grid from pixels to percentages.",
			widthChangeFromPercentagesToPixelsNotSupported: "Cannot change dynamically option width of the grid from percentages to pixels.",
			noPrimaryKeyDefined: "There is no primary key defined for the grid. Define a primary key in order to use features such as Grid Editing.",
			indexOutOfRange: "The specified row index is out of range. A row index between 0 and {max} should be provided.",
			noSuchColumnDefined: "The specified column key is not valid. A column key that matches the key of one of the defined grid columns should be provided.",
			columnIndexOutOfRange: "The specified column index is out of range. A column index between 0 and {max} should be provided.",
			recordNotFound: "A record with id {id} could not be found in the data view. Verify the id used for the search and adjust it if necessary.",
			columnNotFound: "A column with key {key} could not be found. Verify the key used for the search and adjust it if necessary.",
			colPrefix: "Column ",
			columnVirtualizationRequiresWidth: "Virtualization and columnVirtualization require the width of the grid or its columns to be set. Provide a value for the grid width, defaultColumnWidth or the width of each column.",
			virtualizationRequiresHeight: "Virtualization requires the height of the grid to be set. A value for the grid height should be provided.",
			colVirtualizationDenied: "columnVirtualization requires a different virtualizationMode setting. The virtualizationMode should be set to 'fixed'.",
			noColumnsButAutoGenerateTrue: "autoGenerateColumns is disabled and no columns are defined for the grid. Either enable autoGenerateColumns or manually specify the columns.",
			//templatingEnabledButNoTemplate: "Enabling the jQueryTemplating works only when a template is defined. The template should be set through the rowTemplate option.",
			expandTooltip: "Expand Row",
			collapseTooltip: "Collapse Row",
			movingNotAllowedOrIncompatible: "The specified column could not be moved. Verify that such a column exists and its end position would not break the column layout.",
			allColumnsHiddenOnInitialization: "All columns cannot be hidden during initialization. At least one column should be configured as visible.",
			virtualizationNotSupportedWithAutoSizeCols: "Virtualization requires a different column width configuration than '*'. The column width should be set as a number in pixels.",
			columnVirtualizationNotSupportedWithPercentageWidth: "Column virtualization requires a different grid width configuration. The column width should be set as a number in pixels.",
			mixedWidthsNotSupported: "All columns are required to have their width set the same way. Set all column widths either as percentages or as number in pixels.",
			multiRowLayoutColumnError: "The column with key: {key1} could not be added to Multi-Row Layout because its place in the layout has already been taken by the column with key: {key2} .",
			multiRowLayoutNotComplete: "The Multi-Row Layout is not complete. The column definition creates a layout that has empty spaces and cannot be rendered correctly.",
			multiRowLayoutMixedWidths: "Mixed widths (percentage and pixels) are not supported in the Multi-Row Layout. Please define all column widths in either pixels or percentage. ",
			multiRowLayoutHidingNotSupported: "The Multi-Row Layout does not support hidden columns. Please remove hidden columns from the column definitions.",
			scrollableGridAreaNotVisible: "Fixed header and footer areas are larger than the available grid height. The scrollable area is not visible.Please set a larger grid height.",
			featureNotSupportedWithMRL: "{featureName} is not supported with Multi-Row Layout. Please remove the feature from the features' list.",
			editorTypeCannotBeDetermined: 'Updating did not have enough information to properly determine the type of editor to use for column: '
	};

	$.ig.HierarchicalGrid = $.ig.HierarchicalGrid || {};
	$.ig.locale.en.HierarchicalGrid = {
		noPrimaryKey: "igHierarchicalGrid requires a primary key to be defined. A primary key should be provided.",
		expandTooltip: "Expand Row",
		collapseTooltip: "Collapse Row"
	};

	$.ig.GridFeatureChooser = $.ig.GridFeatureChooser || {};
	$.ig.locale.en.GridFeatureChooser = {
		featureChooserTooltip: "Feature chooser"
	};

	$.ig.GridFiltering = $.ig.GridFiltering || {};

	$.ig.locale.en.GridFiltering = {
		    optionChangeNotSupported: "{optionName} cannot be edited after initialization. Its value should be set during initialization.",
			startsWithNullText: "Starts with...",
			endsWithNullText: "Ends with...",
			containsNullText: "Contains...",
			doesNotContainNullText: "Does not contain...",
			equalsNullText: "Equals...",
			doesNotEqualNullText: "Does not equal...",
			greaterThanNullText: "Greater than...",
			lessThanNullText: "Less than...",
			greaterThanOrEqualToNullText: "Greater than or equal to...",
			lessThanOrEqualToNullText: "Less than or equal to...",
			onNullText: "On...",
			notOnNullText: "Not on...",
			afterNullText: "After",
			beforeNullText: "Before",
			emptyNullText: "Empty",
			notEmptyNullText: "Not empty",
			nullNullText: "Null",
			notNullNullText: "Not null",
			emptyLabel: "Empty",
			notEmptyLabel: "Not empty",
			nullLabel: "Null",
			notNullLabel: "Not null",
			startsWithLabel: "Starts with",
			endsWithLabel: "Ends with",
			containsLabel: "Contains",
			doesNotContainLabel: "Does not contain",
			equalsLabel: "Equals",
			doesNotEqualLabel: "Does not equal",
			greaterThanLabel: "Greater than",
			lessThanLabel: "Less than",
			greaterThanOrEqualToLabel: "Greater than or equal to",
			lessThanOrEqualToLabel: "Less than or equal to",
			trueLabel: "True",
			falseLabel: "False",
			afterLabel: "After",
			beforeLabel: "Before",
			todayLabel: "Today",
			yesterdayLabel: "Yesterday",
			thisMonthLabel: "This month",
			lastMonthLabel: "Last month",
			nextMonthLabel: "Next month",
			thisYearLabel: "This year",
			lastYearLabel: "Last year",
			nextYearLabel: "Next year",
			atLabel: "At",
			atNullText: "At...",
			notAtLabel: "Not at",
			notAtNullText: "Not at...",
			atBeforeLabel: "At or before",
			atBeforeNullText: "At or before...",
			atAfterLabel: "At or after",
			atAfterNullText: "At or after...",
			clearLabel: "Clear Filter",
			noFilterLabel: "No",
			onLabel: "On",
			notOnLabel: "Not on",
			advancedButtonLabel: "Advanced",
			filterDialogCaptionLabel: "Advanced Filter",
			filterDialogConditionLabel1: "Show records matching ",
			filterDialogConditionLabel2: " of the following criteria",
			filterDialogConditionDropDownLabel: "Filtering condition",
			filterDialogOkLabel: "Search",
			filterDialogCancelLabel: "Cancel",
			filterDialogAnyLabel: "ANY",
			filterDialogAllLabel: "ALL",
			filterDialogAddLabel: "Add",
			filterDialogErrorLabel: "You reached the maximum number of filters supported.",
			filterDialogCloseLabel: "Close filtering dialog",
			filterSummaryTitleLabel: "Search results",
			filterSummaryTemplate: "${matches} matching records",
			filterDialogClearAllLabel: "Clear ALL",
			filterEditorLabel: "Filter ${editorType} for column ${columnName}",
			tooltipTemplate: "${condition} filter applied",
			dropDownButtonLabel: "Toggle filtering dropdown",
			advancedFilterButtonLabel: "Open advanced filter dialog",
			// M.H. 13 Oct. 2011 Fix for bug #91007
			featureChooserText: "Hide Filter",
			featureChooserTextHide: "Show Filter",
			// M.H. 17 Oct. 2011 Fix for bug #91007
			featureChooserTextAdvancedFilter: "Advanced Filter",
			virtualizationSimpleFilteringNotAllowed: "Column virtualization requires a different type of filtering. Set filtering mode to 'advanced' or disable advancedModeEditorsVisible",
			multiRowLayoutSimpleFilteringNotAllowed: "Multi-Row Layout requires a different type of filtering. Set filtering mode to 'advanced'",
			featureChooserNotReferenced: "A reference to Feature Chooser is missing. Include infragistics.ui.grid.featurechooser.js in your project, use a loader or one of the combined script files.",
			conditionListLengthCannotBeZero: "The conditionList array in columnSettings is empty. A suitable array for the conditionList should be provided.",
			conditionNotValidForColumnType: "The condition '{0}' is not valid for the current configuration. It should be replaced with a condition suitable for {1} column type.",
			defaultConditionContainsInvalidCondition: "defaultExpression for the '{0}' column contains a condition that is not allowed. It should be replaced it with a condition suitable for {0} column type.",
			initialConditionIsNotInTheConditionsListArrayOrIsNotInTheDefaultConditions: "The initial condition set in the columnSettings for column '{0}' is not from the default(or custom conditions) or is not avaliable in the conditionList array set in columnSettins.Please apply a valid condition."
	};

	$.ig.GridGroupBy = $.ig.GridGroupBy || {};

	$.ig.locale.en.GridGroupBy = {
			optionChangeNotSupported: "{optionName} cannot be edited after initialization. Its value should be set during initialization.",
			emptyGroupByAreaContent: "Drag a column here or {0} to Group By",
			emptyGroupByAreaContentSelectColumns: "select columns",
			emptyGroupByAreaContentSelectColumnsCaption: "select columns",
			expandTooltip: "Expand Grouped Row",
			collapseTooltip: "Collapse Grouped Row",
			removeButtonTooltip: "Remove Grouped Column",
			modalDialogCaptionButtonDesc: "Sort ascending",
			modalDialogCaptionButtonAsc: "Sort descending",
			modalDialogCaptionButtonUngroup: "Ungroup",
			modalDialogGroupByButtonText: "Group By",
			modalDialogCaptionText: 'Add to Group By',
			modalDialogDropDownLabel: 'Showing:',
			modalDialogClearAllButtonLabel: 'Clear ALL',
			modalDialogRootLevelHierarchicalGrid: 'Root',
			modalDialogDropDownButtonCaption: "Show/Hide",
			modalDialogButtonApplyText: 'Apply',
			modalDialogButtonCancelText: 'Cancel',
			fixedVirualizationNotSupported: "Group By requires another virtualization setting. The virtualizationMode should be set to 'continuous'.",
			summaryRowTitle: 'Grouping summary row',
			summaryIconTitle: "Summary for {0}: {1}"
	};

	$.ig.GridHiding = $.ig.GridHiding || {};

	$.ig.locale.en.GridHiding = {
			optionChangeNotSupported: "{optionName} cannot be edited after initialization. Its value should be set during initialization.",
			columnChooserDisplayText: "Column Chooser",
			hiddenColumnIndicatorTooltipText: "Hidden Column(s)",
			columnHideText: "Hide",
			columnChooserCaptionLabel: "Column Chooser",
			//columnChooserCheckboxesHeader: "View",
			//columnChooserColumnsHeader: "Column",
			columnChooserCloseButtonTooltip: "Close",
			hideColumnIconTooltip: "Hide",
			featureChooserNotReferenced: "A reference to Feature Chooser is missing. Include infragistics.ui.grid.featurechooser.js in your project or use one of the combined script files.",
			columnChooserShowText: "Show",
			columnChooserHideText: "Hide",
			columnChooserResetButtonLabel: "Reset",
			columnChooserButtonApplyText: 'Apply',
			columnChooserButtonCancelText: 'Cancel'
	};

	$.ig.GridResizing = $.ig.GridResizing || {};

	$.ig.locale.en.GridResizing = {
			optionChangeNotSupported: "{optionName} cannot be edited after initialization. Its value should be set during initialization.",
			noSuchVisibleColumn: "There is no visible column for the specified key. The showColumn() method should be used on the column before trying to resize it.",
			resizingAndFixedVirtualizationNotSupported: "Resizing columns requires a different virtualization setting. Use rowVirtualization and set the virtualizationMode to 'continuous'."
	};

	$.ig.GridPaging = $.ig.GridPaging || {};

	$.ig.locale.en.GridPaging = {
			optionChangeNotSupported: "{optionName} cannot be edited after initialization. Its value should be set during initialization.",
			pageSizeDropDownLabel: "Show ",
			pageSizeDropDownTrailingLabel: "records",
			//pageSizeDropDownTemplate: "Show ${dropdown} records",
			nextPageLabelText: "Next",
			prevPageLabelText: "Prev",
			firstPageLabelText: "",
			lastPageLabelText: "",
			currentPageDropDownLeadingLabel: "Pg",
			currentPageDropDownTrailingLabel: "of ${count}",
			//currentPageDropDownTemplate: "Pg ${dropdown} of ${count}",
			currentPageDropDownTooltip: "Choose page index",
			pageSizeDropDownTooltip: "Choose number of records per page",
			pagerRecordsLabelTooltip: "Current records range",
			prevPageTooltip: "Previous page",
			nextPageTooltip: "Next page",
			firstPageTooltip: "First page",
			lastPageTooltip: "Last page",
			pageTooltipFormat: "Page ${index}",
			pagerRecordsLabelTemplate: "${startRecord} - ${endRecord} of ${recordCount} records",
			invalidPageIndex: "The specified page index is not valid. Provide a page index that is greater than or equal to 0 and less than the total number of pages."
	};

	$.ig.GridSelection = $.ig.GridSelection || {};

	$.ig.locale.en.GridSelection = {
			optionChangeNotSupported: "{optionName} cannot be edited after initialization. Its value should be set during initialization.",
			persistenceImpossible: "Persisting selection requires a different configuration. The primary key option of the grid should be configured."
	};

	$.ig.GridRowSelectors = $.ig.GridRowSelectors || {};

	$.ig.locale.en.GridRowSelectors = {
			optionChangeNotSupported: "{optionName} cannot be edited after initialization. Its value should be set during initialization.",
			selectionNotLoaded: "igGridSelection has not been initialized. Selection should be enabled for the grid.",
			columnVirtualizationEnabled: "Row Selectors require a different virtualization setting. Use rowVirtualization or set the virtualizationMode to 'continuous'.",
			selectedRecordsText: "You have selected ${checked} records.",
			deselectedRecordsText: "You have deselected ${unchecked} records.",
			selectAllText: "Select all ${totalRecordsCount} records",
			deselectAllText: "Deselect all ${totalRecordsCount} records",
			requireSelectionWithCheckboxes: "Selection is required when there are checkboxes enabled"
	};

	$.ig.GridSorting = $.ig.GridSorting || {};

	$.ig.locale.en.GridSorting = {
			optionChangeNotSupported: "{optionName} cannot be edited after initialization. Its value should be set during initialization.",
			sortedColumnTooltip: 'Sorted ${direction}',
			unsortedColumnTooltip: 'Sort column',
			ascending: 'ascending',
			descending: 'descending',
			modalDialogSortByButtonText: 'Sort by',
			modalDialogResetButton: "Reset",
			modalDialogCaptionButtonDesc: "Click to sort descending",
			modalDialogCaptionButtonAsc: "Click to sort ascending",
			modalDialogCaptionButtonUnsort: "Click to remove sorting",
			featureChooserText: "Sort on Multiple",
			modalDialogCaptionText: "Sort on Multiple",
			modalDialogButtonApplyText: 'Apply',
			modalDialogButtonCancelText: 'Cancel',
			sortingHiddenColumnNotSupport: 'The specified column could not be sorted because it is hidden. Use the showColumn() method on it before trying to sort it.',
			featureChooserSortAsc: 'Sort ascending',
			featureChooserSortDesc: 'Sort descending'
			//modalDialogButtonSlideCaption: "Click to show/hide sorted columns"
	};

	$.ig.GridSummaries = $.ig.GridSummaries || {};

	$.ig.locale.en.GridSummaries = {
			optionChangeNotSupported: "{optionName} cannot be edited after initialization. Its value should be set during initialization.",
			featureChooserText: "Hide Summaries",
			featureChooserTextHide: "Show Summaries",
			dialogButtonOKText: 'OK',
			dialogButtonCancelText: 'Cancel',
			emptyCellText: '',
			summariesHeaderButtonTooltip: 'Show/Hide summaries',
			// M.H. 13 Oct. 2011 Fix for bug 91008
			defaultSummaryRowDisplayLabelCount: 'Count',
			defaultSummaryRowDisplayLabelMin: 'Min',
			defaultSummaryRowDisplayLabelMax: 'Max',
			defaultSummaryRowDisplayLabelSum: 'Sum',
			defaultSummaryRowDisplayLabelAvg: 'Avg',
			defaultSummaryRowDisplayLabelCustom: 'Custom',
			calculateSummaryColumnKeyNotSpecified: "Column key is missing. A column key should be specified to calculate summaries.",
			featureChooserNotReferenced: "A reference to Feature Chooser is missing. Include infragistics.ui.grid.featurechooser.js in your project or use one of the combined script files."
	};

	$.ig.GridUpdating = $.ig.GridUpdating || {};

	$.ig.locale.en.GridUpdating = {
			optionChangeNotSupported: "{optionName} cannot be edited after initialization. Its value should be set during initialization.",
			doneLabel: 'Done',
			doneTooltip: 'Stop editing and update',
			cancelLabel: 'Cancel',
			cancelTooltip: 'Stop editing without updating',
			addRowLabel: 'Add new row',
			addRowTooltip: 'Start adding a new row',
			deleteRowLabel: 'Delete row',
			deleteRowTooltip: 'Delete row',
			igTextEditorException: 'It is currently not possible to update string columns in the grid. ui.igTextEditor should be loaded first.',
			igNumericEditorException: 'It is currently not possible to update numeric columns in the grid. ui.igNumericEditor should be loaded first.',
			igCheckboxEditorException: 'It is currently not possible to update checkbox columns in the grid. ui.igCheckboxEditor should be loaded first.',
			igCurrencyEditorException: 'It is currently not possible to update numeric columns with currency format in the grid. ui.igCurrencyEditor should be loaded first.',
			igPercentEditorException: 'It is currently not possible to update numeric columns with percent format in the grid. ui.igPercentEditor should be loaded first.',
			igDateEditorException: 'It is currently not possible to update date columns in the grid. ui.igDateEditor should be loaded first.',
			igDatePickerException: 'It is currently not possible to update date columns in the grid. ui.igDatePicker should be loaded first.',
			igTimePickerException: 'It is currently not possible to update date columns in the grid. ui.igTimePicker should be loaded first.',
			igComboException: 'It is currently not possible to use a combo in the grid. ui.igCombo should be loaded first.',
			igRatingException: 'It is currently not possible to use igRating as an editor in the grid. ui.igRating should be loaded first.',
			igValidatorException: 'It is currently not possible to support validation with the options defined in igGridUpdating. ui.igValidator should be loaded first.',
			noPrimaryKeyException: 'In order to support update operations after a row was deleted, application should define primaryKey in options of igGrid.',
			hiddenColumnValidationException: 'Cannot edit row which has a hidden column with enabled validation.',
			dataDirtyException: 'Grid has pending transactions which may affect rendering of data. To prevent exception, application may enable autoCommit option of igGrid, or it should process dataDirty event of igGridUpdating and return false. While processing that event, application also may do commit() data in igGrid.',
			recordOrPropertyNotFoundException: 'The specified record or property was not found. Verify the criteria for your search and adjust them if necessary.',
			rowUpdatingNotSupportedWithColumnVirtualization: 'Updating with editMode: "row" requires different configuration. columnVirtualization should be disabled.',
			rowEditDialogCaptionLabel: 'Edit row data',
			excelNavigationNotSupportedWithCurrentEditMode: "Excel Navigation requires a different configuration. editMode should be set to 'cell' or 'row'",
			columnNotFound: "The specified column key was not found in the visible columns' collection or the specified index was out of range.",
			rowOrColumnSpecifiedOutOfView: "Editing the specified row or column is currently not possible. It should be in view on the current page and virtualization frame.",
			editingInProgress: "A row or cell is currently being edited. Another updating procedure cannot start before the current editing is finished.",
			undefinedCellValue: 'Undefined cannot be set as a cell value.',
			addChildTooltip: 'Add a child row',
			multiRowGridNotSupportedWithCurrentEditMode: "When the grid has Multi-Row Layout enabled only dialog edit mode is supported.",
			virtualizationNotSupportedWithoutAutoCommit: " Enabling Updating and Virtualization while autoCommit is set to false is not supported. Please set the grid's autoCommit option to true."
	};

	$.ig.CellMerging = $.ig.CellMerging || {};

	$.ig.locale.en.CellMerging = {
		optionChangeNotSupported: "{optionName} cannot be edited after initialization. Its value should be set during initialization.",
		mergeStrategyNotAFunction: "The mergeStrategy specified is not recognized as a valid pre-defined value or a function with this name is not found."
	};

	$.ig.ColumnMoving = $.ig.ColumnMoving || {};
	
	$.ig.locale.en.ColumnMoving = {
			optionChangeNotSupported: "{optionName} cannot be edited after initialization. Its value should be set during initialization.",
			movingDialogButtonApplyText: 'Apply',
			movingDialogButtonCancelText: 'Cancel',
			movingDialogCaptionButtonDesc: 'Move down',
			movingDialogCaptionButtonAsc: 'Move up',
			movingDialogCaptionText: 'Move Columns',
			movingDialogDisplayText: 'Move Columns',
			movingDialogDropTooltipText: "Move here",
			movingDialogCloseButtonTitle: 'Close moving dialog',
			dropDownMoveLeftText: 'Move left',
			dropDownMoveRightText: 'Move right',
			dropDownMoveFirstText: 'Move first',
			dropDownMoveLastText: 'Move last',
			featureChooserNotReferenced: 'A reference to Feature Chooser is missing. Include infragistics.ui.grid.featurechooser.js in your project or use one of the combined script files.',
			movingToolTipMove: 'Move',
			featureChooserSubmenuText: 'Move To',
			columnVirtualizationEnabled: "Column Moving requires a different virtualization setting. Use rowVirtualization or set the virtualizationMode to 'continuous'."
	};

	$.ig.ColumnFixing = $.ig.ColumnFixing || {};
	
	$.ig.locale.en.ColumnFixing = {
			optionChangeNotSupported: "{optionName} cannot be edited after initialization. Its value should be set during initialization.",
			headerFixButtonText: 'Fix this column',
			headerUnfixButtonText: 'Unfix this column',
			featureChooserTextFixedColumn: 'Fix column',
			featureChooserTextUnfixedColumn: 'Unfix column',
			groupByNotSupported: 'Column Fixing requires a different configuration. The Group By functionality should be disabled.',
			virtualizationNotSupported: 'Column Fixing requires a different virtualization setting. rowVirtualization should be used instead.',
			columnVirtualizationNotSupported: 'Column Fixing requires a different virtualization setting. columnVirtualization should be disabled.',
			columnMovingNotSupported: 'Column Fixing requires a different configuration. Column Moving should be disabled.',
			hidingNotSupported: 'Column Fixing requires a different configuration. The Hiding functionality should be disabled.',
			hierarchicalGridNotSupported: 'igHierarchicalGrid does not support Column Fixing. Column Fixing should be disabled.',
			responsiveNotSupported: 'Column Fixing requires a different configuration. The Responsive functionality should be disabled.',
			noGridWidthNotSupported: 'Column Fixing requires a different configuration. The grid width should be set either as percentages or as number in pixels.',
			gridHeightInPercentageNotSupported: 'Column Fixing requires a different configuration. The grid height should be set in pixels.',
			defaultColumnWidthInPercentageNotSupported: "Column Fixing requires a different configuration. The default column width should be set as a number in pixels.",
			columnsWidthShouldBeSetInPixels: 'Column Fixing requires a different column width setting. The width of column with key {key} should be set in pixels.',
			unboundColumnsNotSupported: 'Column Fixing requires a different configuration. Unbound Columns should be disabled.',
			excelNavigationNotSupportedWithCurrentEditMode: "Excel Navigation requires a different configuration. editMode should be set to 'cell' or 'row'.",
			initialFixingNotApplied: 'Initial fixing could not be applied for column with key: {0}. Reason: {1}', // {0} is placeholder for columnKey, {1} error message
			setOptionGridWidthException: 'Incorrect value for option grid width. When there are fixed columns width of the visible area of unfixed column(s) should be greater that or equal to value of minimalVisibleAreaWidth.',
			noneError: 'Your grid configuration is successful!',
			notValidIdentifierError: 'The specified column key is not valid. Provide a column key that matches the key of one of the defined grid columns.',
			fixingRefusedError: 'Fixing this column is not currently supported. Unfix another visible column or use the showColumn() method on any hidden unfixed column first.',
			fixingRefusedMinVisibleAreaWidthError: 'This column cannot be fixed. Its width exceeds the available space for fixing a column in the grid.',
			alreadyHiddenError: 'Fixing/Unfixing this column is currently not possible. The showColumn() method should be used on the column first.',
			alreadyUnfixedError: 'This column is already unfixed.',
			alreadyFixedError: 'This column is already fixed.',
			unfixingRefusedError: 'Unfixing this column is currently not possible. The showColumn() method should be used on any hidden fixed column first.',
			targetNotFoundError: 'Target column with key {key} could not be found. Verify the key used for the search and adjust it if necessary.'
	};

	$.ig.GridAppendRowsOnDemand = $.ig.GridAppendRowsOnDemand || {};

	$.ig.locale.en.GridAppendRowsOnDemand = {
			optionChangeNotSupported: "{optionName} cannot be edited after initialization. Its value should be set during initialization.",
			loadMoreDataButtonText: 'Load more data',
			appendRowsOnDemandRequiresHeight: 'Append Rows On Demand requires a different configuration. The grid height should be set.',
			groupByNotSupported: 'Append Rows On Demand requires a different configuration. Group By should be disabled.',
			pagingNotSupported: 'Append Rows On Demand requires a different configuration. Paging should be disabled.',
			cellMergingNotSupported: 'Append Rows On Demand requires a different configuration. Cell Merging should be disabled.',
			virtualizationNotSupported: 'Append Rows On Demand requires a different configuration. Virtualization should be disabled.'
	};

	$.ig.igGridResponsive = $.ig.igGridResponsive || {};

	$.ig.locale.en.igGridResponsive = {
			optionChangeNotSupported: "{optionName} cannot be edited after initialization. Its value should be set during initialization.",
			fixedVirualizationNotSupported: 'The Responsive functionality requires a different virtualization setting. virtualizationMode should be set to "continuous".'
	};

	$.ig.igGridMultiColumnHeaders = $.ig.igGridMultiColumnHeaders || {};

	$.ig.locale.en.igGridMultiColumnHeaders = {
			optionChangeNotSupported: "{optionName} cannot be edited after initialization. Its value should be set during initialization.",
			multiColumnHeadersNotSupportedWithColumnVirtualization: 'Multi-column headers require a different configuration. columnVirtualization should be disabled.',
			cannotExpandMultiColumnHeader: "Multi-Column header exceeds the maximum allowed fixed area width and therefore cannot be expanded",
			atLeastOneColumnShouldBeShownWhenCollapseOrExpand: 'You should have at least one column shown when you expand or collapse a multi-column header.',
			collapsedColumnIconTooltip: "Expand",
			expandedColumnIconTooltip: "Collapse"
	};
	
	
	$.ig.Grid.locale = $.ig.Grid.locale || $.ig.locale.en.Grid;
	$.ig.GridFiltering.locale = $.ig.GridFiltering.locale || $.ig.locale.en.GridFiltering;
	$.ig.GridGroupBy.locale = $.ig.GridGroupBy.locale || $.ig.locale.en.GridGroupBy;
	$.ig.GridHiding.locale = $.ig.GridHiding.locale || $.ig.locale.en.GridHiding;
	$.ig.GridResizing.locale = $.ig.GridResizing.locale || $.ig.locale.en.GridResizing;
	$.ig.GridPaging.locale = $.ig.GridPaging.locale || $.ig.locale.en.GridPaging;
	$.ig.GridSelection.locale = $.ig.GridSelection.locale || $.ig.locale.en.GridSelection;
	$.ig.GridRowSelectors.locale = $.ig.GridRowSelectors.locale || $.ig.locale.en.GridRowSelectors;
	$.ig.GridSorting.locale = $.ig.GridSorting.locale || $.ig.locale.en.GridSorting;
	$.ig.GridSummaries.locale = $.ig.GridSummaries.locale || $.ig.locale.en.GridSummaries;
	$.ig.GridUpdating.locale = $.ig.GridUpdating.locale || $.ig.locale.en.GridUpdating;
	$.ig.CellMerging.locale = $.ig.CellMerging.locale || $.ig.locale.en.CellMerging;
	$.ig.ColumnMoving.locale = $.ig.ColumnMoving.locale || $.ig.locale.en.ColumnMoving;
	$.ig.ColumnFixing.locale = $.ig.ColumnFixing.locale || $.ig.locale.en.ColumnFixing;
	$.ig.GridAppendRowsOnDemand.locale = $.ig.GridAppendRowsOnDemand.locale || $.ig.locale.en.GridAppendRowsOnDemand;
	$.ig.igGridResponsive.locale = $.ig.igGridResponsive.locale || $.ig.locale.en.igGridResponsive;
	$.ig.igGridMultiColumnHeaders.locale = $.ig.igGridMultiColumnHeaders.locale || $.ig.locale.en.igGridMultiColumnHeaders;
	$.ig.HierarchicalGrid.locale = $.ig.HierarchicalGrid.locale || $.ig.locale.en.HierarchicalGrid;
	return $.ig.locale.en;
}));// REMOVE_FROM_COMBINED_FILES