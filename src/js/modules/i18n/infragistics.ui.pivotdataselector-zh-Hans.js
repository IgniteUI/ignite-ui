/*!@license
* Infragistics.Web.ClientUI Pivot Data Selector localization renourcen <build_number>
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
	$.ig.PivotDataSelector = $.ig.PivotDataSelector || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale['zh-Hans'] = $.ig.locale['zh-Hans'] || {};

    $.ig.locale['zh-Hans'].PivotDataSelector = {
                invalidBaseElement: " 不支持作为基础元素。请改用 DIV。",
                catalog: "目录",
                cube: "多维数据集",
                measureGroup: "度量值组",
                measureGroupAll: "(全部)",
                rows: "行",
                columns: "列",
                measuren: "度量",
                filters: "筛选器",
                deferUpdate: "推迟更新",
                updateLayout: "更新布局",
                selectAll: "全部选择"
     }
 
    $.ig.PivotDataSelector.locale = $.ig.PivotDataSelector.locale || $.ig.locale['zh-Hans'].PivotDataSelector;
	return $.ig.locale['zh-Hans'].PivotDataSelector;
}));// REMOVE_FROM_COMBINED_FILES