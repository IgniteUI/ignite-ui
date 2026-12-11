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
	$.ig.locale[ "zh-Hans" ] = $.ig.locale[ "zh-Hans" ] || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.locale[ "zh-Hans" ].TreeGridHiding = $.extend({}, $.ig.locale[ "zh-Hans" ].GridHiding);

	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.locale[ "zh-Hans" ].TreeGridResizing = $.extend({}, $.ig.locale[ "zh-Hans" ].GridResizing);

	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.locale[ "zh-Hans" ].TreeGridSelection = $.extend({}, $.ig.locale[ "zh-Hans" ].GridSelection);

	$.ig.TreeGridColumnMoving = $.ig.TreeGridColumnMoving || {};
	$.ig.locale[ "zh-Hans" ].TreeGridColumnMoving = $.extend({}, $.ig.locale[ "zh-Hans" ].ColumnMoving);

	$.ig.TreeGridColumnFixing = $.ig.TreeGridColumnFixing || {};
	$.ig.locale[ "zh-Hans" ].TreeGridColumnFixing = $.extend({}, $.ig.locale[ "zh-Hans" ].ColumnFixing);

	$.ig.TreeGridMultiColumnHeaders = $.ig.TreeGridMultiColumnHeaders || {};
	$.ig.locale[ "zh-Hans" ].TreeGridMultiColumnHeaders = $.extend({}, $.ig.locale[ "zh-Hans" ].GridMultiColumnHeaders);

	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};
	$.ig.locale[ "zh-Hans" ].TreeGridSorting = $.extend({}, $.ig.locale[ "zh-Hans" ].GridSorting);

	$.ig.TreeGridTooltips = $.ig.TreeGridTooltips || {};
	$.ig.locale[ "zh-Hans" ].TreeGridTooltips = $.extend({}, $.ig.locale[ "zh-Hans" ].GridTooltips);

	$.ig.TreeGrid = $.ig.TreeGrid || {};
	$.ig.locale[ "zh-Hans" ].TreeGrid = $.extend({}, $.ig.locale[ "zh-Hans" ].Grid, {
		fixedVirtualizationNotSupported: "行虚拟化要求使用不同的 virtualizationMode 设置。虚拟化模式应设置为 'continuous'。"
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};
	$.ig.locale[ "zh-Hans" ].TreeGridPaging = $.extend({}, $.ig.locale[ "zh-Hans" ].GridPaging, {
		contextRowLoadingText: "正在调用...",
		contextRowRootText: "根",
		columnFixingWithContextRowNotSupported: "列固定需要不同的 contextRowMode 设置。 contextRowMode 应该设置为 'none' 以启用列固定。"
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};
	$.ig.locale[ "zh-Hans" ].TreeGridFiltering = $.extend({}, $.ig.locale[ "zh-Hans" ].GridFiltering, {
		filterSummaryInPagerTemplate: "${totalMatches} 个匹配记录中的 ${currentPageMatches} 个"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};
	$.ig.locale[ "zh-Hans" ].TreeGridRowSelectors = $.extend({}, $.ig.locale[ "zh-Hans" ].GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "多项选择需要不同的 checkBoxMode 设置。 checkBoxMode 应该设置为 biState 以启用多重选择。"
	});

	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.locale[ "zh-Hans" ].TreeGridUpdating = $.extend({}, $.ig.locale[ "zh-Hans" ].GridUpdating, {
		addChildButtonLabel: "添加子行"
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale[ "zh-Hans" ].TreeGrid;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale[ "zh-Hans" ].TreeGridHiding;
	$.ig.TreeGridPaging.locale = $.ig.TreeGridPaging.locale || $.ig.locale[ "zh-Hans" ].TreeGridPaging;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale[ "zh-Hans" ].TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale[ "zh-Hans" ].TreeGridSelection;
	$.ig.TreeGridRowSelectors.locale = $.ig.TreeGridRowSelectors.locale || $.ig.locale[ "zh-Hans" ].TreeGridRowSelectors;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale[ "zh-Hans" ].TreeGridSorting;
	$.ig.TreeGridColumnMoving.locale = $.ig.TreeGridColumnMoving.locale || $.ig.locale[ "zh-Hans" ].TreeGridColumnMoving;
	$.ig.TreeGridColumnFixing.locale = $.ig.TreeGridColumnFixing.locale || $.ig.locale[ "zh-Hans" ].TreeGridColumnFixing;
	$.ig.TreeGridMultiColumnHeaders.locale = $.ig.TreeGridMultiColumnHeaders.locale || $.ig.locale[ "zh-Hans" ].TreeGridMultiColumnHeaders;
	$.ig.TreeGridFiltering.locale = $.ig.TreeGridFiltering.locale || $.ig.locale[ "zh-Hans" ].TreeGridFiltering;
	$.ig.TreeGridTooltips.locale = $.ig.TreeGridTooltips.locale || $.ig.locale[ "zh-Hans" ].TreeGridTooltips;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale[ "zh-Hans" ].TreeGridUpdating;

	return $.ig.locale[ "zh-Hans" ];
}));// REMOVE_FROM_COMBINED_FILES
