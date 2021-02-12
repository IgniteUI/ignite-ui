/*!@license
* Infragistics.Web.ClientUI Pivot Grid localization resources <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
*/

/*global define */
(function (factory) {
	if (typeof define === "function" && define.amd) {
		define( ["jquery"], factory );
	} else {
		return factory(jQuery);
	}
}
(function ($) {
	$.ig = $.ig || {};
	$.ig.PivotGrid = $.ig.PivotGrid || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale['zh-Hans'] = $.ig.locale['zh-Hans'] || {};

    $.ig.locale['zh-Hans'].PivotGrid = {
		filtersHeader: "将筛选器字段拖放到此处",
		measuresHeader: "将数据项拖放到此处",
		rowsHeader: "将行字段拖放到此处",
		columnsHeader: "将列字段拖放到此处",
		disabledFiltersHeader: "筛选字段",
		disabledMeasuresHeader: "数据项",
		disabledRowsHeader: "行字段",
		disabledColumnsHeader: "列字段",
		noSuchAxis: "无此轴"
     }
 
    $.ig.PivotGrid.locale = $.ig.PivotGrid.locale || $.ig.locale['zh-Hans'].PivotGrid;
	return $.ig.locale['zh-Hans'].PivotGrid;
}));// REMOVE_FROM_COMBINED_FILES