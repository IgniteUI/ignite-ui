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
	$.ig.locale['zh-Hans'] = $.ig.locale['zh-Hans'] || {};
	
	$.ig.PivotShared = $.ig.PivotShared || {}
	$.ig.locale['zh-Hans'].PivotShared = {
            invalidDataSource: "传递的数据源为 null 或不受支持。",
            measureList: "度量",
            ok: "确定",
            cancel: "取消",
            addToMeasures: "添加至度量",
            addToFilters: "添加至筛选器",
            addToColumns: "添加到列",
            addToRows: "添加至行"
    };

    $.ig.PivotShared.locale = $.ig.PivotShared.locale || $.ig.locale['zh-Hans'].PivotShared;
	return $.ig.locale['zh-Hans'].PivotShared;
}));// REMOVE_FROM_COMBINED_FILES