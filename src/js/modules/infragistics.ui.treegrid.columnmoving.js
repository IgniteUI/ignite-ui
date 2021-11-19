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
 *	infragistics.ui.grid.columnmoving.js
 */

/*jshint -W098 */
(function (factory) {
	if (typeof define === "function" && define.amd) {

		// AMD. Register as an anonymous module.
		define( [
            "./infragistics.ui.treegrid",
            "./infragistics.ui.grid.columnmoving"
		], factory );
	} else {

		// Browser globals
		return factory(jQuery);
	}
}
(function ($) {
	/*
		igTreeGridColumnMoving widget. The widget is pluggable to the element where the treegrid is
		instantiated and the actual igTreeGrid object doesn't know about this
		the columnmoving widget just attaches its functionality to the treegrid
		igTreeGridColumnMoving is extending igGrid ColumnMoving
	*/
	"use strict";
    $.widget("ui.igTreeGridColumnMoving", $.ui.igGridColumnMoving, {
        /* parentWidgetName="igTreeGrid"*/
		options: {
			/* @Ignored@ This option is inherited from a parent widget and it's not applicable for the igTreeGrid.*/
			inherit: false
		},
		_create: function () {
			this.element.data(
				$.ui.igGridColumnMoving.prototype.widgetName,
				this.element.data($.ui.igTreeGridColumnMoving.prototype.widgetName
			));
			$.ui.igGridColumnMoving.prototype._create.apply(this, arguments);
		},
		destroy: function () {
		/*
		```
			$(".selector").%%WidgetName%%("destroy");
		```
		*/
			this._superApply(arguments);
			this.element.removeData($.ui.igGridColumnMoving.prototype.widgetName);
		},
		_injectGrid: function (grid, isRebind) {
			$.ui.igGridColumnMoving.prototype._injectGrid.apply(this, arguments);
			this._fVisibleColumnKey = this.grid._visibleColumns()[ 0 ].key;
			this._unregisterEvents();
			this._registerEvents();
		},
		_updateLayout: function () {
			var cols, self = this, firstColChanged = false,
				hasVirtualization = this.grid.options.virtualization === true ||
				this.grid.options.columnVirtualization === true ||
				this.grid.options.rowVirtualization === true;
			if (this._colsSave) {
				firstColChanged = this._fVisibleColumnKey !== this.grid._visibleColumns()[ 0 ].key;
				this._fVisibleColumnKey = this.grid._visibleColumns()[ 0 ].key;
			}
			if (firstColChanged && !this.grid.options.renderExpansionIndicatorColumn) {
				if (this.grid.element.data("igTreeGridUpdating")) {
					this.grid.element.data("igTreeGridUpdating").endEdit();
				}
				if (hasVirtualization) {
					this.grid._renderVirtualRecords();
				} else {
					this.grid._renderRecords();
				}
				if (this.grid.element.data("igTreeGridSorting")) {
					this.grid.element.data("igTreeGridSorting")._initDefaultSettings();
				}
			}
			if (!this._gridReady()) {
				setTimeout(function () {
					self._updateLayout();
				}, 50);
				return;
			}
			if (this.grid._oldCols) {
				cols = $.grep(this.grid._oldCols, $.proxy(this.grid._columnVisible, this));
			} else {
				cols = this.grid._visibleColumns();
			}
			/* update hscroller (if the grid is resized) */
			this._hscroller = this.grid._hscrollbarcontent();
			this._hscroller = this._hscroller.length > 0 ? this._hscroller : this.grid.scrollContainer();
			/* rebuild cache */
			this._cache.columns = {};
			this._cache.siblings = {};
			this._cache.fixedSiblings = {};
			this._updateLayoutPerLevel(cols, true);
			this._createMovingOptions();
			delete this._movingDirty;
		},
		_registerEvents: function () {

			this.grid.element.bind("igtreegridheadercellrendered", this._headerCellRenderedHandler);
			this.grid.element.bind("igtreegridheaderrendering", this._headerRenderingHandler);
			this.grid.element.bind("igtreegridheaderrendered", this._headerRenderedHandler);
			this.grid.element.bind("igtreegridrendered", this._gridFullyRenderedHandler);
			/* column state change events */
			this.grid.element.bind("igtreegridresizingcolumnresized", this._columnStateChanged);
			this.grid.element.bind("igtreegridcolumnscollectionmodified", this._columnStateChanged);
			this.grid.element.bind("igtreegridpagingpagingdropdownrendered", this._columnStateChanged);
			this.grid.element.bind("igtreegrid_columnsmoved", this._columnStateChanged);
		},
		_unregisterEvents: function () {
			this.grid.element.unbind("igtreegridheadercellrendered", this._headerCellRenderedHandler);
			this.grid.element.unbind("igtreegridheaderrendering", this._headerRenderingHandler);
			this.grid.element.unbind("igtreegridheaderrendered", this._headerRenderedHandler);
			this.grid.element.unbind("igtreegridrendered", this._gridFullyRenderedHandler);
			this.grid.element.unbind("igtreegridresizingcolumnresized", this._columnStateChanged);
			this.grid.element.unbind("igtreegridcolumnscollectionmodified", this._columnStateChanged);
			this.grid.element.unbind("igtreegridpagingpagingdropdownrendered", this._columnStateChanged);
			this.grid.element.unbind("igtreegrid_columnsmoved", this._columnStateChanged);
			this.grid.headersTable().find("th").unbind("moving");
		}
	});
	$.extend($.ui.igTreeGridColumnMoving, { version: "<build_number>" });
	return $;// REMOVE_FROM_COMBINED_FILES
}));// REMOVE_FROM_COMBINED_FILES
/*jshint -W098 */
