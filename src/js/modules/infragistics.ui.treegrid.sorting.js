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
 *	infragistics.ui.grid.sorting.js
 */

(function (factory) {
	if (typeof define === "function" && define.amd) {

		// AMD. Register as an anonymous module.
		define( [
            "./infragistics.ui.treegrid",
            "./infragistics.ui.grid.sorting"
		], factory );
	} else {

		// Browser globals
		return factory(jQuery);
	}
}
(function ($) {
	/*
		igTreeGridSorting widget. The widget is pluggable to the element where the treegrid is instantiated and the actual igTreeGrid object doesn't know about this
		the filtering widget just attaches its functionality to the treegrid
		igTreeGridSorting is extending igGrid Sorting
	*/
	"use strict";
    $.widget("ui.igTreeGridSorting", $.ui.igGridSorting, {
        /* parentWidgetName="igTreeGrid"*/
		css: {},
		options: {
			/* type="number" specifies from which data bound level to be applied sorting - 0 is the first level
			```
				//Initialize
				$(".selector").%%ParentWidgetName%%({
					features : [
						{
							name : "Sorting",
							fromLevel: 1
						}
					]
				});

				//Get
				var fromLevel = $(".selector").%%WidgetName%%("option", "fromLevel");
			```
			*/
			fromLevel: 0,
			/* type="number" specifies to which data bound level to be applied sorting - if -1 sorting should be applied to the last data bound level
			```
				//Initialize
				$(".selector").%%ParentWidgetName%%({
					features : [
						{
							name : "Sorting",
							toLevel: -1
						}
					]
				});

				//Get
				var toLevel = $(".selector").%%WidgetName%%("option", "toLevel");
			```
			*/
			toLevel: -1,
			/* @Ignored@ This option is inherited from a parent widget and it's not applicable for the igTreeGrid.*/
			inherit: false
		},
		_create: function () {
			this.element.data(
				$.ui.igGridSorting.prototype.widgetName,
				this.element.data($.ui.igTreeGridSorting.prototype.widgetName)
			);
			$.ui.igGridSorting.prototype._create.apply(this, arguments);
		},
		changeLocale:function() {
			/* changes the all locales into the widget element to the language specified in [options.language](ui.igtreegridsorting#options:language)
			Note that this method is for rare scenarios, see [language](ui.igtreegridsorting#options:language) or [locale](ui.igtreegridsorting#options:locale) option setter
			```
				$(".selector").%%WidgetName%%("changeLocale");
			```
			*/
			this._superApply(arguments);
		},
		isColumnSorted: function (columnKey) {
			/* returns whether a column with the specified columnKey is sorted(taken from the data source sorting expressions)
			```
				$(".selector").igTreeGridSorting("isColumnSorted", "employeeId");
			```
				paramType="string" Column key (string)
				returnType="bool"
			*/
			var i, se = this.grid.dataSource.settings.sorting.expressions;
			if (!se || !columnKey || !se.length) {
				return false;
			}
			for (i = 0; i < se.length; i++) {
				if (se[ i ].fieldName === columnKey) {
					return se[ i ].isSorting;
				}
			}
			return false;
		},
		destroy: function () {
		/*
		```
			$(".selector").igTreeGridSorting("destroy");
		```
		*/
			this._superApply(arguments);
			this.element.removeData($.ui.igGridSorting.prototype.widgetName);
		},
		_injectGrid: function (gridInstance, isRebind) {
			var ds;
			$.ui.igGridSorting.prototype._injectGrid.apply(this, arguments);
			ds = this.grid.dataSource;
			if (ds && ds.settings && ds.settings.treeDS) {
				ds.settings.treeDS.sorting.fromLevel = this.options.fromLevel;
				ds.settings.treeDS.sorting.toLevel = this.options.toLevel;
			}
			/* M.H. 8 Oct 2015 Fix for bug 206552: Collapsed cells don't get sorting style after sort and expand in igTreeGrid */
			if (!isRebind && !this._cellStyleSubscriberAdded) {
				this._cellStyleSubscriberAdded = true;
				this.grid._cellStyleSubscribers.push($.proxy(this._applyActiveSortCellStyle, this));
			}
		}
	});
	$.extend($.ui.igTreeGridSorting, { version: "<build_number>" });
	return $;// REMOVE_FROM_COMBINED_FILES
}));// REMOVE_FROM_COMBINED_FILES
