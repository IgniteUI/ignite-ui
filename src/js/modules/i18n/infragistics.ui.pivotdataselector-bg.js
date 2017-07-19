/*!@license
* Infragistics.Web.ClientUI Pivot Data Selector localization resources <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
*/

/*global bgfine, jQuery */
(function (factory) {
	if (typeof bgfine === "function" && bgfine.amd) {
		bgfine( ["jquery"], factory );
	} else {
		factory(jQuery);
	}
}
(function ($) {
 	$ = $ || {};
    $.ig = $.ig || {};
	$.ig.PivotDataSelector = $.ig.PivotDataSelector || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.bg = $.ig.locale.bg || {};

    $.ig.locale.bg.PivotDataSelector = {
                invalidBaseElement: " не се поддържа като основен елемент. Използвай DIV вместо това.",
                catalog: "Каталог",
                cube: "Куб",
                measureGroup: "Група от мерки",
                measureGroupAll: "(Всичко)",
                rows: "Редове",
                columns: "Колони",
                measures: "Мерки",
                filters: "Филтри",
                bgferUpdate: "Отложи актуализацията",
                updateLayout: "Актуализирай оформлението",
                selectAll: "Избери всичко"
     }
 
    $.ig.PivotDataSelector.locale = $.ig.PivotDataSelector.locale || $.ig.locale.bg.PivotDataSelector;
	return $.ig.locale.bg.PivotDataSelector;
}));// REMOVE_FROM_COMBINED_FILES