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
			selectedDate: new Date(),
			/*  Gets time zone offset from UTC, in minutes. The client date values are displayed with this offset instead of the local one. */
			displayTimeOffset: null,
			/* Shows/Hides today button */
			enableTodayButton: true,
			/**/
			agendaViewSettings: {
				/* The number of days shown in agend view mode. This option is coming from the translated the schedule.core. */
				dateRangeInterval: 7
			},
			/**/
			monthViewSettings: {
				/* type="bool" Returns/sets the visibility of an AgendaView in a MonthView.  When true, the MonthView will display an AgendaView showing the Appointments for the currently selected day at the top of its list of Appointments.
				*/
				isAgendaVisible: false, //monthViewAgendaVisibility: "collapsed",
				/* type="string" Returns/sets the scope of appointments that are displayed in a MonthView's AgendaView.
				allAppointments type="string" Indicates that appointments for all days should be displayed in an AgendaView when it is a secondary view within a MonthView.
				onlyAppointmentsForSelectedMonthViewDay type="string" Indicates that only appointments for the day that is current selected in the associated MonthView should be displayed in an AgendaView that is associated with a MonthView as a secondary view.
				*/
				agendaVisibilityType: null, //monthViewAgendaAppointmentScope: "onlyAppointmentsForSelectedMonthViewDay",
				/* type="string" Returns/sets the ig.scheduler.SchedulerViewSplitOrientation which determines whether the primary and secondary views are split vertically or horizontally.
				vertical type="string" Identifies a vertical split between the Scheduler's views.
				horizontal type="string" Identifies a horizontal split between the Scheduler's views.
				*/
				viewSplitOrientation: null, //viewSplitOrientation: "horizontal",
				isHorizontalSeparatorVisibile: true, //monthViewHorizontalSeparatorVisibility: "collapsed",
				isVerticalSeparatorVisibile: false, //monthViewVerticalSeparatorVisibility: "collapsed",
				showWeekdays: true, //monthViewDayOfWeekHeaderVisibility: "collapsed",
				showWeekNumbers: false, //monthViewWeekNumberVisibility: "collapsed",
				showPreviousMonthDays: false, //monthViewLeadingDayVisibility: "collapsed",
				showNextMonthDays: false //monthViewTrailingDayVisibility: "collapsed"
			},
			/**/
			width: null,
			/**/
			height: null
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

			previousButton: "ui-igscheduler-navigator-previous-button",

			nextButton: "ui-igscheduler-navigator-next-button",

			dateRangeButtonSpan: "date-range-button-text",
			/*Class applied to the tabs container*/
			tabsContainer: "ui-igscheduler-tabs-container",
			/*Class applied to the view tabs*/
			tabs: "ui-igscheduler-tabs",
			
			selectedTab: "ui-igscheduler-tabs-selected",

			dayPopover: "ui-igscheduler-day-popover",

			dayPopoverContent: "ui-igscheduler-day-popover-content",

			dayPopoverCreateButton: "ui-igscheduler-day-popover-create-button",

			appointmentDialogForm: "ui-igscheduler-appointment-dialog-form",

			appointmentDialogFormGroup: "ui-igscheduler-appointment-form-group",
			
			appointmentDialogSubject: "ui-igscheduler-appointment-dialog-subject",

			appointmentDialogLocation: "ui-igscheduler-appointment-dialog-location",

			appointmentDialogFrom: "ui-igscheduler-appointment-dialog-from",

			appointmentDialogTo: "ui-igscheduler-appointment-dialog-to",

			appointmentDialogAllDay: "ui-igscheduler-appointment-dialog-all-day",

			appointmentDialogSaveButton: "ui-igscheduler-appointment-dialog-save-button",

			appointmentDialogCancelButton: "ui-igscheduler-appointment-dialog-cancel-button"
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
				$appointmentDialog: undefined,
				$appointmentDialogSubject: undefined,
				$appointmentDialogLocation: undefined,
				$appointmentDialogFrom: undefined,
				$appointmentDialogTo: undefined,
				$appointmentDialogAllDay: undefined,
				$appointmentDialogSaveButton: undefined,
				$appointmentDialogCancelButton: undefined,
				$appointmentPopover: undefined,
				$dayPopover: undefined,
				$dayPopoverCreateButton: undefined,
				appointmentDialogDatesInputFormat: "dd/MM/yyyy hh:mm tt"
			};

			$.Widget.prototype._createWidget.apply(this, arguments);
		},
		_create: function () {
			this._render();
		},
		_render: function () {
			this._triggerRendering(event);
			this.element.addClass(this.css.scheduler).addClass(this.css.container);
			if (this.options.width) {
				this.element.css("width", this.options.width);
			}
			if (this.options.height) {
				this.element.css("height", this.options.height);
			}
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
			this._setDefaults();
			this._scheduler = $("<div></div>").appendTo(this._body).igSchedulerCore(this.options);
			this._viewMode(this.options.viewMode);
			this._selectDate(this.options.selectedDate);
		},
		_setDefaults: function () {
			var selDate = this.options.selectedDate,
				interval = this.options.agendaViewSettings.dateRangeInterval,
				settings = this.options.monthViewSettings;

			this.options.monthViewSelectedDate = selDate;

			// Fixed options
			this.options.width = "100%";
			this.options.height = "100%";
			this.options.monthViewScrollMode = "paged";

			// Agenda View Settings
			this.options.agendaViewDateRange = new $.ig.scheduler.DateTimeRange(selDate, new $.ig.Date.prototype.addDays(selDate, interval));

			// Month View Settings
			this.options.monthViewAgendaVisibility = settings.isAgendaVisible ? "visible" : "collapsed";
			if (settings.agendaVisibilityType !== null) {
				this.options.monthViewAgendaAppointmentScope = settings.agendaVisibilityType;
			}
			if (settings.viewSplitOrientation !== null) {
				this.options.viewSplitOrientation = settings.viewSplitOrientation;
			}
			this.options.monthViewHorizontalSeparatorVisibility = settings.isHorizontalSeparatorVisibile ? "visible" : "collapsed";
			this.options.monthViewVerticalSeparatorVisibility = settings.isVerticalSeparatorVisibile ? "visible" : "collapsed";
			this.options.monthViewDayOfWeekHeaderVisibility = settings.showWeekdays ? "visible" : "collapsed";
			this.options.monthViewWeekNumberVisibility = settings.showWeekNumbers ? "visible" : "collapsed";
			this.options.monthViewLeadingDayVisibility = settings.showPreviousMonthDays ? "visible" : "collapsed";
			this.options.monthViewTrailingDayVisibility = settings.showNextMonthDays ? "visible" : "collapsed";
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

			this._previousButton = $("<div><span></span></div>")
							.addClass(this.css.previousButton)
							.attr("title", $.ig.SchedulerLocale.locale.previous)
							.appendTo(this._navigator)
							.on("click", function () {
								var date = self._calendar.datepicker("getDate");
								self._changeTimePeriod(date, -1);
							});

			this._dateRangeButton = $("<div></div>")
								.addClass(this.css.dateRangeButton)
								.attr("title", $.ig.SchedulerLocale.locale.dateRange)
								.appendTo(this._navigator)
								.on("click", function () {
									// Uncommnet this when setting viewMode is fixed
									var view = self._scheduler.igSchedulerCore("option", "viewMode");
									if (view == "monthView") {
										return;
									}
									else {
										self._calendar.datepicker("show");
									}
								});

			this._createCalendar();
			this.dateRangeButtonTextContainer = $("<span></span>")
											.addClass(this.css.dateRangeButtonSpan)
											.appendTo(this._dateRangeButton);

			this._nextButton = $("<div><span></span></div>")
								.addClass(this.css.nextButton)
								.attr("title", $.ig.SchedulerLocale.locale.next)
								.appendTo(this._navigator)
								.on("click", function () {
									var date = self._calendar.datepicker("getDate");
									self._changeTimePeriod(date, 1);
								});
		},
		_createCalendar: function () {
			var pickerOptions = { dateFormat: "MM yy" };
			var self = this;
			pickerOptions = $.extend(true, pickerOptions, {
				onSelect: function (dateText, inst) {
					var date = $(this).datepicker("getDate");
					//var date = new Date(inst.selectedYear, inst.selectedMonth, inst.selectedDay.toDecimal());

					// Change navigator text
					self._dateRangeButtonText(date);
					self._selectDate(date);
				}
			});
			this._calendar = $("<input />")
							.appendTo(this._dateRangeButton)
							.datepicker(pickerOptions);

			//for some reason the method setDate can not be called now, so call it in the previous/next button navigation
			this._calendar.datepicker("setDate", new Date());
		},
		_dateRangeButtonText: function (date) {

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
						this._viewMode("monthView");
						break;

					case "agenda":
						this._viewMode("agendaView");
						break;
				}
				this._triggerViewChanged(event);
			}
		},
		_viewMode: function (mode) {
			var firstDate = this._scheduler.igSchedulerCore("option", "monthViewSelectedDate");
			switch (mode) {
				case "monthView":
					this._setOption("viewMode", "monthView");
					this._calendar.datepicker("option", "dateFormat", "MM yy");
					this._dateRangeButtonText(firstDate);
					var minDate = this._scheduler.igSchedulerCore("option", "agendaViewDateRange").start();
					this._selectDate(minDate);
					this._scheduler.igSchedulerCore("ensureMonthVisibleInMonthView", minDate);
					this._scheduler.igSchedulerCore("ensureDayVisibleInMonthView", minDate);
					this._calendar.datepicker("hide");
					this._dateRangeButton.removeClass(this.css.dateRangeButton);
					this._dateRangeButton.addClass(this.css.disabledDateRangeButton);
					this._monthView.addClass(this.css.selectedTab);
					this._agendaView.removeClass(this.css.selectedTab);
					break;

				case "agendaView":
					this._setOption("viewMode", "agendaView");
					this._calendar.datepicker("option", "dateFormat", "dd MM yy");
					this._dateRangeButtonText(this.options.selectedDate);
					this._selectDate(this._scheduler.igSchedulerCore("option", "monthViewSelectedDate"));
					this._dateRangeButton.removeClass(this.css.disabledDateRangeButton);
					this._dateRangeButton.addClass(this.css.dateRangeButton);
					this._agendaView.addClass(this.css.selectedTab);
					this._monthView.removeClass(this.css.selectedTab);
					break;
			}
		},
		_changeTimePeriod: function (date, delta) {
			var minDate, startAgendaRangeDate, agendaRange;

			if (this._scheduler.igSchedulerCore("option", "viewMode") === "monthView") {
				minDate = new Date(this._scheduler.igSchedulerCore("option", "monthViewSelectedDate"));
				minDate.setMonth(minDate.getMonth() + delta);
				this._scheduler.igSchedulerCore("option", "monthViewSelectedDate", minDate);
				this._scheduler.igSchedulerCore("ensureMonthVisibleInMonthView", minDate);
				this._scheduler.igSchedulerCore("ensureDayVisibleInMonthView", minDate);
				this._scheduler.igSchedulerCore("ensureDayVisibleInAgendaView", minDate);
				this.options.selectedDate = minDate;
			} else {
				agendaRange = this.options.agendaViewSettings.dateRangeInterval;
				startAgendaRangeDate = this._scheduler.igSchedulerCore("option", "agendaViewDateRange").start();
				startAgendaRangeDate.setDate(startAgendaRangeDate.getDate() + agendaRange);
				this._scheduler.igSchedulerCore("option", "agendaViewDateRange", new $.ig.scheduler.DateTimeRange(
					startAgendaRangeDate, new $.ig.Date.prototype.addDays(startAgendaRangeDate, agendaRange)));
				//this._scheduler.igSchedulerCore("ensureDayVisibleInAgendaView", startAgendaRangeDate);
				this.options.selectedDate = startAgendaRangeDate;
			}
			this._dateRangeButtonText(this.options.selectedDate);
		},
		_selectDate: function (date) {
			if (this.options.selectedDate !== date) {
				this.options.selectedDate = date;
			}
			this._dateRangeButtonText(date);
			if (this._calendar.datepicker("getDate") !== date) {
				this._calendar.datepicker("setDate", date);
			}
			this._setOption("monthViewSelectedDate", date);

			var newRange = new $.ig.scheduler
						.DateTimeRange(date, new $.ig.Date.prototype.addDays(date, this.options.agendaViewSettings.dateRangeInterval));
			this._setOption("agendaViewDateRange", newRange);
		},
		_changeMonth: function(){
			
		},
		_attachSchedulerEventHandlers: function () {
			this._scheduler.on("igschedulercoredayclicked", $.proxy(this._onDayClicked, this));
			this._scheduler.on("igschedulercoredaydoubleclicked", $.proxy(this._onDayDoubleClicked, this));
			this._scheduler.on("igschedulercoremonthviewselecteddatechanged", $.proxy(this._onMonthViewSelectedDateChanged, this));
			this._scheduler.on("igschedulercoreappointmentselected", $.proxy(this._onAppointmentSelected, this));
		},
		_detachSchedulerEventHandlers: function () {
			this._scheduler.off("igschedulercoredayclicked", this._onDayClicked);
			this._scheduler.off("igschedulercoredaydoubleclicked", this._onDayDoubleClicked);
		},
		_onDayClicked: function (event, args) {
			var self = this, selectedDay,
				selectedDayElement,	dayDetails = {
					day: args.day,
					month: args.month,
					year: args.year
				};

			if (self._options.$dayPopover === undefined) {
				self._renderDayPopover();
			}

			var selectedDay = new Date(args.year, args.month - 1, args.day);
			var selectedDayElement = this._scheduler.igSchedulerCore("getElementForDay", selectedDay);
			self._showDayPopover($(selectedDayElement), args);
		},
		_onDayDoubleClicked: function (event, args) {
		},
		_onMonthViewSelectedDateChanged: function (event, args) {
			this._selectDate(args.selectedDate);
		},
		_onAppointmentSelected: function (event, args) {
			var newSelectedDay = args.selectedAppointment.start();
			this.options.selectedDate = newSelectedDay;
			this._dateRangeButtonText(newSelectedDay);
			this._calendar.datepicker("setDate", newSelectedDay);
		},
		_openAppointmentDialog: function (appointment) {
			if (this._options.$appointmentDialog === undefined) {
				this._renderAppointmentDialog();
			}

			this._options.$appointmentDialog.dialog("open");
		},
		_renderAppointmentDialog: function () {
			var self = this, $appointmentDialogForm = $("<form></form>")
				.addClass(this.css.appointmentDialogForm);

			this._options.$appointmentDialog = $appointmentDialogForm
				.appendTo(this.element)
				.dialog({
					autoOpen: false,
					title: "Create New Appointment",
					modal: true,
					create: function () {
						self._renderAppointmentDialogSubject($appointmentDialogForm);
						self._renderAppointmentDialogLocation($appointmentDialogForm);
						self._renderAppointmentDialogFrom($appointmentDialogForm);
						self._renderAppointmentDialogTo($appointmentDialogForm);
						self._renderAppointmentDialogAllDay($appointmentDialogForm);
						self._renderAppointmentDialogActions($appointmentDialogForm);
					}
				});
		},
		_renderAppointmentDialogSubject: function(form) {
			var $subjectContainer = $("<div></div").addClass(this.css.appointmentDialogFormGroup),
				$subjectLabel = $("<label></label>")
					.text("Subject");
			
			this._options.$appointmentDialogSubject = $("<input type='text' />")
				.addClass(this.css.appointmentDialogSubject);			
			
			form.append($subjectContainer
				.append($subjectLabel)
				.append(this._options.$appointmentDialogSubject));

			this._options.$appointmentDialogSubject.igTextEditor({
				placeHolder: "Subject"
			});
		},
		_renderAppointmentDialogLocation: function (form) {
			var $locationContainer = $("<div></div>").addClass(this.css.appointmentDialogFormGroup),
				$locationLabel = $("<label></label>")
					.text("Location");

			this._options.$appointmentDialogLocation = $("<input type='text' />")
				.addClass(this.css.appointmentDialogLocation);

			form.append($locationContainer
				.append($locationLabel)
				.append(this._options.$appointmentDialogLocation));

			this._options.$appointmentDialogLocation.igTextEditor({
				placeHolder: "Location"
			});
		},
		_renderAppointmentDialogFrom: function (form) {
			var $fromContainer = $("<div></div>").addClass(this.css.appointmentDialogFormGroup),
				$fromLabel = $("<label></label>")
					.text("From");
			
			this._options.$appointmentDialogFrom = $("<input type='text' />")
				.addClass(this.css.appointmentDialogFrom);

			form.append($fromContainer
				.append($fromLabel)
				.append(this._options.$appointmentDialogFrom));

			this._options.$appointmentDialogFrom.igDatePicker({
				dateDisplayFormat: "dateTime",
				dateInputFormat: this._options.appointmentDialogDatesInputFormat
			})
		},
		_renderAppointmentDialogTo: function (form) {
			var $toContainer = $("<div></div>").addClass(this.css.appointmentDialogFormGroup),
				$toLabel = $("<label></label>")
					.text("To");

			this._options.$appointmentDialogTo = $("<input type='text' />")
				.addClass(this.css.appointmentDialogTo);

			form.append($toContainer
				.append($toLabel)
				.append(this._options.$appointmentDialogTo));

			this._options.$appointmentDialogTo.igDatePicker({
				dateDisplayFormat: "dateTime",
				dateInputFormat: this._options.appointmentDialogDatesInputFormat
			});
		},
		_renderAppointmentDialogAllDay: function (form) {
			var $allDayContainer = $("<div></div>").addClass(this.css.appointmentDialogFormGroup),
				$allDayLabel = $("<label></label>")
					.text("All Day");

			this._options.$appointmentDialogAllDay = $("<input type='checkbox' />")
				.addClass(this.css.appointmentDialogAllDay);

			form.append($allDayContainer
				.append($allDayLabel)
				.append(this._options.$appointmentDialogAllDay));

			//this._options.$appointmentDialogAllDay.igCheckboxEditor();
		},
		_renderAppointmentDialogActions: function (form) {
			var $actionsContainer = $("<div></div>").addClass(this.css.appointmentDialogFormGroup);

			this._options.$appointmentDialogSaveButton = $("<input type='submit' />")
				.addClass(this.css.appointmentDialogSaveButton)
				.on("click", $.proxy(this._onAppointmentCreateClicked, this))
				.text("Save");

			this._options.$appointmentDialogCancelButton = $("<button></button")
				.addClass(this.css.appointmentDialogCancelButton)
				.text("Cancel");

			form.append($actionsContainer
				.append(this._options.$appointmentDialogSaveButton)
				.append(this._options.$appointmentDialogCancelButton));
		},
		_renderDayPopover: function () {
			var $dayPopoverContainer = $("<div></div>").addClass(this.css.dayPopoverContent);

			this._options.$dayPopoverCreateButton = $("<button></button>")
				.appendTo($dayPopoverContainer)
				.addClass(this.css.dayPopoverCreateButton)
				.text("Create appointment")
				.on("click", $.proxy(this._onDayPopoverCreateButtonClicked, this));

			this._options.$dayPopover = $("<div></div>")
				.addClass(this.css.dayPopover)
				.appendTo(this.element)
				.igPopover({
					animationDuration: 100,
					closeOnBlur: true,				
					contentTemplate: $dayPopoverContainer,
					headerTemplate: {
						closeButton: true,
						title: "Create new appointment"
					}
				});
		},
		_onAppointmentCreateClicked: function() {
			// extract data from the UI and create object
			this.createAppointment();
		},
		createAppointment: function (appointment) {			
		},
		deleteAppointment: function () {
		},
		editAppointment: function() {

		},
		_onDayPopoverCreateButtonClicked: function () {
			this._options.$dayPopover.igPopover("hide");
			this._openAppointmentDialog();
		},
		_showDayPopover: function ($element, args) {
			this._options.$dayPopover.igPopover("option", "contentTemplate")
				.find(this.css.dayPopoverCreateButton)
				.attr("data-args", args);

			this._options.$dayPopover.igPopover("show", $element);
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
		todayButton: function () {

				// Get reference to the today UI button
		},
		previousButton: function () {

				// Get reference to the previous UI button
		},
		dateRangeButton: function() {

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
