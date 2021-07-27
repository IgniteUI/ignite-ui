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
 *	infragistics.ui.grid.tooltips.js
 */

(function (factory) {
	if (typeof define === "function" && define.amd) {

		// AMD. Register as an anonymous module.
		define( [
            "./infragistics.ui.treegrid",
            "./infragistics.ui.grid.tooltips"
		], factory );
	} else {

		// Browser globals
		return factory(jQuery);
	}
}
(function ($) {
	/*
		igTreeGridTooltips widget. The widget is pluggable to the element where the treegrid is instantiated and the actual igTreeGrid object doesn't know about this
		The treegrid tooltips widget just attaches its functionality to the treegrid
		igTreeGridTooltips is extending the igGridTooltips
	*/
	"use strict";
    $.widget("ui.igTreeGridTooltips", $.ui.igGridTooltips, {
        /* parentWidgetName="igTreeGrid"*/
		options: {
			/* @Ignored@ This option is inherited from a parent widget and it's not applicable for the igTreeGrid.*/
			inherit: false
		},
		_create: function () {
			this.element.data(
				$.ui.igGridTooltips.prototype.widgetName,
				this.element.data($.ui.igTreeGridTooltips.prototype.widgetName)
			);
			$.ui.igGridTooltips.prototype._create.apply(this, arguments);
		},
		_getDataView: function () {
			return this.grid.dataSource.flatDataView();
		},
		_getRowIndex: function (element, row) {
			return element.closest("tbody")
				.children(
					"tr:visible:not([data-container='true']," +
					"[data-grouprow='true']," +
					"[data-new-row='true'])"
				)
				.index(row);
		},
		destroy: function () {
		/*
		```
			$(".selector").%%WidgetName%%("destroy");
		```
		*/
			this._superApply(arguments);
			this.element.removeData($.ui.igGridTooltips.prototype.widgetName);
		}
	});
	$.extend($.ui.igTreeGridTooltips, { version: "<build_number>" });
	return $;// REMOVE_FROM_COMBINED_FILES
}));// REMOVE_FROM_COMBINED_FILES
