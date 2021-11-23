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
* Intl.js
* infragistics.templating.js
* infragistics.util.js
* infragistics.util.jquery.js
* infragistics.ui.scroll.js
* infragistics.ext_core.js
* infragistics.ext_text.js
* infragistics.ext_collections.js
* infragistics.ext_io.js
* infragistics.ext_ui.js
* infragistics.ext_collectionsExtended.js
* infragistics.ext_threading.js
* infragistics.ext_web.js
* infragistics.xml.js
* infragistics.dv_core.js
* infragistics.dv_jquerydom.js
* infragistics.datasource.js
* infragistics.ui.widget.js
* infragistics.scheduler.core.js
* infragistics.ui.scheduler.core.js
* infragistics.ui.shared.js
* infragistics.ui.popover.js
* infragistics.ui.validator.js
* infragistics.ui.notifier.js
* infragistics.ui.editors.js
* infragistics.ui.combo.js
*
* Example to use:
*	<script type="text/javascript">
*	$(function () {
*		$("#scheduler").igScheduler({
*			height: "100%",
*			width: "100%",
*			views: ["month", "agenda"],
*			viewMode: "monthView",
*			selectedDate: new Date(2017, 3, 15),
*			dataSource: new $.ig.DataSource(data);
*		});
*	</script>
*	<input id="scheduler" />
*/

(function (factory) {
	if (typeof define === "function" && define.amd) {

		// AMD. Register as an anonymous module.
		define([
			"./infragistics.ui.widget",
			"./infragistics.datasource",
			"./infragistics.ui.scroll",
			"./infragistics.scheduler.core",
			"./infragistics.ui.scheduler.core"
		 ], factory);
	} else {

		// Browser globals
		return factory(jQuery);
	}
}
(function ($) {
	/*
		igScheduler is a schedule control.
	*/
	"use strict";
	$.widget("ui.igScheduler", $.ui.igWidget, {
		localeWidgetName: "SchedulerLocale",
		options: {
			/* type="array" Lists of all the views, rendered in the Scheduler.
				```
				//Initialize
				$(".selector").%%WidgetName%%({
					views: ["monthView", "agendaView"]
				});

				//Get
				var views = $(".selector").%%WidgetName%%("option", "views");
				```
			*/
			views: [ "monthView", "agendaView", "weekView", "dayView" ],
			/* type="monthView|agendaView|weekView|dayView" Gets/Sets current view mode in the Scheduler. If this options is not defined, then the first defined view in the views property is taken.
				```
				//Initialize
				$(".selector").%%WidgetName%%({
					viewMode: "agendaView"
				});

				//Get
				var mode = $(".selector").%%WidgetName%%("option", "viewMode");

				//Set
				$(".selector").%%WidgetName%%("option", "width", "agendaView");
				```
			monthView type="string" Enables MonthView in the Scheduler.
			agendaView type="string" Enables AgendaView in the Scheduler.
			*/
			viewMode: null,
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
			/* type="bool" Enables/Disables today button.
				```
				//Initialize
				$(".selector").%%WidgetName%%({
					enableTodayButton: false
				});

				//Get
				var isEnabled = $(".selector").%%WidgetName%%("option", "enableTodayButton");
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
				```
				string The widget width can be set in pixels (px) and percentage (%).
				number The widget width can be set as a number in pixels.
				null type="object" will stretch to fit data, if no other widths are defined.
			*/
			width: "100%",
			/* type="string|number|null" Gets/Sets the height of the control.
				```
				//Initialize
				$(".selector").%%WidgetName%%({
					height : 250
				});

				//Get
				var height = $(".selector").%%WidgetName%%("option", "height");
				```
				string The height can be set in pixels (px) and percentage (%).
				number The height can be set as a number in pixels.
				null type="object" will fit the editor inside its parent container, if no other heights are defined.
			*/
			height: "100%",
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

				//Set
				var setting = $(".selector").%%WidgetName%%("option", "agendaViewSettings");
				setting.dateRangeInterval = 1;
				$(".selector").%%WidgetName%%("option", "agendaViewSettings", settings);
				```
			*/
			agendaViewSettings: {
				/* type="number" Gets/Sets the number of days shown in AgendaView mode.
					```
					//Initialize
					$(".selector").%%WidgetName%%({
						agendaViewSettings: {
							dateRangeInterval: 3
						}
					});

					//Get
					var setting = $(".selector").%%WidgetName%%("option", "agendaViewSettings");

					//Set
					var setting = $(".selector").%%WidgetName%%("option", "agendaViewSettings");
					setting.dateRangeInterval = 1;
					$(".selector").%%WidgetName%%("option", "agendaViewSettings", settings);
					```
				*/
				dateRangeInterval: 7
			},
			/* type="object" Gets/Sets WeekView settings.
				```
				//Initialize
				$(".selector").%%WidgetName%%({
					weekViewSettings: {
						timeSlotInterval: "fiveMinutes",
						weekViewDisplayMode: "workingDaysOnly",
						workingHoursDisplayMode: "workingHoursOnly"
					}
				});

				//Get
				var setting = $(".selector").%%WidgetName%%("option", "weekViewSettings");

				//Set
				var setting = $(".selector").%%WidgetName%%("option", "weekViewSettings");
				setting.timeSlotInterval = 30;
				$(".selector").%%WidgetName%%("option", "weekViewSettings", settings);
				```
			*/
			weekViewSettings: {
				/* type="string" Gets/Sets the week view display mode (whether to show all days or just working days).
					```
					//Initialize
					$(".selector").%%WidgetName%%({
						weekViewSettings: {
							weekViewDisplayMode: "workingDaysOnly"
						}
					});

					//Get
					var setting = $(".selector").%%WidgetName%%("option", "weekViewSettings");

					//Set
					var setting = $(".selector").%%WidgetName%%("option", "weekViewSettings");
					setting.weekViewDisplayMode = "all7Days";
					$(".selector").%%WidgetName%%("option", "weekViewSettings", settings);
					```
				*/
				weekViewDisplayMode: "workingDaysOnly",
				/* type="string" Gets/Sets whether to display all hours or just working hours.
					```
					//Initialize
					$(".selector").%%WidgetName%%({
						weekViewSettings: {
							workingHoursDisplayMode: "workingHoursOnly"
						}
					});

					//Get
					var setting = $(".selector").%%WidgetName%%("option", "weekViewSettings");

					//Set
					var setting = $(".selector").%%WidgetName%%("option", "weekViewSettings");
					setting.workingHoursDisplayMode = "workingHoursOnly";
					$(".selector").%%WidgetName%%("option", "weekViewSettings", settings);
					```
				*/
				workingHoursDisplayMode: "workingHoursOnly",
				/* type="string" Gets/Sets the time slots duration. 5, 6, 10, 15, 30 and 60 minutes are supported.
					```
					//Initialize
					$(".selector").%%WidgetName%%({
						weekViewSettings: {
							timeSlotInterval: "tenMinutes"
						}
					});

					//Get
					var setting = $(".selector").%%WidgetName%%("option", "weekViewSettings");

					//Set
					var setting = $(".selector").%%WidgetName%%("option", "weekViewSettings");
					setting.timeSlotInterval = "tenMinutes";
					$(".selector").%%WidgetName%%("option", "weekViewSettings", settings);
					```
				*/
				timeSlotInterval: "fiveMinutes"
			},
			/* type="object" Gets/Sets DayView settings.
				```
				//Initialize
				$(".selector").%%WidgetName%%({
					dayViewSettings: {
						timeSlotInterval: "tenMinutes",
						dayViewNumberOfDays: "3",
						workingHoursDisplayMode: "workingHoursOnly"
					}
				});

				//Get
				var setting = $(".selector").%%WidgetName%%("option", "dayViewSettings");

				//Set
				var setting = $(".selector").%%WidgetName%%("option", "dayViewSettings");
				setting.timeSlotInterval = "tenMinutes";
				$(".selector").%%WidgetName%%("option", "dayViewSettings", settings);
				```
			*/
			dayViewSettings: {
				/* type="string" Gets/Sets the time slots duration. 5, 6, 10, 15, 30 and 60 minutes are supported.
					```
					//Initialize
					$(".selector").%%WidgetName%%({
						dayViewSettings: {
							timeSlotInterval: "tenMinutes"
						}
					});

					//Get
					var setting = $(".selector").%%WidgetName%%("option", "dayViewSettings");

					//Set
					var setting = $(".selector").%%WidgetName%%("option", "dayViewSettings");
					setting.timeSlotInterval = "tenMinutes";
					$(".selector").%%WidgetName%%("option", "dayViewSettings", settings);
					```
				*/
				timeSlotInterval: "fiveMinutes",
				/* type="number" Gets/Sets the number of days are visible at a time in the day view. 1 to 7 days are supported.
					```
					//Initialize
					$(".selector").%%WidgetName%%({
						dayViewSettings: {
							dayViewNumberOfDays: 5
						}
					});

					//Get
					var setting = $(".selector").%%WidgetName%%("option", "dayViewSettings");

					//Set
					var setting = $(".selector").%%WidgetName%%("option", "dayViewSettings");
					setting.dayViewNumberOfDays = 5;
					$(".selector").%%WidgetName%%("option", "dayViewSettings", settings);
					```
				*/
				dayViewNumberOfDays: 1,
				/* type="string" Gets/Sets whether to display all hours or just working hours.
					```
					//Initialize
					$(".selector").%%WidgetName%%({
						dayViewSettings: {
							workingHoursDisplayMode: "workingHoursAndNonWorkingHours"
						}
					});

					//Get
					var setting = $(".selector").%%WidgetName%%("option", "dayViewSettings");

					//Set
					var setting = $(".selector").%%WidgetName%%("option", "dayViewSettings");
					setting.workingHoursDisplayMode = "workingHoursAndNonWorkingHours";
					$(".selector").%%WidgetName%%("option", "dayViewSettings", settings);
					```
				*/
				workingHoursDisplayMode: "workingHoursOnly"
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
						isWeekdayVisible: true,
						isWeekNumberVisible: true,
						isPreviousMonthShown: true,
						isNextMonthShown: true
					}
				});

				//Get
				var setting = $(".selector").%%WidgetName%%("option", "monthViewSettings");

				//Set
				var setting = $(".selector").%%WidgetName%%("option", "monthViewSettings");
				settings.isHorizontalSeparatorVisibile = false;
				settings.isVerticalSeparatorVisibile = false;
				settings.isWeekdayVisible = false;
				settings.isWeekNumberVisible = false;
				settings.isPreviousMonthShown = false;
				settings.isNextMonthShown = false;
				$(".selector").%%WidgetName%%("option", "monthViewSettings", settings);
				```
			*/
			monthViewSettings: {
				/* type="string" Gets/Sets the type of content displayed in a MonthView day.
					```
					//Initialize
					$(".selector").%%WidgetName%%({
						monthViewSettings: {
							appointmentMode: "indicator"
						}
					});

					//Get
					var mode = $(".selector").%%WidgetName%%("option", "monthViewSettings").appointmentMode;

					//Set
					var setting = $(".selector").%%WidgetName%%("option", "monthViewSettings");
					settings.viewSplitOrientation = "indicator";
					$(".selector").%%WidgetName%%("option", "monthViewSettings", settings);
					```
				auto type="string" Depending on the screen size, indicates square indicator mode for the appointment in the Month View, if scheduler size is larger than 768px, otherwise identifies horizontal one.
				indicator type="string" Indicates that a square indicator should be displayed.
				detailed type="string" Indicates that the subject should be displayed.
				*/
				appointmentMode: "auto",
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
				agendaVisibilityType: "allAppointments",
				/* type="string" Gets/Sets the orientation, which determines whether the MonthView and AgendaView views are split vertically or horizontally. This option can be used when the AgendaView is displayed in the MonthView.
					```
					//Initialize
					$(".selector").%%WidgetName%%({
						monthViewSettings: {
							viewSplitOrientation: "horizontal"
						}
					});

					//Get
					var orientation = $(".selector").%%WidgetName%%("option", "monthViewSettings").viewSplitOrientation;

					//Set
					var setting = $(".selector").%%WidgetName%%("option", "monthViewSettings");
					settings.viewSplitOrientation = "horizontal";
					$(".selector").%%WidgetName%%("option", "monthViewSettings", settings);
					```
				auto type="string" Depending on the screen size, identifies vertical split if scheduler size is larger than 768px, otherwise identifies horizontal one.
				vertical type="string" Identifies a vertical split between the Scheduler's views.
				horizontal type="string" Identifies a horizontal split between the Scheduler's views.
				*/
				viewSplitOrientation: "auto",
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

					//Set
					var setting = $(".selector").%%WidgetName%%("option", "monthViewSettings");
					settings.isHorizontalSeparatorVisibile = false;
					$(".selector").%%WidgetName%%("option", "monthViewSettings", settings);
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

					//Set
					var setting = $(".selector").%%WidgetName%%("option", "monthViewSettings");
					settings.isVerticalSeparatorVisibile = false;
					$(".selector").%%WidgetName%%("option", "monthViewSettings", settings);
					```
				*/
				isVerticalSeparatorVisibile: false,
				/* type="bool" Gets/sets the visibility of the weekday names in MonthView.
					```
					//Initialize
					$(".selector").%%WidgetName%%({
						monthViewSettings: {
							isWeekdayVisible: true
						}
					});

					//Get
					var isVisible = $(".selector").%%WidgetName%%("option", "monthViewSettings").isWeekdayVisible;

					//Set
					var setting = $(".selector").%%WidgetName%%("option", "monthViewSettings");
					settings.isWeekdayVisible = false;
					$(".selector").%%WidgetName%%("option", "monthViewSettings", settings);
					```
				*/
				isWeekdayVisible: true,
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

					//Set
					var setting = $(".selector").%%WidgetName%%("option", "monthViewSettings");
					settings.isWeekNumberVisible = false;
					$(".selector").%%WidgetName%%("option", "monthViewSettings", settings);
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

					//Set
					var setting = $(".selector").%%WidgetName%%("option", "monthViewSettings");
					settings.isPreviousMonthShown = false;
					$(".selector").%%WidgetName%%("option", "monthViewSettings", settings);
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

					//Set
					var setting = $(".selector").%%WidgetName%%("option", "monthViewSettings");
					settings.isNextMonthShown = false;
					$(".selector").%%WidgetName%%("option", "monthViewSettings", settings);
					```
				*/
				isNextMonthShown: true
			},
			/* type="bool" Gets/Sets whether the appointment dialog and the related day and appointment popups should be shown.
				```
				// Initialize
				$(".selector").%%WidgetName%%({
					appointmentDialogSuppress : true
				});

				// Get
				var appointmentDialogSuppress = $(".selector").%%WidgetName%%("option", "appointmentDialogSuppress");

				// Set
				$(".selector").%%WidgetName%%("option", "appointmentDialogSuppress", true);
				```
			*/
			appointmentDialogSuppress: false,
			/* type="object" Gets/Sets dataSource of type $.ig.scheduler.ScheduleListDataSource.
				```
				//Initialize
				$(".selector").%%WidgetName%%({
					dataSource : ds
				});

				//Get
				var ds = $(".selector").%%WidgetName%%("option", "dataSource");

				This code will return the appointments which are of type [$.ig.DataSource](ig.datasource)
				var appointmentItemsSource = ds.appointmentItemsSource();

				This code will return the resources which are array of objects
				var appointmentItemsSource = ds.resourceItemsSource();

				//Set
				$(".selector").%%WidgetName%%("option", "dataSource", ds);
				```
			*/
			dataSource: null,
			/* type="object" Gets the resources collection that holds the activities` owners

			//Initialize
				var resources = [
					{ id: 1, displayName: "Trina Friesen" },
					{ id: 2, displayName: "Mack Koch" }];
				$(".selector").%%WidgetName%%({
					resources: resources
				});

			// Get
			var resources = $(".selector").%%WidgetName%%("option", "resources");
			*/
			resources: null
		},

		// jscs:disable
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
			/* Class applied to the today button icon. Default value is 'ui-icon ui-icon-calendar-day' */
			todayButtonIcon: "ui-icon ui-icon-calendar-day",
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
			/* Class applied to the month view tab icon. Default value is 'ui-icon ui-icon-calendar' */
			monthTabIcon: "ui-icon ui-icon-calendar",
			/* Class applied to the agenda view tab icon. Default value is 'ui-icon ui-icon-note' */
			agendaTabIcon: "ui-icon ui-icon-note",
			/* Class applied to the week view tab icon. Default value is 'ui-icon ui-icon-week' */
			weekTabIcon: "ui-icon ui-icon-week",
			/* Class applied to the day view tab icon. Default value is 'ui-icon ui-icon-day' */
			dayTabIcon: "ui-icon ui-icon-day",
			/* Class applied to the selected view tab. Default value is 'ui-igscheduler-tabs-selected' */
			selectedTab: "ui-igscheduler-tabs-selected",
			/* Class applied to side by side group of input fields in the appointment dialog. Default value is 'ui-igscheduler-side-by-side-group'. */
			sideBySideGroup: "ui-igscheduler-side-by-side-group",
			/* Class applied to the day popover content. Default value is 'ui-igscheduler-day-popover-content'. */
			dayPopoverContent: "ui-igscheduler-day-popover-content",
			/* Class applied to the day popover create button. Default value is 'ui-igscheduler-day-popover-create-button'. */
			dayPopoverCreateButton: "ui-igscheduler-day-popover-create-button",
			/* Class applied to the appointment popover content. Default value is 'ui-igscheduler-appointment-popover-content'. */
			appointmentPopoverContent: "ui-igscheduler-appointment-popover-content",
			/* Class applied to the appointment popover subject. Default value is 'ui-igscheduler-appointment-popover-subject'. */
			appointmentPopoverSubject: "ui-igscheduler-appointment-popover-subject",
			/* Class applied to the appointment popover start and end time. Default value is 'ui-igscheduler-appointment-popover-from-to'. */
			appointmentPopoverFromTo: "ui-igscheduler-appointment-popover-from-to",
			/* Class applied to the appointment popover actions - open and delete. Default value is 'ui-igscheduler-appointment-actions'. */
			appointmentPopoverActions: "ui-igscheduler-appointment-actions",
			/* Class applied to the appointment popover delete button. Default value is 'ui-igscheduler-appointment-popover-delete-button ui-igdanger-btn'. */
            appointmentPopoverDeleteButton: "ui-igscheduler-appointment-popover-delete-button ui-igdanger-btn",
			/* Class applied to the appointment popover open button. Default value is 'ui-igscheduler-appointment-popover-open-button'. */
			appointmentPopoverOpenButton: "ui-igscheduler-appointment-popover-open-button",
			/* Class applied to the appointment dialog. Default value is 'ui-igscheduler-appointment-dialog'. */
			appointmentDialog: "ui-igscheduler-appointment-dialog",
			/* Class applied to the appointment dialog form. Default value is 'ui-igscheduler-appointment-dialog-form'. */
			appointmentDialogForm: "ui-igscheduler-appointment-dialog-form",
			/* Class applied to an appointment dialog form group. Default value is 'ui-igscheduler-appointment-form-group'.*/
			appointmentDialogFormGroup: "ui-igscheduler-appointment-form-group",
			/* Class applied to the appointment dialog subject editor. Default value is 'ui-igscheduler-appointment-dialog-subject'. */
			appointmentDialogSubject: "ui-igscheduler-appointment-dialog-subject",
			/* Class applied to the appointment dialog location editor. Default value is 'ui-igscheduler-appointment-dialog-location'. */
			appointmentDialogLocation: "ui-igscheduler-appointment-dialog-location",
			/* Class applied to the appointment dialog from datepicker. Default value is 'ui-igscheduler-appointment-dialog-from-date'. */
			appointmentDialogFromDate: "ui-igscheduler-appointment-dialog-from-date",
			/* Class applied to the appointment dialog from datetime label. Default value is 'ui-igscheduler-appointment-dialog-from-date-time-label'.  */
			appointmentDialogFromDateTimeLabel: "ui-igscheduler-appointment-dialog-from-date-time-label",
			/* Class applied to the appointment dialog from timepicker. Default value is 'ui-igscheduler-appointment-dialog-from-time'. */
			appointmentDialogFromTime: "ui-igscheduler-appointment-dialog-from-time",
			/* Class applied to the appointment dialog to datepicker. Default value is 'ui-igscheduler-appointment-dialog-to-date'. */
			appointmentDialogToDate: "ui-igscheduler-appointment-dialog-to-date",
			/* Class applied to the appointment dialog to datetime label. Default value is 'ui-igscheduler-appointment-dialog-to-date-time-label'. */
			appointmentDialogToDateTimeLabel: "ui-igscheduler-appointment-dialog-to-date-time-label",
			/* Class applied to the appointment dialog to timepicker. Default value is 'ui-igscheduler-appointment-dialog-to-time'. */
			appointmentDialogToTime: "ui-igscheduler-appointment-dialog-to-time",
			/* Class applied to the appointment dialog description editor. Default value is 'ui-igscheduler-appointment-dialog-description'. */
			appointmentDialogDescription: "ui-igscheduler-appointment-dialog-description",
			/* Class applied to the appointment dialog create button. Default value is 'ui-igscheduler-appointment-dialog-create-button'. */
			appointmentDialogCreateButton: "ui-igscheduler-appointment-dialog-create-button",
			/* Class applied to the appointment dialog save button. Default value is 'ui-igscheduler-appointment-dialog-save-button'. */
			appointmentDialogSaveButton: "ui-igscheduler-appointment-dialog-save-button",
			/* Class applied to the appointment dialog cancel button. Default value is 'ui-igscheduler-appointment-dialog-cancel-button'. */
			appointmentDialogCancelButton: "ui-igscheduler-appointment-dialog-cancel-button",
			/* Class applied to the delete appointment confirmation dialog. Default value is 'ui-igscheduler-delete-appointment-dialog-confirmation'. */
			deleteAppointmentDialogConfirmation: "ui-igscheduler-delete-appointment-dialog-confirmation",
			/* Class applied to the delete appointment dialog actions. Default value is 'ui-igscheduler-delete-appointment-dialog-actions'. */
			deleteAppointmentDialogActions: "ui-igscheduler-delete-appointment-dialog-actions",
			/* Class applied to the delete appointment dialog cancel button. Default value is 'ui-igscheduler-delete-appointment-dialog-cancel-button'. */
			deleteAppointmentDialogCancelButton: "ui-igscheduler-delete-appointment-dialog-cancel-button",
			/* Class applied to the delete appointment dialog delete button. Default value is 'ui-igscheduler-delete-appointment-dialog-delete-button ui-igdanger-btn'. */
            deleteAppointmentDialogDeleteButton: "ui-igscheduler-delete-appointment-dialog-delete-button ui-igdanger-btn",
            /* Class applied to the delete occurrence dialog text. Default value is 'ui-igscheduler-delete-occurrence-text'. */
            deleteOccurrenceDialogText: "ui-igscheduler-delete-occurrence-dialog-text",
            /* Class applied to the delete occurrence dialog actions. Default value is 'ui-igscheduler-delete-occurrence-dialog-actions'. */
            deleteOccurrenceDialogActions: "ui-igscheduler-delete-occurrence-dialog-actions",
            /* Class applied to the delete occurrence dialog delete button. Default value is 'ui-igscheduler-delete-occurrence-dialog-delete-button ui-igdanger-btn'. */
            deleteOccurrenceDialogDeleteButton: "ui-igscheduler-delete-occurrence-dialog-delete-button ui-igdanger-btn",
            /* Class applied to the delete occurrence dialog delete series button. Default value is 'ui-igscheduler-delete-occurrence-dialog-delete-series-button ui-igdanger-btn'. */
            deleteOccurrenceDialogDeleteSeriesButton: "ui-igscheduler-delete-occurrence-dialog-delete-series-button ui-igdanger-btn",
            /* Class applied to the delete occurrence dialog cancel button. Default value is 'ui-igscheduler-delete-occurrence-dialog-cancel-button'. */
            deleteOccurrenceDialogCancelButton: "ui-igscheduler-delete-occurrence-dialog-cancel-button",
			/* Class applied to the edit appointment confirmation dialog. Default value is 'ui-igscheduler-edit-appointment-dialog-confirmation'. */
			editAppointmentDialogConfirmation: "ui-igscheduler-edit-appointment-dialog-confirmation",
			/* Class applied to the edit appointment dialog actions. Default value is 'ui-igscheduler-edit-appointment-dialog-actions'. */
			editAppointmentDialogActions: "ui-igscheduler-edit-appointment-dialog-actions",
			/* Class applied to the edit appointment dialog edit occurrence button. Default value is 'ui-igscheduler-edit-appointment-dialog-occurrence-button'. */
			editAppointmentDialogOccurrenceButton: "ui-igscheduler-edit-appointment-dialog-occurrence-button",
			/* Class applied to the edit appointment dialog delete button. Default value is 'ui-igscheduler-edit-appointment-dialog-series-button'. */
			editAppointmentDialogSeriesButton: "ui-igscheduler-delete-appointment-dialog-series-button",
			/* Class applied to the combo resources element. */
			resourcesCombo: "ui-igscheduler-resources-combo",
			/* Class applied to the combo item resource color element. */
			resourcesComboItemColor: "ui-igscheduler-resources-combo-item-color",
			/* Class applied to the combo item resource text element. */
			resourcesComboItemDisplayText: "ui-igscheduler-resources-combo-item-text",
			/* Class applied to the combo resources element. */
            recurrenceCheckbox: "ui-igscheduler-recurrence-checkbox"
		},

		// jscs:enable
		events: {
			/* igWidget events go here */
			/*  cancel="true" Fired before agenda view range is changed when using previous and next buttons (fired only in Agenda View)
			```
				//Bind after initialization
				$(document).on("igscheduleragendarangechanging", ".selector", function (evt, ui) {
					//return reference to the scheduler.
					ui.owner;
					//return reference to the days to be shown in AgendaView mode.
					ui.dateRangeInterval;
					//return reference to the current AgendaView start date.
					ui.currentAgendaRangeStartDate;
					//return reference to the new AgendaView start date.
					ui.newAgendaRangeStartDate;
				});

				//Initialize
				$(".selector").igScheduler({
					agendaRangeChanging: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.dateRangeInterval" argType="number" Gets a reference to the days to be shown in AgendaView mode.
				eventArgument="ui.currentAgendaRangeStartDate" argType="object" Gets a reference to the current AgendaView start date.
				eventArgument="ui.newAgendaRangeStartDate" argType="object" Gets a reference to the newly AgendaView start date.
			*/
			agendaRangeChanging: "agendaRangeChanging",
			/*  cancel="false" Fired after agenda view range is changed when using previous and next buttons (fired only in Agenda View)
			```
				//Bind after initialization
				$(document).on("igscheduleragendarangechanged", ".selector", function (evt, ui) {
					//return reference to the scheduler.
					ui.owner;
					//return reference to the days to be shown in AgendaView mode.
					ui.dateRangeInterval;
					//return reference to the AgendaView start date.
					ui.newAgendaRangeStartDate;
				});

				//Initialize
				$(".selector").igScheduler({
					agendaRangeChanged: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.dateRangeInterval" argType="number" Gets a reference to the days to be shown in AgendaView mode.
				eventArgument="ui.newAgendaRangeStartDate" argType="object" Gets a reference to the newly AgendaView start date.
			*/
			agendaRangeChanged: "agendaRangeChanged",
			/* cancel="false" Fired when a day is selected from the datepicker calendar.
			```
				//Bind after initialization
				$(document).on("igschedulerdayselected", ".selector", function (evt, ui) {
					//return reference to the scheduler.
					ui.owner;
					//return reference to the selected date.
					ui.date;
				});

				//Initialize
				$(".selector").igScheduler({
					daySelected: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.date" argType="object" Gets a reference to currently selected date.
			*/
			daySelected: "daySelected",
			/* cancel="true" Fired before changing the month begins, when using previous and next buttons (fired only in Month View)
			```
				//Bind after initialization
				$(document).on("igschedulermonthchanging", ".selector", function (evt, ui) {
					//return reference to the scheduler.
					ui.owner;
					//return reference to the new selected date.
					ui.newSelectedDate;
					//return reference to the currently selected date.
					ui.currentSelectedDate;
				});

				//Initialize
				$(".selector").igScheduler({
					monthChanging: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.newSelectedDate" argType="object" Gets a reference to newly selected date.
				eventArgument="ui.currentSelectedDate" argType="object" Gets a reference to the currently selected date.
			*/
			monthChanging: "monthChanging",
			/* cancel="false" Fired after month is changed when using previous and next buttons (fired only in Month View)
			```
				//Bind after initialization
				$(document).on("igschedulermonthchanged", ".selector", function (evt, ui) {
					//return reference to the scheduler.
					ui.owner;
					//return reference to the selected date.
					ui.newSelectedDate;
				});

				//Initialize
				$(".selector").igScheduler({
					monthChanged: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.newSelectedDate" argType="object" Gets a reference to newly selected date.
			*/
			monthChanged: "monthChanged",
			/* cancel="false" Fired before rendering of the scheduler begins.
			```
				//Bind after initialization
				$(document).on("igschedulerrendering", ".selector", function (evt, ui) {
					//return reference to the scheduler.
					ui.owner;
				});

				//Initialize
				$(".selector").igScheduler({
					rendering: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler performing rendering.
			*/
			rendering: "rendering",
			/* cancel="false" Fired after rendering of the scheduler has finished.
			```
				//Bind after initialization
				$(document).on("igschedulerrendered", ".selector", function (evt, ui) {
					//return reference to the scheduler.
					ui.owner;
				});

				//Initialize
				$(".selector").igScheduler({
					rendered: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler that performed the rendering.
			*/
			rendered: "rendered",
			/* cancel="true" Fired before changing the week begins, when using previous and next buttons (fired only in Week View)
			```
				//Bind after initialization
				$(document).on("igschedulerweekchanging", ".selector", function (evt, ui) {
					//return reference to the scheduler.
					ui.owner;
					//return reference to the new selected date.
					ui.newSelectedDate;
					//return reference to the currently selected date.
					ui.currentSelectedDate;
				});

				//Initialize
				$(".selector").igScheduler({
					weekChanging: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.newSelectedDate" argType="object" Gets a reference to newly selected date.
				eventArgument="ui.currentSelectedDate" argType="object" Gets a reference to the currently selected date.
			*/
			weekChanging: "weekChanging",
			/* cancel="false" Fired after week is changed when using previous and next buttons (fired only in Week View)
			```
				//Bind after initialization
				$(document).on("igschedulerweekchanged", ".selector", function (evt, ui) {
					//return reference to the scheduler.
					ui.owner;
					//return reference to the selected date.
					ui.newSelectedDate;
				});

				//Initialize
				$(".selector").igScheduler({
					weekChanged: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.newSelectedDate" argType="object" Gets a reference to newly selected date.
			*/
			weekChanged: "weekChanged",
			/* cancel="true" Fired before changing the day begins, when using previous and next buttons (fired only in Day View)
			```
				//Bind after initialization
				$(document).on("igschedulerdaychanging", ".selector", function (evt, ui) {
					//return reference to the scheduler.
					ui.owner;
					//return reference to the new selected date.
					ui.newSelectedDate;
					//return reference to the currently selected date.
					ui.currentSelectedDate;
				});

				//Initialize
				$(".selector").igScheduler({
					dayChanging: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.newSelectedDate" argType="object" Gets a reference to newly selected date.
				eventArgument="ui.currentSelectedDate" argType="object" Gets a reference to the currently selected date.
			*/
			dayChanging: "dayChanging",
			/* cancel="false" Fired after day is changed when using previous and next buttons (fired only in Day View)
			```
				//Bind after initialization
				$(document).on("igschedulerdaychanged", ".selector", function (evt, ui) {
					//return reference to the scheduler.
					ui.owner;
					//return reference to the selected date.
					ui.newSelectedDate;
				});

				//Initialize
				$(".selector").igScheduler({
					dayChanged: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.newSelectedDate" argType="object" Gets a reference to newly selected date.
			*/
			dayChanged: "dayChanged",
			/* cancel="true" Fired before the view is changed, when using the menu buttons.
			```
				//Bind after initialization
				$(document).on("igschedulerviewchanging", ".selector", function (evt, ui) {
					//return reference to the scheduler.
					ui.owner;
					//return reference to the currently selected view.
					ui.currentSelectedView
					//return reference to the newly selected view.
					ui.newSelectedView;
				});

				//Initialize
				$(".selector").igScheduler({
					viewChanging: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.currentSelectedView" argType="string" Gets a reference to the currently selected view.
				eventArgument="ui.newSelectedView" argType="string" Gets a reference to the newly selected view.
			 */
			viewChanging: "viewChanging",
			/* cancel="false" Fired after the view is changed, when using the menu buttons.
			```
				//Bind after initialization
				$(document).on("igschedulerviewchanged", ".selector", function (evt, ui) {
					//return reference to the scheduler.
					ui.owner;
					//return reference to the newly selected view.
					ui.newSelectedView;
				});

				//Initialize
				$(".selector").igScheduler({
					viewChanged: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.newSelectedView" argType="string" Gets a reference to the newly selected view.
			 */
			viewChanged: "viewChanged",
			/* cancel="true" Fired before opening the dialog for creating/editing appointment.
			```
				//Bind after initialization
				$(document).on("igschedulerappointmentdialogopening", ".selector", function (evt, ui) {
					// returns a reference to the scheduler
					ui.owner;
					// returns a reference to the appointment dialog
					ui.element;
					// returns whether we are creating or updating an appointment
					ui.isAppointmentNew;
				});

				// Initialize
				$(".selector").igScheduler({
					appointmentDialogOpening: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.element" argType="object" Gets a reference to the appointment dialog.
				eventArgument="ui.isAppointmentNew" argType="bool" Gets whether we are creating or updating an appointment.
			 */
			appointmentDialogOpening: "appointmentDialogOpening",
			/* cancel="false" Fired after opening the dialog for creating/editing appointment.
			```
				//Bind after initialization
				$(document).on("igschedulerappointmentdialogopened", ".selector", function (evt, ui) {
					// returns a reference to the scheduler
					ui.owner;
					// returns a reference to the appointment dialog
					ui.element;
					// returns whether we are creating or updating an appointment
					ui.isAppointmentNew;
				});

				// Initialize
				$(".selector").igScheduler({
					appointmentDialogOpened: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.element" argType="object" Gets a reference to the appointment dialog.
				eventArgument="ui.isAppointmentNew" argType="bool" Gets whether we are creating or updating an appointment.
			 */
			appointmentDialogOpened: "appointmentDialogOpened",
			/* cancel="true" Fired before closing the dialog for adding/editing appointment.
			```
				//Bind after initialization
				$(document).on("igschedulerappointmentdialogclosing", ".selector", function (evt, ui) {
					// returns a reference to the scheduler
					ui.owner;
					// returns a reference to the appointment dialog
					ui.element;
					// returns whether we are creating or updating an appointment
					ui.isAppointmentNew;
				});

				// Initialize
				$(".selector").igScheduler({
					appointmentDialogClosing: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.element" argType="object" Gets a reference to the appointment dialog.
				eventArgument="ui.isAppointmentNew" argType="bool" Gets whether we are creating or updating an appointment.
			 */
			appointmentDialogClosing: "appointmentDialogClosing",
			/* cancel="false" Fired after closing the dialog window for adding/editing appointment.
			```
				//Bind after initialization
				$(document).on("igschedulerappointmentdialogclosed", ".selector", function (evt, ui) {
					// returns a reference to the scheduler
					ui.owner;
					// returns a reference to the appointment dialog
					ui.element;
					// returns whether we are creating or updating an appointment
					ui.isAppointmentNew;
				});

				// Initialize
				$(".selector").igScheduler({
					appointmentDialogClosed: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.element" argType="object" Gets a reference to the appointment dialog.
				eventArgument="ui.isAppointmentNew" argType="bool" Gets whether we are creating or updating an appointment.
			 */
			appointmentDialogClosed: "appointmentDialogClosed",
			/* cancel="true" Fired before an appointment is created.
			```
				//Bind after initialization
				$(document).on("igschedulerappointmentcreating", ".selector", function (evt, ui) {
					// returns a reference to the scheduler
					ui.owner;
					// returns a reference to the appointment which is going to be created
					ui.appointment;
				});

				// Initialize
				$(".selector").igScheduler({
					appointmentCreating: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.appointment" argType="object" Gets a reference to the appointment which is going to be created.
			 */
			appointmentCreating: "appointmentCreating",
			/* cancel="false" Fired after an appointment is created.
			```
				//Bind after initialization
				$(document).on("igschedulerappointmentcreated", ".selector", function (evt, ui) {
					// returns a reference to the scheduler
					ui.owner;
					// returns a reference to the created appointment
					ui.appointment;
				});

				// Initialize
				$(".selector").igScheduler({
					appointmentCreated: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.appointment" argType="object" Gets a reference to the created appointment.
			 */
			appointmentCreated: "appointmentCreated",
			/* cancel="true" Fired before an appointment is deleted.
			```
				//Bind after initialization
				$(document).on("igschedulerappointmentdeleting", ".selector", function (evt, ui) {
					// returns a reference to the scheduler
					ui.owner;
					// returns a reference to the appointment which is going to be deleted
					ui.appointment;
				});

				// Initialize
				$(".selector").igScheduler({
					appointmentDeleting: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.appointment" argType="object" Gets a reference to the appointment which is going to be deleted.
			 */
			appointmentDeleting: "appointmentDeleting",
			/* cancel="false" Fired after an appointment is deleted.
			```
				//Bind after initialization
				$(document).on("igschedulerappointmentdeleted", ".selector", function (evt, ui) {
					// returns a reference to the scheduler
					ui.owner;
					// returns the id of the deleted appointment
					ui.appointmentId;
				});

				// Initialize
				$(".selector").igScheduler({
					appointmentDeleted: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.appointmentId" argType="int" Gets the id of the deleted appointment.
			 */
			appointmentDeleted: "appointmentDeleted",
			/* cancel="true" Fired before an appointment is edited.
			```
				//Bind after initialization
				$(document).on("igschedulerappointmentediting", ".selector", function (evt, ui) {
					// returns a reference to the scheduler
					ui.owner;
					// returns a reference to the original appointment
					ui.appointment;
					// returns a reference to the appointment with the edited values
					ui.newAppointment;
				});

				// Initialize
				$(".selector").igScheduler({
					appointmentEditing: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.appointment" argType="object" Gets a reference to the original appointment.
				eventArgument="ui.newAppointment" argType="object" Gets a reference to the appointment with the edited values.
			 */
			appointmentEditing: "appointmentEditing",
			/* cancel="false" Fired after an appointment is edited.
			```
				//Bind after initialization
				$(document).on("igschedulerappointmentedited", ".selector", function (evt, ui) {
					// returns a reference to the scheduler
					ui.owner;
					// returns a reference to the edited appointment
					ui.appointment;
				});

				// Initialize
				$(".selector").igScheduler({
					appointmentEdited: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler.
				eventArgument="ui.appointment" argType="object" Gets a reference to the edited appointment.
			 */
			appointmentEdited: "appointmentEdited"
		},
		_createWidget: function () {
			this._superApply(arguments);
		},
		_initDataSource: function(ds) {
			var schema, dataSource, scheduleListDataSource;

			if (ds instanceof $.ig.scheduler.ScheduleListDataSource) {
				scheduleListDataSource = ds;
			} else {
				schema = new $.ig.DataSchema("array",
					{
						fields: [
							{ name: "id", type: "string" },
							{ name: "resourceId", type: "string" },
							{ name: "subject", type: "string" },
							{ name: "location", type: "string" },
							{ name: "description", type: "string" },
							{ name: "recurrence", type: "string" },
							{ name: "start", type: "date" },
							{ name: "end", type: "date" }
						]
					}
				);

				// Check and set an empty array in case of no data source passed
				ds = ds || [];

				ds = schema.transform(ds);
				dataSource = new $.ig.DataSource({ dataSource: ds }).dataBind();

				scheduleListDataSource = new $.ig.scheduler.ScheduleListDataSource();
				scheduleListDataSource.appointmentItemsSource(dataSource);

				if (this.options.resources !== null) {
					scheduleListDataSource.resourceItemsSource(this.options.resources);
				}

			}
			this.options.dataSource = scheduleListDataSource;
			this.options.dataSource
				.createAppointmentDataObjectCallback = $.proxy(this._createAppointmentCallback, this);
		},
		_create: function () {
			this._options = {
				resoucesById: {},
				resourcesComboItemTemplate: "<span class='" + this.css.resourcesComboItemColor +
											"'></span>" +
											"<span class='" + this.css.resourcesComboItemDisplayText +
											"'>${displayName}</span>",
				tabletBreakpoint: 768,
				mobileBreakpoint: 576,
				$header: undefined,
				$body: undefined,
				$scheduler: undefined,
				$todayButton: undefined,
				$navigator: undefined,
				$previousButton: undefined,
				$dateRangeButton: undefined,
				$nextButton: undefined,
				$calendar: undefined,
				$tabs: undefined,
				monthFormat: this._getRegionalValue("dateTitleMonthPattern"),
				agendaFormat: this._getRegionalValue("dateTitleFullPattern"),
				timeFormat: this._getRegionalValue("timePattern"),
				$dateRangeButtonTextContainer: undefined,
				$appointmentDialog: undefined,
				$appointmentDialogSubject: undefined,
				$appointmentDialogResourceCombo: undefined,
				$appointmentDialogLocation: undefined,
				$appointmentDialogFromDate: undefined,
				$appointmentDialogFromTime: undefined,
				$appointmentDialogToDate: undefined,
				$appointmentDialogToTime: undefined,
				$appointmentDialogDescription: undefined,
				$appointmentDialogCreateButton: undefined,
				$appointmentDialogSaveButton: undefined,
				$appointmentDialogCancelButton: undefined,
				$appointmentPopover: undefined,
				$appointmentPopoverContainer: undefined,
				$appointmentPopoverSubject: undefined,
				$appointmentPopoverFromTo: undefined,
				$appointmentPopoverDeleteButton: undefined,
				$appointmentPopoverOpenButton: undefined,
				$dayPopover: undefined,
				$dayPopoverContainer: undefined,
				$dayPopoverCreateButton: undefined,
				appointmentDialogDatePickersOptions: {
					dateInputFormat: "date",
					dateDisplayFormat: "date"
				},
				appointmentDialogTimePickersOptions: {
					buttonType: "spin",
					dateInputFormat: "time",
					dateDisplayFormat: "time"
				},
				appointmentDialogDefaultFromTimeHours: 9,
				appointmentDialogDefaultToTimeHours: 18,
				appointmentDialogSpinMinutesDelta: 15,
				appointmentHalfHourTimeRange: 1800000,
				appointmentDialogWidth: "500px",
				appointmentDialogMobileWidth: "100%",
				appointmentDialogPosition: "center",
				appointmentDialogMobilePosition: "top",
				preventDayClickedEvent: false,
				currentAppointment: null,
				$deleteAppointmentDialog: undefined,
				$deleteAppointmentDialogCancelButton: undefined,
                $deleteAppointmentDialogDeleteButton: undefined,
                $deleteOccurrenceDialog: undefined,
                $deleteOccurrenceDialogDeleteButton: undefined,
                $deleteOccurrenceDialogDeleteSeriesButton: undefined,
                $deleteOccurrenceDialogCancelButton: undefined,
				$editAppointmentDialog: undefined,
				$editAppointmentDialogOccurrenceButton: undefined,
				$editAppointmentDialogSeriesButton: undefined
			};

			this._initDataSource(this.options.dataSource);
			this._saveInitialState();

			// Set the datepicker defaults
			$.datepicker.setDefaults($.datepicker.regional[ this.options.language ]);
			this._render();
			this._storeResourcesColorsById();
		},
		_render: function () {
			this._triggerRendering();
			this._renderContainer();
			this._renderHeader();
			this._renderBody();
			this._attachEventHandlers();
			this._triggerRendered();
		},
		_renderContainer: function () {
			if (!this.element.is("div")) {
				throw new Error(this._getLocaleValue("nonDivError"));
			}

			this.element
				.addClass(this.css.scheduler)
				.addClass(this.css.container);

			if (this.options.width) {
				this.element.css("width", this.options.width);
			}
			if (this.options.height) {
				this.element.css("height", this.options.height);
			}
		},
		_renderHeader: function () {
			this._options.$header = $("<div></div>")
				.addClass(this.css.header)
				.appendTo(this.element);

			this._renderTodayButton();
			this._renderNavigator();
			this._renderTabs();
		},
		_renderBody: function () {
			var self = this;

			this._options.$body = $("<div></div>")
				.addClass(this.css.body)
				.appendTo(this.element);

			this._options.$scheduler = $("<div></div>")
				.appendTo(this._options.$body)
				.igSchedulerCore(this._setDefaults());
			this._options.$scheduler.one("igschedulercorelayoutupdated", function () {

				// Use this event as equivalent of render one, and becuase it fires multiple times, use 'one' the detach it after the first call.
				self._viewMode(self.options.viewMode);
				self._selectDate(self.options.selectedDate);
			});
		},
		_renderTodayButton: function () {
			if (this.options.enableTodayButton) {
				this._options.$todayButton = $("<div></div>")
					.addClass(this.css.todayButton)
					.appendTo(this._options.$header);
				this._options.$todayButton
					.append($("<span></span>").addClass(this.css.todayButtonIcon));
				this._options.$todayButton.append("<span data-localeid='todayButton'>" +
					this._getLocaleValue("todayButton") + "</span>");
			}
		},
		_renderNavigator: function () {

			this._options.$navigator = $("<div></div>")
				.addClass(this.css.navigator)
				.appendTo(this._options.$header);

			this._options.$previousButton = $("<div><span></span></div>")
				.addClass(this.css.previousButton)
				.attr({
					"title": this._getLocaleValue("previous"),
					"data-localeid": "previous",
					"data-localeattr": "title"
				})
				.appendTo(this._options.$navigator);

			this._options.$dateRangeButton = $("<div></div>")
				.addClass(this.css.dateRangeButton)
				.attr({
					"title": this._getLocaleValue("dateRange"),
					"data-localeid": "dateRange",
					"data-localeattr": "title"
				})
				.appendTo(this._options.$navigator);

			this._renderCalendar();

			this._options.$dateRangeButtonTextContainer = $("<span></span>")
				.addClass(this.css.dateRangeButtonSpan)
				.appendTo(this._options.$dateRangeButton);

			this._options.$nextButton = $("<div><span></span></div>")
				.addClass(this.css.nextButton)
				.attr({
					"title": this._getLocaleValue("next"),
					"data-localeid": "next",
					"data-localeattr": "title"
				})
				.appendTo(this._options.$navigator);
		},
		_renderCalendar: function () {
			var pickerOptions, self = this;

			pickerOptions = {
				onSelect: function () {
					var date = $(this).datepicker("getDate");

					self._selectDate(date);
					self._triggerDaySelected();
				}
			};

			this._options.$calendar = $("<input />")
				.appendTo(this._options.$dateRangeButton)
				.datepicker(pickerOptions);

			//for some reason the method setDate can not be called now, so call it in the previous/next button navigation
			this._options.$calendar.datepicker("setDate", new Date());
		},
		_renderTabs: function () {
			var self = this;
			this._options.$tabs = $("<div></div>")
				.addClass(this.css.tabsContainer)
				.appendTo(this._options.$header);
			$.each(this.options.views, function (index, value) {
				self._renderTab(value.replace("View", ""));
			});
		},
		_renderTab: function (value) {
			var self = this;

			this._options[ "$" + value + "ViewButton" ] =
				$("<div></div>")
					.addClass(self.css.tabs)
					.appendTo(this._options.$tabs)
					.append($("<span></span>").addClass(self.css[ value + "TabIcon" ]))
					.append("<span data-localeid='" + value +
						"'>" + this._getLocaleValue(value) + "</span>");
		},
		_setDefaults: function () {
			var selDate = this.options.selectedDate,
				interval = this.options.agendaViewSettings.dateRangeInterval,
				settings = this.options.monthViewSettings,
				orientation = this._getSplitOrientation(),
				coreOptions;

			this.options.viewMode = this.options.viewMode !== null ?
				this.options.viewMode : this.options.views[ 0 ] || "monthView";

			coreOptions = $.extend(true, {}, this.options);

			// Fixed options
			coreOptions.width = "100%";
			coreOptions.height = "100%";
			coreOptions.monthViewScrollMode = "paged";
			coreOptions.monthViewNameVisibility = "collapsed";
            coreOptions.cultureName = this._getLocaleValue("tag");

			// Agenda View Settings
			coreOptions.agendaViewMinimumDate = selDate;
			coreOptions.agendaViewMaximumDate = new $.ig.Date.prototype.addDays(selDate, interval);

			// Month View Settings
			coreOptions.monthViewAgendaVisibility =
				settings.isAgendaVisible ? "visible" : "collapsed";
			coreOptions.agendaViewAppointmentScope =
				settings.agendaVisibilityType;
			coreOptions.viewSplitOrientation =
				orientation;
			coreOptions.monthViewDayContentDisplayMode =
				(orientation === "vertical") ? "activitySubject" : "squareIndicator";
			coreOptions.monthViewHorizontalSeparatorVisibility =
				settings.isHorizontalSeparatorVisibile ? "visible" : "collapsed";
			coreOptions.monthViewVerticalSeparatorVisibility =
				settings.isVerticalSeparatorVisibile ? "visible" : "collapsed";
			coreOptions.monthViewDayOfWeekHeaderVisibility =
				settings.isWeekdayVisible ? "visible" : "collapsed";
			coreOptions.monthViewWeekNumberVisibility =
				settings.isWeekNumberVisible ? "visible" : "collapsed";
			coreOptions.monthViewLeadingDayVisibility =
				settings.isPreviousMonthShown ? "visible" : "collapsed";
			coreOptions.monthViewTrailingDayVisibility =
				settings.isNextMonthShown ? "visible" : "collapsed";

			return coreOptions;
		},
		_dateRangeButtonText: function (date) {
			var viewMode = this.options.viewMode, pattern;

			if (viewMode === "monthView") {
				pattern = this._options.monthFormat;
			} else if (viewMode === "agendaView" ||
					viewMode === "weekView" ||
					viewMode === "dayView") {
				pattern = this._options.agendaFormat;
			}
			/* 10.07.2017 H.A.fix bug #234875: Last igScheduler on the page overwrites the date range button text of all other schedulers */
			this._options.$dateRangeButtonTextContainer
				.text($.datepicker.formatDate(pattern, date));
		},
		_tabSwitcher: function (mode, event) {
			var currentSelectedView = this.options.viewMode,
			noCancel = this._triggerViewChanging(event, mode, currentSelectedView);

			if (noCancel) {
				switch (mode) {
					case "monthView":
						this._viewMode("monthView");
						break;
					case "agendaView":
						this._viewMode("agendaView");
						break;
					case "weekView":
						this._viewMode("weekView");
						break;
					case "dayView":
						this._viewMode("dayView");
						break;
				}
				this._triggerViewChanged(event, mode);
			}
		},
		_viewMode: function (mode) {
			switch (mode) {
				case "monthView":
					this._options.$scheduler.igSchedulerCore("option", "viewMode", "monthView");
					this.options.viewMode = "monthView";
					this._options.$calendar
						.datepicker("option", "dateFormat", this._options.monthFormat);
					var minDate = this._options.$scheduler
						.igSchedulerCore("option", "agendaViewMinimumDate");
					this._selectDate(minDate);
					this._options.$calendar.datepicker("hide");
					this._options.$dateRangeButton.removeClass(this.css.dateRangeButton);
					this._options.$dateRangeButton.addClass(this.css.disabledDateRangeButton);
					if (this._options.$monthViewButton) {
						this._options.$monthViewButton.addClass(this.css.selectedTab);
					}
					if (this._options.$agendaViewButton) {
						this._options.$agendaViewButton.removeClass(this.css.selectedTab);
					}
					if (this._options.$weekViewButton) {
						this._options.$weekViewButton.removeClass(this.css.selectedTab);
					}
					if (this._options.$dayViewButton) {
						this._options.$dayViewButton.removeClass(this.css.selectedTab);
					}
					break;
				case "agendaView":
					this._options.$scheduler.igSchedulerCore("option", "viewMode", "agendaView");
					this.options.viewMode = "agendaView";
					this._options.$calendar
						.datepicker("option", "dateFormat", this._options.agendaFormat);
					this._selectDate(this._options.$scheduler
						.igSchedulerCore("option", "selectedDate"));
					this._options.$dateRangeButton.removeClass(this.css.disabledDateRangeButton);
					this._options.$dateRangeButton.addClass(this.css.dateRangeButton);
					if (this._options.$agendaViewButton) {
						this._options.$agendaViewButton.addClass(this.css.selectedTab);
					}
					if (this._options.$monthViewButton) {
						this._options.$monthViewButton.removeClass(this.css.selectedTab);
					}
					if (this._options.$weekViewButton) {
						this._options.$weekViewButton.removeClass(this.css.selectedTab);
					}
					if (this._options.$dayViewButton) {
						this._options.$dayViewButton.removeClass(this.css.selectedTab);
					}
					break;
				case "weekView":
					this._options.$scheduler.igSchedulerCore("option", "viewMode", "weekView");
					this.options.viewMode = "weekView";
					this._setDayWeekViewSettings(this.options.weekViewSettings);
					this._options.$calendar
						.datepicker("option", "dateFormat", this._options.agendaFormat);
					this._selectDate(this._options.$scheduler
						.igSchedulerCore("option", "selectedDate"));
					this._options.$dateRangeButton.removeClass(this.css.disabledDateRangeButton);
					this._options.$dateRangeButton.addClass(this.css.dateRangeButton);
					if (this._options.$agendaViewButton) {
						this._options.$agendaViewButton.removeClass(this.css.selectedTab);
					}
					if (this._options.$monthViewButton) {
						this._options.$monthViewButton.removeClass(this.css.selectedTab);
					}
					if (this._options.$weekViewButton) {
						this._options.$weekViewButton.addClass(this.css.selectedTab);
					}
					if (this._options.$dayViewButton) {
						this._options.$dayViewButton.removeClass(this.css.selectedTab);
					}
					break;
				case "dayView":
					this._options.$scheduler.igSchedulerCore("option", "viewMode", "dayView");
					this.options.viewMode = "dayView";
					this._setDayWeekViewSettings(this.options.dayViewSettings);
					this._options.$calendar
						.datepicker("option", "dateFormat", this._options.agendaFormat);
					this._selectDate(this._options.$scheduler
						.igSchedulerCore("option", "selectedDate"));
					this._options.$dateRangeButton.removeClass(this.css.disabledDateRangeButton);
					this._options.$dateRangeButton.addClass(this.css.dateRangeButton);
					if (this._options.$agendaViewButton) {
						this._options.$agendaViewButton.removeClass(this.css.selectedTab);
					}
					if (this._options.$monthViewButton) {
						this._options.$monthViewButton.removeClass(this.css.selectedTab);
					}
					if (this._options.$weekViewButton) {
						this._options.$weekViewButton.removeClass(this.css.selectedTab);
					}
					if (this._options.$dayViewButton) {
						this._options.$dayViewButton.addClass(this.css.selectedTab);
					}
					break;
			}
		},
		_changeTimePeriod: function (event, delta) {
			var newDate, startAgendaRangeDate, agendaRange, noCancel,
				daysInWeek = 7;

			if (this._options.$scheduler.igSchedulerCore("option", "viewMode") === "monthView") {
				newDate = new Date(this._options.$scheduler
					.igSchedulerCore("option", "selectedDate"));
				newDate.setMonth(newDate.getMonth() + delta);
				noCancel = this._triggerMonthChanging(event, newDate);

				if (noCancel) {
					this._selectDate(newDate);
					this._triggerMonthChanged(event);
				}
			} else if (this._options.$scheduler.igSchedulerCore("option", "viewMode") === "agendaView") {
				agendaRange = this.options.agendaViewSettings.dateRangeInterval;
				startAgendaRangeDate =
					this._options.$scheduler.igSchedulerCore("option", "agendaViewMinimumDate");
				startAgendaRangeDate = new Date(startAgendaRangeDate.getFullYear(),
					startAgendaRangeDate.getMonth(),
					startAgendaRangeDate.getDate() + delta * agendaRange);
				noCancel = this._triggerAgendaRangeChanging(event, startAgendaRangeDate);

				if (noCancel) {
					this._selectDate(startAgendaRangeDate);
					this._triggerAgendaRangeChanged(event);
				}
			} else if (this._options.$scheduler.igSchedulerCore("option", "viewMode") === "weekView") {
				newDate = new Date(this._options.$scheduler
					.igSchedulerCore("option", "selectedDate"));
				newDate.setDate(newDate.getDate() + daysInWeek * delta);
				noCancel = this._triggerWeekChanging(event, newDate);

				if (noCancel) {
					this._selectDate(newDate);
					this._triggerWeekChanged(event);
				}
			} else if (this._options.$scheduler.igSchedulerCore("option", "viewMode") === "dayView") {
				newDate = new Date(this._options.$scheduler
					.igSchedulerCore("option", "selectedDate"));
				newDate.setDate(newDate.getDate() + delta);
				noCancel = this._triggerDayChanging(event, newDate);

				if (noCancel) {
					this._selectDate(newDate);
					this._triggerDayChanged(event);
				}
			}
		},
		_selectDate: function (date) {
			var monthDate = this._options.$scheduler.igSchedulerCore("option", "selectedDate");

			if (this.options.selectedDate !== date) {
				this.options.selectedDate = date;
			}
			this._dateRangeButtonText(date);
			if (this._options.$calendar.datepicker("getDate") !== date) {
				this._options.$calendar.datepicker("setDate", date);
			}
			if (monthDate.getTime() !== date.getTime()) {
				this._options.$scheduler.igSchedulerCore("option", "selectedDate", date);
			}
			this._options.$scheduler.igSchedulerCore("ensureMonthVisibleInMonthView", date);
			this._options.$scheduler.igSchedulerCore("ensureDayVisibleInMonthView", date);

			// this._options.$scheduler.igSchedulerCore("ensureDayVisibleInAgendaView", date);
			this._options.$scheduler.igSchedulerCore("ensureDayVisibleInDayOrWeekView", date);

			this._setOption("agendaViewMinimumDate", date);
			this._setOption("agendaViewMaximumDate", new $.ig.Date.prototype.addDays(date,
					this.options.agendaViewSettings.dateRangeInterval));
		},
		_attachEventHandlers: function () {
			this._attachHeaderEventHandlers();
			this._attachSchedulerEventHandlers();
			this._attachDocumentEventHandlers();
		},
		_attachHeaderEventHandlers: function () {
			var self = this;

			this._options.$todayButton.on("click", function () {
				self._selectDate(new Date());
			});

			this._options.$previousButton.on("click", function (event) {
				self._changeTimePeriod(event, -1);
			});

			this._options.$dateRangeButton.on("click", function () {
				var view = self._options.$scheduler.igSchedulerCore("option", "viewMode");

				if (view === "monthView") {
					return;
				} else {
					self._options.$calendar.datepicker("show");
				}
			});

			this._options.$nextButton.on("click", function (event) {
				self._changeTimePeriod(event, 1);
			});

			if (this._options.$monthViewButton) {
				this._options.$monthViewButton.on("click", function (event) {
					self._tabSwitcher("monthView", event);
				});
			}

			if (this._options.$agendaViewButton) {
				this._options.$agendaViewButton.on("click", function (event) {
					self._tabSwitcher("agendaView", event);
				});
			}

			if (this._options.$weekViewButton) {
				this._options.$weekViewButton.on("click", function (event) {
					self._tabSwitcher("weekView", event);
				});
			}

			if (this._options.$dayViewButton) {
				this._options.$dayViewButton.on("click", function (event) {
					self._tabSwitcher("dayView", event);
				});
			}
		},
		_detachHeaderEventHandlers: function () {
			this._options.$todayButton.off();
			this._options.$previousButton.off();
			this._options.$dateRangeButton.off();
			this._options.$nextButton.off();
			if (this._options.$monthViewButton) {
				this._options.$monthViewButton.off();
			}
			if (this._options.$agendaViewButton) {
				this._options.$agendaViewButton.off();
			}
			if (this._options.$weekViewButton) {
				this._options.$weekViewButton.off();
			}
			if (this._options.$dayViewButton) {
				this._options.$dayViewButton.off();
			}
		},
		_attachSchedulerEventHandlers: function () {
			this._options.$scheduler.on("igschedulercoredayclicked",
				$.proxy(this._onDayClicked, this));
			this._options.$scheduler.on("igschedulercoreappointmentselected",
				$.proxy(this._onAppointmentSelected, this));
			this._options.$scheduler.on("igschedulercoreappointmentclicked",
				$.proxy(this._onAppointmentClicked, this));
			this._options.$scheduler.on("igschedulercoretimeslotclicked",
				$.proxy(this._onTimeSlotClicked, this));
		},
		_detachSchedulerEventHandlers: function () {
			this._options.$scheduler.off("igschedulercoredayclicked",
				$.proxy(this._onDayClicked, this));
			this._options.$scheduler.off("igschedulercoreappointmentselected",
				$.proxy(this._onAppointmentSelected, this));
			this._options.$scheduler.off("igschedulercoreappointmentclicked",
				$.proxy(this._onAppointmentClicked, this));
			this._options.$scheduler.off("igschedulercoretimeslotclicked",
				$.proxy(this._onTimeSlotClicked, this));
		},
		_attachDocumentEventHandlers: function () {
			$(document).on("click", $.proxy(this._onDocumentClicked, this));
			$(window).on("resize", $.proxy(this._onWindowResize, this));
		},
		_detachDocumentEventHandlers: function () {
			$(document).off("click", $.proxy(this._onDocumentClicked, this));
			$(window).off("resize", $.proxy(this._onWindowResize, this));
		},
		_onDayClicked: function (event, args) {
			this._selectDate(args.clickedDate);

			if (this.options.appointmentDialogSuppress) {
				return;
			}

			if (this._options.preventDayClickedEvent) {
				this._options.preventDayClickedEvent = false;
				return;
			}

			if (this._options.$dayPopover === undefined) {
				this._renderDayPopover();
			}

			// month switch detection
			if (args.clickedDate.getMonth() !== this.options.selectedDate.getMonth()) {
				this._options.$dayPopover.igPopover("hide");
				return;
			}

			// Bug fix 236770 D.G. 10 May 2017 [Scheduler] Edit popover remains open when changing the selected day using keyboard arrows
			if (this._options.$appointmentPopover &&
					this._options.$appointmentPopoverContainer.css("display") !== "none") {
				this._options.$appointmentPopover.igPopover("hide");
			}

            setTimeout(function (self, clickedDate) {
                try {
                    var selectedDayElement =
                        self._options.$scheduler.igSchedulerCore("getElementForDay", clickedDate);
                    self._options.$dayPopover.igPopover("show", $(selectedDayElement));
                } catch (e) {
                    // Sometimes the div which overlays the selected day and to which
                    // the popover is attached to is not displayed on time.
                    // Should be fixed in future versions.
                    console.log(e);
                }
			}, 100, this, args.clickedDate);
		},
		_onAppointmentClicked: function (event, args) {
			if (this.options.appointmentDialogSuppress) {
				return;
			}

			if (args.viewMode === $.ig.scheduler.SchedulerViewMode.monthView ||
				args.viewMode === $.ig.scheduler.SchedulerViewMode.weekView ||
					args.viewMode === $.ig.scheduler.SchedulerViewMode.dayView) {
				var element, fromTo;
				this._options.preventDayClickedEvent = true;

				if (this._options.$appointmentPopover === undefined) {
					this._renderAppointmentPopover();
				}

				if (this._options.$appointmentPopoverContainer.css("display") !== "none") {
					this._options.$appointmentPopover.igPopover("hide");
				}

				this._options.currentAppointment = args.appointment;
				this._options.$appointmentPopoverSubject.text(args.appointment.subject());
				fromTo = this._formatDateToAMPM(args.appointment.start()) + " - " +
				   this._formatDateToAMPM(args.appointment.end());
				this._options.$appointmentPopoverFromTo.text(fromTo);

				element = this._options.$scheduler
					.igSchedulerCore("getElementForActivity", args.appointment,
					args.viewMode, args.clickedInDate);

                setTimeout(function (self) {
                    try {
                        self._options.$appointmentPopover.igPopover("show", $(element));
                    } catch (e) {
                        // Sometimes the div which overlays the selected appointment and to which
                        // the popover is attached to is not displayed on time.
                        // Should be fixed in future versions.
                        console.log(e);
                    }
				}, 100, this);
			}
		},
		_onAppointmentSelected: function (event, args) {
			var newSelectedDay = args.selectedAppointment.start();
			this.options.selectedDate = newSelectedDay;
			this._dateRangeButtonText(newSelectedDay);
			this._options.$calendar.datepicker("setDate", newSelectedDay);
		},
		_onTimeSlotClicked: function (event, args) {
			var element;

			if (this._options.$dayPopover === undefined) {
				this._renderDayPopover();
			}

			setTimeout(function (self) {
				element = self._options.$scheduler
					.igSchedulerCore("getSelectedTimeSlotElement", args.appointment,
					args.viewMode, args.clickedInDate);

				self._selectDate(new Date(args.clickedInDate.getTime() + args.clickedTimeRange.start()));
				self._options.$dayPopover.igPopover("show", $(element));
			}, 100, this);
		},
        _openAppointmentDialogForCreating: function (event) {
			var noCancel;

			if (this._options.$appointmentDialog === undefined) {
				this._renderAppointmentDialog();
			}

			this._toggleAppointmentDialogRecurrenceFrequencyRequiredValidaton(
				this._options.$appointmentDialogRecurrenceCheckbox.igCheckboxEditor("value"));

			noCancel = this._triggerAppointmentDialogOpening(true, event);
			if (noCancel) {
				this._options.currentAppointment = undefined;
				this._clearAppointmentDialogData();
				this._options.$appointmentDialog.dialog("option", "title",
					this._getLocaleValue("createNewAppointmentDialogTitle"));
				this._updateAppointmentDialogTitleColor("");
				this._options.$appointmentDialogSaveButton.hide();
				this._options.$appointmentDialogCreateButton.show();
				this._options.$appointmentDialog.dialog("open");
				this._triggerAppointmentDialogOpened(true, event);
			}
		},
        _openAppointmentDialogForEditing: function (event) {
			var appointment, fromDate, toDate, noCancel, resourceColor = null,
				recurrenceRoot, recurrenceICalendarString, recurrence;
			if (this._options.$appointmentDialog === undefined) {
				this._renderAppointmentDialog();
			}

			this._toggleAppointmentDialogRecurrenceFrequencyRequiredValidaton(
				this._options.$appointmentDialogRecurrenceCheckbox.igCheckboxEditor("value"));

			noCancel = this._triggerAppointmentDialogOpening(false, event);
			if (noCancel) {
				appointment = this._options.currentAppointment;
				this._clearAppointmentDialogData();
				this._options.$appointmentDialogSubject.igTextEditor("value",
					appointment.subject());
				this._options.$appointmentDialogLocation.igTextEditor("value",
					appointment.location());

				// Z.K. Fixing #244822Non-recurring appointments have a recurring appointment title
				this._options.$appointmentDialog.dialog("option", "title",
					this._getLocaleValue("editAppointmentDialogTitle"));

				if (appointment.resourceId() !== null) {
					this._options.$appointmentDialogResourceCombo
						.igCombo("value", appointment.resourceId());
					resourceColor = this._getResourceColorById(appointment.resourceId());
				}

				if (appointment.isRecurrenceRoot()) {
					recurrenceRoot = appointment;
					recurrenceICalendarString = recurrenceRoot.recurrence();
					recurrence =
						$.ig.scheduler.DateRecurrence.fromICalendarString(recurrenceICalendarString);

					this._options.$appointmentDialogRecurrenceCheckbox
						.igCheckboxEditor("value", true);

					this._options.$appointmentDialogRecurrenceCountNumericEditor
						.igNumericEditor("value", recurrence.count());
					this._options.$appointmentDialogRecurrenceFrequencyCombo
						.igCombo("value", recurrence.frequency());

					this._options.$appointmentDialogRecurrenceOptions.show();
					this._options.$appointmentDialog.dialog("option", "title",
						this._getLocaleValue("editSeriesDialogTitle"));
				}

				if (appointment.recurrenceRoot() !== null) {
					this._showResourceGroupElements(false);
					this._showRecurrenceGroupElements(false);
					this._options.$appointmentDialog.dialog("option", "title",
						this._getLocaleValue("editOccurrenceDialogTitle"));
				}

				fromDate = appointment.start();
				toDate = appointment.end();
				this._setAppointmentDialogFromToDates(fromDate, toDate);
				this._options.$appointmentDialogDescription.igTextEditor("value",
					appointment.description());
				this._updateAppointmentDialogTitleColor(resourceColor);
				this._options.$appointmentDialogSaveButton.show();
				this._options.$appointmentDialogCreateButton.hide();
				this._options.$appointmentDialog.dialog("open");
				this._triggerAppointmentDialogOpened(false, event);
			}
		},
		_onWindowResize: function () {
			this._setResponsiveUI();
		},
		_setResponsiveUI: function () {
			var currentOrientation, newOrientation;

			currentOrientation =
				this._options.$scheduler.igSchedulerCore("option", "viewSplitOrientation");
			newOrientation = this._getSplitOrientation();
			if (currentOrientation !== newOrientation) {
				this._options.$scheduler.igSchedulerCore("option",
					"viewSplitOrientation", newOrientation);
				this._options.$scheduler.igSchedulerCore("option",
					"monthViewDayContentDisplayMode",
					(newOrientation === "vertical") ? "activitySubject" : "squareIndicator");
			}
			if (this._options.$appointmentDialog) {
				this._options.$appointmentDialog.dialog("option",
					"position", this._getDialogPosition());
				this._options.$appointmentDialog.dialog("option",
					"width", this._getDialogWidth());
			}
			if (this._options.$deleteAppointmentDialog) {
				this._options.$deleteAppointmentDialog.dialog("option",
					"position", this._getDialogPosition());
				this._options.$deleteAppointmentDialog.dialog("option",
					"width", this._getDialogWidth());
			}
		},
		_getSplitOrientation: function () {
			var orientation = this.options.monthViewSettings.viewSplitOrientation,
				containerWidth = this.element.outerWidth();

			if (orientation === "auto") {
				if (containerWidth < this._options.tabletBreakpoint) {
					orientation = "horizontal";
				} else {
					orientation = "vertical";
				}
			}
			return orientation;
		},
		_getDialogPosition: function () {
			var containerWidth = this.element.outerWidth(), position;
			if (containerWidth < this._options.mobileBreakpoint) {
				position = this._options.appointmentDialogMobilePosition;
			} else {
				position = this._options.appointmentDialogPosition;
			}

			return { my: position, at: position, of: this.element };
		},
		_getDialogWidth: function () {
			return (this.element.outerWidth() < this._options.mobileBreakpoint) ?
				this._options.appointmentDialogMobileWidth :
				this._options.appointmentDialogWidth;
		},
		_clearAppointmentDialogData: function () {
			this._options.$appointmentDialogSubject.igTextEditor("value", "");
			this._options.$appointmentDialogLocation.igTextEditor("value", "");
			this._setAppointmentDialogDefaultDateTime();
			this._options.$appointmentDialogDescription.igTextEditor("value", "");
			this._options.$appointmentDialogResourceCombo.igCombo("deselectAll");
			this._options.$appointmentDialogRecurrenceCheckbox
				.igCheckboxEditor("value", false);
			this._clearAppointmentDialogRecurrenceData();
		},
		_clearAppointmentDialogRecurrenceData: function() {
			this._options.$appointmentDialogRecurrenceFrequencyCombo
				.igCombo("deselectAll");
			this._options.$appointmentDialogRecurrenceCountNumericEditor
				.igNumericEditor("value", 1);
		},
		_setAppointmentDialogDefaultDateTime: function () {
			var selectedDate = this.options.selectedDate,
				selectedDateYear = selectedDate.getFullYear(),
				selectedDateMonth = selectedDate.getMonth(),
				selectedDateDay = selectedDate.getDate(),
				selectedDateHours = selectedDate.getHours(),
				selectedDateMinutes = selectedDate.getMinutes(),
				fromDate,
				fromHours = this._options.appointmentDialogDefaultFromTimeHours,
				toDate,
				toMinutes = new Date(selectedDate.getTime() +
					this._options.appointmentHalfHourTimeRange).getMinutes(),
				toHours = new Date(selectedDate.getTime() +
					this._options.appointmentHalfHourTimeRange).getHours();

			if (selectedDateHours === 0) {
				fromHours = this._options.appointmentDialogDefaultFromTimeHours;
				toHours = this._options.appointmentDialogDefaultToTimeHours;
			}

			fromDate = new Date(selectedDateYear, selectedDateMonth, selectedDateDay,
				selectedDateHours, selectedDateMinutes);
			toDate = new Date(selectedDateYear, selectedDateMonth, selectedDateDay,
				toHours, toMinutes);

			this._setAppointmentDialogFromToDates(fromDate, toDate);
		},
		_setAppointmentDialogFromToDates: function (fromDate, toDate) {
			this._setDateValue(this._options.$appointmentDialogFromDate,
				this._options.$appointmentDialogFromTime, fromDate);
			this._setDateValue(this._options.$appointmentDialogToDate,
				this._options.$appointmentDialogToTime, toDate);
		},
		_setDateValue: function (picker, editor, value) {
			if (picker) {
				picker.igDatePicker("option", "value", value);
			}

			if (editor) {
				editor.igDateEditor("option", "value", value);
			}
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
					modal: true,
					width: this._getDialogWidth(),
					position: this._getDialogPosition(),
					resizable: false,
					closeText: this._getLocaleValue("dialogCloseButtonText"),
					dialogClass: this.css.appointmentDialog,
					create: function () {
						$appointmentDialogForm.append($subjectLocationContainer);
						self._renderAppointmentDialogSubject($subjectLocationContainer);
						self._renderAppointmentDialogLocation($subjectLocationContainer);
						self._renderAppointmentDialogFromDateTime($appointmentDialogForm);
						self._renderAppointmentDialogToDateTime($appointmentDialogForm);
						self._renderAppointmentDialogResource($appointmentDialogForm);
						self._renderAppointmentDialogRecurrence($appointmentDialogForm);
						self._renderAppointmentDialogDescription($appointmentDialogForm);
						self._renderAppointmentDialogActions($appointmentDialogForm);
						self._initializeAppointmentDialogFieldsValidator($appointmentDialogForm);
					},
					beforeClose: function (event) {
						var isAppointmentNew = self._options.currentAppointment ? false : true,
							noCancel = self._triggerAppointmentDialogClosing(isAppointmentNew, event);
						if (noCancel) {
							self._options.$appointmentDialog.igValidator("hide");
							self._options.$appointmentDialogRecurrenceOptions.hide();
						} else {
							return false;
						}

						self._showRecurrenceGroupElements(true);
						self._showResourceGroupElements(true);
					},
					close: function (event) {
						var isAppointmentNew = self._options.currentAppointment ? false : true;
						self._triggerAppointmentDialogClosed(isAppointmentNew, event);
					},
					dragStart: function (event) {
						// Prevent dragging of the dialog under mobile devices.
						if (self.element.outerWidth() < self._options.mobileBreakpoint) {
							event.preventDefault();
						}
					}
				});
		},
		_renderAppointmentDialogSubject: function (container) {
			var $subjectContainer = $("<div></div")
					.addClass(this.css.appointmentDialogFormGroup),
				$subjectLabel = $("<label></label>")
					.text(this._getLocaleValue("appointmentDialogSubjectLabel"))
					.attr("data-localeid", "appointmentDialogSubjectLabel");

			this._options.$appointmentDialogSubject = $("<input type='text' />")
				.addClass(this.css.appointmentDialogSubject);

			container.append($subjectContainer
				.append($subjectLabel)
				.append(this._options.$appointmentDialogSubject));

			this._options.$appointmentDialogSubject.igTextEditor({
				placeHolder: this._getLocaleValue("appointmentDialogSubjectLabel")
			});
		},
		_renderAppointmentDialogLocation: function (container) {
			var $locationContainer = $("<div></div>")
					.addClass(this.css.appointmentDialogFormGroup),
				$locationLabel = $("<label></label>")
					.text(this._getLocaleValue("appointmentDialogLocationLabel"))
					.attr("data-localeid", "appointmentDialogLocationLabel");

			this._options.$appointmentDialogLocation = $("<input type='text' />")
				.addClass(this.css.appointmentDialogLocation);

			container.append($locationContainer
				.append($locationLabel)
				.append(this._options.$appointmentDialogLocation));

			this._options.$appointmentDialogLocation.igTextEditor({
				placeHolder: this._getLocaleValue("appointmentDialogLocationLabel")
			});
		},
		_renderAppointmentDialogFromDateTime: function (container) {
			var self = this,
				$fromContainer = $("<div></div>").addClass(this.css.sideBySideGroup),
				$fromLabel = $("<label></label>")
					.addClass(this.css.appointmentDialogFromDateTimeLabel)
					.text(this._getLocaleValue("appointmentDialogFromLabel"))
					.attr("data-localeid", "appointmentDialogFromLabel"),
				$fromDateContainer = $("<div></div>")
					.addClass(this.css.appointmentDialogFormGroup),
				$fromTimeContainer = $("<div></div>")
					.addClass(this.css.appointmentDialogFormGroup),
				fromDateOptions, fromTimeOptions;

			this._options.$appointmentDialogFromDate = $("<input type='date' autocomplete='off' />")
				.addClass(this.css.appointmentDialogFromDate);

			this._options.$appointmentDialogFromTime = $("<input type='date' autocomplete='off' />")
				.addClass(this.css.appointmentDialogFromTime);

			$fromDateContainer.append(this._options.$appointmentDialogFromDate);
			$fromTimeContainer.append(this._options.$appointmentDialogFromTime);

			container.append($fromLabel)
				.append($fromContainer
					.append($fromDateContainer)
					.append($fromTimeContainer));

			fromDateOptions = $.extend({}, {
				valueChanged: function () {
					self._triggerValidationForToDate();
				},
				itemSelected: function(evt, ui) {
					var args = {
						owner: ui.owner,
						element: ui.calendar,
						date: ui.dateFromPicker
					};
					self._trigger(self.events.daySelected, null, args);
				},
				language: this.options.language,
				regional: this.options.language
			}, this._options.appointmentDialogDatePickersOptions);

			fromTimeOptions = $.extend({}, {
				valueChanged: function () {
					self._triggerValidationForToDate();
				},
				rendered: function (evt, ui) {
					self._overwriteSpinHandlers(ui.owner);
				},
				language: this.options.language,
				regional: this.options.language // Bug fix 245056 Z.K. 9 January 2018 [Scheduler] Calender used in Recurrent event dialog is in EN
			}, this._options.appointmentDialogTimePickersOptions);

			this._options.$appointmentDialogFromDate.igDatePicker(fromDateOptions);
			this._options.$appointmentDialogFromTime.igDateEditor(fromTimeOptions);
		},
		_triggerValidationForToDate: function () {
			this._options.$appointmentDialog.igValidator("validate", 3);
		},
		_renderAppointmentDialogToDateTime: function (container) {
			var self = this,
				$toContainer = $("<div></div>").addClass(this.css.sideBySideGroup),
				$toLabel = $("<label></label>").addClass(this.css.appointmentDialogToDateTimeLabel)
					.text(this._getLocaleValue("appointmentDialogToLabel"))
					.attr("data-localeid", "appointmentDialogToLabel"),
				$toDateContainer = $("<div></div>").addClass(this.css.appointmentDialogFormGroup),
				$toTimeContainer = $("<div></div>").addClass(this.css.appointmentDialogFormGroup),
				toDateOptions, toTimeOptions;

			this._options.$appointmentDialogToDate = $("<input type='text' autocomplete='off' />")
				.addClass(this.css.appointmentDialogToDate);

			this._options.$appointmentDialogToTime = $("<input type='date' autocomplete='off' />")
				.addClass(this.css.appointmentDialogToTime);

			$toDateContainer.append(this._options.$appointmentDialogToDate);
			$toTimeContainer.append(this._options.$appointmentDialogToTime);

			container.append($toLabel)
				.append($toContainer
					.append($toDateContainer)
					.append($toTimeContainer));

			toDateOptions = $.extend({}, {
				itemSelected: function(evt, ui) {
					var args = {
						owner: ui.owner,
						element: ui.calendar,
						date: ui.dateFromPicker
					};
					self._trigger(self.events.daySelected, null, args);
				},
				language: this.options.language,
				regional: this.options.language
			}, this._options.appointmentDialogDatePickersOptions);

			toTimeOptions = $.extend({}, {
				valueChanged: function () {
					self._triggerValidationForToDate();
				},
				rendered: function (evt, ui) {
					self._overwriteSpinHandlers(ui.owner);
				},
				language: this.options.language,
				regional: this.options.language // Bug fix 245056 Z.K. 9 January 2018 [Scheduler] Calender used in Recurrent event dialog is in EN
			}, this._options.appointmentDialogTimePickersOptions);

			this._options.$appointmentDialogToDate.igDatePicker(toDateOptions);
			this._options.$appointmentDialogToTime.igDateEditor(toTimeOptions);
		},
		_overwriteSpinHandlers: function (editor) {
			// This is an workaround for a missing functionality in the editor.
			// When the editor has it, these two functions can be removed.

			var self = this,
				spinMinutesDelta = this._options.appointmentDialogSpinMinutesDelta,
				oldSpinEditMode, oldSpinDisplayMode;

			oldSpinEditMode = editor._spinEditMode;
			editor._spinEditMode = function (delta, userInteraction) {
				oldSpinEditMode.apply(editor, [
					delta * self._getDelta(editor, spinMinutesDelta, delta),
					userInteraction ]);
			};
			oldSpinDisplayMode = editor._spinDisplayMode;
			editor._spinDisplayMode = function (delta, userInteraction) {
				oldSpinDisplayMode.apply(editor, [ delta * spinMinutesDelta, userInteraction ]);
			};
		},
		_getDelta: function (editor, delta) {
			return (editor._getTimePosition().name === "minutes") ? delta : 1;
		},
		_renderAppointmentDialogResource: function (container) {
			var $ownerLabel = $("<label></label>").text(
					this._getLocaleValue("appointmentDialogResourceLabel"))
					.attr("data-localeid", "appointmentDialogResourceLabel"),
					comboOptions;

			this._options.$appointmentDialogResourceOwnerContainer =
				$("<div></div>").addClass(this.css.appointmentDialogFormGroup);

			this._options.$appointmentDialogResourceCombo = $("<div></div>")
					.addClass(this.css.resourcesCombo);

			comboOptions = {
				selectionChanged: $.proxy(
					this._appointmentDialogResourceComboSelectionChanged, this),
				itemsRendered: $.proxy(this._onAppointmentDialogResourcesComboItemsRendered, this),
				textKey: "displayName",
				valueKey: "id",
				itemTemplate: this._options.resourcesComboItemTemplate,
				dataSource: this.options.dataSource.resourceItemsSource(),
				language: this.options.language
			};

			this._options.$appointmentDialogResourceCombo.igCombo(comboOptions);

			container.append(this._options.$appointmentDialogResourceOwnerContainer.append($ownerLabel)
				.append(this._options.$appointmentDialogResourceCombo));
		},
		_appointmentDialogResourceComboSelectionChanged: function (evt, ui) {
			var $colorContainer,
				color = null;

			if (ui.items.length > 0) {
				$colorContainer = $(ui.items[ 0 ].element)
					.find("." + this.css.resourcesComboItemColor);
				color = $colorContainer.css("background-color");
			}

			this._updateAppointmentDialogTitleColor(color);
		},
		_renderAppointmentDialogRecurrence: function(container) {
			var $ownerLabel = $("<label></label>").text(
					this._getLocaleValue("recurringEventLabel"))
						.attr("data-localeid", "recurringEventLabel"),
					self = this,
					checkboxOptions;

			this._options.$appointmentDialogRecurrenceOwnerContainer = $("<div></div>")
					.addClass(this.css.appointmentDialogFormGroup);

			this._options.$appointmentDialogRecurrenceCheckbox = $("<div></div>")
					.addClass(this.css.recurrenceCheckbox);

			checkboxOptions = {
				checked: false,
				valueChanged: function (evt, ui) {
					if (ui.newValue === true) {
						self._options.$appointmentDialogRecurrenceOptions.show();
					} else {
						self._options.$appointmentDialogRecurrenceOptions.hide();
						self._clearAppointmentDialogRecurrenceData();
					}

					self._toggleAppointmentDialogRecurrenceFrequencyRequiredValidaton(ui.newValue);
				}
			};

			this._options.$appointmentDialogRecurrenceCheckbox.igCheckboxEditor(checkboxOptions);

			container.append(this._options.$appointmentDialogRecurrenceOwnerContainer.append($ownerLabel)
				.append(this._options.$appointmentDialogRecurrenceCheckbox));

			this._renderAppointmentDialogRecurrenceOptions(container);
			this._options.$appointmentDialogRecurrenceOptions.hide();
		},
		_renderAppointmentDialogRecurrenceOptions: function (container) {
			var $frequencyContainer = $("<div></div>")
					.addClass(this.css.appointmentDialogFormGroup),
				$countContainer = $("<div></div>").addClass(this.css.appointmentDialogFormGroup),
				$frequencyLabel = $("<label></label>").text(this._getLocaleValue("frequencyComboLabel"))
					.attr("data-localeid", "frequencyComboLabel"),
				$countLabel = $("<label></label>").text(this._getLocaleValue("countNumericEditorLabel"))
					.attr("data-localeid", "countNumericEditorLabel"),
				recurrenceFrequencyComboOptions,
				recurrenceCountNumberEditorOptions;

			this._options.$appointmentDialogRecurrenceOptions = $("<div></div>")
				.addClass(this.css.sideBySideGroup);

			this._options.$appointmentDialogRecurrenceFrequencyCombo = $("<div></div>");

			recurrenceFrequencyComboOptions = {
				textKey: "displayName",
				valueKey: "id",
				dataSource: this._getRecurrenceFrequency(),
				language: this.options.language
			};

			this._options.$appointmentDialogRecurrenceCountNumericEditor = $("<div></div>");

			recurrenceCountNumberEditorOptions = {
				dataMode: "int",
				minValue: 1,
				value: 1,
				buttonType: "spin",
				language: this.options.language,
				suppressNotifications: true
			};

			this._options.$appointmentDialogRecurrenceFrequencyCombo
				.igCombo(recurrenceFrequencyComboOptions);
			this._options.$appointmentDialogRecurrenceCountNumericEditor
				.igNumericEditor(recurrenceCountNumberEditorOptions);

			this._options.$appointmentDialogRecurrenceOptions.append($frequencyContainer
				.append($frequencyLabel)
				.append(this._options.$appointmentDialogRecurrenceFrequencyCombo));

			this._options.$appointmentDialogRecurrenceOptions.append($countContainer
				.append($countLabel)
				.append(this._options.$appointmentDialogRecurrenceCountNumericEditor));

			container.append(this._options.$appointmentDialogRecurrenceOptions);
		},
		_getRecurrenceFrequency: function() {
			return [
				{
					id: $.ig.scheduler.DateRecurrenceFrequency.daily,
					displayName: this._getLocaleValue("dateRecurrenceFrequencyDaily")
				},
				{
					id: $.ig.scheduler.DateRecurrenceFrequency.weekly,
					displayName: this._getLocaleValue("dateRecurrenceFrequencyWeekly")
				},
				{
					id: $.ig.scheduler.DateRecurrenceFrequency.monthly,
					displayName: this._getLocaleValue("dateRecurrenceFrequencyMonthly")
				},
				{
					id: $.ig.scheduler.DateRecurrenceFrequency.yearly,
					displayName: this._getLocaleValue("dateRecurrenceFrequencyYearly")
				}
			];
		},
		_toggleAppointmentDialogRecurrenceFrequencyRequiredValidaton: function(isRequired) {
			var $appointmentDialog = this._options.$appointmentDialog;

			$appointmentDialog.igValidator("updateField", 5, {
				required: isRequired
			});
		},
		_renderAppointmentDialogDescription: function (container) {
			var $descriptionContainer = $("<div></div>")
					.addClass(this.css.appointmentDialogFormGroup),
				$descirptionLabel = $("<label></label>")
					.text(this._getLocaleValue("appointmentDialogDescriptionLabel"))
					.attr("data-localeid", "appointmentDialogDescriptionLabel");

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

			this._options.$appointmentDialogCreateButton = $("<input type='submit' />")
				.addClass(this.css.appointmentDialogCreateButton)
				.appendTo($actionsContainer)
				.igButton({
					labelText: this._getLocaleValue("appointmentDialogCreateButtonLabel")
				})
				.on("igbuttonclick", $.proxy(this._onCreateAppointmentClicked, this));

			this._options.$appointmentDialogSaveButton = $("<input type='submit' />")
				.addClass(this.css.appointmentDialogSaveButton)
				.appendTo($actionsContainer)
				.igButton({
					labelText: this._getLocaleValue("appointmentDialogSaveButtonLabel")
				})
				.on("igbuttonclick", $.proxy(this._onEditAppointmentClicked, this));

			this._options.$appointmentDialogCancelButton = $("<input type='button' />")
				.addClass(this.css.appointmentDialogCancelButton)
				.appendTo($actionsContainer)
				.igButton({
					labelText: this._getLocaleValue("appointmentDialogCancelButtonLabel")
				})
				.on("igbuttonclick", $.proxy(this._onCancelAppointmentClicked, this));

			container.append($actionsContainer);
		},
		_renderDayPopover: function () {
			var $dayPopoverContent = $("<div></div>").addClass(this.css.dayPopoverContent);

			this._options.$dayPopoverCreateButton = $("<input type='button' />")
				.addClass(this.css.dayPopoverCreateButton)
				.appendTo($dayPopoverContent)
				.igButton({
					labelText: this._getLocaleValue("appointmentDialogCreateAppointmentButtonLabel")
				})
				.on("igbuttonclick", $.proxy(this._onDayPopoverCreateButtonClicked, this));

			this._options.$dayPopover = $("<div></div>")
				.appendTo(this.element)
				.igPopover({
					animationDuration: 50,
					contentTemplate: $dayPopoverContent,
					headerTemplate: {
						closeButton: true,
						title: this._getLocaleValue("dayPopoverTitle")
					}
				});

			this._options.$dayPopoverContainer = $dayPopoverContent.closest(".ui-igpopover");
		},
		_renderAppointmentPopover: function () {
			var $appointmentPopoverContent = $("<div></div>")
					.addClass(this.css.appointmentPopoverContent),
				$appointmentPopoverActions = $("<div></div>")
					.addClass(this.css.appointmentPopoverDeleteButton);

			this._options.$appointmentPopoverSubject = $("<div></div>")
				.addClass(this.css.appointmentPopoverSubject)
				.appendTo($appointmentPopoverContent);

			this._options.$appointmentPopoverFromTo = $("<div></div>")
				.addClass(this.css.appointmentPopoverFromTo)
				.appendTo($appointmentPopoverContent);

			this._options.$appointmentPopoverOpenButton = $("<input type='button' />")
				.addClass(this.css.appointmentPopoverOpenButton)
				.appendTo($appointmentPopoverActions)
				.igButton({
					labelText: this._getLocaleValue("appointmentPopoverOpenButtonLabel")
				})
                .on("click", $.proxy(this._onOpenAppointmentClicked, this));

            this._options.$appointmentPopoverDeleteButton = $("<input type='button' />")
                .addClass(this.css.appointmentPopoverDeleteButton)
                .appendTo($appointmentPopoverActions)
                .igButton({
                    labelText: this._getLocaleValue("appointmentPopoverDeleteButtonLabel")
                })
                .on("click", $.proxy(this._onDeleteAppointmentClicked, this));

			$appointmentPopoverContent.append($appointmentPopoverActions);

			this._options.$appointmentPopover = $("<div></div>")
				.appendTo(this.element)
				.igPopover({
					animationDuration: 50,
					contentTemplate: $appointmentPopoverContent,
					headerTemplate: {
						closeButton: true,
						title: this._getLocaleValue("appointmentPopoverTitle")
					}
				});

			this._options.$appointmentPopoverContainer =
				$appointmentPopoverContent.closest(".ui-igpopover");
		},
		_renderDeleteAppointmentDialog: function () {
			var $dialogContainer = $("<div></div>"),
				$dialogConfirmation = $("<div></div>")
					.addClass(this.css.deleteAppointmentDialogConfirmation)
					.text(this._getLocaleValue("deleteAppointmentDialogConfirmation"))
					.attr("data-localeid", "deleteAppointmentDialogConfirmation"),
				$dialogActions = $("<div></div>")
					.addClass(this.css.deleteAppointmentDialogActions);

            $dialogConfirmation.appendTo($dialogContainer);

			this._options.$deleteAppointmentDialogDeleteButton = $("<input type='button' />")
				.addClass(this.css.deleteAppointmentDialogDeleteButton)
				.appendTo($dialogActions)
				.igButton({
					labelText: this._getLocaleValue("deleteAppointmentDialogDeleteButtonLabel")
				})
                .on("igbuttonclick", $.proxy(this._onConfirmDeletingAppointmentClicked, this));

            this._options.$deleteAppointmentDialogCancelButton = $("<input type='button' />")
                .addClass(this.css.deleteAppointmentDialogCancelButton)
                .appendTo($dialogActions)
                .igButton({
                    labelText: this._getLocaleValue("deleteAppointmentDialogCancelButtonLabel")
                })
                .on("igbuttonclick", $.proxy(this._onCancelDeletingAppointmentClicked, this));

			$dialogContainer.append($dialogActions);

			this._options.$deleteAppointmentDialog = $dialogContainer
				.appendTo(this.element)
				.dialog({
					autoOpen: false,
					title: this._getLocaleValue("deleteAppointmentDialogTitle"),
					modal: true,
					width: this._getDialogWidth(),
					position: this._getDialogPosition(),
					resizable: false,
					closeText: this._getLocaleValue("dialogCloseButtonText")
				});
        },
        _renderDeleteOccurrenceDialog: function () {
            var $dialogContainer = $("<div></div>"),
                $dialogText = $("<div></div>")
                    .addClass(this.css.deleteOccurrenceDialogText)
                    .text(this._getLocaleValue("deleteOccurrenceDialogText"))
                    .attr("data-localeid", "deleteOccurrenceDialogText"),
                $dialogActions = $("<div></div>")
                    .addClass(this.css.deleteOccurrenceDialogActions);

            $dialogText.appendTo($dialogContainer);

            this._options.$deleteOccurrenceDialogDeleteButton = $("<input type='button' />")
                .addClass(this.css.deleteOccurrenceDialogDeleteButton)
                .appendTo($dialogActions)
                .igButton({
                    labelText: this._getLocaleValue("deleteOccurrenceDialogDeleteButtonLabel")
                })
                .on("igbuttonclick", $.proxy(this._onConfirmDeletingOccurrenceClicked, this));

            this._options.$deleteOccurrenceDialogDeleteSeriesButton = $("<input type='button' />")
                .addClass(this.css.deleteOccurrenceDialogDeleteSeriesButton)
                .appendTo($dialogActions)
                .igButton({
                    labelText: this._getLocaleValue("deleteOccurrenceDialogDeleteSeriesLabel")
                })
                .on("igbuttonclick", $.proxy(this._onCofirmDeletingSeriesClicked, this));

            this._options.$deleteOccurrenceDialogCancelButton = $("<input type='button' />")
                .addClass(this.css.deleteOccurrenceDialogCancelButton)
                .appendTo($dialogActions)
                .igButton({
                    labelText: this._getLocaleValue("deleteOccurrenceDialogCancelLabel")
                })
                .on("igbuttonclick", $.proxy(this._onCancelDeletingOccurrenceClicked, this));

            $dialogContainer.append($dialogActions);

            this._options.$deleteOccurrenceDialog = $dialogContainer
                .appendTo(this.element)
                .dialog({
                    autoOpen: false,
                    title: this._getLocaleValue("deleteOccurrenceDialogTitle"),
                    modal: true,
                    width: this._getDialogWidth(),
                    position: this._getDialogPosition(),
                    resizable: false,
                    closeText: this._getLocaleValue("dialogCloseButtonText")
                });
        },
		_renderEditAppointmentDialog: function () {
			var $editDialogContainer = $("<div></div>"),
				$editDialogConfirmation = $("<div></div>")
					.addClass(this.css.editAppointmentDialogConfirmation)
					.text(this._getLocaleValue("editAppointmentDialogConfirmation"))
					.attr("data-localeid", "editAppointmentDialogConfirmation"),
				$editDialogActions = $("<div></div>")
					.addClass(this.css.editAppointmentDialogActions);

			$editDialogConfirmation.appendTo($editDialogContainer);
			this._options.$editAppointmentDialogoccurrenceButton = $("<input type='button' />")
				.addClass(this.css.editAppointmentDialogOccurrenceButton)
				.appendTo($editDialogActions)
				.igButton({
					labelText: this._getLocaleValue("editAppointmentDialogOccurrenceButtonLabel")
				})
				.on("igbuttonclick", $.proxy(this._onOccurrenceEditAppointmentClicked, this));

			this._options.$editAppointmentDialogSeriesButton = $("<input type='button' />")
			    .addClass(this.css.editAppointmentDialogSeriesButton)
			    .appendTo($editDialogActions)
			    .igButton({
				    labelText: this._getLocaleValue("editAppointmentDialogSeriesButtonLabel")
			    })
			    .on("igbuttonclick", $.proxy(this._onSeriesEditAppointmentClicked, this));

			$editDialogContainer.append($editDialogActions);

			this._options.$editAppointmentDialog = $editDialogContainer
				.appendTo(this.element)
				.dialog({
					autoOpen: false,
					title: this._getLocaleValue("editAppointmentDialogTitle"),
					modal: true,
					width: this._getDialogWidth(),
					position: this._getDialogPosition(),
					resizable: false,
					closeText: this._getLocaleValue("editSeriesButtonText")
				});
		},
		_initializeAppointmentDialogFieldsValidator: function (container) {
			var self = this;

			container.igValidator({
				onchange: true,
				onblur: false,
				fields: [{
					selector: this._options.$appointmentDialogSubject,
					required: true
				}, {
					selector: this._options.$appointmentDialogFromDate,
					required: true
				}, {
					selector: this._options.$appointmentDialogFromTime,
					required: true
				}, {
					selector: this._options.$appointmentDialogToDate,
					required: true,
					custom: {
						method: function (value) {
							var isTimeSpanValid = self._isTimeSpanValid(value),
								$editorContainer = self._options.$appointmentDialogToTime
									.igDateEditor("editorContainer");

							if (isTimeSpanValid) {
								$editorContainer
									.removeClass($.ui.igNotifier.prototype.css.errorState);
							} else {
								$editorContainer.addClass($.ui.igNotifier.prototype.css.errorState);
							}

							return isTimeSpanValid;
						},
						errorMessage: this._getLocaleValue("invalidIntervalErrorMessage")
					}
				}, {
					selector: this._options.$appointmentDialogToTime,
					required: true
				}, {
					selector: this._options.$appointmentDialogRecurrenceFrequencyCombo,
					required: this._options.$appointmentDialogRecurrenceCheckbox.igCheckboxEditor("value")
				}]
			});
		},
		_isTimeSpanValid: function (toValue) {
			var from = this._getFromValue(),
				to = this._getToValue(toValue),
				isFromBeforeTo = true;

			// If from or to is null the dates are considered to be valid
			if (from !== null && to !== null) {
				isFromBeforeTo = to.getTime() > from.getTime();
			}

			return isFromBeforeTo;
		},
		_getFromValue: function () {
			return this._getMergedDateAndTime(
					this._options.$appointmentDialogFromDate.igDatePicker("value"),
					this._options.$appointmentDialogFromTime.igDateEditor("value"));
		},
		_getToValue: function (toValue) {
			return this._getMergedDateAndTime(toValue,
				this._options.$appointmentDialogToTime.igDateEditor("value"));
		},
		_getMergedDateAndTime: function (date, time) {
			if (!date || !time) {
				return null;
			}

			var dateTime = new Date(date.getFullYear(), date.getMonth(), date.getDate(),
					time.getHours(), time.getMinutes(), time.getSeconds(), time.getMilliseconds());

			return dateTime;
		},
        _onConfirmDeletingAppointmentClicked: function (event) {
			var appointmentId = this._options.currentAppointment.id(),
				noCancel = this._triggerAppointmentDeleting(
					this._options.currentAppointment, event);

			if (noCancel) {
				this.deleteAppointment(this._options.currentAppointment);
				this._triggerAppointmentDeleted(appointmentId, event);
				this._options.currentAppointment = null;
				this._options.$deleteAppointmentDialog.dialog("close");
			}
        },
        _onConfirmDeletingOccurrenceClicked: function (event) {
            var occurrenceId = this._options.currentAppointment.id(),
                noCancel = this._triggerAppointmentDeleting(
                    this._options.currentAppointment, event);

            if (noCancel) {
                this.deleteAppointment(this._options.currentAppointment);
                this._triggerAppointmentDeleted(occurrenceId, event);
                this._options.currentAppointment = null;
                this._options.$deleteOccurrenceDialog.dialog("close");
            }
        },
        _onCofirmDeletingSeriesClicked: function (event) {
            var series = this._options.currentAppointment.recurrenceRoot(),
                seriesId = series.id(),
                noCancel = this._triggerAppointmentDeleting(
                    series, event);

            if (noCancel) {
                this.deleteAppointment(series);
                this._triggerAppointmentDeleted(seriesId, event);
                this._options.$deleteOccurrenceDialog.dialog("close");
            }
        },
		_onCancelDeletingAppointmentClicked: function () {
			this._options.currentAppointment = null;
			this._options.$deleteAppointmentDialog.dialog("close");
        },
        _onCancelDeletingOccurrenceClicked: function () {
            this._options.currentAppointment = null;
            this._options.$deleteOccurrenceDialog.dialog("close");
        },
        _onOccurrenceEditAppointmentClicked: function(event) {
			this._openAppointmentDialogForEditing(event);
			this._options.$editAppointmentDialog.dialog("close");
		},
		_onSeriesEditAppointmentClicked: function(event) {
			this._options.currentAppointment = this._options.currentAppointment.recurrenceRoot();
			this._openAppointmentDialogForEditing(event);
			this._options.$editAppointmentDialog.dialog("close");
		},
		_onAppointmentDialogResourcesComboItemsRendered: function (event, ui) {
			var resources = ui.dataSource.data(),
				$appointmentDialogResourceCombo = this._options.$appointmentDialogResourceCombo,
				resource, comboItem, colorContainer, color;

			for (var i = 0; i < resources.length; i++) {
				resource = resources[ i ];
				comboItem = $appointmentDialogResourceCombo.igCombo("itemsFromValue", resource.id);
				colorContainer = comboItem.element.find("." + this.css.resourcesComboItemColor);
				color = this._getResourceColorById(resource.id);
				colorContainer.css("background-color", color);
			}
		},
		_updateDeleteAppointmenDialogTitleColor: function (color) {
			this._updateDialogTitleColor(this._options.$deleteAppointmentDialog, color);
        },
        _updateDeleteOccurrenceDialogTitleColor: function (color) {
            this._updateDialogTitleColor(this._options.$deleteOccurrenceDialog, color);
        },
		_updateAppointmentDialogTitleColor: function (color) {
			this._updateDialogTitleColor(this._options.$appointmentDialog, color);
		},
		_updateEditAppointmentDialogTitleColor: function(color) {
			this._updateDialogTitleColor(this._options.$editAppointmentDialog, color);
		},
		_updateDialogTitleColor: function (dialogElement, color) {
			var titlebar = dialogElement.dialog("widget")
				.find(".ui-dialog-titlebar");

			if (color) {
				titlebar.css("background-color", color);
			} else {
				titlebar.css("background-color", "");
			}
		},
		_onDocumentClicked: function (event) {
			var $dayPopoverContainer = this._options.$dayPopoverContainer,
				$appointmentPopoverContainer = this._options.$appointmentPopoverContainer;

			if ($dayPopoverContainer !== undefined &&
				$dayPopoverContainer.css("display") !== "none") {
				if (!$dayPopoverContainer.is(event.target) &&
					$dayPopoverContainer.has(event.target).length === 0) {
					this._options.$dayPopover.igPopover("hide");
				}
			}

			if ($appointmentPopoverContainer !== undefined &&
				$appointmentPopoverContainer.css("display") !== "none") {
				if (!$appointmentPopoverContainer.is(event.target) &&
					$appointmentPopoverContainer.has(event.target).length === 0) {
					this._options.$appointmentPopover.igPopover("hide");
				}
			}
		},
		_onDeleteAppointmentClicked: function (event) {
            var resourceColor = null,
                isOccurrence = this._options.currentAppointment.recurrenceRoot();

            event.preventDefault();
            this._options.$appointmentPopover.igPopover("hide");

            if (this._options.currentAppointment.resourceId() !== null) {
                resourceColor = this._getResourceColorById(
                    this._options.currentAppointment.resourceId());
            }

            if (isOccurrence) {
                if (this._options.$deleteOccurrenceDialog === undefined) {
                    this._renderDeleteOccurrenceDialog();
                }

                this._updateDeleteOccurrenceDialogTitleColor(resourceColor);
                this._options.$deleteOccurrenceDialog.dialog("open");
            } else {
                if (this._options.$deleteAppointmentDialog === undefined) {
                    this._renderDeleteAppointmentDialog();
                }

                this._updateDeleteAppointmenDialogTitleColor(resourceColor);
                this._options.$deleteAppointmentDialog.dialog("open");
            }
		},
		_onOpenAppointmentClicked: function (event) {
			var resourceColor = null;

			event.preventDefault();
			this._options.$appointmentPopover.igPopover("hide");

			if (this._options.currentAppointment.recurrenceRoot() !== null) {
				if (this._options.$editAppointmentDialog === undefined) {
					this._renderEditAppointmentDialog();
				}

				this._options.$appointmentPopover.igPopover("hide");
				if (this._options.currentAppointment.resourceId() !== null) {
					resourceColor = this._getResourceColorById(
						this._options.currentAppointment.resourceId());
				}

				this._updateEditAppointmentDialogTitleColor(resourceColor);
				this._options.$editAppointmentDialog.dialog("open");
			} else {
				this._openAppointmentDialogForEditing(event);
			}
		},
		_onCancelAppointmentClicked: function (event) {
			event.preventDefault();
			this._options.$appointmentDialog.dialog("close");
		},
		_getAppointmentFromDialog: function () {
			var fromDateValue = this._options.$appointmentDialogFromDate.igDatePicker("value"),
				fromTimeValue = this._options.$appointmentDialogFromTime.igDateEditor("value"),
				toDateValue = this._options.$appointmentDialogToDate.igDatePicker("value"),
				toTimeValue = this._options.$appointmentDialogToTime.igDateEditor("value"),
				appointment, start, end, resourceId;

			start = new Date(fromDateValue.getFullYear(),
				fromDateValue.getMonth(), fromDateValue.getDate(),
				fromTimeValue.getHours(), fromTimeValue.getMinutes());
			end = new Date(toDateValue.getFullYear(),
				toDateValue.getMonth(), toDateValue.getDate(),
				toTimeValue.getHours(), toTimeValue.getMinutes());

			resourceId = this._options.$appointmentDialogResourceCombo.igCombo("value");

			appointment = {
				subject: this._options.$appointmentDialogSubject.igTextEditor("value"),
				location: this._options.$appointmentDialogLocation.igTextEditor("value"),
				start: start,
				end: end,
				description: this._options.$appointmentDialogDescription.igTextEditor("value"),
				resourceId: resourceId
			};

			if (this._options.$appointmentDialogRecurrenceCheckbox
					.igCheckboxEditor("value") === true) {
				var recurrence = new $.ig.scheduler.DateRecurrence();
				recurrence.frequency(
					this._options.$appointmentDialogRecurrenceFrequencyCombo.igCombo("value"));
				recurrence.count(
					this._options.$appointmentDialogRecurrenceCountNumericEditor.igNumericEditor("value"));

				appointment.recurrence = recurrence.toICalendarString();
			} else {
				appointment.recurrence = null;
			}

			return appointment;
		},

		_onCreateAppointmentClicked: function (event) {
			var noCancel, appointmentData;
			event.preventDefault();

			if (!this._options.$appointmentDialog.igValidator("validate")) {
				return;
            }

			appointmentData = this._getAppointmentFromDialog();

			noCancel = this._triggerAppointmentCreating(appointmentData, event);
			if (noCancel) {
				appointmentData = this.createAppointment(appointmentData);
				this._options.$appointmentDialog.dialog("close");
				this._triggerAppointmentCreated(appointmentData, event);
			}
		},
		_createAppointmentCallback: function () {
			return function (appointment) {
				return {
					id: appointment.id(),
					description: appointment.description(),
					location: appointment.location(),
					subject: appointment.subject(),
					start: appointment.start(),
					end: appointment.end(),
					resourceId: appointment.resourceId(),
					recurrence: appointment.recurrence(),
					recurrenceId: appointment.recurrenceId()
				};
			};
		},
		_setAppointmentData: function (appointment, appointmentData) {

			if (appointment.recurrenceRoot() === null) {
					appointment.resourceId(appointmentData.resourceId);
					appointment.recurrence(appointmentData.recurrence);
			}

			if (appointment.recurrenceRoot() === null && appointment.isRecurrenceRoot() === false) {
				appointment.recurrence(appointmentData.recurrence);
				appointment.recurrenceId(appointmentData.recurrenceId);
			}

			appointment.start(appointmentData.start);
			appointment.end(appointmentData.end);
			appointment.subject(appointmentData.subject);
			appointment.location(appointmentData.location);
			appointment.description(appointmentData.description);
		},
		_onEditAppointmentClicked: function (event) {
            var noCancel,
                appointmentDialog = this._options.$appointmentDialog;

            event.preventDefault();

            if (!this._options.currentAppointment.isRecurrenceRoot()) {
                // This is ocurrence.
                // We should not validate its reccurrence options.

                if (!(appointmentDialog.igValidator("validate", 0) && // subject
                    appointmentDialog.igValidator("validate", 1) && // from date
                    appointmentDialog.igValidator("validate", 2) && // from time
                    appointmentDialog.igValidator("validate", 3) && // to date
                    appointmentDialog.igValidator("validate", 4))) { // to time
                    return;
                }
            } else if (!this._options.$appointmentDialog.igValidator("validate")) {
                // Series/appointment. Should validate everything.
                return;
            }

			var appointmentNewData = this._getAppointmentFromDialog();
            appointmentNewData.id = this._options.currentAppointment.id();

			noCancel = this._triggerAppointmentEditing(
				this._options.currentAppointment,
				appointmentNewData, event);
			if (noCancel) {
				this.editAppointment(this._options.currentAppointment, appointmentNewData);
                this._triggerAppointmentEdited(this._options.currentAppointment,
                    event);
				this._options.currentAppointment = null;
				this._options.$appointmentDialog.dialog("close");
			}
		},
		createAppointment: function (appointment) {
			/* Creates an appointment and adds it to the appointment collection
			```
			$(".selector").%%WidgetName%%("createAppointment", appointment);
			```
			paramType="object" appointment
			returnType="$.ig.scheduler.Appointment" */
			var dataSource = this.options.dataSource,
				newAppointment;

			newAppointment = dataSource.createAppointment();
			this._setAppointmentData(newAppointment, appointment);

			dataSource.endEdit(newAppointment);
			return newAppointment;
		},
		getAppointmentsInRange: function (start, end) {
			/* Gets reference to a collection of all appointments for the given time range
			```
			$(".selector").%%WidgetName%%("getAppointmentsInRange", startDate, endDate);
			```
			paramType="date" Start date.
			paramType="date" End date.
			returnType="$.ig.scheduler.Appointment" The matched appointment or null if not found. */
			var dataSource = this.options.dataSource,
				appointmentsResult,
				range,
				translatedAppointmentObjects;

			range = new $.ig.scheduler.DateTimeRange(start, end);
			appointmentsResult = dataSource.getAppointmentsInRange(range);
			translatedAppointmentObjects = appointmentsResult.appointments();

			if (translatedAppointmentObjects.count() <= 0) {
				return null;
			}

			return translatedAppointmentObjects.toArray();
		},
		deleteAppointment: function (appointment) {
			/* Deletes appointment from the appointment collection
			```
			$(".selector").%%WidgetName%%("deleteAppointment", appointment);
			```
			paramType="$.ig.scheduler.Appointment" appointment
			returnType="$.ig.scheduler.AppointmentOperationResult" */
			if (!appointment) {
				return;
			}

			this.options.dataSource.deleteAppointment(appointment);
			return appointment;
		},
		editAppointment: function (appointment, updateAppoinment) {
			/* Deletes appointment from the appointment collection
			```
			$(".selector").%%WidgetName%%("editAppointment", appointment, {
				subject: "Some subject",
				location: "Somewhere",
				start: new Date(2017, 04, 05, 12, 30),
				end: new Date(2017, 04, 05, 12, 30),
				resourceId: 4,
				description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit."
			});
			```
			paramType="$.ig.scheduler.Appointment" appointment
			paramType="object" updateAppoinment
			returnType="$.ig.scheduler.AppointmentOperationResult" */
			if (!appointment) {
				return;
			}

			this.options.dataSource.beginEdit(appointment);
			this._setAppointmentData(appointment, updateAppoinment);

			this.options.dataSource.endEdit(appointment);
			return appointment;
		},
		_onDayPopoverCreateButtonClicked: function (event) {
			this._options.$dayPopover.igPopover("hide");
			this._openAppointmentDialogForCreating(event);
		},
		_formatDateToAMPM: function (date) {
			var time, hours = date.getHours(),
				minutes = date.getMinutes(),
				ampm = "";

			if (this._options.timeFormat.indexOf("tt") >= 0) {
				// Z.K. Fixing 261708 - End date shown as AM instead of PM
				ampm = hours >= 12 ? " PM" : " AM";
				hours = hours % 12;
				hours = hours ? hours : 12; // the hour '0' should be '12'
			}
			minutes = minutes < 10 ? "0" + minutes : minutes;
			time = hours + ":" + minutes + ampm;
			return time;
		},
		_triggerRendering: function () {
			var args = {
				owner: this,
				element: this.element
			};
			return this._trigger(this.events.rendering, null, args);
		},
		_triggerRendered: function () {
			var args = {
				owner: this,
				element: this.element
			};
			this._trigger(this.events.rendered, null, args);
		},
		_triggerViewChanging: function (event, newSelectedView, currentSelectedView) {
			var args = {
				owner: this,
				element: event.target,
				currentSelectedView: currentSelectedView,
				newSelectedView: newSelectedView
			};
			return this._trigger(this.events.viewChanging, event, args);
		},
		_triggerViewChanged: function (event) {
			var args = {
				owner: this,
				element: event.target,
				newSelectedView: this.options.viewMode
			};
			this._trigger(this.events.viewChanged, event, args);
		},
		_triggerDaySelected: function () {
			var args = {
				owner: this,
				element: this.element,
				date: this.options.selectedDate
			};
			this._trigger(this.events.daySelected, null, args);
		},
		_triggerMonthChanging: function (event, newSelectedDate) {
			var args = {
				owner: this,
				element: event.target,
				currentSelectedDate: this.options.selectedDate,
				newSelectedDate: newSelectedDate
			};
			return this._trigger(this.events.monthChanging, event, args);
		},
		_triggerMonthChanged: function (event) {
			var args = {
				owner: this,
				element: event.target,
				newSelectedDate: this.options.selectedDate
			};
			this._trigger(this.events.monthChanged, event, args);
		},
		_triggerAgendaRangeChanging: function (event, newAgendaRangeStartDate) {
			var args = {
				owner: this,
				element: event.target,
				dateRangeInterval: this.options.agendaViewSettings.dateRangeInterval,
				currentAgendaRangeStartDate: this.options.selectedDate,
				newAgendaRangeStartDate: newAgendaRangeStartDate
			};
			return this._trigger(this.events.agendaRangeChanging, event, args);
		},
		_triggerAgendaRangeChanged: function (event) {
			var args = {
				owner: this,
				element: event.target,
				dateRangeInterval: this.options.agendaViewSettings.dateRangeInterval,
				newAgendaRangeStartDate: this.options.selectedDate
			};
			this._trigger(this.events.agendaRangeChanged, event, args);
		},
		_triggerWeekChanging: function(event, newSelectedDate) {
			var args = {
				owner: this,
				element: event.target,
				currentSelectedDate: this.options.selectedDate,
				newSelectedDate: newSelectedDate
			};
			return this._trigger(this.events.weekChanging, event, args);
		},
		_triggerWeekChanged: function(event) {
			var args = {
				owner: this,
				element: event.target,
				newSelectedDate: this.options.selectedDate
			};
			this._trigger(this.events.weekChanged, event, args);
		},
		_triggerDayChanging: function(event, newSelectedDate) {
			var args = {
				owner: this,
				element: event.target,
				currentSelectedDate: this.options.selectedDate,
				newSelectedDate: newSelectedDate
			};
			return this._trigger(this.events.dayChanging, event, args);
		},
		_triggerDayChanged: function(event) {
			var args = {
				owner: this,
				element: event.target,
				newSelectedDate: this.options.selectedDate
			};
			this._trigger(this.events.dayChanged, event, args);
		},
		_triggerAppointmentDialogOpening: function (isAppointmentNew, event) {
			var args = {
				owner: this,
				element: this._options.$appointmentDialog,
				isAppointmentNew: isAppointmentNew
			};

			return this._trigger(this.events.appointmentDialogOpening, event, args);
		},
		_triggerAppointmentDialogOpened: function (isAppointmentNew, event) {
			var args = {
				owner: this,
				element: this._options.$appointmentDialog,
				isAppointmentNew: isAppointmentNew
			};

			this._trigger(this.events.appointmentDialogOpened, event, args);
		},
		_triggerAppointmentDialogClosing: function (isAppointmentNew, event) {
			var args = {
				owner: this,
				element: this._options.$appointmentDialog,
				isAppointmentNew: isAppointmentNew
			};

			return this._trigger(this.events.appointmentDialogClosing, event, args);
		},
		_triggerAppointmentDialogClosed: function (isAppointmentNew, event) {
			var args = {
				owner: this,
				element: this._options.$appointmentDialog,
				isAppointmentNew: isAppointmentNew
			};

			this._trigger(this.events.appointmentDialogClosed, event, args);
		},
		_triggerAppointmentCreating: function (appointment, event) {
			var args = {
				owner: this,
				appointment: appointment
			};

			return this._trigger(this.events.appointmentCreating, event, args);
		},
		_triggerAppointmentCreated: function (appointment, event) {
			var args = {
				owner: this,
				appointment: appointment
			};

			this._trigger(this.events.appointmentCreated, event, args);
		},
		_triggerAppointmentEditing: function (appointment, newAppointment, event) {
			var args = {
				owner: this,
				appointment: appointment,
				newAppointment: newAppointment
			};

			return this._trigger(this.events.appointmentEditing, event, args);
		},
		_triggerAppointmentEdited: function (appointment, event) {
			var args = {
				owner: this,
				appointment: appointment
			};

			this._trigger(this.events.appointmentEdited, event, args);
		},
		_triggerAppointmentDeleting: function (appointment, event) {
			var args = {
				owner: this,
				appointment: appointment
			};

			return this._trigger(this.events.appointmentDeleting, event, args);
		},
		_triggerAppointmentDeleted: function (appointmentId, event) {
			var args = {
				owner: this,
				appointmentId: appointmentId
			};

			this._trigger(this.events.appointmentDeleted, event, args);
		},
		_setOption: function (key, value) {
			this._super(key, value);
			switch (key) {
				case "viewMode":
					this._viewMode(value);
					break;
				case "selectedDate":
					this._selectDate(value);
					break;
				case "agendaViewSettings":
					this._setAgendaViewSettings(value);
					break;
				case "monthViewSettings":
					this._setMonthViewSettings(value);
					break;
				case "weekViewSettings":
					this._setDayWeekViewSettings(value);
					break;
				case "dayViewSettings":
					this._setDayWeekViewSettings(value);
					break;

				// H.A. 12 July 2017 fix bug #238123: Setting width on the igScheduler affects only the body element
				case "width":
					this.element.css("width", value);
					break;
				case "height":
					this.element.css("height", value);
					break;

				// H.A. 11 July 2017 fix bug #238355: igScheduler: setting appointmentDialogSuppress runtime is not possible
				case "appointmentDialogSuppress":
					this.options.appointmentDialogSuppress = value;
					break;
				case "dataSource":
					this._initDataSource(value);
					this._options.$scheduler.igSchedulerCore("option", key, this.options.dataSource);
					break;
				default:
					this._options.$scheduler.igSchedulerCore("option", key, value);
			}
		},
		changeLocale: function () {
			/* changes the all locales into the widget element to the language specified in [options.language](ui.igscheduler#options:language)
			Note that this method is for rare scenarios, see [language](ui.igscheduler#options:language) or [locale](ui.igscheduler#options:locale) option setter
			```
				$(".selector").%%WidgetName%%("changeLocale");
			```
			*/
			this._super(this.todayButton());
			this._super(this._options.$navigator);
			this._super(this._options.$tabs);

			if (this._options.$appointmentDialog !== undefined) {
				//if the appointment dialog is already opened
				if (this._options.currentAppointment === undefined) {
					//if opened for creating
					this._options.$appointmentDialog.dialog("option", "title",
					this._getLocaleValue("createNewAppointmentDialogTitle"));
				} else {
					//opened for editing
					this._options.$appointmentDialog.dialog("option", "title",
					this._getLocaleValue("editAppointmentDialogTitle"));
				}
				this._super(this._options.$appointmentDialog);
				this._options.$appointmentDialog.dialog("option", "closeText",
					this._getLocaleValue("dialogCloseButtonText"));
				this._options.$appointmentDialogSubject.igTextEditor("option", "placeHolder",
					this._getLocaleValue("appointmentDialogSubjectLabel")
				);
				this._options.$appointmentDialogLocation.igTextEditor("option", "placeHolder",
					this._getLocaleValue("appointmentDialogLocationLabel")
				);

				this._options.$appointmentDialogCreateButton.igButton("option", "labelText",
					this._getLocaleValue("appointmentDialogCreateButtonLabel")
				);
				this._options.$appointmentDialogSaveButton.igButton("option", "labelText",
					this._getLocaleValue("appointmentDialogSaveButtonLabel")
				);
				this._options.$appointmentDialogCancelButton.igButton("option", "labelText",
					this._getLocaleValue("appointmentDialogCancelButtonLabel")
				);

				this._options.$appointmentDialogFromDate
					.igDatePicker("option", "language", this.options.language);
				this._options.$appointmentDialogFromTime
					.igDateEditor("option", "language", this.options.language);
				this._options.$appointmentDialogToDate
					.igDatePicker("option", "language", this.options.language);
				this._options.$appointmentDialogToTime
					.igDateEditor("option", "language", this.options.language);
				this._options.$appointmentDialogResourceCombo
					.igCombo("option", "language", this.options.language);
				this._options.$appointmentDialogRecurrenceFrequencyCombo
					.igCombo("option", "language", this.options.language);
				this._options.$appointmentDialogRecurrenceFrequencyCombo
					.igCombo("option", "dataSource", this._getRecurrenceFrequency());
				this._options.$appointmentDialogRecurrenceCountNumericEditor
					.igNumericEditor("option", "language", this.options.language);
			}

			if (this._options.$dayPopoverContainer !== undefined) {
				this._destroyDayPopover();
				this._renderDayPopover();
			}
			if (this._options.$appointmentPopoverContainer !== undefined) {
				this._destroyAppointmentPopover();
				this._renderAppointmentPopover();
			}

			if (this._options.$deleteAppointmentDialog !== undefined) {
				this._super(this._options.$deleteAppointmentDialog);
				this._options.$deleteAppointmentDialogCancelButton.igButton("option", "labelText",
					this._getLocaleValue("deleteAppointmentDialogCancelButtonLabel")
				);
				this._options.$deleteAppointmentDialogDeleteButton.igButton("option", "labelText",
					this._getLocaleValue("deleteAppointmentDialogDeleteButtonLabel")
				);

				this._options.$deleteAppointmentDialog.dialog({
					title: this._getLocaleValue("deleteAppointmentDialogTitle"),
					closeText: this._getLocaleValue("dialogCloseButtonText")
				});
			}
		},
		_setAgendaViewSettings: function (settings) {
			var date = this.options.selectedDate, newValue, name;

			for (name in settings) {
				newValue = settings[ name ];
				switch (name) {
					case "dateRangeInterval":
						this._options.$scheduler.igSchedulerCore("option",
							"agendaViewMinimumDate", date);
						this._options.$scheduler.igSchedulerCore("option",
							"agendaViewMaximumDate",
							new $.ig.Date.prototype.addDays(date, newValue));
						break;
				}
			}
		},
		_setMonthViewSettings: function (settings) {
			var newValue, name;

			for (name in settings) {
				newValue = settings[ name ];
				switch (name) {
					case "isHorizontalSeparatorVisibile":
						this._options.$scheduler.igSchedulerCore("option",
							"monthViewHorizontalSeparatorVisibility",
							newValue ? "visible" : "collapsed");
						break;
					case "isVerticalSeparatorVisibile":
						this._options.$scheduler.igSchedulerCore("option",
							"monthViewVerticalSeparatorVisibility",
							newValue ? "visible" : "collapsed");
						break;
					case "isWeekdayVisible":
						this._options.$scheduler.igSchedulerCore("option",
							"monthViewDayOfWeekHeaderVisibility",
							newValue ? "visible" : "collapsed");
						break;
					case "isWeekNumberVisible":
						this._options.$scheduler.igSchedulerCore("option",
							"monthViewWeekNumberVisibility",
							newValue ? "visible" : "collapsed");
						break;
					case "isPreviousMonthShown":
						this._options.$scheduler.igSchedulerCore("option",
							"monthViewLeadingDayVisibility",
							newValue ? "visible" : "collapsed");
						break;
					case "isNextMonthShown":
						this._options.$scheduler.igSchedulerCore("option",
							"monthViewTrailingDayVisibility",
							newValue ? "visible" : "collapsed");
						break;
				}
			}
		},
		_setDayWeekViewSettings: function (settings) {
			var newValue, name;

			for (name in settings) {
				newValue = settings[ name ];
				switch (name) {
					case "dayViewNumberOfDays":
						this._options.$scheduler.igSchedulerCore("option",
							"dayViewNumberOfDays", newValue);
						break;
					case "weekViewDisplayMode":
						this._options.$scheduler.igSchedulerCore("option",
							"weekViewDisplayMode", newValue);
						break;
					case "timeSlotInterval":
						this._options.$scheduler.igSchedulerCore("option",
							"timeSlotInterval", newValue);
						break;
					case "workingHoursDisplayMode":
						this._options.$scheduler.igSchedulerCore("option",
						"workingHoursDisplayMode", newValue);
				}
			}
		},
		_saveInitialState: function () {
			var index, element = this.element[ 0 ], attr;

			// Save DOM
			if (this.element.children().length > 0) {
				this._initialDOMContent = this.element.children().clone(true);
				this._removeAttributes();
				this.element.off();
				this.element.empty();
			}

			// Save Attributes
			this._initialAttributes = [];
			attr = element.attributes;
			for (index = 0; index < attr.length; index++) {
				if (attr[ index ].name !== "id") {
					this._initialAttributes.push({
						name: attr[ index ].name,
						attrValue: attr[ index ].value
					});
				}
			}
		},
		_restoreInitialSate: function () {
			var index;

			// Restore DOM
			if (this._initialDOMContent) {
				this._initialDOMContent.appendTo(this.element);
				delete this._initialDOMContent;
			}

			// Restore Attributes
			if (this._initialAttributes) {
				for (index = 0; index < this._initialAttributes.length; index++) {
					if (this._initialAttributes[ index ].name !== "id") {
						this.element.attr(this._initialAttributes[ index ].name,
							this._initialAttributes[ index ].attrValue);
					}
				}
				delete this._initialAttributes;
			}
		},
		_removeAttributes: function () {
			var element = this.element,
				attr = element[ 0 ].attributes,
				concatenatedAttr = "", i;

			for (i = 0; i < attr.length; i++) {
				if (attr[ i ].name !== "id") {
					concatenatedAttr += (attr[ i ].name + " ");
				}
			}
			element.removeAttr(concatenatedAttr.trim(" "));
		},
		_showRecurrenceGroupElements: function(showGroup) {
			if (showGroup) {
				this._options.$appointmentDialogRecurrenceOwnerContainer.show();
			} else {
				this._options.$appointmentDialogRecurrenceOwnerContainer.hide();
				this._options.$appointmentDialogRecurrenceOptions.hide();
			}
		},
		_showResourceGroupElements: function(showGroup) {
			if (showGroup) {
				this._options.$appointmentDialogResourceOwnerContainer.show();
			} else {
				this._options.$appointmentDialogResourceOwnerContainer.hide();
			}
		},
		_destroyDayPopover: function () {
			if (this._options.$dayPopover === undefined) {
				return;
			}

			this._options.$dayPopoverCreateButton.igButton("destroy");
			this._options.$dayPopover.igPopover("destroy");
		},
		_destroyAppointmentPopover: function () {
			if (this._options.$appointmentPopover === undefined) {
				return;
			}

			this._options.$appointmentPopoverDeleteButton.igButton("destroy");
			this._options.$appointmentPopoverOpenButton.igButton("destroy");
			this._options.$appointmentPopover.igPopover("destroy");
		},
		_destroyDeleteAppointmentDialog: function () {
			if (this._options.$deleteAppointmentDialog === undefined) {
				return;
			}

			this._options.$deleteAppointmentDialogCancelButton.igButton("destroy");
			this._options.$deleteAppointmentDialogDeleteButton.igButton("destroy");
			this._options.$deleteAppointmentDialog.dialog("destroy");
        },
        _destroyDeleteOccurrenceDialog: function () {
            if (this._options.$deleteOccurrenceDialog === undefined) {
                return;
            }

            this._options.$deleteOccurrenceDialogDeleteButton.igButton("destroy");
            this._options.$deleteOccurrenceDialogDeleteSeriesButton.igButton("destroy");
            this._options.$deleteOccurrenceDialogCancelButton.igButton("destroy");
            this._options.$deleteOccurrenceDialog.dialog("destroy");
        },
		_destroyAppointmentDialog: function () {
			if (this._options.$appointmentDialog === undefined) {
				return;
			}

			this._options.$appointmentDialogSubject.igTextEditor("destroy");
			this._options.$appointmentDialogLocation.igTextEditor("destroy");
			this._options.$appointmentDialogFromDate.igDatePicker("destroy");
			this._options.$appointmentDialogFromTime.igDateEditor("destroy");
			this._options.$appointmentDialogToDate.igDatePicker("destroy");
			this._options.$appointmentDialogToTime.igDateEditor("destroy");
			this._options.$appointmentDialogDescription.igTextEditor("destroy");
			this._options.$appointmentDialogCreateButton.igButton("destroy");
			this._options.$appointmentDialogSaveButton.igButton("destroy");
			this._options.$appointmentDialogCancelButton.igButton("destroy");
			this._options.$appointmentDialog.dialog("destroy");
			this._options.$appointmentDialogResourceCombo.igCombo("destroy");
			this._options.$appointmentDialogRecurrenceFrequencyCombo.igCombo("destroy");
			this._options.$appointmentDialogRecurrenceCheckbox.igCheckboxEditor("destroy");
			this._options.$appointmentDialogRecurrenceCountNumericEditor.igNumericEditor("destroy");
			this._options.$appointmentDialog.igValidator("destroy");
		},
		_destroyEditAppointmentDialog: function () {
			if (this._options.$editAppointmentDialog === undefined) {
				return;
			}

			this._options.$editAppointmentDialogOccurrenceButton.igButton("destroy");
			this._options.$editAppointmentDialogSeriesButton.igButton("destroy");
			this._options.$editAppointmentDialog.dialog("destroy");
		},
		_storeResourcesColorsById: function () {
			var resources = this.options.dataSource.getResources(),
				resourcesEnumerator = resources.getEnumerator(),
				resource;

			while (resourcesEnumerator.moveNext()) {
				resource = resourcesEnumerator.current();

				this._options.resoucesById[ resource.id() ] = {
					color: this.options.dataSource.getAppointmentBackgroundColor(resource),
					displayName: resource.displayName()
				};
			}
		},
		_getResourceColorById: function (id) {
			var resource = this._options.resoucesById[ id ];

			// if there is no resource with that empty string is returned
			// which is the default color
			if (!resource) {
				return "";
			}

			return resource.color;
		},
		destroy: function () {
			/* Destroys the widget
				```
					$(".selector").%%WidgetName%%("destroy");
				```
			*/
			this._detachHeaderEventHandlers();
			this._detachSchedulerEventHandlers();
			this._detachDocumentEventHandlers();
			this._removeAttributes();
			this._options.$calendar.datepicker("destroy");
			this._destroyDayPopover();
			this._destroyAppointmentPopover();
            this._destroyDeleteAppointmentDialog();
            this._destroyDeleteOccurrenceDialog();
			this._destroyEditAppointmentDialog();
			this._destroyAppointmentDialog();
			this._options.$scheduler.igSchedulerCore("destroy");
			this.element.empty();
			delete this._options;
			this._superApply(arguments);
			this._restoreInitialSate();
			return this;
		},
		todayButton: function () {
			/* Gets reference to the today UI button.
			```
			$(".selector").%%WidgetName%%("todayButton");
			```
			returnType="$" The visual editor element. */
			return this._options.$todayButton;
		},
		previousButton: function () {
			/* Gets reference to the previous UI button.
			```
			$(".selector").%%WidgetName%%("previousButton");
			```
			returnType="$" The visual editor element. */
			return this._options.$previousButton;
		},
		dateRangeButton: function () {
			/* Gets reference to the date range UI button.
			```
			$(".selector").%%WidgetName%%("dateRangeButton");
			```
			returnType="$" The visual editor element. */
			return this._options.$dateRangeButton;
		},
		nextButton: function () {
			/* Gets reference to the next UI button.
			```
			$(".selector").%%WidgetName%%("nextButton");
			```
			returnType="$" The visual editor element. */
			return this._options.$nextButton;
		},
		getCalendar: function () {
			/* Gets reference to the jQuery calendar UI control.
			```
			$(".selector").%%WidgetName%%("getCalendar");
			```
			returnType="$" The visual editor element. */
			return this._options.$calendar;
		}
	});

	$.extend($.ui.igScheduler, { version: "<build_number>" });
	return $;// REMOVE_FROM_COMBINED_FILES
}));// REMOVE_FROM_COMBINED_FILES
