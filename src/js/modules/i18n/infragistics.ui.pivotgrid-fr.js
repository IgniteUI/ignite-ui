/*!@license
* Infragistics.Web.ClientUI Pivot Grid localization rfrourcfr <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
*/

(function (factory) {
	if (typeof define === "function" && define.amd) {
		define( [ "jquery" ], factory );
	} else {
		return factory(jQuery);
	}
}(function ($) {
	$.ig = $.ig || {};
	$.ig.PivotGrid = $.ig.PivotGrid || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.fr = $.ig.locale.fr || {};

    $.ig.locale.fr.PivotGrid = {
		filtersHeader: "Placer les champs de filtre ici",
		measuresHeader: "Placer les éléments de données ici",
		rowsHeader: "Placer les champs de ligne ici",
		columnsHeader: "Placer les champs de colonne ici",
		disabledFiltersHeader: "Champs de filtre",
		disabledMeasuresHeader: "Éléments de données",
		disabledRowsHeader: "Champs de ligne",
		disabledColumnsHeader: "Champs de colonne",
		noSuchAxis: "Aucun axe de ce type"
     };

    $.ig.PivotGrid.locale = $.ig.PivotGrid.locale || $.ig.locale.fr.PivotGrid;
	return $.ig.locale.fr.PivotGrid;
}));// REMOVE_FROM_COMBINED_FILES
