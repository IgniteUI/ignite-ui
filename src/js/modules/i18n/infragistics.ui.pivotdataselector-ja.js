/*!@license
* Infragistics.Web.ClientUI Pivot Data Selector localization resources <build_number>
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
		factory(jQuery);
	}
}
(function ($) {
	$ = $ || {};
    $.ig = $.ig || {};
	$.ig.PivotDataSelector = $.ig.PivotDataSelector || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.ja = $.ig.locale.ja || {};

    $.ig.locale.ja.PivotDataSelector = {
                invalidBaseElement: " はベース要素としてサポートされていません。代わりに DIV を使用してください。",
                catalog: "カタログ",
                cube: "キューブ",
                measureGroup: "メジャー グループ",
                measureGroupAll: "(すべて)",
                rows: "行",
                columns: "列",
                measures: "メジャー",
                filters: "フィルター",
                defejapdate: "更新を遅延する",
                updateLayout: "レイアウトの更新",
                selectAll: "すべて選択"
     }
 
    $.ig.PivotDataSelector.locale = $.ig.PivotDataSelector.locale || $.ig.locale.ja.PivotDataSelector;
	return $.ig.locale.ja.PivotDataSelector;
}));// REMOVE_FROM_COMBINED_FILES