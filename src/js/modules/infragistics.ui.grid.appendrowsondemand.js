/*!@license
 * Infragistics.Web.ClientUI Grid AppendRowsOnDemand <build_number>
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
 *	infragistics.util.js
 */

(function (factory) {
	if (typeof define === "function" && define.amd) {

		// AMD. Register as an anonymous module.
		define( [
			"./infragistics.ui.grid.framework"
		], factory );
	} else {

		// Browser globals
		return factory(jQuery);
	}
}
(function ($) {
	"use strict";
    $.widget("ui.igGridAppendRowsOnDemand", $.ui.igWidget, {
		options: {
			/* type="remote|local" Defines local or remote type of appending rows on demand in igGrid
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name : "AppendRowsOnDemand",
							type: "remote"
						}
					]
				});

				//Get
				var type = $(".selector").igGridAppendRowsOnDemand("option", "type");
			```
			remote type="string" request data from the remote endpoint
			local type="string" loading data on the client-side
			*/
			type: null,
			/* type="number" default number of records per chunk
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name : "AppendRowsOnDemand",
							chunkSize: 25
						}
					]
				});

				//Get
				var chunkSize = $(".selector").igGridAppendRowsOnDemand("option", "chunkSize");
			```*/
			chunkSize: 25,
			/* type="string" the property in the response that will hold the total number of records in the data source
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name : "AppendRowsOnDemand",
							recordCountKey: "totalRecords"
						}
					]
				});

				//Get
				var recordCountKey = $(".selector").igGridAppendRowsOnDemand("option", "recordCountKey");
			```
			*/
			recordCountKey: null,
			/* type="string" denotes the name of the encoded URL parameter that will state what is the currently requested chunk size
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name : "AppendRowsOnDemand",
							chunkSizeUrlKey: "chunkSize"
						}
					]
				});

				//Get
				var chunkSizeUrlKey = $(".selector").igGridAppendRowsOnDemand("option", "chunkSizeUrlKey");
			```
			*/
			chunkSizeUrlKey: null,
			/* type="string" denotes the name of the encoded URL parameter that will state what is the currently requested chunk index
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name : "AppendRowsOnDemand",
							chunkIndexUrlKey: "chunk"
						}
					]
				});

				//Get
				var chunkIndexUrlKey = $(".selector").igGridAppendRowsOnDemand("option", "chunkIndexUrlKey");
			```*/
			chunkIndexUrlKey: null,
			/* type="number" initial chunk index position
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name : "AppendRowsOnDemand",
							defaultChunkIndex: 2
						}
					]
				});

				//Get
				var defaultChunkIndex = $(".selector").igGridAppendRowsOnDemand("option", "defaultChunkIndex");
			```*/
			defaultChunkIndex: 0,
			/* type="number" current chunk index position
			```
				//Get
				var currentChunkIndex = $(".selector").igGridAppendRowsOnDemand("option", "currentChunkIndex");
			```
			*/
			currentChunkIndex: 0,
			/* type="auto|button" denotes the append rows on demand request method
			```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name : "AppendRowsOnDemand",
							loadTrigger: "button"
						}
					]
				});

				//Get
				var loadTrigger = $(".selector").igGridAppendRowsOnDemand("option", "loadTrigger");
			```
			auto type="string" new record will be appended to the grid while the user scrolls the scrollbar
			button type="string" a button will be rendered at the bottom of the grid. The user should press it to load more rows
			*/
			loadTrigger: "auto",
		    /* @Removed@ type="string" This option has been removed as of 2017.2 Volume release.
            Specifies caption text for the "load more data" button. Use option [locale.loadMoreDataButtonText](ui.iggridappendrowsondemand#options:locale.loadMoreDataButtonText).
            */
			loadMoreDataButtonText: undefined,
			locale: {
			    /* type="string"  Specifies caption text for the "load more data" button.
                ```
				//Initialize
				$(".selector").igGrid({
					features: [
						{
							name : "AppendRowsOnDemand",
                            locale: { loadMoreDataButtonText : "Load next chunk"}
						}
					]
				});

				//Get
				var loadMoreDataButtonText = $(".selector").igGridAppendRowsOnDemand("option", "locale").loadMoreDataButtonText;

                //Set
                $(".selector").igGridAppendRowsOnDemand("option", "locale", {loadMoreDataButtonText : "Load next chunk"});
			    ```
                */
			    loadMoreDataButtonText: undefined
			}
		},
		events: {
			/* cancel="true" Event fired before the rows are requested from the remote endpoint.
			Return false in order to cancel requesting of rows.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets a reference to igGridAppendRowsOnDemand.
			eventArgument="ui.owner.grid" argType="object" Gets a reference to igGrid.
			eventArgument="ui.chunkIndex" argType="number" Gets the next chunk index.
			eventArgument="ui.chunkSize" argType="number" Gets the chunk size.
			```
				//Bind after initialization
				$(document).on( "iggridappendrowsondemandrowsrequesting", ".selector", function (evt, ui) {
					//return browser event
					evt.originalEvent;

					//	Get a reference to the igGridAppendRowsOnDemand widget that fired the event
					ui.owner;

					//	Get a reference to the igGrid widget to which the idGridAppendRowsOnDemand is bound
					ui.owner.grid;

					//	Get the next chunk index
					ui.chunkIndex;

					//	Get the next chunk size
					ui.chunkSize;
				});

				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "AppendRowsOnDemand",
						rowsRequesting: function (evt, ui) { ... }
					}]
				});
			```
			*/
			rowsRequesting: "rowsRequesting",
			/* Event fired after the requested rows are returned from the remote endpoint, but before grid data rebinds
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets a reference to igGridAppendRowsOnDemand.
			eventArgument="ui.owner.grid" argType="object" Gets a reference to igGrid.
			eventArgument="ui.chunkIndex" argType="number" Gets the next chunk index.
			eventArgument="ui.chunkSize" argType="number" Gets the chunk size.
			eventArgument="ui.rows" argType="array" Gets the requested rows.
			```
				//Bind after initialization
				$(document).on("iggridappendrowsondemandrowsrequested", ".selector", function (evt, ui) {
					//return browser event
					evt.originalEvent;

					//	Get a reference to the igGridAppendRowsOnDemand widget that fired the event
					ui.owner;

					//	Get a reference to the igGrid widget to which the idGridAppendRowsOnDemand is bound
					ui.owner.grid;

					//	Get the current chunk index
					ui.chunkIndex;

					//	Get the chunk size
					ui.chunkSize;

					//	Get the requested rows
					ui.rows;
				});

				//Initialize
				$(".selector").igGrid({
					features: [{
						name: "AppendRowsOnDemand",
						rowsRequested: function (evt, ui) { ... }
					}]
				});
			```
			*/
			rowsRequested: "rowsRequested"
		},
		_loadingIndicator: null,
		_persistLocalSorting: true,
		_persistLocalFiltering: true,
		_recalcLocalSummaries: true,
		_keepCurrentChunkIndex: true,
		_callDataRendered: true,
		_initialProbeForChunkIndex: true,
		/* every grid feature widget should implement this */
		_injectGrid: function (gridInstance) {
			this.grid = gridInstance;
			this._checkNotSupportedScenarios();
			this.options.currentChunkIndex = this.options.defaultChunkIndex;
			if (this.options.type === null) {
				// infer type
				this.options.type = this.grid._inferOpType();
			}
			/* delegate to the data source all paging options */
			this.grid.dataSource.settings.paging.type = this.options.type || "remote";
			/* delegate to the data source all paging options */
			this._defaultChunkSize = parseInt(this.options.chunkSize, 10) *
				(this.options.defaultChunkIndex + 1);
			this.grid.dataSource.settings.paging.pageSize = this._defaultChunkSize;

			if (this.options.chunkSizeUrlKey !== null && this.options.chunkIndexUrlKey) {
				this.grid.dataSource.settings.paging.pageSizeUrlKey = this.options.chunkSizeUrlKey;
				this.grid.dataSource.settings.paging.pageIndexUrlKey = this.options.chunkIndexUrlKey;
			}
			if (this.options.recordCountKey !== null) {
				this.grid.dataSource.settings.responseTotalRecCountKey = this.options.recordCountKey;
			}
			this.grid.dataSource.settings.paging.enabled = true;
			if (this.options.loadTrigger === "auto") {
				this._verticalScrollHandler = $.proxy(this._probeForNextChunk, this);
			}
			this._appendRecordsHandler = $.proxy(this._appendRecords, this);
			/* M.P.: 21 Oct 2014. Fix for bug: 183285 - Filter condition isn’t respected when type set to local.*/
			this._columnSortingHandler = $.proxy(this._columnSorting, this);
			this._syncCurrentChunkIndexHandler = $.proxy(this._syncCurrentChunkIndex, this);
			/* M.P.: 21 Oct 2014. Fix for bug: 183285 - Filter condition isn’t respected when type set to local.*/
			this.grid.element.bind("iggridsortinginternalcolumnsorting", this._columnSortingHandler);
			/* M.P.: 07 Nov 2014. Fix for bug: 184694 - Changing the filter cause the AppendRowsOnDemand to stop functioning.*/
			this.grid.element.bind("iggriduisoftdirty iggriduidirty", this._syncCurrentChunkIndexHandler);
		},
		_dataRendered: function () {
			var buttonId, container;
			if (!this._callDataRendered) {
				return;
			}
			/* MP: 25 Nov 2014 bug 185524 - Re-apply summaries when it's local and AROD is remote */
			this._keepCurrentChunkIndex = false;
			this.grid.scrollContainer().css("background-color", "white");
			this.grid.dataSource.settings.paging.pageSize = this.options.chunkSize;
			this._originalDataSourceCallback = this.grid.dataSource.settings.callback;
			this._initLoadingIndicator();
			if (this.options.loadTrigger === "auto") {
				this.grid.scrollContainer().unbind("scroll", this._verticalScrollHandler);
				this.grid.scrollContainer().bind("scroll", this._verticalScrollHandler);
				this.grid.scrollContainer().bind("igscrollscrolling", this._verticalScrollHandler);
				if (this._initialProbeForChunkIndex || (this.options.type === "local")) {
					this._probeForNextChunk();
				}
			}
			this._requestPending = false;
			this._triggerEvents = true;
			if (this.options.loadTrigger === "button") {
				if (!this._buttonRow) {
					buttonId = this.grid.id() + "_loadMoreButton";
					container = this.grid.options.height ?
						this.grid.scrollContainer() : this.grid.container();
					this._buttonRow =
						container.append("<div class='ui-iggrid-loadmorebutton'><input type='button' id='" +
						buttonId + "'></input></div>");
					this.grid.container().find("#" + buttonId)
                        .attr({
                            "data-localeid": "loadMoreDataButtonText",
                            "data-localeattr": "value"
                        })
                        .igButton({
					    labelText: this._getLocaleValue("loadMoreDataButtonText"),
						click: $.proxy(this._nextChunk, this),
						width: "100%"
					});
					if (this.grid.scrollContainer().data("igScroll") !== undefined) {
						this._onIgScrollRendered();
					} else {
						this._onIgScrollRenderedHandler = $.proxy(this._onIgScrollRendered, this);
						this.grid.scrollContainer().on("igscrollrendered", this._onIgScrollRenderedHandler);
					}
				}
			}

			if (this._loadingIndicator) {
				this._hideLoading();
			}
		},
		_onIgScrollRendered: function () {
			var loadMoreButton = $(".ui-iggrid-loadmorebutton", this.grid.scrollContainer());
			if (loadMoreButton.length > 0) {
				/* Link the button so in cases when the igScroll uses the transformation it will be position correctly when scrolled */
				this.grid.scrollContainer().igScroll("option", "syncedElemsV", [ loadMoreButton ]);
				this._igScrollUpdateHeightWithButton();
			}
		},
		_igScrollUpdateHeightWithButton: function () {
			var loadMoreButton = $(".ui-iggrid-loadmorebutton", this.grid.scrollContainer()),
				scrollHeight = this.grid.element.outerHeight() + loadMoreButton.outerHeight();

			this.grid.scrollContainer().igScroll("option", "scrollHeight", scrollHeight);
			this.grid.scrollContainer().igScroll("refresh");

			if (!$.ig.util.isSafari && $.ig.util.getScrollWidth() === 0 &&
					this.grid.scrollContainer().data("igScroll")._vBarContainer) {
				this.grid.scrollContainer().data("igScroll")._vBarContainer.css("z-index", 2);
			}
		},
		_checkNotSupportedScenarios: function () {
			/* Throw an exception for unsupported integration scenarios */
			if (this.options.loadTrigger === "auto" && !this.grid.options.height) {
			    throw new Error(this._getLocaleValue("appendRowsOnDemandRequiresHeight"));
			}

			if (this.grid.options.virtualization || this.grid.options.rowVirtualization ||
				this.grid.options.columnVirtualization) {
			    throw new Error(this._getLocaleValue("virtualizationNotSupported"));
			}

			var i, featureName,
			features = this.grid.options.features, featuresLength = features.length;
			if (featuresLength === 1) {
				return;
			}
			for (i = 0; i < featuresLength; i++) {
				featureName = features[ i ].name;
				if (!featureName) {
					continue;
				}
				featureName = featureName.toLowerCase();
				switch (featureName) {
					case "groupby":
					    throw new Error(this._getLocaleValue("groupByNotSupported"));
					case "paging":
					    throw new Error(this._getLocaleValue("pagingNotSupported"));
					case "cellmerging":
					    throw new Error(this._getLocaleValue("cellMergingNotSupported"));
				}
			}
		},
		/* change locale */
		_setOption: function (key, value) {
			/* handle new settings and update options hash */
			this._super(key, value);
			/* options that are supported:
			 start by throwing an error for the options that aren't supported */
			if (key === "defaultChunkIndex") {
				throw new Error(this._getLocaleValue("optionChangeNotSupported").replace("{optionName}", key));
			}
			if (key === "currentChunkIndex" || key === "chunkSize") {
				this._keepCurrentChunkIndex = true;
				this.grid.dataSource.settings.paging.pageSize =
					(this.options.currentChunkIndex + 1) * this.options.chunkSize;
				this.grid.dataSource.dataBind();
			}
		},
		_registerWidget: $.noop,
		_unregisterWidget: $.noop,
		/* //change locale */
		_initLoadingIndicator: function () {
			/* attach loading indicator widget*/
			this._loadingIndicator = this.grid.container().igLoading().data("igLoading").indicator();
		},
		_nextChunk: function () {
			var noCancel = true;

			if (this.options.currentChunkIndex >= (this.grid.dataSource.pageCount() - 1)) {
				return;
			}
			if (this._triggerEvents) {
			noCancel = this._trigger(this.events.rowsRequesting, null,
				{
					owner: this,
					chunkIndex: this.options.currentChunkIndex + 1,
					chunkSize: this.options.chunkSize
				});
			}
			if (noCancel) {
				this._showLoading();
				this.grid.dataSource.settings.paging.pageSize = this.options.chunkSize;
				this.grid.dataSource.settings.paging.pageIndex = this.options.currentChunkIndex;
				this.grid.dataSource.settings.paging.appendPage = true;
				this._originalDataSourceCallback = this.grid.dataSource.settings.callback;
				this.grid.dataSource.settings.callback = this._appendRecordsHandler;
				this._requestPending = true;
				this.grid.dataSource.nextPage();
			}
		},
		_showLoading: function () {
			this._loadingIndicator.show();
		},
		_hideLoading: function () {
			this._loadingIndicator.hide();
		},
		destroy: function () {
			/* destroys the append rows on demand widget
			```
				$(".selector").igGridAppendRowsOnDemand("destroy");
			```
			*/
			var buttonId = this.grid.id() + "_loadMoreButton",
				container = this.grid.options.height ? this.grid.scrollContainer() : this.grid.container(),
				button = container.find("div.ui-iggrid-loadmorebutton");
			this.grid.container().find("#" + buttonId).igButton("destroy");
			if (button) {
				button.remove();
			}
			this.grid.element.unbind("iggridsortinginternalcolumnsorting", this._columnSortingHandler);
			this.grid.element.unbind("iggriduisoftdirty iggriduidirty", this._syncCurrentChunkIndexHandler);
			this.grid.scrollContainer().unbind("scroll", this._verticalScrollHandler);
			this.grid.scrollContainer().unbind("igscrollscrolling", this._verticalScrollHandler);
			if (this._onIgScrollRenderedHandler) {
				this.grid.scrollContainer().unbind("igscrollrendered", this._onIgScrollRenderedHandler);
			}
			this._superApply(arguments);
			return this;
		},
		_appendRecords: function (success, errmsg) {
			var i, currentPage = [  ], noCancelError, sorting = this.grid.element.data("igGridSorting"),
				filtering = this.grid.element.data("igGridFiltering"),
				summaries = this.grid.element.data("igGridSummaries"),
				selection = this.grid.element.data("igGridSelection");

			if (success === true) {
				currentPage = this.grid.dataSource.dataView()
					.slice(this.grid.allRows().length - this.grid.pendingTransactions().length);
			}
			this._requestPending = false;
			this.grid.dataSource.settings.paging.pageIndex = 0;
			this.grid.dataSource.settings.paging.appendPage = false;
			this.grid.dataSource.settings.callback = this._originalDataSourceCallback;
			for (i = 0; i < currentPage.length; i++) {
				if (selection) {
					if (!this.grid.options.primaryKey && selection.options.persist) {
						selection._createUidForData();
					}
				}
				this.grid.renderNewRow(currentPage[ i ]);
			}

			/* re-apply sorting styles */
			if (sorting) {
				this._keepCurrentChunkIndex = true;
				/* MP: 176770 - Re-apply sorting when it's local and AROD is remote */
				if ((this.options.type === "remote") &&
					(this.grid.dataSource.settings.sorting.type === "local")) {
					if (!this._persistLocalSorting) {
						this.grid.dataSource.settings.sorting.expressions = [  ];
					} else {
						if (this.grid.dataSource.settings.sorting.expressions.length > 0) {
							this._callDataRendered = false;
							sorting.sortMultiple();
							this._callDataRendered = true;
						}
					}
				} else {
					sorting._dataRendered();
				}
				this._keepCurrentChunkIndex = false;
			}
			if (filtering) {
				this._keepCurrentChunkIndex = true;
				/* MP: 176770 - Re-apply filtering when it's local and AROD is remote */
				if ((this.options.type === "remote") &&
					(this.grid.dataSource.settings.filtering.type === "local")) {
					if (!this._persistLocalFiltering) {
						this.grid.dataSource.settings.filtering.expressions = [  ];
					}
					this._callDataRendered = false;

					filtering.filter(this.grid.dataSource.settings.filtering.expressions, true);
					this._callDataRendered = true;
				}
				this._keepCurrentChunkIndex = false;
			}

			if (summaries) {
				/* MP: 176770 - Re-apply summaries when it's local and AROD is remote */
				if ((this.options.type === "remote") &&
					(this.grid.dataSource.settings.summaries.type === "local")) {
					if (this._recalcLocalSummaries) {
						summaries.calculateSummaries();
					}
				}
			}

			/* Update igScroll just the scrollbars or the scroll height with the button if loadTrigger is "button"*/
			if (this.grid.scrollContainer().data("igScroll") !== undefined) {
				if (this.options.loadTrigger === "auto") {
					this.grid.scrollContainer().igScroll("refresh");
				} else {
					this._igScrollUpdateHeightWithButton();
				}
			}

			this._hideLoading();
			if (success === false) {
				/* check if there is an event requestError defined */
				noCancelError = this._trigger(this.grid.events.requestError, null,
					{ owner: this, message: errmsg });
				/* if the handler returns false or doesn't return anything, the error will be propagated to teh grid and an Error object will be returned */
				if (noCancelError) {
					throw new Error(errmsg);
				}
			}
			this.options.currentChunkIndex++;
			this._keepCurrentChunkIndex = false;
			if (this._triggerEvents) {
				this._trigger(this.events.rowsRequested, null,
					{
						owner: this,
						chunkIndex: this.options.currentChunkIndex,
						chunkSize: this.options.chunkSize,
						rows: currentPage });
			}
			this._triggerEvents = true;
			if (this._initialProbeForChunkIndex || (this.options.type === "local")) {
				this._probeForNextChunk();
			}
		},
		_probeForNextChunk: function () {
			/* M.P.: Only in auto mode we need to load more data so that it shows the scrollbar */
			if (this.options.loadTrigger !== "auto") {
				return;
			}
			var delta, scrollTop;
			/* Get the scroll position through the igScroll if present since on mobile it uses transformations and scrollTop is 0 always */
			if (this.grid.scrollContainer().data("igScroll") !== undefined) {
				scrollTop = this.grid.scrollContainer().igScroll("option", "scrollTop");
			} else {
				scrollTop = this.grid.scrollContainer().scrollTop();
			}
			delta = Math.ceil(scrollTop + this.grid.scrollContainer().height()) /
				$(this.grid.element).height();

			if ((delta >= 1) && !this._requestPending) {
				this._nextChunk();
			} else {
				this._initialProbeForChunkIndex = false;
			}
		},
		/* M.P.: 21 Oct 2014. Fix for bug: 183285 - Filter condition isn’t respected when type set to local. */
		_columnSorting: function () {
			this.grid.dataSource.settings.paging.pageSize =
				this.options.chunkSize * (this.options.currentChunkIndex + 1);
			this._keepCurrentChunkIndex = true;
		},
		/* M.P.: 19 Jan 2017. Fix for bug: 231273 - AppendRowsOnDemand duplicates rows when the "Load more data" button is clicked  for the second time after hiding column. */
		_hidingFinishing: function () {
			this._keepCurrentChunkIndex = true;
		},
		_gridCommit: function () {
			this._keepCurrentChunkIndex = true;
			this.grid.dataSource._dataView = this.grid.dataSource.data().slice(0,
				(this.options.currentChunkIndex + 1) * this.options.chunkSize);
		},
		_internalRowDeleted: function () {
			var record = this.grid.dataSource.data()[ this.grid.dataSource.dataView().length ];
			if (this.options.type === "remote") {
				return;
			}

			if (record) {
				this._pushRecordIntoView(record);
			}
			this.options.currentChunkIndex = Math.min(this.options.currentChunkIndex,
				Math.max(
					Math.ceil(this.grid.dataSource.data().length / this.options.chunkSize) - 1,
					0));
		},
		_internalRowAdded: function (row) {
			/*
			Removes the new row from the DOM and from the data view, because the row is already at the end of the data and will be visualized when the user reaches the end
			*/
			var updating = this.grid.element.data("igGridUpdating");
			if (this.grid.options.autoCommit === true) {
				if ((this.grid.dataSource.dataView().length > this.options.chunkSize) &&
					(this.grid.dataSource.dataView().length % this.options.chunkSize) !== 0) {
					this.grid.dataSource.dataView().pop();
					row = updating._combineRowElements(row.row);
					row.remove();
				}
			}
		},
		_syncCurrentChunkIndex: function () {
			if ((this.options.type === "remote") &&
				(this.grid.dataSource.settings.filtering.type === "local")) {
				return;
			}
			if (!this._keepCurrentChunkIndex) {
				if (this.grid.dataSource.settings.paging.pageIndex !== this.options.currentChunkIndex) {
					this.options.currentChunkIndex = this.grid.dataSource.settings.paging.pageIndex;
				}
				this._keepCurrentChunkIndex = true;
			}
		},
		_pushRecordIntoView: function (record) {
			this.grid.renderNewRow(record);
			this.grid.dataSource.dataView().push(record);
		},
		nextChunk: function () {
			/*Loads the next chunk of data.
			```
				$(".selector").igGridAppendRowsOnDemand("nextChunk");
			```
			*/
			this._triggerEvents = false;
			this._nextChunk();
		}
	});
	$.extend($.ui.igGridAppendRowsOnDemand, { version: "<build_number>" });
	return $;// REMOVE_FROM_COMBINED_FILES
}));// REMOVE_FROM_COMBINED_FILES
