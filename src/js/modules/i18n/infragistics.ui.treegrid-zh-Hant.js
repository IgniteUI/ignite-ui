/*!@license
* Infragistics.Web.ClientUI Tree Grid localization resources <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
*/

(function (factory) {
	if (typeof define === "function" && define.amd) {
		define( [ "jquery" ], factory );
	} else {
		return factory(jQuery);
	}
}(function ($) {
	$.ig = $.ig || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale[ "zh-Hant" ] = $.ig.locale[ "zh-Hant" ] || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.locale[ "zh-Hant" ].TreeGridHiding = $.extend({}, $.ig.locale[ "zh-Hant" ].GridHiding);

	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.locale[ "zh-Hant" ].TreeGridResizing = $.extend({}, $.ig.locale[ "zh-Hant" ].GridResizing);

	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.locale[ "zh-Hant" ].TreeGridSelection = $.extend({}, $.ig.locale[ "zh-Hant" ].GridSelection);

	$.ig.TreeGridColumnMoving = $.ig.TreeGridColumnMoving || {};
	$.ig.locale[ "zh-Hant" ].TreeGridColumnMoving = $.extend({}, $.ig.locale[ "zh-Hant" ].ColumnMoving);

	$.ig.TreeGridColumnFixing = $.ig.TreeGridColumnFixing || {};
	$.ig.locale[ "zh-Hant" ].TreeGridColumnFixing = $.extend({}, $.ig.locale[ "zh-Hant" ].ColumnFixing);

	$.ig.TreeGridMultiColumnHeaders = $.ig.TreeGridMultiColumnHeaders || {};
	$.ig.locale[ "zh-Hant" ].TreeGridMultiColumnHeaders = $.extend({}, $.ig.locale[ "zh-Hant" ].GridMultiColumnHeaders);

	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};
	$.ig.locale[ "zh-Hant" ].TreeGridSorting = $.extend({}, $.ig.locale[ "zh-Hant" ].GridSorting);

	$.ig.TreeGridTooltips = $.ig.TreeGridTooltips || {};
	$.ig.locale[ "zh-Hant" ].TreeGridTooltips = $.extend({}, $.ig.locale[ "zh-Hant" ].GridTooltips);

	$.ig.TreeGrid = $.ig.TreeGrid || {};
	$.ig.locale[ "zh-Hant" ].TreeGrid = $.extend({}, $.ig.locale[ "zh-Hant" ].Grid, {
		fixedVirtualizationNotSupported: "行虛擬化需要其他的 virtualizationMode 設定。虛擬化模式應設定為 'continuous'。"
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};
	$.ig.locale[ "zh-Hant" ].TreeGridPaging = $.extend({}, $.ig.locale[ "zh-Hant" ].GridPaging, {
		contextRowLoadingText: "正在調用...",
		contextRowRootText: "根",
		columnFixingWithContextRowNotSupported: "列固定需要不同的 contextRowMode 設定。為了啟用列固定，contextRowMode 應該設定為 'none' 。"
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};
	$.ig.locale[ "zh-Hant" ].TreeGridFiltering = $.extend({}, $.ig.locale[ "zh-Hant" ].GridFiltering, {
		filterSummaryInPagerTemplate: "${totalMatches} 個匹配記錄中的 ${currentPageMatches} 個"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};
	$.ig.locale[ "zh-Hant" ].TreeGridRowSelectors = $.extend({}, $.ig.locale[ "zh-Hant" ].GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "多項選擇需要不同的 checkBoxMode 設定。checkBoxMode 應該設定為 biState 以便啟用多重選擇。"
	});

	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.locale[ "zh-Hant" ].TreeGridUpdating = $.extend({}, $.ig.locale[ "zh-Hant" ].GridUpdating, {
		addChildButtonLabel: "新增子行"
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale[ "zh-Hant" ].TreeGrid;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale[ "zh-Hant" ].TreeGridHiding;
	$.ig.TreeGridPaging.locale = $.ig.TreeGridPaging.locale || $.ig.locale[ "zh-Hant" ].TreeGridPaging;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale[ "zh-Hant" ].TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale[ "zh-Hant" ].TreeGridSelection;
	$.ig.TreeGridRowSelectors.locale = $.ig.TreeGridRowSelectors.locale || $.ig.locale[ "zh-Hant" ].TreeGridRowSelectors;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale[ "zh-Hant" ].TreeGridSorting;
	$.ig.TreeGridColumnMoving.locale = $.ig.TreeGridColumnMoving.locale || $.ig.locale[ "zh-Hant" ].TreeGridColumnMoving;
	$.ig.TreeGridColumnFixing.locale = $.ig.TreeGridColumnFixing.locale || $.ig.locale[ "zh-Hant" ].TreeGridColumnFixing;
	$.ig.TreeGridMultiColumnHeaders.locale = $.ig.TreeGridMultiColumnHeaders.locale || $.ig.locale[ "zh-Hant" ].TreeGridMultiColumnHeaders;
	$.ig.TreeGridFiltering.locale = $.ig.TreeGridFiltering.locale || $.ig.locale[ "zh-Hant" ].TreeGridFiltering;
	$.ig.TreeGridTooltips.locale = $.ig.TreeGridTooltips.locale || $.ig.locale[ "zh-Hant" ].TreeGridTooltips;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale[ "zh-Hant" ].TreeGridUpdating;

	return $.ig.locale[ "zh-Hant" ];
}));// REMOVE_FROM_COMBINED_FILES
