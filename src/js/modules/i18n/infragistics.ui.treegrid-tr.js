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
	$.ig.locale.tr = $.ig.locale.tr || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.locale.tr.TreeGridHiding = $.extend({}, $.ig.locale.tr.GridHiding);

	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.locale.tr.TreeGridResizing = $.extend({}, $.ig.locale.tr.GridResizing);

	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.locale.tr.TreeGridSelection = $.extend({}, $.ig.locale.tr.GridSelection);

	$.ig.TreeGridColumnMoving = $.ig.TreeGridColumnMoving || {};
	$.ig.locale.tr.TreeGridColumnMoving = $.extend({}, $.ig.locale.tr.ColumnMoving);

	$.ig.TreeGridColumnFixing = $.ig.TreeGridColumnFixing || {};
	$.ig.locale.tr.TreeGridColumnFixing = $.extend({}, $.ig.locale.tr.ColumnFixing);
	
	
	$.ig.TreeGridMultiColumnHeaders = $.ig.TreeGridMultiColumnHeaders || {};
	$.ig.locale.tr.TreeGridMultiColumnHeaders = $.extend({}, $.ig.locale.tr.GridMultiColumnHeaders);

	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};
	$.ig.locale.tr.TreeGridSorting = $.extend({}, $.ig.locale.tr.GridSorting);

	$.ig.TreeGridTooltips = $.ig.TreeGridTooltips || {};
	$.ig.locale.tr.TreeGridTooltips = $.extend({}, $.ig.locale.tr.GridTooltips);

	$.ig.TreeGrid = $.ig.TreeGrid || {};
	$.ig.locale.tr.TreeGrid = $.extend({}, $.ig.locale.tr.Grid, {
		fixedVirtualizationNotSupported: "Satır Sanallaştırma, farklı bir sanallaştırma modu ayarı gerektirir. VirtualizationMode, 'sürekli' olarak ayarlanmalıdır."
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};
	$.ig.locale.tr.TreeGridPaging =$.extend({}, $.ig.locale.tr.GridPaging, {
		contextRowLoadingText: "Yükleniyor...",
		contextRowRootText: "Kök",
		columnFixingWithContextRowNotSupported: "Sütun Sabitleme, farklı bir contextRowMode ayarı gerektirir. Sütun sabitlemeyi etkinleştirmek için contextRowMode 'none' olarak ayarlanmalıdır."
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};
	$.ig.locale.tr.TreeGridFiltering = $.extend({}, $.ig.locale.tr.GridFiltering, {
		filterSummaryInPagerTemplate: "${currentPageMatches}/${totalMatches} eşleşen kayıt"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};
	$.ig.locale.tr.TreeGridRowSelectors = $.extend({}, $.ig.locale.tr.GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "Çoklu seçim, farklı bir checkBoxMode ayarı gerektirir. CheckBoxMode, çoklu seçimi etkinleştirmek için biState olarak ayarlanmalıdır."
	});

	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.locale.tr.TreeGridUpdating = $.extend({}, $.ig.locale.tr.GridUpdating, {
		addChildButtonLabel: "Alt satır ekle"
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.tr.TreeGrid;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.tr.TreeGridHiding;
	$.ig.TreeGridPaging.locale = $.ig.TreeGridPaging.locale || $.ig.locale.tr.TreeGridPaging;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.tr.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.tr.TreeGridSelection;
	$.ig.TreeGridRowSelectors.locale = $.ig.TreeGridRowSelectors.locale || $.ig.locale.tr.TreeGridRowSelectors;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.tr.TreeGridSorting;
	$.ig.TreeGridColumnMoving.locale = $.ig.TreeGridColumnMoving.locale || $.ig.locale.tr.TreeGridColumnMoving;
	$.ig.TreeGridColumnFixing.locale = $.ig.TreeGridColumnFixing.locale || $.ig.locale.tr.TreeGridColumnFixing;
	$.ig.TreeGridMultiColumnHeaders.locale = $.ig.TreeGridMultiColumnHeaders.locale || $.ig.locale.tr.TreeGridMultiColumnHeaders;
	$.ig.TreeGridFiltering.locale = $.ig.TreeGridFiltering.locale || $.ig.locale.tr.TreeGridFiltering;
	$.ig.TreeGridTooltips.locale = $.ig.TreeGridTooltips.locale || $.ig.locale.tr.TreeGridTooltips;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.tr.TreeGridUpdating;

	return $.ig.locale.tr;
}));// REMOVE_FROM_COMBINED_FILES
