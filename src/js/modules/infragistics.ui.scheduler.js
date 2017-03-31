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
			/* List of views shown in the control */
			views: [ "month", "agenda" ],
			/* Default mode loaded on initialization */
			viewMode: "month",
			/* Default selected date, after schedule initialization */
			currentDate: null,
			/*  Gets time zone offset from UTC, in minutes. The client date values are displayed with this offset instead of the local one. */
			displayTimeOffset: null,
			/* Shows/Hides today button */
			enableTodayButton: true,
			/* The number of days shown in agend view mode. This option is coming from the translated the schedule.core. */
			// agendaDateRangeInterval: 7,
			/**/
			agendaViewSettings: {
				/* The number of days shown in agend view mode. This option is coming from the translated the schedule.core. */
				dateRangeInterval: 7
			},
			/**/
			monthViewSettings: {

			}
		},
		css: {
			/* Class applied to the main/top element. Default value is 'ui-igedit-input' */
			scheduler: "ui-igscheduler",
			/* Class applied to the top element when editor is rendered in container. Default value is 'ui-igedit ui-igedit-container ui-widget ui-corner-all ui-state-default' */
			container: "ui-widget ui-corner-all ui-state-default",

			header: "ui-igscheduler-header",

			body: "ui-igscheduler-body",

			todayButton: "ui-igscheduler-today-button",

			navigator: "ui-igscheduler-navigator",

			dateRangeButton: "ui-igscheduler-navigator-date-range-button",

			disabledDateRangeButton: "ui-igscheduler-navigator-disabled-date-range-button",

			backButton: "ui-igscheduler-navigator-back-button",

			forwardButton: "ui-igscheduler-navigator-forward-button",

			dateRangeButtonSpan: "date-range-button-text",
			/*Class applied to the tabs container*/
			tabsContainer: "ui-igscheduler-tabs-container",
			/*Class applied to the view tabs*/
			tabs: "ui-igscheduler-tabs",
			
			selectedTab: "ui-igscheduler-tabs-selected"
		},
		events: {
			/* igWidget events go here */
			/* Event which is raised before rendering of the scheduler completes. */
			rendering: "rendering",
			/* Event which is raised after rendering of the scheduler completes. */
			rendered: "rendered",
			/* Event which is raised before the scheduler is bound to the data source */
			dataBinding: "dataBinding",
			/* Event which is raised after the scheduler is bound to the data source */
			dataBound: "dataBound",
			/* Event which is raised before the view is changed, using the menu buttons. */
			viewChanging: "viewChanging",
			/* Event which is raised after the view is changed, using the menu buttons. */
			viewChanged: "viewChanged",
			/* Event which is raised when day is selected from the datepicker calendar */
			daySelected: "daySelected",
			/* Event which is raised before month is changed using previous and next buttons (fired only in Month View) */
			monthChanging: "monthChanging",
			/* Event which is raised after month is changed using previous and next buttons (fired only in Month View) */
			monthChanged: "monthChanging",
			/* Event which is raised before agenda view range is changed using previous and next buttons (fired only in Agenda View) */
			agendaRangeChanging: "agendaRangeChanging",
			/* Event which is raised before agenda view range is changed using previous and next buttons (fired only in Agenda View) */
			agendaRangeChanged: "agendaRangeChanged",
			/* Event which is raised before opening dialog window for adding/editing appointment */
			appointmentOpening: "appointmentOpening",
			/* Event which is raised after opening dialog window for adding/editing appointment */
			appointmentOpened: "appointmentOpened",
			/* Event which is raised before closing dialog window for adding/editing appointment */
			appointmentClosing: "appointmentClosing",
			/* Event which is raised after closing dialog window for adding/editing appointment */
			appointmentClosed: "appointmentClosed"
		},
		_createWidget: function (options) {
			this._options = {
				$appointmentDialog: undefined
			};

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
			this._triggerRendered(event);
		},
		_renderHeader: function () {
			this._header = $("<div></div>").addClass(this.css.header).appendTo(this.element);
			this._renderTodayButton();
			this._renderNavigator();
			this._renderTabs();
		},
		_renderBody: function () {
			this._body = $("<div></div>").addClass(this.css.body).appendTo(this.element);
			this._scheduler = $("<div></div>").appendTo(this._body).igSchedulerCore(this.options);
			this._viewMode("month");
		},
		_renderTodayButton: function () {
			var self = this;
			if (this.options.enableTodayButton) {
				this._todayButton = $("<div></div>")
								.addClass(this.css.todayButton)
								.appendTo(this._header)
								.on("click", function () {
									self._selectDate(new Date());
								});
				this._todayButton.append("<span>" + $.ig.SchedulerLocale.locale.todayButton + "</span>");
			}
		},
		_renderNavigator: function () {
			var self = this;

			this._navigator = $("<div></div>")
							.addClass(this.css.navigator)
							.appendTo(this._header);

			this._backButton = $("<div><span><img></span></div>")
							.addClass(this.css.backButton)
							.attr("title", $.ig.SchedulerLocale.locale.previous)
							.appendTo(this._navigator)
							.on("click", function () {
								var date = self._calendar.datepicker("getDate");
								this._selectDate(date, -1);
							});

			this._dateRangeButton = $("<div></div>")
								.addClass(this.css.dateRangeButton)
								.attr("title", $.ig.SchedulerLocale.locale.dateRange)
								.appendTo(this._navigator)
								.on("click", function () {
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
			this.dateRangeButtonTextContainer = $("<span></span>")
											.addClass(this.css.dateRangeButtonSpan)
											.appendTo(this._dateRangeButton);

			this._forwardButton = $("<div><span><img></span></div>")
								.addClass(this.css.forwardButton)
								.attr("title", $.ig.SchedulerLocale.locale.next)
								.appendTo(this._navigator)
								.on("click", function () {
									var date = self._calendar.datepicker("getDate");
									this._selectDate(date, 1);
								});
		},
		_createCalendar: function () {
			var pickerOptions = { dateFormat: "MM yy" };
			var self = this;
			pickerOptions = $.extend(true, pickerOptions, {
				onSelect: function (dateText, inst) {
					var date = $(this).datepicker("getDate");

					// Change navigator text
					self._updatedateRangeButtonText(date);
				}
			});
			this._calendar = $("<input />")
							.appendTo(this._dateRangeButton)
							.datepicker(pickerOptions);

			//for some reason the method setDate can not be called now, so call it in the back/forward button navigation
			this._calendar.datepicker("setDate", new Date());
		},
		_updatedateRangeButtonText: function (date) {

			//expect dateFormat is being set based on the tab/viewMode
			formatedDate = $.datepicker
						._formatDate(this._calendar.data("datepicker"), date.getDate(), date.getMonth(), date.getFullYear());
			$(".date-range-button-text").text(formatedDate);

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
			this[ "_" + value + "View" ] = $("<div><span>" + $.ig.SchedulerLocale.locale[ value ] + "</span></div>")
										.addClass(self.css.tabs)
										.appendTo(this._tabs)
										.on({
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
					this._dateRangeButton.removeClass(this.css.dateRangeButton);
					this._dateRangeButton.addClass(this.css.disabledDateRangeButton);
					this._monthView.addClass(this.css.selectedTab);
					this._agendaView.removeClass(this.css.selectedTab);
					break;

				case "agenda":
					this._setOption("option", "viewMode", "agendaView");
					this._calendar.datepicker("option", "dateFormat", "dd MM yy");
					this._dateRangeButton.removeClass(this.css.disabledDateRangeButton);
					this._dateRangeButton.addClass(this.css.dateRangeButton);
					this._agendaView.addClass(this.css.selectedTab);
					this._monthView.removeClass(this.css.selectedTab);
					break;
			}
			this._updatedateRangeButtonText(firstDate);
		},
		_selectDate: function(date, delta) {

			// Select day in the scheduler and in the navigator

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
			self._updatedateRangeButtonText(firstDate);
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
		_triggerRendering: function () {
			var args = {
					owner: this,
					element: event.target
			};
			this._trigger(this.events.rendering, event, args);
		},
		_triggerRendered: function () {
			var args = {
					owner: this,
					element: event.target
			};
			this._trigger(this.events.rendered, event, args);
		},
		_triggerViewChanged: function (event) {
			var args = {
					owner: this,
					element: event.target
			};
			this._trigger(this.events.changed, event, args);
		},
		_triggerViewChanging: function (event) {
			var args = {
					owner: this,
					element: event.target
			};
			return this._trigger(this.events.viewChanging, event, args);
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
			this._detachSchedulerEventHandlers();
			this._tab.off(".tab");
		},
		addAppointment: function (appointment) {

			var appointment = {
					startTime: new Date(2017, 4, 20, 12, 0, 0),
					endTime: new Date(2017, 4, 20, 12, 30, 0),
					Subject: "Scheduler Sync",
					Location: "Saturn",
					allDay: false
			};
		},
		removeAppointment: function() {
			// ?
		},
		todayButton: function () {

				// Get reference to the today UI button
		},
		previousButton: function () {

				// Get reference to the previous UI button
		},
		datedateRangeButton: function() {

				// Get reference to the navigation date UI button
		},
		nextButton: function () {

				// Get reference to the next UI button
		},
		getCalendar: function () {

				// Get reference to the calendar
			return this._calendar;
		}
	});

	$.extend($.ui.igScheduler, { version: "<build_number>" });
	return $.ui.igScheduler;// REMOVE_FROM_COMBINED_FILES
}));// REMOVE_FROM_COMBINED_FILES
