/*!@license
* Infragistics.Web.ClientUI Tree Grid localization resources <build_number>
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
	$.ig.locale['zh-tw'] = $.ig.locale['zh-tw'] || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.locale['zh-tw'].TreeGridHiding = $.extend({}, $.ig.locale['zh-tw'].GridHiding);

	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.locale['zh-tw'].TreeGridResizing = $.extend({}, $.ig.locale['zh-tw'].GridResizing);

	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.locale['zh-tw'].TreeGridSelection = $.extend({}, $.ig.locale['zh-tw'].GridSelection);

	$.ig.TreeGridColumnMoving = $.ig.TreeGridColumnMoving || {};
	$.ig.locale['zh-tw'].TreeGridColumnMoving = $.extend({}, $.ig.locale['zh-tw'].ColumnMoving);

	$.ig.TreeGridColumnFixing = $.ig.TreeGridColumnFixing || {};
	$.ig.locale['zh-tw'].TreeGridColumnFixing = $.extend({}, $.ig.locale['zh-tw'].ColumnFixing);
	
	
	$.ig.TreeGridMultiColumnHeaders = $.ig.TreeGridMultiColumnHeaders || {};
	$.ig.locale['zh-tw'].TreeGridMultiColumnHeaders = $.extend({}, $.ig.locale['zh-tw'].GridMultiColumnHeaders);

	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};
	$.ig.locale['zh-tw'].TreeGridSorting = $.extend({}, $.ig.locale['zh-tw'].GridSorting);

	$.ig.TreeGridTooltips = $.ig.TreeGridTooltips || {};
	$.ig.locale['zh-tw'].TreeGridTooltips = $.extend({}, $.ig.locale['zh-tw'].GridTooltips);

	$.ig.TreeGrid = $.ig.TreeGrid || {};
	$.ig.locale['zh-tw'].TreeGrid = $.extend({}, $.ig.locale['zh-tw'].Grid, {
		fixedVirtualizationNotSupported: "行虛擬化需要其他的 virtualizationMode 設定。虛擬化模式應設定為 'continuous'。"
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};
	$.ig.locale['zh-tw'].TreeGridPaging =$.extend({}, $.ig.locale['zh-tw'].GridPaging, {
		contextRowLoadingText: "正在調用...",
		contextRowRootText: "根",
		columnFixingWithContextRowNotSupported: "列固定需要不同的 contextRowMode 設定。為了啟用列固定，contextRowMode 應該設定為 'none' 。"
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};
	$.ig.locale['zh-tw'].TreeGridFiltering = $.extend({}, $.ig.locale['zh-tw'].GridFiltering, {
		filterSummaryInPagerTemplate: "${totalMatches} 個匹配記錄中的 ${currentPageMatches} 個"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};
	$.ig.locale['zh-tw'].TreeGridRowSelectors = $.extend({}, $.ig.locale['zh-tw'].GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "多項選擇需要不同的 checkBoxMode 設定。checkBoxMode 應該設定為 biState 以便啟用多重選擇。"
	});

	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.locale['zh-tw'].TreeGridUpdating = $.extend({}, $.ig.locale['zh-tw'].GridUpdating, {
		addChildButtonLabel: "新增子行"
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale['zh-tw'].TreeGrid;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale['zh-tw'].TreeGridHiding;
	$.ig.TreeGridPaging.locale = $.ig.TreeGridPaging.locale || $.ig.locale['zh-tw'].TreeGridPaging;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale['zh-tw'].TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale['zh-tw'].TreeGridSelection;
	$.ig.TreeGridRowSelectors.locale = $.ig.TreeGridRowSelectors.locale || $.ig.locale['zh-tw'].TreeGridRowSelectors;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale['zh-tw'].TreeGridSorting;
	$.ig.TreeGridColumnMoving.locale = $.ig.TreeGridColumnMoving.locale || $.ig.locale['zh-tw'].TreeGridColumnMoving;
	$.ig.TreeGridColumnFixing.locale = $.ig.TreeGridColumnFixing.locale || $.ig.locale['zh-tw'].TreeGridColumnFixing;
	$.ig.TreeGridMultiColumnHeaders.locale = $.ig.TreeGridMultiColumnHeaders.locale || $.ig.locale['zh-tw'].TreeGridMultiColumnHeaders;
	$.ig.TreeGridFiltering.locale = $.ig.TreeGridFiltering.locale || $.ig.locale['zh-tw'].TreeGridFiltering;
	$.ig.TreeGridTooltips.locale = $.ig.TreeGridTooltips.locale || $.ig.locale['zh-tw'].TreeGridTooltips;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale['zh-tw'].TreeGridUpdating;

	return $.ig.locale['zh-tw'];
}));// REMOVE_FROM_COMBINED_FILES
