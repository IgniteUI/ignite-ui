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
	$.ig.locale['zh-Hant'] = $.ig.locale['zh-Hant'] || {};

    $.ig.locale['zh-Hant'].PivotDataSelector = {
                invalidBaseElement: " 不支援作為基礎元素。請改用 DIV。",
                catalog: "目錄",
                cube: "立方體",
                measureGroup: "測量組",
                measureGroupAll: "(全部)",
                rows: "列",
                columns: "資料行",
                measuren: "量值",
                filters: "篩選條件",
                deferUpdate: "推遲更新",
                updateLayout: "更新版面",
                selectAll: "全部選擇"
     }
 
    $.ig.PivotDataSelector.locale = $.ig.PivotDataSelector.locale || $.ig.locale['zh-Hant'].PivotDataSelector;
	return $.ig.locale['zh-Hant'].PivotDataSelector;
}));// REMOVE_FROM_COMBINED_FILES