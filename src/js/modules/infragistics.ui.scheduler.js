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
		igScheduler is a schedule control.
	*/
	$.widget("ui.igScheduler", {
		options: {
			/* type="array" Lists of all the views, rendered in the Scheduler.
				```
				//Initialize
				$(".selector").%%WidgetName%%({
					views: ["month", "agenda"]
				});

				//Get
				var views = $(".selector").%%WidgetName%%("option", "views");

				//Set
				$(".selector").%%WidgetName%%("option", "width", ["month", "agenda"]);
				```
			*/
			views: [ "month", "agenda" ],
			/* type="month|agenda" Gets/Sets current view mode in the Scheduler.
				```
				//Initialize
				$(".selector").%%WidgetName%%({
					viewMode: "agenda"
				});

				//Get
				var mode = $(".selector").%%WidgetName%%("option", "viewMode");

				//Set
				$(".selector").%%WidgetName%%("option", "width", "agenda");
				```
			month type="string" Enables MonthView in the Scheduler.
			agenda type="string" Enables AgendaView in the Scheduler.
			*/
			viewMode: "month",
			/* type="date" Gets/Sets selected date in the Scheduler.
				```
				//Initialize
				$(".selector").%%WidgetName%%({
					selectedDate: new Date(2017, 3, 5)
				});

				//Get
				var date = $(".selector").%%WidgetName%%("option", "selectedDate");

				//Set
				$(".selector").%%WidgetName%%("option", "selectedDate", new Date(2017, 3, 5));
				```
			*/
			selectedDate: new Date(),
			/* type="bool" Gets/Sets time zone offset from UTC, in minutes. The client date values are displayed with this offset instead of the local one.
				```
				//Initialize
				$(".selector").%%WidgetName%%({
					displayTimeOffset: 180
				});

				//Get
				var offset = $(".selector").%%WidgetName%%("option", "displayTimeOffset");

				//Set
				$(".selector").%%WidgetName%%("option", "displayTimeOffset", 180);
				```
			*/
			displayTimeOffset: null,
			/* type="bool" Enables/Disables today button.
				```
				//Initialize
				$(".selector").%%WidgetName%%({
					enableTodayButton: false
				});

				//Get
				var isEnabled = $(".selector").%%WidgetName%%("option", "enableTodayButton");

				//Set
				$(".selector").%%WidgetName%%("option", "enableTodayButton", false);
				```
			*/
			enableTodayButton: true,
			/* type="string|number|null" Gets/Sets the width of the control.
				```
				//Initialize
				$(".selector").%%WidgetName%%({
					width : 700
				});

				//Get
				var width = $(".selector").%%WidgetName%%("option", "width");

				//Set
				$(".selector").%%WidgetName%%("option", "width", 700);
				```
				string The widget width can be set in pixels (px) and percentage (%).
				number The widget width can be set as a number in pixels.
				null type="object" will stretch to fit data, if no other widths are defined.
			*/
			width: null,
			/* type="string|number|null" Gets/Sets the height of the control.
				```
				//Initialize
				$(".selector").%%WidgetName%%({
					height : 250
				});

				//Get
				var height = $(".selector").%%WidgetName%%("option", "height");

				//Set
				$(".selector").%%WidgetName%%("option", "height", 250);
				```
				string The height can be set in pixels (px) and percentage (%).
				number The height can be set as a number in pixels.
				null type="object" will fit the editor inside its parent container, if no other heights are defined.
			*/
			height: null,
			/* type="object" Gets/Sets AgendaView settings.
				```
				//Initialize
				$(".selector").%%WidgetName%%({
					agendaViewSettings: {
						dateRangeInterval: 3
					}
				});

				//Get
				var setting = $(".selector").%%WidgetName%%("option", "agendaViewSettings");
				```
			*/
			agendaViewSettings: {
				/* type="number" Gets/Sets the number of days shown in AgendaView mode. */
				dateRangeInterval: 7
			},
			/* type="object" Gets/Sets MonthView settings.
				```
				//Initialize
				$(".selector").%%WidgetName%%({
					monthViewSettings: {
						isAgendaVisible: true,
						agendaVisibilityType: "onlyAppointmentsForSelectedMonthViewDay",
						viewSplitOrientation: "vertical",
						isHorizontalSeparatorVisibile: true,
						isVerticalSeparatorVisibile: true,
						isWeekdayVisisble: true,
						isWeekNumberVisible: true,
						isPreviousMonthShown: true,
						isNextMonthShown: true
					}
				});

				//Get
				var setting = $(".selector").%%WidgetName%%("option", "monthViewSettings");
				```
			*/
			monthViewSettings: {
				/* type="bool" Gets/Sets the visibility of an AgendaView in a MonthView.  When true, the MonthView will display an AgendaView showing the Appointments for the currently selected day at the top of its list of Appointments.
					```
					//Initialize
					$(".selector").%%WidgetName%%({
						monthViewSettings: {
							isAgendaVisible: true
						}
					});

					//Get
					var isVisible = $(".selector").%%WidgetName%%("option", "monthViewSettings").isAgendaVisible;
					```
				*/
				isAgendaVisible: false,
				/* type="string" Gets/Sets the scope of appointments that are displayed in a MonthView's AgendaView.
					```
					//Initialize
					$(".selector").%%WidgetName%%({
						monthViewSettings: {
							agendaVisibilityType: "onlyAppointmentsForSelectedMonthViewDay"
						}
					});

					//Get
					var type = $(".selector").%%WidgetName%%("option", "monthViewSettings").agendaVisibilityType;
					```
				allAppointments type="string" Indicates that appointments for all days should be displayed in an AgendaView when it is a secondary view within a MonthView.
				onlyAppointmentsForSelectedMonthViewDay type="string" Indicates that only appointments for the day that is current selected in the associated MonthView should be displayed in an AgendaView that is associated with a MonthView as a secondary view.
				*/
				agendaVisibilityType: null,
				/* type="string" Gets/Sets the orientation, which determines whether the MonthView and AgendaView views are split vertically or horizontally. This option can be used when the AgendaView is displayed in the MonthView.
					```
					//Initialize
					$(".selector").%%WidgetName%%({
						monthViewSettings: {
							viewSplitOrientation: "vertical"
						}
					});

					//Get
					var orientation = $(".selector").%%WidgetName%%("option", "monthViewSettings").viewSplitOrientation;
					```
				vertical type="string" Identifies a vertical split between the Scheduler's views.
				horizontal type="string" Identifies a horizontal split between the Scheduler's views.
				*/
				viewSplitOrientation: null,
				/* type="bool" Gets/sets the visibility of the horizontal separators between weeks in the MonthView.
					```
					//Initialize
					$(".selector").%%WidgetName%%({
						monthViewSettings: {
							isHorizontalSeparatorVisibile: true
						}
					});

					//Get
					var isVisible = $(".selector").%%WidgetName%%("option", "monthViewSettings").isHorizontalSeparatorVisibile;
					```
				*/
				isHorizontalSeparatorVisibile: true,
				/* type="bool" Gets/sets the visibility of the vertical separators between days of the week in a MonthView.
					```
					//Initialize
					$(".selector").%%WidgetName%%({
						monthViewSettings: {
							isVerticalSeparatorVisibile: true
						}
					});

					//Get
					var isVisible = $(".selector").%%WidgetName%%("option", "monthViewSettings").isVerticalSeparatorVisibile;
					```
				*/
				isVerticalSeparatorVisibile: false,
				/* type="bool" Gets/sets the visibility of the weekday names in MonthView.
					```
					//Initialize
					$(".selector").%%WidgetName%%({
						monthViewSettings: {
							isWeekdayVisisble: true
						}
					});

					//Get
					var isVisible = $(".selector").%%WidgetName%%("option", "monthViewSettings").isWeekdayVisisble;
					```
				*/
				isWeekdayVisisble: true,
				/* type="bool" Gets/sets the visibility of the week numbers in a MonthView.
					```
					//Initialize
					$(".selector").%%WidgetName%%({
						monthViewSettings: {
							isWeekNumberVisible: true
						}
					});

					//Get
					var isVisible = $(".selector").%%WidgetName%%("option", "monthViewSettings").isWeekNumberVisible;
					```
				*/
				isWeekNumberVisible: false,
				/* type="bool" Gets/sets the visibility of the days from the previous month that occur in the first week of a given month.
					```
					//Initialize
					$(".selector").%%WidgetName%%({
						monthViewSettings: {
							isPreviousMonthShown: true
						}
					});

					//Get
					var isVisible = $(".selector").%%WidgetName%%("option", "monthViewSettings").isPreviousMonthShown;
					```
				*/
				isPreviousMonthShown: true,
				/* type="bool" Gets/sets the visibility of the days from the next month that occur in the last week of a given month.
					```
					//Initialize
					$(".selector").%%WidgetName%%({
						monthViewSettings: {
							isNextMonthShown: true
						}
					});

					//Get
					var isVisible = $(".selector").%%WidgetName%%("option", "monthViewSettings").isNextMonthShown;
					```
				*/
				isNextMonthShown: true
			}
		},
		css: {
			/* Class applied to the main/top element. Default value is 'ui-igscheduler' */
			scheduler: "ui-igscheduler",
			/* Class applied to the top element when editor is rendered in container. Default value is 'ui-widget ui-corner-all ui-state-default' */
			container: "ui-widget ui-corner-all ui-state-default",
			/* Class applied to the header element, which contains date and view navigations. Default value is 'ui-igscheduler-header' */
			header: "ui-igscheduler-header",
			/* Class applied to the body element, which contains the schedule view(s). Default value is 'ui-igscheduler-body' */
			body: "ui-igscheduler-body",
			/* Class applied to the today button element. Default value is 'ui-igscheduler-today-button' */
			todayButton: "ui-igscheduler-today-button",
			/* Class applied to the date navigation container element. Default value is 'ui-igscheduler-navigator' */
			navigator: "ui-igscheduler-navigator",
			/* Class applied to the date display element, which serves as drop down button in AgendaView mode. Default value is 'ui-igscheduler-navigator-date-range-button' */
			dateRangeButton: "ui-igscheduler-navigator-date-range-button",
			/* Class applied to the date display element in MonthView. Default value is 'ui-igscheduler-navigator-disabled-date-range-button' */
			disabledDateRangeButton: "ui-igscheduler-navigator-disabled-date-range-button",
			/* Class applied to the date display span element. Default value is 'date-range-button-text' */
			dateRangeButtonSpan: "date-range-button-text",
			/* Class applied to the previous button element. Default value is 'ui-igscheduler-navigator-previous-button' */
			previousButton: "ui-igscheduler-navigator-previous-button",
			/* Class applied to the next button element. Default value is 'ui-igscheduler-navigator-next-button' */
			nextButton: "ui-igscheduler-navigator-next-button",
			/* Class applied to the tabs container. Default value is 'ui-igscheduler-tabs-container' */
			tabsContainer: "ui-igscheduler-tabs-container",
			/* Class applied to the individual view mode tabs. Default value is 'ui-igscheduler-tabs' */
			tabs: "ui-igscheduler-tabs",
			/* Class applied to the selected view tab. Default value is 'ui-igscheduler-tabs-selected' */
			selectedTab: "ui-igscheduler-tabs-selected",

            sideBySideGroup: "ui-igscheduler-side-by-side-group",

            dayPopover: "ui-igscheduler-day-popover",

            dayPopoverContent: "ui-igscheduler-day-popover-content",

            dayPopoverCreateButton: "ui-igscheduler-day-popover-create-button",

            appointmentDialogForm: "ui-igscheduler-appointment-dialog-form",

            appointmentDialogFormGroup: "ui-igscheduler-appointment-form-group",

            appointmentDialogSubject: "ui-igscheduler-appointment-dialog-subject",

            appointmentDialogLocation: "ui-igscheduler-appointment-dialog-location",

            appointmentDialogFromDate: "ui-igscheduler-appointment-dialog-from-date",

            appointmentDialogFromTime: "ui-igscheduler-appointment-dialog-from-time",

            appointmentDialogToDate: "ui-igscheduler-appointment-dialog-to-date",

            appointmentDialogToTime: "ui-igscheduler-appointment-dialog-to-time",

            appointmentDialogAllDay: "ui-igscheduler-appointment-dialog-all-day",

            appointmentDialogDescription: "ui-igscheduler-appointment-dialog-description",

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
                $appointmentDialogFromDate: undefined,
                $appointmentDialogFromTime: undefined,
                $appointmentDialogToDate: undefined,
                $appointmentDialogToTime: undefined,
                $appointmentDialogAllDay: undefined,
                $appointmentDialogDescription: undefined,
                $appointmentDialogSaveButton: undefined,
                $appointmentDialogCancelButton: undefined,
                $appointmentPopover: undefined,
                $dayPopover: undefined,
                $dayPopoverCreateButton: undefined,
                appointmentDialogDatePickersOptions: {
                    dateInputFormat: "dd/MM/yyyy",
                    dateDisplayFormat: "dd/MM/yyyy"
                },
                appointmentDialogTimePickersOptions: {
                    buttonType: "spin",
                    dateInputFormat: "hh:mm tt",
                    dateDisplayFormat: "hh:mm tt",
                    spinDelta: 15
                },
                appointmentDialogDefaultFromTimeHours: 9,
                appointmentDialogDefaultToTimeHours: 18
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
			this.options.monthViewDayOfWeekHeaderVisibility = settings.isWeekdayVisisble ? "visible" : "collapsed";
			this.options.monthViewWeekNumberVisibility = settings.isWeekNumberVisible ? "visible" : "collapsed";
			this.options.monthViewLeadingDayVisibility = settings.isPreviousMonthShown ? "visible" : "collapsed";
			this.options.monthViewTrailingDayVisibility = settings.isNextMonthShown ? "visible" : "collapsed";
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
            this["_" + value + "View"] = $("<div><span>" + $.ig.SchedulerLocale.locale[value] + "</span></div>")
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
                this._setOption("monthViewSelectedDate", minDate);
                this._scheduler.igSchedulerCore("ensureMonthVisibleInMonthView", minDate);
                this._scheduler.igSchedulerCore("ensureDayVisibleInMonthView", minDate);
                this.options.selectedDate = minDate;
            } else {
                agendaRange = this.options.agendaViewSettings.dateRangeInterval;
                startAgendaRangeDate = this._scheduler.igSchedulerCore("option", "agendaViewDateRange").start();
                startAgendaRangeDate.setDate(startAgendaRangeDate.getDate() + delta * agendaRange);
                this._setOption("agendaViewDateRange", new $.ig.scheduler.DateTimeRange(
					startAgendaRangeDate, new $.ig.Date.prototype.addDays(startAgendaRangeDate, agendaRange)));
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
            this._scheduler.igSchedulerCore("ensureMonthVisibleInMonthView", date);
            this._scheduler.igSchedulerCore("ensureDayVisibleInMonthView", date);

            var newRange = new $.ig.scheduler
						.DateTimeRange(date, new $.ig.Date.prototype.addDays(date, this.options.agendaViewSettings.dateRangeInterval));
			this._setOption("agendaViewDateRange", newRange);
		},
		_changeMonth: function () {
			
		},
		_attachSchedulerEventHandlers: function () {
			this._scheduler.on("igschedulercoredayclicked", $.proxy(this._onDayClicked, this));
			this._scheduler.on("igschedulercoredaydoubleclicked", $.proxy(this._onDayDoubleClicked, this));
			this._scheduler.on("igschedulercoremonthviewselecteddatechanged", $.proxy(this._onMonthViewSelectedDateChanged, this));
			this._scheduler.on("igschedulercoreappointmentselected", $.proxy(this._onAppointmentSelected, this));
			this._scheduler.on("igschedulercoreappointmentclicked", $.proxy(this._onAppointmentClicked, this));
			this._scheduler.on("igschedulercoreappointmentdoubleclicked", $.proxy(this._onAppointmentDoubleClicked, this));
		},
		_detachSchedulerEventHandlers: function () {
			this._scheduler.off("igschedulercoredayclicked", this._onDayClicked);
			this._scheduler.off("igschedulercoredaydoubleclicked", this._onDayDoubleClicked);
		},
		_onDayClicked: function (event, args) {
			console.log("day clicked");
			var self = this, selectedDay;

            if (self._options.$dayPopover === undefined) {
                self._renderDayPopover();
            }

			var selectedDay = new Date(args.year, args.month - 1, args.day);
			var selectedDayElement = this._scheduler.igSchedulerCore("getElementForDay", selectedDay);
			self._showDayPopover($(selectedDayElement));
		},
		_onDayDoubleClicked: function (event, args) {
		},
		_onMonthViewSelectedDateChanged: function (event, args) {
			this._selectDate(args.selectedDate);
		},
		_onAppointmentClicked: function (event, args) {
		},
		_onAppointmentDoubleClicked: function (event, args) {
			//args.appointment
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

            this._clearAppointmentDialogData();
            this._options.$appointmentDialog.dialog("open");
        },
        _clearAppointmentDialogData: function () {
            this._options.$appointmentDialogSubject.igTextEditor("value", "");
            this._options.$appointmentDialogLocation.igTextEditor("value", "");
            this._setAppointmentDialogDefaultDateTime();
            this._setAppointmentDialogTimePickersDisabled(false);
            this._options.$appointmentDialogAllDay.igCheckboxEditor(
				"option", "checked", false);
            this._options.$appointmentDialogDescription.igTextEditor("value", "");
        },
        _setAppointmentDialogDefaultDateTime: function (setTimeOnly) {
            var selectedDate = this.options.selectedDate,
				selectedDateYear = selectedDate.getFullYear(),
				selectedDateMonth = selectedDate.getMonth(),
				firstMonthDay = new Date(selectedDateYear, selectedDateMonth, 1),
				lastMonthDay = new Date(selectedDateYear, selectedDateMonth + 1, 0),
				toDate, fromTime,
				defaultFromTime, defaultToTime;

            if (!setTimeOnly) {
                this._setDatePickerValue(this._options.$appointmentDialogFromDate,
					firstMonthDay, selectedDate, selectedDate);
            }

            defaultFromTime = new Date(selectedDate.getFullYear(), selectedDate.getMonth(),
				selectedDate.getDate(), this._options.appointmentDialogDefaultFromTimeHours);
            defaultToTime = new Date(selectedDate.getFullYear(), selectedDate.getMonth(),
				selectedDate.getDate(), this._options.appointmentDialogDefaultToTimeHours);

            this._setTimePickerValue(this._options.$appointmentDialogFromTime,
				null, defaultToTime, defaultFromTime);

            if (!setTimeOnly) {
                this._setDatePickerValue(this._options.$appointmentDialogToDate,
					selectedDate, lastMonthDay, selectedDate);
            }

            this._setTimePickerValue(this._options.$appointmentDialogToTime,
				defaultFromTime, null, defaultToTime);
        },
        _setAppointmentDialogTimePickersDisabled: function (disabled) {
            this._options.$appointmentDialogFromTime.igDateEditor(
				"option", "disabled", disabled);
            this._options.$appointmentDialogToTime.igDateEditor(
				"option", "disabled", disabled);
        },
        _setDatePickerValue: function (picker, minValue, maxValue, value) {
            picker.igDatePicker("option", "minValue", null);
            picker.igDatePicker("option", "maxValue", null);
            picker.igDatePicker("option", "value", value);
            picker.igDatePicker("option", "minValue", minValue);
            picker.igDatePicker("option", "maxValue", maxValue);
        },
        _setTimePickerValue: function (picker, minValue, maxValue, value) {
            picker.igDateEditor("option", "minValue", null);
            picker.igDateEditor("option", "maxValue", null);
            picker.igDateEditor("option", "value", value);
            picker.igDateEditor("option", "minValue", minValue);
            picker.igDateEditor("option", "maxValue", maxValue);
        },
        _renderAppointmentDialog: function () {
        	var self = this, $appointmentDialogForm = $("<form></form>")
					.addClass(this.css.appointmentDialogForm),
            	$subjectLocationContainer = $("<div></div>")
        			.addClass(this.css.sideBySideGroup);

            this._options.$appointmentDialog = $appointmentDialogForm
				.appendTo(this.element)
				.dialog({
				    autoOpen: false,
				    title: "Create New Appointment",
				    modal: true,
				    width: "500px",
				    resizable: false,
				    create: function () {
				    	$appointmentDialogForm.append($subjectLocationContainer);
				    	self._renderAppointmentDialogSubject($subjectLocationContainer);
				    	self._renderAppointmentDialogLocation($subjectLocationContainer);
				        self._renderAppointmentDialogFromDateTime($appointmentDialogForm);
				        self._renderAppointmentDialogToDateTime($appointmentDialogForm);
				        self._renderAppointmentDialogAllDay($appointmentDialogForm);
				        self._renderAppointmentDialogDescription($appointmentDialogForm);
				        self._renderAppointmentDialogActions($appointmentDialogForm);
				    }
				});
        },
        _renderAppointmentDialogSubject: function (container) {
            var $subjectContainer = $("<div></div").addClass(this.css.appointmentDialogFormGroup),
				$subjectLabel = $("<label></label>")
					.text("Subject");

            this._options.$appointmentDialogSubject = $("<input type='text' />")
				.addClass(this.css.appointmentDialogSubject);

            container.append($subjectContainer
				.append($subjectLabel)
				.append(this._options.$appointmentDialogSubject));

            this._options.$appointmentDialogSubject.igTextEditor({
                placeHolder: "Subject"
            });
        },
        _renderAppointmentDialogLocation: function (container) {
            var $locationContainer = $("<div></div>").addClass(this.css.appointmentDialogFormGroup),
				$locationLabel = $("<label></label>")
					.text("Location");

            this._options.$appointmentDialogLocation = $("<input type='text' />")
				.addClass(this.css.appointmentDialogLocation);

            container.append($locationContainer
				.append($locationLabel)
				.append(this._options.$appointmentDialogLocation));

            this._options.$appointmentDialogLocation.igTextEditor({
                placeHolder: "Location"
            });
        },
        _renderAppointmentDialogFromDateTime: function (container) {
            var self = this,
				$fromContainer = $("<div></div>").addClass(this.css.appointmentDialogFormGroup)
					.addClass(this.css.sideBySideGroup),
				$fromLabel = $("<label></label>").text("From"),
				fromDateOptions, fromTimeOptions;

            this._options.$appointmentDialogFromDate = $("<input type='date' />")
				.addClass(this.css.appointmentDialogFromDate);

            this._options.$appointmentDialogFromTime = $("<input type='date' />")
				.addClass(this.css.appointmentDialogFromTime);

            container.append($fromContainer
				.append($fromLabel)
				.append(this._options.$appointmentDialogFromDate)
				.append(this._options.$appointmentDialogFromTime));

            fromDateOptions = $.extend({}, {
                valueChanged: function (evt, ui) {
                    self._options.$appointmentDialogToDate
						.igDatePicker("option", "minValue", ui.newValue);
                }
            }, this._options.appointmentDialogDatePickersOptions);

            this._options.$appointmentDialogFromDate.igDatePicker(fromDateOptions);

            fromTimeOptions = $.extend({}, {
                valueChanged: function (evt, ui) {
                    self._options.$appointmentDialogToTime
						.igDateEditor("option", "minValue", ui.newValue);
                }
            }, this._options.appointmentDialogTimePickersOptions);

            this._options.$appointmentDialogFromTime.igDateEditor(fromTimeOptions);
        },
        _renderAppointmentDialogToDateTime: function (container) {
            var self = this,
				$toContainer = $("<div></div>").addClass(this.css.appointmentDialogFormGroup)
					.addClass(this.css.sideBySideGroup),
				$toLabel = $("<label></label>").text("To"),
				toDateOptions, toTimeOptions;

            this._options.$appointmentDialogToDate = $("<input type='text' />")
				.addClass(this.css.appointmentDialogToDate);

            this._options.$appointmentDialogToTime = $("<input type='date' />")
				.addClass(this.css.appointmentDialogToTime);

            container.append($toContainer
				.append($toLabel)
				.append(this._options.$appointmentDialogToDate)
				.append(this._options.$appointmentDialogToTime));

            toDateOptions = $.extend({}, {
                valueChanged: function (evt, ui) {
                    self._options.$appointmentDialogFromDate
						.igDatePicker("option", "maxValue", ui.newValue);
                }
            }, this._options.appointmentDialogDatePickersOptions);

            this._options.$appointmentDialogToDate.igDatePicker(toDateOptions);

            toTimeOptions = $.extend({}, {
                valueChanged: function (evt, ui) {
                    self._options.$appointmentDialogFromTime
						.igDateEditor("option", "maxValue", ui.newValue);
                }
            }, this._options.appointmentDialogTimePickersOptions);

            this._options.$appointmentDialogToTime.igDateEditor(toTimeOptions);
        },
        _renderAppointmentDialogAllDay: function (container) {
            var self = this,
				$allDayContainer = $("<div></div>").addClass(this.css.appointmentDialogFormGroup),
				$allDayLabel = $("<label></label>").text("All Day");

            this._options.$appointmentDialogAllDay = $("<input type='checkbox' />")
				.addClass(this.css.appointmentDialogAllDay);

            container.append($allDayContainer
				.append($allDayLabel)
				.append(this._options.$appointmentDialogAllDay));

            this._options.$appointmentDialogAllDay.igCheckboxEditor({
                valueChanged: function (evt, ui) {
                    if (ui.newValue) {
                        self._setAppointmentDialogTimePickersDisabled(true);
                        self._setAppointmentDialogDefaultDateTime(true);
                    } else {
                        self._setAppointmentDialogTimePickersDisabled(false);
                    }
                }
            });
        },
        _renderAppointmentDialogDescription: function (container) {
            var $descriptionContainer = $("<div></div>").addClass(this.css.appointmentDialogFormGroup),
				$descirptionLabel = $("<label></label>").text("Description");

            this._options.$appointmentDialogDescription = $("<textarea></textarea>")
				.addClass(this.css.appointmentDialogDescription);

            container.append($descriptionContainer
				.append($descirptionLabel)
				.append(this._options.$appointmentDialogDescription));

            this._options.$appointmentDialogDescription.igTextEditor({
                textMode: "multiline",
                height: 100
            });
        },
        _renderAppointmentDialogActions: function (container) {
            var $actionsContainer = $("<div></div>").addClass(this.css.appointmentDialogFormGroup);

            this._options.$appointmentDialogSaveButton = $("<input type='submit' />")
				.addClass(this.css.appointmentDialogSaveButton)
				.on("click", $.proxy(this._onCreateAppointmentClicked, this))
				.val("Save");

            this._options.$appointmentDialogCancelButton = $("<button></button")
				.addClass(this.css.appointmentDialogCancelButton)
				.on("click", $.proxy(this._onCancelAppointmentClicked, this))
				.text("Cancel");

            container.append($actionsContainer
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
        _onCancelAppointmentClicked: function (event) {
            event.preventDefault();
            this._options.$appointmentDialog.dialog("close");
        },
        _onCreateAppointmentClicked: function (event) {
            event.preventDefault();
            var fromDateValue = this._options.$appointmentDialogFromDate.igDatePicker("value"),
				fromTimeValue = this._options.$appointmentDialogFromTime.igDateEditor("value"),
				toDateValue = this._options.$appointmentDialogToDate.igDatePicker("value"),
				toTimeValue = this._options.$appointmentDialogToTime.igDateEditor("value"),
				appointment, start, end;

            start = new Date(fromDateValue.getFullYear(), fromDateValue.getMonth(), fromDateValue.getDate(),
				fromTimeValue.getHours(), fromTimeValue.getMinutes());
            end = new Date(toDateValue.getFullYear(), toDateValue.getMonth(), toDateValue.getDate(),
				toTimeValue.getHours(), toTimeValue.getMinutes());
            appointment = {
                subject: this._options.$appointmentDialogSubject.igTextEditor("value"),
                location: this._options.$appointmentDialogLocation.igTextEditor("value"),
                start: start,
                end: end,
                description: this._options.$appointmentDialogDescription.igTextEditor("value")
            };

            this.createAppointment(appointment);
            this._options.$appointmentDialog.dialog("close");
        },
        createAppointment: function (appointment) {
            var dataSource, appointmentOperationResult, newAppointment;

            dataSource = this._scheduler.igSchedulerCore("option", "dataSource");
            dataSource.createAppointmentDataObjectCallback(function (obj) {
                var $ret = new $.ig.AppointmentDataObject();

                $ret.id(obj.id());
                $ret.start(obj.start());
                $ret.end(obj.end());
                $ret.subject(obj.subject());

                return $ret;
            });

            appointmentOperationResult = dataSource.createAppointment();


            newAppointment = appointmentOperationResult.appointment();

            //if (newAppointment != null) {
            newAppointment.start(appointment.start);
            newAppointment.end(appointment.end);
            newAppointment.location(appointment.location);
            newAppointment.subject(appointment.subject);
            //appointment.description(description);
            newAppointment.resourceId(dataSource.resourceItemsSource()[0].id());

            var result = dataSource.endEdit(newAppointment, false);

            return result;
            //}
        },
        deleteAppointment: function () {

        },
        editAppointment: function () {

        },
        _onDayPopoverCreateButtonClicked: function () {
            this._options.$dayPopover.igPopover("hide");
            this._openAppointmentDialog();
        },
        _showDayPopover: function ($element, args) {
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
        _destroyAppointmentDialog: function () {
            // TODO: implement it after igCheckboxEditor is working
        },
		_destroy: function () {
			this._calendar.datepicker("destroy");
			this._destroyAppointmentDialog();
			this._scheduler.igSchedulerCore("destroy");
			this._detachEvents();
			return this;
		},
		_detachEvents: function () {
			this._detachSchedulerEventHandlers();
			this._tab.off(".tab");
		},
		todayButton: function () {
			/* Gets reference to the today UI button.
			```
			$(".selector").%%WidgetName%%("todayButton");
			```
			returnType="$" The visual editor element. */
			return this._todayButton;
		},
		previousButton: function () {
			/* Gets reference to the previous UI button.
			```
			$(".selector").%%WidgetName%%("previousButton");
			```
			returnType="$" The visual editor element. */
			return this._previousButton;
		},
		dateRangeButton: function () {
			/* Gets reference to the date range UI button.
			```
			$(".selector").%%WidgetName%%("dateRangeButton");
			```
			returnType="$" The visual editor element. */
			return this._dateRangeButton;
		},
		nextButton: function () {
			/* Gets reference to the next UI button.
			```
			$(".selector").%%WidgetName%%("nextButton");
			```
			returnType="$" The visual editor element. */
			return this._nextButton;
		},
		getCalendar: function () {
			/* Gets reference to the jQuery calendar UI control.
			```
			$(".selector").%%WidgetName%%("getCalendar");
			```
			returnType="$" The visual editor element. */
			return this._calendar;
		}
	});

	$.extend($.ui.igScheduler, { version: "<build_number>" });
	return $.ui.igScheduler;// REMOVE_FROM_COMBINED_FILES
}));// REMOVE_FROM_COMBINED_FILES
