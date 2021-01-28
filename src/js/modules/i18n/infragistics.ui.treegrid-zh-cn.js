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
	$.ig.locale['zh-cn'] = $.ig.locale['zh-cn'] || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.locale['zh-cn'].TreeGridHiding = $.extend({}, $.ig.locale['zh-cn'].GridHiding);

	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.locale['zh-cn'].TreeGridResizing = $.extend({}, $.ig.locale['zh-cn'].GridResizing);

	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.locale['zh-cn'].TreeGridSelection = $.extend({}, $.ig.locale['zh-cn'].GridSelection);

	$.ig.TreeGridColumnMoving = $.ig.TreeGridColumnMoving || {};
	$.ig.locale['zh-cn'].TreeGridColumnMoving = $.extend({}, $.ig.locale['zh-cn'].ColumnMoving);

	$.ig.TreeGridColumnFixing = $.ig.TreeGridColumnFixing || {};
	$.ig.locale['zh-cn'].TreeGridColumnFixing = $.extend({}, $.ig.locale['zh-cn'].ColumnFixing);
	
	
	$.ig.TreeGridMultiColumnHeaders = $.ig.TreeGridMultiColumnHeaders || {};
	$.ig.locale['zh-cn'].TreeGridMultiColumnHeaders = $.extend({}, $.ig.locale['zh-cn'].GridMultiColumnHeaders);

	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};
	$.ig.locale['zh-cn'].TreeGridSorting = $.extend({}, $.ig.locale['zh-cn'].GridSorting);

	$.ig.TreeGridTooltips = $.ig.TreeGridTooltips || {};
	$.ig.locale['zh-cn'].TreeGridTooltips = $.extend({}, $.ig.locale['zh-cn'].GridTooltips);

	$.ig.TreeGrid = $.ig.TreeGrid || {};
	$.ig.locale['zh-cn'].TreeGrid = $.extend({}, $.ig.locale['zh-cn'].Grid, {
		fixedVirtualizationNotSupported: "行虚拟化要求使用不同的 virtualizationMode 设置。虚拟化模式应设置为 'continuous'。"
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};
	$.ig.locale['zh-cn'].TreeGridPaging =$.extend({}, $.ig.locale['zh-cn'].GridPaging, {
		contextRowLoadingText: "正在调用...",
		contextRowRootText: "根",
		columnFixingWithContextRowNotSupported: "列固定需要不同的 contextRowMode 设置。 contextRowMode 应该设置为 'none' 以启用列固定。"
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};
	$.ig.locale['zh-cn'].TreeGridFiltering = $.extend({}, $.ig.locale['zh-cn'].GridFiltering, {
		filterSummaryInPagerTemplate: "${totalMatches} 个匹配记录中的 ${currentPageMatches} 个"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};
	$.ig.locale['zh-cn'].TreeGridRowSelectors = $.extend({}, $.ig.locale['zh-cn'].GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "多项选择需要不同的 checkBoxMode 设置。 checkBoxMode 应该设置为 biState 以启用多重选择。"
	});

	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.locale['zh-cn'].TreeGridUpdating = $.extend({}, $.ig.locale['zh-cn'].GridUpdating, {
		addChildButtonLabel: "添加子行"
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale['zh-cn'].TreeGrid;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale['zh-cn'].TreeGridHiding;
	$.ig.TreeGridPaging.locale = $.ig.TreeGridPaging.locale || $.ig.locale['zh-cn'].TreeGridPaging;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale['zh-cn'].TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale['zh-cn'].TreeGridSelection;
	$.ig.TreeGridRowSelectors.locale = $.ig.TreeGridRowSelectors.locale || $.ig.locale['zh-cn'].TreeGridRowSelectors;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale['zh-cn'].TreeGridSorting;
	$.ig.TreeGridColumnMoving.locale = $.ig.TreeGridColumnMoving.locale || $.ig.locale['zh-cn'].TreeGridColumnMoving;
	$.ig.TreeGridColumnFixing.locale = $.ig.TreeGridColumnFixing.locale || $.ig.locale['zh-cn'].TreeGridColumnFixing;
	$.ig.TreeGridMultiColumnHeaders.locale = $.ig.TreeGridMultiColumnHeaders.locale || $.ig.locale['zh-cn'].TreeGridMultiColumnHeaders;
	$.ig.TreeGridFiltering.locale = $.ig.TreeGridFiltering.locale || $.ig.locale['zh-cn'].TreeGridFiltering;
	$.ig.TreeGridTooltips.locale = $.ig.TreeGridTooltips.locale || $.ig.locale['zh-cn'].TreeGridTooltips;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale['zh-cn'].TreeGridUpdating;

	return $.ig.locale['zh-cn'];
}));// REMOVE_FROM_COMBINED_FILES
