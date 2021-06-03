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
	$.ig.locale.tr = $.ig.locale.tr || {};
	
	$.ig.PivotShared = $.ig.PivotShared || {}
	$.ig.locale.tr.PivotShared = {
            invalidDataSource: "Aktarılan veri kaynağı boş veya desteklenmiyor.",
            measureList: "Ölçümler",
            ok: "Tamam",
            cancel: "iptal",
            addToMeasures: "Ölçümlere Ekle",
            addToFilters: "Filtrelere Ekle",
            addToColumns: "Sütunlara Ekle",
            addToRows: "Satırlara Ekle"
    };

    $.ig.PivotShared.locale = $.ig.PivotShared.locale || $.ig.locale.tr.PivotShared;
	return $.ig.locale.tr.PivotShared;
}));// REMOVE_FROM_COMBINED_FILES