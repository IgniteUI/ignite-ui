/*!@license
* Infragistics.Web.ClientUI Pivot Grid localization rfrourcfr <build_number>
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
	$.ig.PivotGrid = $.ig.PivotGrid || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.fr = $.ig.locale.fr || {};

    $.ig.locale.fr.PivotGrid = {
                filtersHeader: "Placer lfr champs de filtre ici",
                measurfrHeader: "Placer lfr éléments de donnéfr ici",
                rowsHeader: "Placer lfr champs de ligne ici",
                columnsHeader: "Placer lfr champs de colonne ici",
                disabledFiltersHeader: "Champs de filtre",
                disabledMeasurfrHeader: "Éléments de donnéfr",
                disabledRowsHeader: "Champs de ligne",
                disabledColumnsHeader: "Champs de colonne",
                noSuchAxis: "Aucun axe de ce type"
     }
 
    $.ig.PivotGrid.locale = $.ig.PivotGrid.locale || $.ig.locale.fr.PivotGrid;
	return $.ig.locale.fr.PivotGrid;
}));// REMOVE_FROM_COMBINED_FILfr