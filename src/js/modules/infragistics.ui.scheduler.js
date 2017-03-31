/*!@license
* Infragistics.Web.ClientUI Scheduler <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
* Depends on:
* jquery-1.9.1.js
* jquery.ui.core.js
* jquery.ui.widget.js
* infragistics.templating.js
* infragistics.util.js
* infragistics.util.jquery.js
* infragistics.dataSource.js
*
* Example to use:
*   <script type="text/javascript">
*   $(function () {
*       $("#scheduler").igScheduler();
*   });
*   </script>
*   <input id="scheduler" />
*/

(function (factory) {
	if (typeof define === "function" && define.amd) {

		// AMD. Register as an anonymous module.
		define([
			"jquery",
			"jquery-ui",
			"./infragistics.util",
			"./infragistics.util.jquery",
			"./infragistics.datasource",
			"./infragistics.ui.scroll",
			"./infragistics.scheduler.core",
			"./infragistics.ui.scheduler.core"
		], factory);
	} else {

		// Browser globals
		factory(jQuery);
	}
}
(function ($) {
	/*
		igScheduler is a control that is not scheduling right now.
	*/
	$.widget("ui.igScheduler", {
		options: {
			views: ["month", "agenda"]
		},
		css: {
			/* Class applied to the main/top element. Default value is 'ui-igedit-input' */
			scheduler: "ui-igscheduler",
			/* Class applied to the top element when editor is rendered in container. Default value is 'ui-igedit ui-igedit-container ui-widget ui-corner-all ui-state-default' */
			container: "ui-widget ui-corner-all ui-state-default",

			header: "ui-igscheduler-header",

			body: "ui-igscheduler-body",

			navigator: "ui-igscheduler-navigator",

			middleButton: "ui-igscheduler-navigator-middle-button",

			disabledMiddleButton: "ui-igscheduler-navigator-disabled-middle-button",
	   
			backButton: "ui-igscheduler-navigator-back-button",

			forwardButton: "ui-igscheduler-navigator-forward-button",

			middleButtonSpan: "middle-button-text",
			/*Class applied to the tabs container*/
			tabsContainer: "ui-igscheduler-tabs-container",
			/*Class applied to the view tabs*/
			tabs: "ui-igscheduler-tabs"
		},
		events: {
			/* igWidget events go here */
			rendering: "rendering",
			rendered: "rendered",
			viewChanging: "viewChanging",
			viewChanged: "viewChanged",
			daySelecting: "daySelecting",
			daySelected: "daySelected",
			appointmentOpening: "appointmentOpening",
			appointmentOpened: "appointmentOpened",
			appointmentClosing: "appointmentClosing",
			appointmentClosed: "appointmentClosed"
		},
		_createWidget: function (options) {
			this._options = {
				$appointmentDialog: undefined
			}

			$.Widget.prototype._createWidget.apply(this, arguments);
		},
		_create: function () {
			this._render();
		},
		_render: function () {
			this._triggerRendering(event);
			this.element.addClass(this.css.scheduler).addClass(this.css.container);
			this._renderHeader();
			this._renderBody();
			this._attachSchedulerEventHandlers();
			this._attachAppointmentEvents();
			this._triggerRendered(event);
		},
		_renderHeader: function () {
			this._header = $("<div></div>").addClass(this.css.header).appendTo(this.element);
			this._renderNavigator();
			this._renderTabs();
		},
		_renderNavigator: function () {
			var self = this;

			this._navigator = $("<div></div>").addClass(this.css.navigator).appendTo(this._header);

			this._backButton = $("<div><span><img></span></div>").addClass(this.css.backButton).attr("title", "Previous").appendTo(this._navigator).on("click", function () {
				var date = self._calendar.datepicker("getDate");
				var month = date.getMonth();
				//go back a month
				//go back the predifined Agenda period
				//check what is the tab/view and based on this pass the formated date as param 

				if (self._scheduler.igSchedulerCore("option", "viewMode") === "monthView") {
					//set the datepicker date to a previous month
					this._calendar.datepicker("setDate", date.setMonth(date.getMonth() - 1));
					//update the month in the igSchedule
				}
					//agendaView
				else {
					//var range = self._scheduler.igSchedulerCore("option", "agendaViewDateRange");
					date = $.datepicker._curInst.selectedDate;
					self._scheduler.igSchedulerCore("option", "agendaViewDateRange", range);
				}
				var firstDate = self._scheduler.igSchedulerCore("option", "agendaViewDateRange").minimumDate;
				//set the text when in 
				this._calendar.datepicker("setDate", firstDate);
				self._updateMiddleButtonText(firstDate);
			});

			this._middleButton = $("<div></div>").addClass(this.css.middleButton).attr("title", "Date Range").appendTo(this._navigator).on("click", function () {
				// Uncommnet this when setting viewMode is fixed
				//var view = self._scheduler.igSchedulerCore("option", "viewMode");
				//if (view == "monthView") {
				//	return;
				//}
				//else {
					self._calendar.datepicker("show");
				//}
			});

			this._createCalendar();
			this.middleButtonTextContainer = $("<span></span>").addClass(this.css.middleButtonSpan).appendTo(this._middleButton);

			//self._updateMiddleButtonText(date);

			this._forwardButton = $("<div><span><img></span></div>").addClass(this.css.forwardButton).attr("title", "Next").appendTo(this._navigator).on("click", function () {
				self._updateMiddleButtonText("Dec 2018");
			});
		},
		_createCalendar: function () {
			var pickerOptions = { dateFormat: "MM yy" };
			var self = this;
			pickerOptions = $.extend(true, pickerOptions, {
				onSelect: function (dateText, inst) {
					var date = $(this).datepicker("getDate");
					// Change navigator text
					self._updateMiddleButtonText(date);
				}
			});
			this._calendar = $("<input />").appendTo(this._middleButton).datepicker(pickerOptions);
			//for some reason the method setDate can not be called now, so call it in the back/forward button navigation
			this._calendar.datepicker("setDate", new Date());
		},
		_updateMiddleButtonText: function (date) {
			//expect dateFormat is being set based on the tab/viewMode
			formatedDate = $.datepicker._formatDate(this._calendar.data("datepicker"), date.getDate(), date.getMonth(), date.getFullYear());
			$(".middle-button-text").text(formatedDate);

		},
		_renderTabs: function () {
			var self = this;
			this._tabs = $("<div></div>").addClass(this.css.tabsContainer).appendTo(this._header);
			$.each(this.options.views, function (index, value) {
				self._renderTab(value);
			});
		},
		_renderTab: function (value) {
			var self = this;
			this["_" + value + "View"] = $("<div><span>"+ value[0].toUpperCase() + value.slice(1) +"</span></div>").addClass(self.css.tabs).appendTo(this._tabs).on({
				"click.tab": function (event) {
					self._tabSwitcher(value, event);
				}
			});
		},
		_tabSwitcher: function (mode, event) {
			noCancel = this._triggerViewChanging(event);

			if (noCancel) {
				switch (mode) {
					case "month":
						this._viewMode("month");
						break;

					case "agenda":
						this._viewMode("agenda");
						break;
				}
				this._triggerViewChanged(event);
			}
		},
		_viewMode: function (mode) {
			var firstDate = this._scheduler.igSchedulerCore("option", "agendaViewDateRange").minimumDate;
			switch (mode) {
				case "month":
					this._setOption("option", "viewMode", "monthView");
					this._calendar.datepicker("option", "dateFormat", "MM yy");
					this._calendar.datepicker("hide");
					this._middleButton.removeClass(this.css.middleButton);
					this._middleButton.addClass(this.css.disabledMiddleButton);
					break;

				case "agenda":
					this._setOption("option", "viewMode", "agendaView");
					this._calendar.datepicker("option", "dateFormat", "dd MM yy");
					this._middleButton.removeClass(this.css.disabledMiddleButton);
					this._middleButton.addClass(this.css.middleButton);
					break;
			}
			this._updateMiddleButtonText(firstDate);
		},
		_triggerRendering: function () {
			var args = {
				owner: this,
				element: event.target
			};
			return this._trigger(this.events.rendering, event, args);
		},
		_triggerRendered: function () {
			var args = {
				owner: this,
				element: event.target
			};
			return this._trigger(this.events.rendered, event, args);
		},
		_triggerViewChanged: function (event) {
			var args = {
				owner: this,
				element: event.target
			};
		},
		_triggerViewChanging: function (event) {
			var args = {
				owner: this,
				element: event.target
			};
			return this._trigger(this.events.viewChanging, event, args);
		},
		_renderBody: function () {
			this._body = $("<div></div>").addClass(this.css.body).appendTo(this.element);
			this._scheduler = $("<div></div>").appendTo(this._body).igSchedulerCore(this.options);
			this._viewMode("month");
		},
		_attachSchedulerEventHandlers: function () {
			var self = this;

			this._scheduler.on("igschedulercoredayclicked", function (event, args) {
				self._onDayClicked(event, args);
			});
			this._scheduler.on("igschedulercoredaydoubleclicked", function (event, args) {
				self._onDayDoubleClicked(event, args);
			});
		},
		_detachSchedulerEventHandlers: function () {
			this._scheduler.off("igschedulercoredayclicked", this._onDayClicked);
			this._scheduler.off("igschedulercoredaydoubleclicked", this._onDayDoubleClicked);
		},
		_attachAppointmentEvents: function () {
		},
		_onDayClicked: function (event, args) {
			//this._openAppointmentDialog();
		},
		_onDayDoubleClicked: function (event, args) {
		},
		_openAppointmentDialog: function (appointment) {
			if (this._options.$appointmentDialog === undefined) {
				this._renderAppointmentDialog();
			}

			this._options.$appointmentDialog.dialog("open");
		},
		_renderAppointmentDialog: function () {
			this._options.$appointmentDialog = $("<div>Appointment form in progress.</div>")
				.appendTo(this.element)
				.dialog({
					autoOpen: false,
					modal: true
				});
		},
		_setOption: function (key, value, checkPrev) {
			this._scheduler.igSchedulerCore("option", key, value);
		},
		_destroy: function () {
			this._calendar.datepicker("destroy");
			this._scheduler.igSchedulerCore("destroy");
			this._detachEvents();
			return this;
		},
		_detachEvents: function () {
			this._tab.off(".tab");
		},
		setDate: function () {

		},
		getDate: function () {

		},
		view: function () {

		}
	});

	$.extend($.ui.igScheduler, { version: "<build_number>" });
	return $.ui.igScheduler;// REMOVE_FROM_COMBINED_FILES
}));// REMOVE_FROM_COMBINED_FILES
