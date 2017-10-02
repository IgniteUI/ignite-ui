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
	$.ig.locale.fr = $.ig.locale.fr || {};
	
	$.ig.PivotShared = $.ig.PivotShared || {}
	$.ig.locale.fr.PivotShared = {
			invalidDataSource: "La source de données spécifiée est nulle ou n'est pas prise en charge.",
			measureList: "Mesures",
			ok: "OK",
			cancel: "Annuler",
			addToMeasures: "Ajouter aux Mesures",
			addToFilters: "Ajouter aux Filtres",
			addToColumns: "Ajouter aux Colonnes",
			addToRows: "Ajouter aux Lignes"
	};

	$.ig.PivotShared.locale = $.ig.PivotShared.locale || $.ig.locale.fr.PivotShared;
	return $.ig.locale.fr.PivotShared;
}));// REMOVE_FROM_COMBINED_FILES