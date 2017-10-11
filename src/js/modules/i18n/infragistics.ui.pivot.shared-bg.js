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
	$.ig.locale.bg = $.ig.locale.bg || {};
	
	$.ig.PivotShared = $.ig.PivotShared || {}
	$.ig.locale.bg.PivotShared = {
			invalidDataSource: "Подаденият източник на данни е или нулев, или не се поддържа.",
			measureList: "Мерки",
			ok: "ОК",
			cancel: "Отказ",
			addToMeasures: "Добави към мерките",
			addToFilters: "Добави към филтрите",
			addToColumns: "Добави към колоните",
			addToRows: "Добави към редовете"
	};

	$.ig.PivotShared.locale = $.ig.PivotShared.locale || $.ig.locale.bg.PivotShared;
	return $.ig.locale.bg.PivotShared;
}));// REMOVE_FROM_COMBINED_FILES