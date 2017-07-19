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
 *	infragistics.ui.grid.resizing.js
 */

(function (factory) {
	if (typeof define === "function" && define.amd) {

		// AMD. Register as an anonymous module.
		define( [
			"jquery",
			"jquery-ui",
			"./infragistics.util",
            "./infragistics.ui.treegrid",
            "./infragistics.ui.grid.resizing"
		], factory );
	} else {

		// Browser globals
		factory(jQuery);
	}
}
(function ($) {
	/*
		igTreeGridResizing widget. The widget is pluggable to the element where the treegrid is instantiated and the actual igTreeGrid object doesn't know about this
		the resizing widget just attaches its functionality to the treegrid
		igTreeGridResizing is extending igGrid Resizing
	*/
    $.widget("ui.igTreeGridResizing", $.ui.igGridResizing, {
        /* parentWidgetName="igTreeGrid"*/
		css: {},
		_create: function () {
			this.element.data(
				$.ui.igGridResizing.prototype.widgetName,
				this.element.data($.ui.igTreeGridResizing.prototype.widgetName)
			);
			$.ui.igGridResizing.prototype._create.apply(this, arguments);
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
			$.ui.igGridResizing.prototype.destroy.apply(this, arguments);
			this.element.removeData($.ui.igGridResizing.prototype.widgetName);
		}
	});
	$.extend($.ui.igTreeGridResizing, { version: "<build_number>" });
	return $.ui.igTreeGridResizing;// REMOVE_FROM_COMBINED_FILES
}));// REMOVE_FROM_COMBINED_FILES
