/*!@license
 * Infragistics.Web.ClientUI Grid Multi Headers <build_number>
 *
 * Copyright (c) 2011-<year> Infragistics Inc.
 *
 * http://www.infragistics.com/
 *
 * Depends on:
 *	jquery-1.9.1.js
 *	jquery.ui.core.js
 *	jquery.ui.widget.js
 *	infragistics.ui.grid.framework.js
 *	infragistics.ui.shared.js
 *	infragistics.dataSource.js
 *	infragistics.util.js
 */

(function (factory) {
    if (typeof define === "function" && define.amd) {

        // AMD. Register as an anonymous module.
        define( [
            "jquery",
            "jquery-ui",
            "./infragistics.util",
            "./infragistics.ui.grid.framework"
        ], factory );
    } else {

        // Browser globals
        factory(jQuery);
    }
}
(function ($) {
    $.widget("ui.igGridMultiColumnHeaders", {
        /* parentWidgetName="igGrid"*/
        /*
        igGridMultiColumnHeaders widget
        The widget is pluggable to the element where the grid is instantiated and the actual igGrid object doesn"t know about it.
        */
        css: {
            /*jscs:disable*/
            /* classes applied to the multi-column header cell(group header cell which has children in the multi-column headers) */
            multiHeaderCell: "ui-iggrid-multiheader-cell",
            /* classes applied to expanded header button */
            expandedHeaderIndicator: "ui-iggrid-multiheader-expanded",
            /* classes applied to collapsed header button */
            collapsedHeaderIndicator: "ui-iggrid-multiheader-collapsed",
            /* classes applied to the container of the collapsible header button */
            collapsibleIndicatorContainer: "ui-iggrid-indicatorcontainer ui-iggrid-collapsibleindicatorcontainer"
            /*jscs:enable*/
        },
        options: {
            /* type="bool" Enables/disables feature inheritance for the child layouts. NOTE: It only applies for igHierarchicalGrid. */
            inherit: false
        },
        events: {
            /* cancel="true" Event fired before a group collapsing operation is executed.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets the reference to the GridMultiColumnHeaders widget.
			eventArgument="ui.owner.grid" argType="object" Gets the reference to the grid widget.
			eventArgument="ui.column" argType="object" Gets the column object for the current group that is collapsing.
			eventArgument="ui.element" argType="$" get a reference to the jQuery object for the column being collapsing (th).
			```
				//Bind after initialization
				$(document).delegate(".selector", "%%WidgetNameLowered%%groupcollapsing", function (evt, ui) {
					// return the triggered event
					evt;

					// a reference to the %%WidgetName%% widget
					ui.owner;

					// the column object for the current group that is collapsing
					ui.column;

					// a reference to the jQuery object for the column being collapsing (th)
					ui.element
				});

				//Initialize
				$(".selector").%%ParentWidgetName%%({
					features : [
						{
							name : "MultiColumnHeaders",
							groupCollapsing: function (evt, ui) { ... }
						}
					]
				});
			```
			*/
            groupCollapsing: "groupCollapsing",
            /* Event fired after the group collapsing has been executed and results are rendered.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets the reference to the GridMultiColumnHeaders widget.
			eventArgument="ui.owner.grid" argType="object" Gets the reference to the grid widget.
			eventArgument="ui.column" argType="object" Gets the column object for the current group that is collapsed.
			eventArgument="ui.element" argType="$" get a reference to the jQuery object for the column being collapsed (th).
			```
				//Bind after initialization
				$(document).delegate(".selector", "%%WidgetNameLowered%%groupcollapsed", function (evt, ui) {
					// return the triggered event
					evt;

					// a reference to the %%WidgetName%% widget
					ui.owner;

					// the column object for the current group that is collapsed
					ui.column;

					// a reference to the jQuery object for the column being collapsed (th)
					ui.element
				});

				//Initialize
				$(".selector").%%ParentWidgetName%%({
					features : [
						{
							name : "MultiColumnHeaders",
							groupCollapsed: function (evt, ui) { ... }
						}
					]
				});
			```
            */
            groupCollapsed: "groupCollapsed",
            /* cancel="true" Event fired before a group expanding operation is executed.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets the reference to the GridMultiColumnHeaders widget.
			eventArgument="ui.owner.grid" argType="object" Gets the reference to the grid widget.
			eventArgument="ui.column" argType="object" Gets the column object for the current group that is expanding.
			eventArgument="ui.element" argType="$" Gets a reference to the jQuery object for the column being expanded (th).
			```
				//Bind after initialization
				$(document).delegate(".selector", "%%WidgetNameLowered%%groupexpanded", function (evt, ui) {
					// return the triggered event
					evt;

					// a reference to the %%WidgetName%% widget
					ui.owner;

					// the column object for the current group that is expanding
					ui.column;

					// a reference to the jQuery object for the column being expanded (th)
					ui.element
				});

				//Initialize
				$(".selector").%%ParentWidgetName%%({
					features : [
						{
							name : "MultiColumnHeaders",
							groupExpanded: function (evt, ui) { ... }
						}
					]
				});
			```
			*/
            groupExpanding: "groupExpanding",
            /* Event fired after the group expanding has been executed and results are rendered.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets the reference to the GridMultiColumnHeaders widget.
			eventArgument="ui.owner.grid" argType="object" Gets the reference to the grid widget.
			eventArgument="ui.owner.column" argType="object" Gets the column object for the current group that is expanded.
			eventArgument="ui.element" argType="$" Gets a reference to the jQuery object for the column being expanded (th).
			```
				//Bind after initialization
				$(document).delegate(".selector", "%%WidgetNameLowered%%groupexpanded", function (evt, ui) {
					// return the triggered event
					evt;

					// a reference to the %%WidgetName%% widget
					ui.owner;

					// the column object for the current group that is expanded
					ui.column;

					// a reference to the jQuery object for the column being expanded (th)
					ui.element
				});

				//Initialize
				$(".selector").%%ParentWidgetName%%({
					features : [
						{
							name : "MultiColumnHeaders",
							groupExpanded: function (evt, ui) { ... }
						}
					]
				});
			```
            */
            groupExpanded: "groupExpanded"
        },
        _createWidget: function () {
            $.Widget.prototype._createWidget.apply(this, arguments);
        },
        _renderingMultiColumnHeader: function () {
            /* internal event multi column headers */
            this._renderHeaderColumns(this.grid._headerParent);
            this.grid._trigger(this.grid.events.headerRendered, null,
                { owner: this.grid, table: this.grid.headersTable() });
            this.grid._headerRenderCancel = false;
        },
        _analyzeRowspanRows: function (oldCols, level) {
            /* analyze rowspans for each cell */
            /* if header is at level 0 set its rowspan if it is rendered on row which is not on level 0 */
            /* if rowspan is set for some of the column cells through column options generates custom spans and sets the correct level at which columns should be rendered */
            var i, col, groups = [], ml = this.grid._maxLevel - level, rowspan;

            for (i = 0; i < oldCols.length; i++) {
                rowspan = 1;
                col = oldCols[ i ];
                col.rowspan = col.rowspan || col.rowSpan;
                /* M.H. 4 July 2012 Fix for bug #116205 */
                if ($.type(col.rowspan) === "string") {
                    col.rowspan = parseInt(col.rowspan, 10);
                }
                if (col.rowspan > 0) {
                    rowspan = col.rowspan;
                }
                if (col.group !== undefined && col.group !== null) {
                    groups.push({ group: col.group, level: level + rowspan });
                } else {
                    if (col.level === 0) {
                        /* M.H. 4 July 2012 Fix for bug #116205 */
                        if (col.rowspan === null || col.rowspan === undefined ||
                            isNaN(col.rowspan)) {
                            if (ml + 1 - col.level > 0) {
                                col.rowspan = ml + 1 - col.level;
                            }
                        }
                    }
                }
                if (this._rows[ ml ] === undefined || this._rows[ ml ] === null) {
                    this._rows[ ml ] = [];
                }
                this._rows[ ml ].push(col);
            }
            for (i = 0; i < groups.length; i++) {
                this._analyzeRowspanRows(groups[ i ].group, groups[ i ].level);
            }
        },
        _renderRow: function (headerContainer, row, level) {
            /* render each row */
            var col, i, $headerCell,
            $tr = $("<tr data-mch-level=\"" + level + "\" role=\"row\"></tr>")
                .appendTo(headerContainer);
            for (i = 0; i < row.length; i++) {
                col = row[ i ];
                /* K.D. July 10, 2015 Removing the unnecessary parameters and just passing in the column object. */
                $headerCell = this._createHeaderColumnMarkup(col);
                $headerCell.appendTo($tr);
            }
        },
        _renderHeaderColumns: function ($container) {
            /* function is called when the internal event _renderingMultiColumnHeader is called */
            /* analyze multicolumn headers - set for each row the necessary header cells and renders header columns */
            var $th, i, j, k, oldCols, parents, key, headersTable, parentCol, mchElement, $col,
                cols = this.grid.options.columns, mchChildren, isToHide,
                colsLength = cols.length,
                initHiddenCols = this.grid._initialHiddenColumns,
                gridId = this.grid.id(), $thead;

            this._arrayTargetRowspan = [];
            this._totalColumnsLength = $container.find("colgroup col").length;
            /* M.H. 23 Aug 2012 Fix for bug #118364 - if container has thead then empty and use it to show MCH - e.g.: when binding to table */
            $thead = $container.find("thead");
            if ($thead.length > 0) {
                $container = $thead.empty().attr("role", "rowgroup");
            } else {
                $container = $("<thead role=\"rowgroup\"></thead>").appendTo($container);
            }
            this._tr = {};
            oldCols = this.grid._oldCols;
            this._rows = {};
            /* analyze rowspans for reach row and sets for each row which are column columns */
            this._analyzeRowspanRows(oldCols, 0);
            /* when analyzed redner multicolumn headers */
            for (i = this.grid._maxLevel; i >= 0; i--) {
                if (this._rows[ i ] !== null && this._rows[ i ] !== undefined) {
                    this._renderRow($container, this._rows[ i ], i);
                }
            }
            /* set data-index and populates headercells - internal array which persists order of column header cells at level 0 */
            for (i = 0; i < colsLength; i++) {
                $th = this.grid.container()
                    .find("#" + gridId + "_" + cols[ i ].key)
                    .data("columnIndex", i);
                $th.data("data-mch-order", i);
                this.grid._headerCells.push($th);
            }
            /* M.H. 20 July 2012 Fix for bug #117468 */
            if (initHiddenCols) {
                /* M.H. 27 Mar 2013 Fix for bug #117468: When the grid is bound to remote data and at least one column from (the first defined) column group is hidden by default, that column"s header cell is still visible while the grid is waiting for the data */
                headersTable = this.grid.headersTable().find("thead");
                for (i = 0; i < initHiddenCols.length; i++) {
                    /* M.H. 27 Mar 2013 Fix for bug #117468: When the grid is bound to remote data and at least one column from (the first defined) column group is hidden by default, that column"s header cell is still visible while the grid is waiting for the data */
                    key = initHiddenCols[ i ].key;
                    this.grid.container().find("#" + gridId + "_" + key).css("display", "none");
					/* M.K. Fix for bug 240921 - When there is an initially hidden column the widths are incorrect since the th element is hidden (displya:none),
					while the col in the colgroup remains and its width gets applied to the next visible th element. Therefore the col for the hidden th should be removed. */
					$col = this.grid.headersTable().find(">colgroup>col")
						.eq(this.grid.getVisibleIndexByKey(key, true));
					$col.remove();
                    parents = this.grid._getParentsMultiHeader(key);
                    /* M.H. 3 Apr 2013 Fix for bug #138703: Initially hidden column hides all group of multi column headers */
                    for (j = 0; j < parents.length; j++) {
                        parentCol = parents[ j ];
                        if (parentCol.level > 0) {
                            mchElement = this.grid._getMultiHeaderColumnById(parentCol.identifier);
                            if (mchElement && mchElement.children) {
                                mchChildren = mchElement.children;
                                isToHide = true;
                                if (mchElement.hidden !== true) {
                                    for (k = 0; k < mchChildren.length; k++) {
                                        if (mchChildren[ k ].level === 0) {
                                            $th = this.grid.container()
                                                .find("#" + gridId + "_" + mchChildren[ k ].key);
                                        } else {
                                            /*jscs:disable*/
                                            $th = headersTable
                                                .find("th[data-mch-id=" + mchChildren[ k ].identifier + "]");
                                            /*jscs:enable*/
                                        }
                                        if (!$th.is(":visible")) {
                                            isToHide = false;
                                            break;
                                        }
                                    }
                                }
                                if (isToHide) {
                                    headersTable
                                        .find("th[data-mch-id=" + parentCol.identifier + "]")
                                        .css("display", "none");
                                }
                            }
                        }
                    }
                }
            }
        },
        /* K.D. July 10, 2015 Removing the unnecessary parameters and just passing in the column object. */
        _createHeaderColumnMarkup: function (col) {
            /* render each header column and fire headerCellRendered event */
            var grid = this.grid, id,
                isMultiColumnHeader = true,
                headerClass = grid.css.headerClass,
                customClass = col.headerCssClass || "",
                $th = $("<th></th>"),
                $headerCell,
                childIds = "",
                i,
                length;

            if (col.group) {
                length = col.group.length;
                for (i = 0; i < length; i++) {
                    childIds += this.grid.element[ 0 ].id +
                                "_" + col.group[ i ].key +
                                ((i === length - 1) ? "" : " ");
                }
            } else if (col.headerText === undefined) {
				col.headerText = col.key;
			}

            this._renderCollapsibleHeaderIndicator($th, col);
            /* K.D. July 10, 2015 Adding ARIA attributes */
            $headerCell = $th.append("<span class=\"" + grid.css.headerTextClass + "\">" +
                            col.headerText + "</span>")
                .attr({
                    "role": "columnheader",
                    "aria-label": col.headerText,
                    "tabIndex": grid.options.tabIndex
                }).addClass(headerClass).addClass(customClass);
            if (col.colspan > 1) {
                $th.attr("colspan", col.colspan);
            }
            if (col.rowspan > 1) {
                $headerCell.attr("rowspan", col.rowspan);
            }

            if (col.key) {
                $headerCell.attr("id", this.grid.element[ 0 ].id + "_" + col.key);
            }
            if (col.level === 0) {
                id = col.key;
                isMultiColumnHeader = false;
                $headerCell.attr("data-isheadercell", true);
            } else {
                id = col.identifier;
                $headerCell.addClass(this.css.multiHeaderCell);
                $headerCell.attr("data-mch-id", col.identifier);
                if (childIds) {
                    $headerCell.attr("aria-owns", childIds);
                }
            }

            grid._trigger(grid.events.headerCellRendered, null,
                {
                    owner: grid,
                    th: $headerCell,
                    columnKey: id,
                    isMultiColumnHeader: isMultiColumnHeader
                });

            return $headerCell;
        },
        _renderCollapsibleHeaderIndicator: function ($th, col) {
            var $container, $anchor, $button, self = this,
                shouldExpand = false;

            if (col && col.groupOptions && col.groupOptions.allowGroupCollapsing === true) {
                shouldExpand = col.groupOptions.expanded === true;
                $container = $("<div></div>").addClass(self.css.collapsibleIndicatorContainer);
                $anchor = $("<a></a>")
                    .attr("href", "#")
                    .attr("title", shouldExpand ?
                        $.ig.igGridMultiColumnHeaders.locale.expandedColumnIconTooltip :
                        $.ig.igGridMultiColumnHeaders.locale.collapsedColumnIconTooltip)
                    .attr("tabindex", 0)
                    .on({
                        keydown: function (event) {
                            if (event.keyCode === $.ui.keyCode.ENTER ||
                                event.keyCode === $.ui.keyCode.SPACE) {
                                self._headerIndicatorClick(event);
                            }
                        }
                    })
                    .appendTo($container);
                $button = $("<span></span>")
                    .addClass(shouldExpand ?
                            this.css.expandedHeaderIndicator : this.css.collapsedHeaderIndicator)
                    .on({
                        click: this._headerIndicatorClickHandler
                    })
                    .appendTo($anchor);

                $container.appendTo($th);
            }
        },
        expandGroup: function (groupKey, callback) {
            /* Expands a collapsed group. If the group is expanded, the method does nothing.
            Note: This method is asynchronous which means that it returns immediately and any subsequent code will execute in parallel. This may lead to runtime errors. To avoid them put the subsequent code in the callback parameter provided by the method.
			```
				$(".selector").%%WidgetName%%("expandGroup", "groupKey");
			```
			paramType="string" Group key.
            paramType="function" optional="true" Specifies a custom function to be called when the group is expanded.
            */
            this._setExpanded(groupKey, true, null, false, callback);
        },
        collapseGroup: function(groupKey, callback) {
            /* Collapses an expanded group. If the group is collapsed, the method does nothing.
            Note: This method is asynchronous which means that it returns immediately and any subsequent code will execute in parallel. This may lead to runtime errors. To avoid them put the subsequent code in the callback parameter provided by the method.
			```
				$(".selector").%%WidgetName%%("collapseGroup", "groupKey");
			```
            paramType="string" Group key.
            paramType="function" optional="true" Specifies a custom function to be called when the group is collapsed.
            */
            this._setExpanded(groupKey, false, null, false, callback);
        },
        toggleGroup: function(groupKey, callback) {
            /* Toggles a collapsible group.
            Note: This method is asynchronous which means that it returns immediately and any subsequent code will execute in parallel. This may lead to runtime errors. To avoid them put the subsequent code in the callback parameter provided by the method.
			```
				$(".selector").%%WidgetName%%("toggleGroup", "groupKey");
			```
            paramType="string" Group key.
            paramType="function" optional="true" Specifies a custom function to be called when the group is toggled.
            */
            this._setExpanded(groupKey, null, null, false, callback);
        },
        _setExpanded: function (groupKey, expanded, event, throwEvents, callback) {
            var self = this, i,
                column, isExpanded, th,
                headerRows = self.grid.headersTable().find("thead > tr"),
                groupColumnsLength, noCancel;

            column = self.grid._getMultiHeaderColumnById(groupKey);

            if (!column || !column.groupOptions ||
                column.groupOptions.allowGroupCollapsing === false || !column.group) {
                return;
            }

            isExpanded = column.groupOptions.expanded === true;
            if (isExpanded === expanded) {
                return;
            }

            // In case toggle method is called.
            if (expanded !== true && expanded !== false) {
                expanded = !isExpanded;
            }

            th = headerRows.find("th[data-mch-id=" + groupKey + "]");
            if (throwEvents === true) {
                noCancel = self._trigger(expanded ?
                    self.events.groupExpanding : self.events.groupCollapsing,
                    event, {
                        owner: self,
                        column: column,
                        element: th
                    });

                if (noCancel === false) {
                    return;
                }
            }

            groupColumnsLength = column.group.length;
            self.grid._loadingIndicator.show();
            setTimeout(function () {
                column.groupOptions.expanded = !column.groupOptions.expanded;
                for (i = 0; i < groupColumnsLength; i++) {
                    self._refreshMultiColumnHierarchyVisibility(column.group[ i ], column);
                }

                if (column.groupOptions.expanded) {
                    th.find("." + self.css.collapsedHeaderIndicator)
                        .removeClass(self.css.collapsedHeaderIndicator)
                        .addClass(self.css.expandedHeaderIndicator);
                    th.find("a").attr("title",
                        $.ig.igGridMultiColumnHeaders.locale.expandedColumnIconTooltip);
                } else {
                    th.find("." + self.css.expandedHeaderIndicator)
                        .removeClass(self.css.expandedHeaderIndicator)
                        .addClass(self.css.collapsedHeaderIndicator);
                    th.find("a").attr("title",
                        $.ig.igGridMultiColumnHeaders.locale.collapsedColumnIconTooltip);
                }

                if (throwEvents === true) {
                    self._trigger(column.groupOptions.expanded ?
                        self.events.groupExpanded : self.events.groupCollapsed,
                        event, {
                            owner: self,
                            column: column,
                            element: th
                        });
                }

                self.grid._loadingIndicator.hide();
                if (callback) {
                    $.ig.util.invokeCallback(callback);
                }
            }, 0);
        },
        _headerIndicatorClick: function (event) {
            /* Executed when multiheader indicator clicked.
               Expands/collapses a multiheader column. */
            var target = $(event.target),
                columnId = target.closest("th").attr("data-mch-id");
            this._setExpanded(columnId, null, event, true);
            event.preventDefault();
            event.stopPropagation();
        },
        _refreshMultiColumnHierarchyVisibility: function (col, parentCol) {
            /* Sets hidden property on each column in the hierarchy
                based on whether the parent column is expanded or collapsed. */
            var i, parentAlowsGroupCollapsing = false,
                parentColExpanded = false, shouldHide = false;

            if (parentCol) {
                parentAlowsGroupCollapsing = parentCol.groupOptions &&
                    parentCol.groupOptions.allowGroupCollapsing === true;
                if (parentCol.groupOptions &&
                    parentCol.groupOptions.expanded === false) {
                    parentColExpanded = false;
                } else {
                    parentColExpanded = true;
                }
            }

            shouldHide = col.groupOptions &&
                ((parentColExpanded === true &&
                    (col.groupOptions.hidden === "always" ||
                        col.groupOptions.hidden === "parentexpanded")) ||
                (parentColExpanded === false &&
                    (col.groupOptions.hidden === "always" ||
                        col.groupOptions.hidden === "parentcollapsed")));

            if (parentCol && parentAlowsGroupCollapsing && shouldHide) {
                if (col.group) {
                    for (i = 0; i < col.children.length; i++) {
                        this.grid._setHidden(col.children[ i ].key, true);
                    }
                } else {
                    this.grid._setHidden(col.key, true);
                }
            } else {
                if (col.group) {
                    for (i = 0; i < col.group.length; i++) {
                        this._refreshMultiColumnHierarchyVisibility(col.group[ i ], col);
                    }
                } else {
                    if (parentAlowsGroupCollapsing) {
                        this.grid._setHidden(col.key, false);
                    }
                }
            }
        },
        _validateGroup: function (col) {
            /* This method is executed when the feature is intializing and ensures
             * there is at least 1 column shown when group is either collapsed or expanded.
             * Otherwise the group itself would have to hide.
              */
            var i, colsCountWhenExpanded, colsCountWhenCollapsed;

            if (!col.group) {
                return;
            }

            if (col.groupOptions && col.groupOptions.allowGroupCollapsing === true) {
                colsCountWhenExpanded = colsCountWhenCollapsed = 0;
                for (i = 0; i < col.group.length; i++) {
                    if (!col.group[ i ].groupOptions ||
                        (col.group[ i ].groupOptions.hidden !== "always" &&
                        col.group[ i ].groupOptions.hidden !== "parentexpanded")) {
                        colsCountWhenExpanded++;
                    }

                    if (!col.group[ i ].groupOptions ||
                        (col.group[ i ].groupOptions.hidden !== "always" &&
                        col.group[ i ].groupOptions.hidden !== "parentcollapsed")) {
                        colsCountWhenCollapsed++;
                    }
                }

                if (colsCountWhenCollapsed === 0 || colsCountWhenExpanded === 0) {
                    throw new Error($.ig.igGridMultiColumnHeaders
                        .locale.atLeastOneColumnShouldBeShownWhenCollapseOrExpand);
                }
            }

            for (i = 0; i < col.group.length; i++) {
                this._validateGroup(col.group[ i ], col);
            }
        },
        _gridRendered: function () {
            var i;
            if (!this.grid._oldCols) {
                return;
            }

            for (i = 0; i < this.grid._oldCols.length; i++) {
                this._validateGroup(this.grid._oldCols[ i ]);
            }

            for (i = 0; i < this.grid._oldCols.length; i++) {
                this._refreshMultiColumnHierarchyVisibility(this.grid._oldCols[ i ], null);
            }
        },
        getMultiColumnHeaders: function () {
            /* returns multicolumn headers array. if there aren"t multicolumn headers returns undefined
			```
				var columns = $(".selector").%%WidgetName%%("getMultiColumnHeaders");
			```
				returnType="array" array of columns
			*/
            return this.grid._oldCols;
        },
        _createHandlers: function () {
            this._headerIndicatorClickHandler = $.proxy(this._headerIndicatorClick, this);
            this._gridRenderedHandler = $.proxy(this._gridRendered, this);
        },
        _detachEvents: function () {
            if (this._gridRenderedHandler !== null &&
            this._gridRenderedHandler !== undefined) {
                this.grid.element.unbind("iggridrendered", this._gridRenderedHandler);
            }
        },
        _injectGrid: function (gridInstance) {
            this.grid = gridInstance;
            this._createHandlers();
            this._detachEvents();
            this.grid.element.bind("iggridrendered", this._gridRenderedHandler);

            /*M.K. 1/13/2014 187174: Errors should be thrown when the grid is initialized with unsupported configurations */
            /*Multi-column headers feature is not supported with columnVirtualization */
            if ((this.grid.options.virtualizationMode !== "continuous") &&
                ((this.grid.options.virtualization === true && this.grid.options.width) ||
                    this.grid.options.columnVirtualization === true)) {
                throw new Error(
                    $.ig.igGridMultiColumnHeaders.locale
                        .multiColumnHeadersNotSupportedWithColumnVirtualization);
            }
        },
        destroy: function () {
            /* destroys the multicolumn widget
			```
				$(".selector").%%WidgetName%%("destroy");
			```
			*/
            var collapsibleHeaderIcons = this.grid.headersTable()
                .find("div." + this.css.collapsibleIndicatorContainer.split(" ").join("."));

            this._detachEvents();
            if (collapsibleHeaderIcons.length > 0) {
                collapsibleHeaderIcons
                    .find("> a").off("keydown")
                    .find("> span").off("click");
                collapsibleHeaderIcons.remove();
            }

            $.Widget.prototype.destroy.call(this);
            return this;
        }
    });

    $.extend($.ui.igGridMultiColumnHeaders, { version: "<build_number>" });
    return $.ui.igGridMultiColumnHeaders;// REMOVE_FROM_COMBINED_FILES
}));// REMOVE_FROM_COMBINED_FILES
