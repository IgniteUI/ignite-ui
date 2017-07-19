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
 *	infragistics.ui.grid.hiding.js
 */

(function (factory) {
	if (typeof define === "function" && define.amd) {

		// AMD. Register as an anonymous module.
		define( [
			"jquery",
			"jquery-ui",
			"./infragistics.util",
            "./infragistics.ui.treegrid",
            "./infragistics.ui.grid.hiding"
		], factory );
	} else {

		// Browser globals
		factory(jQuery);
	}
}
(function ($) {
	/*
		igTreeGridHiding widget. The widget is pluggable to the element where the treegrid is instantiated and the actual igTreeGrid object doesn't know about this
		the filtering widget just attaches its functionality to the treegrid
		igTreeGridHiding is extending igGrid Hiding
	*/
    $.widget("ui.igTreeGridHiding", $.ui.igGridHiding, {
        /* parentWidgetName="igTreeGrid"*/
		css: {},
		options: {
		},
		_create: function () {
			this.element.data(
				$.ui.igGridHiding.prototype.widgetName,
				this.element.data($.ui.igTreeGridHiding.prototype.widgetName)
			);
			$.ui.igGridHiding.prototype._create.apply(this, arguments);
		},
		changeLocale:function() {
			this._superApply(arguments);
		},
		destroy: function () {
		/*
		```
			$(".selector").%%WidgetName%%("destroy");
		```
		*/
			$.ui.igGridHiding.prototype.destroy.apply(this, arguments);
			this.element.removeData($.ui.igGridHiding.prototype.widgetName);
		},
		_injectGrid: function () {
			$.ui.igGridHiding.prototype._injectGrid.apply(this, arguments);
		}
	});
	$.extend($.ui.igTreeGridHiding, { version: "<build_number>" });
	return $.ui.igTreeGridHiding;// REMOVE_FROM_COMBINED_FILES
}));// REMOVE_FROM_COMBINED_FILES
