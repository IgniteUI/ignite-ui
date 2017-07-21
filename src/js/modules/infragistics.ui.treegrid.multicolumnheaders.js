/*!@license
* Infragistics.Web.ClientUI Tree Grid <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
* Depends on:
*	jquery-1.9.1.js
*	jquery.ui.core.js
*	jquery.ui.widget.js
*	infragistics.dataSource.js
*	infragistics.ui.shared.js
*	infragistics.ui.treegrid.js
*	infragistics.util.js
*	infragistics.ui.grid.framework.js
*	infragistics.ui.grid.multicolumnheaders.js
*/

(function (factory) {
	if (typeof define === "function" && define.amd) {

		// AMD. Register as an anonymous module.
		define( [
			"jquery",
			"jquery-ui",
			"./infragistics.util",
            "./infragistics.ui.treegrid",
            "./infragistics.ui.grid.mullticolumnheaders"
		], factory );
	} else {

		// Browser globals
		factory(jQuery);
	}
}
(function ($) {
	/*
		igTreeGridMultiColumnHeaders widget. The widget is pluggable to the element where the treegrid is instantiated and the actual igTreeGrid object doesn't know about this
		the filtering widget just attaches its functionality to the treegrid
		igTreeGridMultiColumnHeaders is extending igGrid MultiColumnHeaders
	*/
    $.widget("ui.igTreeGridMultiColumnHeaders", $.ui.igGridMultiColumnHeaders, {
        /* parentWidgetName="igTreeGrid"*/
		css: {},
		options: {
		},
		_create: function () {
			this.element.data(
				$.ui.igGridMultiColumnHeaders.prototype.widgetName,
				this.element.data($.ui.igTreeGridMultiColumnHeaders.prototype.widgetName
			));
			$.ui.igGridMultiColumnHeaders.prototype._create.apply(this, arguments);
		},
		changeLocale: function () {
			this._superApply(arguments);
		},
		destroy: function () {
		/*
		```
			$(".selector").%%WidgetName%%("destroy");
		```
		*/
			$.ui.igGridMultiColumnHeaders.prototype.destroy.apply(this, arguments);
			this.element.removeData($.ui.igGridMultiColumnHeaders.prototype.widgetName);
		},
		_injectGrid: function () {
			$.ui.igGridMultiColumnHeaders.prototype._injectGrid.apply(this, arguments);
		}
	});
	$.extend($.ui.igTreeGridMultiColumnHeaders, { version: "<build_number>" });
	return $.ui.igTreeGridMultiColumnHeaders;// REMOVE_FROM_COMBINED_FILES
}));// REMOVE_FROM_COMBINED_FILES
