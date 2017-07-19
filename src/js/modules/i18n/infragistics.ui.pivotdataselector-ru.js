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
		define( [
			"jquery"
		], factory );
	} else {
		factory(jQuery);
	}
}
(function ($) {
	$ = $ || {};
    $.ig = $.ig || {};
	$.ig.PivotDataSelector = $.ig.PivotDataSelector || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.ru = $.ig.locale.ru || {};

    $.ig.locale.ru.PivotDataSelector = {
            invalidBaseElement: " не может быть использован в качестве базового элемента. Вместо этого используйте DIV.",
            catalog: "Каталог",
            cube: "Куб",
            measureGroup: "Группа Мер",
            measureGroupAll: "(Все)",
            rows: "Ряды",
            columns: "Колонки",
            measures: "Меры",
            filters: "Фильтры",
            deferUpdate: "Задержать Обновление",
            updateLayout: "Обновить Раскладку",
            selectAll: "Выбрать Все"
    }
 
    $.ig.PivotDataSelector.locale = $.ig.PivotDataSelector.locale || $.ig.locale.ru.PivotDataSelector;
	return $.ig.locale.ru.PivotDataSelector;
}));// REMOVE_FROM_COMBINED_FILES