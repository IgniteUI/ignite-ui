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
	$.ig.locale.de = $.ig.locale.de || {};
	
	$.ig.PivotShared = $.ig.PivotShared || {}
	$.ig.locale.de.PivotShared = {
			invalidDataSource: "Die angegebene Datenquelle ist entweder Null oder wird nicht unterstützt.",
			measureList: "Measures",
			ok: "OK",
			cancel: "Abbrechen",
			addToMeasures: "Zu Measures hinzufügen",
			addToFilters: "Zu Filtern hinzufügen",
			addToColumns: "Zu Spalten hinzufügen",
			addToRows: "Zu Zeilen hinzufügen"
	};

	$.ig.PivotShared.locale = $.ig.PivotShared.locale || $.ig.locale.de.PivotShared;
	return $.ig.locale.de.PivotShared;
}));// REMOVE_FROM_COMBINED_FILES