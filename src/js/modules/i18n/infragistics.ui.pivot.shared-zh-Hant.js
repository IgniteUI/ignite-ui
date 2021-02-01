/*!@license
* Infragistics.Web.ClientUI Pivot Shared localization resources <build_number>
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
	$.ig.locale['zh-Hant'] = $.ig.locale['zh-Hant'] || {};
	
	$.ig.PivotShared = $.ig.PivotShared || {}
	$.ig.locale['zh-Hant'].PivotShared = {
            invalidDataSource: "傳遞的資料來源為 null 或不支援。",
            measureList: "量值",
            ok: "確定",
            cancel: "取消",
            addToMeasures: "新增至量度",
            addToFilters: "新增至篩選條件",
            addToColumns: "新增至列",
            addToRows: "新增至行"
    };

    $.ig.PivotShared.locale = $.ig.PivotShared.locale || $.ig.locale['zh-Hant'].PivotShared;
	return $.ig.locale['zh-Hant'].PivotShared;
}));// REMOVE_FROM_COMBINED_FILES