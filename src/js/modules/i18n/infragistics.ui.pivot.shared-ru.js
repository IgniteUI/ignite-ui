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
	$.ig.locale.ru = $.ig.locale.ru || {};
	
	$.ig.PivotShared = $.ig.PivotShared || {}
	$.ig.locale.ru.PivotShared = {
			invalidDataSource: "Предоставленный источник данных либо null, либо не поддерживается.",
			measureList: "Меры",
			ok: "OK",
			cancel: "Отмена",
			addToMeasures: "Добавить в меры",
			addToFilters: "Добавить в фильтры",
			addToColumns: "Добавить в колонки",
			addToRows: "Добавить в ряды"
	};

	$.ig.PivotShared.locale = $.ig.PivotShared.locale || $.ig.locale.ru.PivotShared;
	return $.ig.locale.ru.PivotShared;
}));// REMOVE_FROM_COMBINED_FILES