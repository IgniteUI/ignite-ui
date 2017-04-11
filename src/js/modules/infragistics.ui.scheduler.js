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
					views: ["monthView", "agendaView"]
				});

				//Get
				var views = $(".selector").%%WidgetName%%("option", "views");
				```
			*/
            views: ["monthView", "agendaView"],
            /* type="monthView|agendaView" Gets/Sets current view mode in the Scheduler.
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
            viewMode: "monthView",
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
            width: null,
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

				//Set
				var setting = $(".selector").%%WidgetName%%("option", "monthViewSettings");
				settings.isHorizontalSeparatorVisibile = false;
				settings.isVerticalSeparatorVisibile = false;
				settings.isWeekdayVisisble = false;
				settings.isWeekNumberVisible = false;
				settings.isPreviousMonthShown = false;
				settings.isNextMonthShown = false;
				$(".selector").%%WidgetName%%("option", "monthViewSettings", settings);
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
					```
				vertical type="string" Identifies a vertical split between the Scheduler's views.
				horizontal type="string" Identifies a horizontal split between the Scheduler's views.
				*/
                viewSplitOrientation: "vertical",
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
							isWeekdayVisisble: true
						}
					});

					//Get
					var isVisible = $(".selector").%%WidgetName%%("option", "monthViewSettings").isWeekdayVisisble;

					//Set
					var setting = $(".selector").%%WidgetName%%("option", "monthViewSettings");
					settings.isWeekdayVisisble = false;
					$(".selector").%%WidgetName%%("option", "monthViewSettings", settings);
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
            /* Class applied to the selected view tab. Default value is 'ui-igscheduler-tabs-selected' */
            selectedTab: "ui-igscheduler-tabs-selected",

            sideBySideGroup: "ui-igscheduler-side-by-side-group",

            dayPopoverContent: "ui-igscheduler-day-popover-content",

            dayPopoverCreateButton: "ui-igscheduler-day-popover-create-button",

            appointmentPopoverContent: "ui-igscheduler-appointment-popover-content",

            appointmentPopoverSubject: "ui-igscheduler-appointment-popover-subject",

            appointmentPopoverFromTo: "ui-igscheduler-appointment-popover-from-to",

            appointmentPopoverActions: "ui-igscheduler-appointment-actions",

            appointmentPopoverDeleteButton: "ui-igscheduler-appointment-popover-delete-button",

            appointmentPopoverEditButton: "ui-igscheduler-appointment-popover-edit-button",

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

            appointmentDialogCancelButton: "ui-igscheduler-appointment-dialog-cancel-button",

            deleteAppointmentDialogConfirmation: "ui-igscheduler-delete-appotinemtn-dialog-confirmation",

            deleteAppointmentDialogActions: "ui-igscheduler-delete-appointment-dialog-actions",

            deleteAppointmentDialogCancelButton: "ui-igscheduler-delete-appointment-dialog-cancel-button",

            deleteAppointmentDialogDeleteButton: "ui-igscheduler-delete-appointment-dialog-delete-button"
        },
        events: {
            /* igWidget events go here */
            /* Fired before agenda view range is changed when using previous and next buttons (fired only in Agenda View)
			```
				//Bind
				$(document).delegate(".selector", "igscheduleragendarangechanging", function (evt, ui) {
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
            /* Fired after agenda view range is changed when using previous and next buttons (fired only in Agenda View)
			```
				//Bind
				$(document).delegate(".selector", "igscheduleragendarangechanged", function (evt, ui) {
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
            /* Fired before closing dialog window for adding/editing appointment */
            appointmentClosing: "appointmentClosing",
            /* Fired after closing dialog window for adding/editing appointment */
            appointmentClosed: "appointmentClosed",
            /* Fired before opening dialog window for adding/editing appointment */
            appointmentOpening: "appointmentOpening",
            /* Fired after opening dialog window for adding/editing appointment */
            appointmentOpened: "appointmentOpened",
            /* cancel="true" Fired before the scheduler is bound to the data source.
			```
				//Bind
				$(document).delegate(".selector", "igschedulerdatabinding", function (evt, ui) {
					//return reference to igScheduler
					ui.owner;
				});

				//Initialize
				$(".selector").igScheduler({
					dataBinding: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler performing databinding.
			*/
            dataBinding: "dataBinding",
            /* cancel="false" Fired after the scheduler is bound to a data source.
			```
				//Bind
				$(document).delegate(".selector", "igschedulerdatabound", function (evt, ui) {
					//return reference to igScheduler
					ui.owner;
					//return reference to the data the scheduler has been databound to.
					TODO
				});
			
				//Initialize
				$(".selector").igScheduler({
					dataBound: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler performing databinding.
				eventArgument=TODO argType="object" Gets a reference to the data the scheduler has been databound to.
			*/
            dataBound: "dataBound",
            /* cancel="false" Fired when a day is selected from the datepicker calendar.
			```
				//Bind
				$(document).delegate(".selector", "igschedulerdayselected", function (evt, ui) {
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
            /* Fired before changing the month begins, when using previous and next buttons (fired only in Month View)
			```
				//Bind
				$(document).delegate(".selector", "igschedulermonthchanging", function (evt, ui) {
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
            /* Fired after month is changed when using previous and next buttons (fired only in Month View)
			```
				//Bind
				$(document).delegate(".selector", "igschedulermonthchanged", function (evt, ui) {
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
				//Bind
				$(document).delegate(".selector", "igschedulerrendering", function (evt, ui) {
					//return reference to the scheduler.
					ui.owner;
					//return reference to the data the scheduler is going to render.
					TODO
				});
			
				//Initialize
				$(".selector").igScheduler({
					rendering: function(evt, ui) {...}
				});
			```
				eventArgument="evt" argType="event" jQuery event object.
				eventArgument="ui.owner" argType="object" Gets a reference to the scheduler performing rendering.
				eventArgument=TODO argType="object" Gets a reference to the data the scheduler is going to render.
			*/
            rendering: "rendering",
            /* cancel="false" Fired after rendering of the scheduler has finished.
			```
				//Bind
				$(document).delegate(".selector", "igschedulerrendered", function (evt, ui) {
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
            /* Fired before the view is changed, when using the menu buttons.
			```
				//Bind
				$(document).delegate(".selector", "igschedulerviewchanging", function (evt, ui) {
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
            /* Fired after the view is changed, when using the menu buttons.
			```
				//Bind
				$(document).delegate(".selector", "igschedulerviewchanged", function (evt, ui) {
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
			viewChanged: "viewChanged"
		},
		_createWidget: function (options) {
			this._options = {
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
				monthFormat: "MM yy",
				agendaFormat: "dd MM yy",
				$dateRangeButtonTextContainer: undefined,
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
				$appointmentPopoverSubject: undefined,
				$appointmentPopoverFromTo: undefined,
				$appointmentPopoverDeleteButton: undefined,
				$appointmentPopoverEditButton: undefined,
				$dayPopover: undefined,
				$dayPopoverContainer: undefined,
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
				appointmentDialogDefaultToTimeHours: 18,
				preventDayClickedEvent: false,
				currentAppointment: null,
				$deleteAppointmentDialog: undefined,
				$deleteAppointmentDialogCancelButton: undefined,
				$deleteAppointmentDialogDeleteButton: undefined
			};

			$.Widget.prototype._createWidget.apply(this, arguments);
		},
		_create: function () {
			this._saveInitialState();
			this._render();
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
				throw new Error($.ig.SchedulerLocale.locale.nonDivError);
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

            this._setDefaults();
            this._options.$scheduler = $("<div></div>")
				.appendTo(this._options.$body)
				.igSchedulerCore(this.options);
            this._options.$scheduler.one("igschedulercorelayoutupdated", function () {
                // Use this event as equivalent of render one, and becuase it fires multiple times, use 'one' the detach it after the first call.
                self._viewMode(self.options.viewMode);
                self._selectDate(self.options.selectedDate);
            });
        },
        _renderTodayButton: function () {
            var self = this;
            if (this.options.enableTodayButton) {
                this._options.$todayButton = $("<div></div>")
					.addClass(this.css.todayButton)
					.appendTo(this._options.$header);
                this._options.$todayButton
					.append($("<span></span>").addClass(this.css.todayButtonIcon));
                this._options.$todayButton.append("<span>" + $.ig.SchedulerLocale.locale.todayButton + "</span>");
            }
        },
        _renderNavigator: function () {

            this._options.$navigator = $("<div></div>")
				.addClass(this.css.navigator)
				.appendTo(this._options.$header);

            this._options.$previousButton = $("<div><span></span></div>")
				.addClass(this.css.previousButton)
				.attr("title", $.ig.SchedulerLocale.locale.previous)
				.appendTo(this._options.$navigator);

            this._options.$dateRangeButton = $("<div></div>")
				.addClass(this.css.dateRangeButton)
				.attr("title", $.ig.SchedulerLocale.locale.dateRange)
				.appendTo(this._options.$navigator);

            this._renderCalendar();

            this._options.$dateRangeButtonTextContainer = $("<span></span>")
				.addClass(this.css.dateRangeButtonSpan)
				.appendTo(this._options.$dateRangeButton);

            this._options.$nextButton = $("<div><span></span></div>")
				.addClass(this.css.nextButton)
				.attr("title", $.ig.SchedulerLocale.locale.next)
				.appendTo(this._options.$navigator);
        },
        _renderCalendar: function () {
            var pickerOptions, viewMode = this.options.viewMode, self = this;

            if (viewMode == 'monthView') {
                pickerOptions = { dateFormat: this._options.monthFormat }
            } else if (viewMode == 'agendaView') {
                pickerOptions = { dateFormat: this._options.agendaFormat }
            }

            pickerOptions = $.extend(true, pickerOptions, {
                onSelect: function (dateText, inst) {
                    var date = $(this).datepicker("getDate");

                    self._selectDate(date);
                    self._triggerDaySelected();
                }
            });
            this._options.$calendar = $("<input />")
				.appendTo(this._options.$dateRangeButton)
				.datepicker(pickerOptions);

            //for some reason the method setDate can not be called now, so call it in the previous/next button navigation
            this._options.$calendar.datepicker("setDate", new Date());
        },
        _renderTabs: function () {
            var self = this;
            this._options.$tabs = $("<div></div>").addClass(this.css.tabsContainer).appendTo(this._options.$header);
            $.each(this.options.views, function (index, value) {
                self._renderTab(value.replace("View", ""));
            });
        },
        _renderTab: function (value) {
            var self = this;

            this._options["$" + value + "ViewButton"] =
				$("<div></div>")
					.addClass(self.css.tabs)
					.appendTo(this._options.$tabs)
					.append($("<span></span>").addClass(self.css[value + "TabIcon"]))
					.append("<span>" + $.ig.SchedulerLocale.locale[value] + "</span>");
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
            this.options.monthViewNameHeaderVisibility = "collapsed";

            // Agenda View Settings
            this.options.agendaViewDateRange = new $.ig.scheduler.DateTimeRange(selDate, new $.ig.Date.prototype.addDays(selDate, interval));

			// Month View Settings
			this.options.monthViewAgendaVisibility = settings.isAgendaVisible ? "visible" : "collapsed";
			this.options.monthViewAgendaAppointmentScope = settings.agendaVisibilityType;
			this.options.viewSplitOrientation = settings.viewSplitOrientation;
			this.options.monthViewHorizontalSeparatorVisibility = settings.isHorizontalSeparatorVisibile ? "visible" : "collapsed";
			this.options.monthViewVerticalSeparatorVisibility = settings.isVerticalSeparatorVisibile ? "visible" : "collapsed";
			this.options.monthViewDayOfWeekHeaderVisibility = settings.isWeekdayVisisble ? "visible" : "collapsed";
			this.options.monthViewWeekNumberVisibility = settings.isWeekNumberVisible ? "visible" : "collapsed";
			this.options.monthViewLeadingDayVisibility = settings.isPreviousMonthShown ? "visible" : "collapsed";
			this.options.monthViewTrailingDayVisibility = settings.isNextMonthShown ? "visible" : "collapsed";
		},
		_dateRangeButtonText: function (date) {
			var formatedDate;

            formatedDate = $.datepicker
				._formatDate(this._options.$calendar.data("datepicker"),
					date.getDate(), date.getMonth(), date.getFullYear());
            $(".date-range-button-text").text(formatedDate);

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
				}
				this._triggerViewChanged(event, mode);
			}
		},
		_viewMode: function (mode) {
			switch (mode) {
				case "monthView":
					this._options.$scheduler.igSchedulerCore("option", "viewMode", "monthView");
					this.options.viewMode = "monthView";
					this._options.$calendar.datepicker("option", "dateFormat", this._options.monthFormat);
					var minDate = this._options.$scheduler.igSchedulerCore("option", "agendaViewDateRange").start();
					this._selectDate(minDate);
					this._options.$calendar.datepicker("hide");
					this._options.$dateRangeButton.removeClass(this.css.dateRangeButton);
					this._options.$dateRangeButton.addClass(this.css.disabledDateRangeButton);
					this._options.$monthViewButton.addClass(this.css.selectedTab);
					this._options.$agendaViewButton.removeClass(this.css.selectedTab);
					break;

				case "agendaView":
					this._options.$scheduler.igSchedulerCore("option", "viewMode", "agendaView");
					this.options.viewMode = "agendaView";
					this._options.$calendar.datepicker("option", "dateFormat", this._options.agendaFormat);
					this._selectDate(this._options.$scheduler.igSchedulerCore("option", "monthViewSelectedDate"));
					this._options.$dateRangeButton.removeClass(this.css.disabledDateRangeButton);
					this._options.$dateRangeButton.addClass(this.css.dateRangeButton);
					this._options.$agendaViewButton.addClass(this.css.selectedTab);
					this._options.$monthViewButton.removeClass(this.css.selectedTab);
					break;
			}
		},
		_changeTimePeriod: function (date, delta) {
			if (this._options.$scheduler.igSchedulerCore("option", "viewMode") === "monthView") {
				var newDate, startAgendaRangeDate, agendaRange, noCancel;
				newDate = new Date(this._options.$scheduler.igSchedulerCore("option", "monthViewSelectedDate"));
				newDate.setMonth(newDate.getMonth() + delta);
				noCancel = this._triggerMonthChanging(event, newDate);

                if (noCancel) {
                    this._selectDate(newDate);
                    this._triggerMonthChanged(event);
                }

            } else {
                agendaRange = this.options.agendaViewSettings.dateRangeInterval;
                startAgendaRangeDate = this._options.$scheduler.igSchedulerCore("option", "agendaViewDateRange").start();
                startAgendaRangeDate = new Date(startAgendaRangeDate.getFullYear(), startAgendaRangeDate.getMonth(),
					startAgendaRangeDate.getDate() + delta * agendaRange);
                noCancel = this._triggerAgendaRangeChanging(event, startAgendaRangeDate);

                if (noCancel) {
                    this._selectDate(startAgendaRangeDate);
                    this._triggerAgendaRangeChanged(event);
                }
            }

        },
        _selectDate: function (date) {
            if (this.options.selectedDate !== date) {
                this.options.selectedDate = date;
            }
            this._dateRangeButtonText(date);
            if (this._options.$calendar.datepicker("getDate") !== date) {
                this._options.$calendar.datepicker("setDate", date);
            }
            this._setOption("monthViewSelectedDate", date);
            this._options.$scheduler.igSchedulerCore("ensureMonthVisibleInMonthView", date);
            this._options.$scheduler.igSchedulerCore("ensureDayVisibleInMonthView", date);

            var newRange = new $.ig.scheduler
				.DateTimeRange(date, new $.ig.Date.prototype.addDays(date,
					this.options.agendaViewSettings.dateRangeInterval));
            this._setOption("agendaViewDateRange", newRange);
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

            this._options.$previousButton.on("click", function () {
                var date = self._options.$calendar.datepicker("getDate");
                self._changeTimePeriod(date, -1);
            });

            this._options.$dateRangeButton.on("click", function () {
                var view = self._options.$scheduler.igSchedulerCore("option", "viewMode");

                if (view == "monthView") {
                    return;
                }
                else {
                    self._options.$calendar.datepicker("show");
                }
            });

            this._options.$nextButton.on("click", function () {
                var date = self._options.$calendar.datepicker("getDate");
                self._changeTimePeriod(date, 1);
            });

            this._options.$monthViewButton.on("click", function () {
                self._tabSwitcher("monthView", event);
            });

            this._options.$agendaViewButton.on("click", function () {
                self._tabSwitcher("agendaView", event);
            });
        },
        _detachHeaderEventHandlers: function () {
            this._options.$todayButton.off();
            this._options.$previousButton.off();
            this._options.$dateRangeButton.off();
            this._options.$nextButton.off();
            this._options.$monthViewButton.off();
            this._options.$agendaViewButton.off();
        },
        _attachSchedulerEventHandlers: function () {
            this._options.$scheduler.on("igschedulercoredayclicked", $.proxy(this._onDayClicked, this));
            this._options.$scheduler.on("igschedulercoremonthviewselecteddatechanged", $.proxy(this._onMonthViewSelectedDateChanged, this));
            this._options.$scheduler.on("igschedulercoreappointmentselected", $.proxy(this._onAppointmentSelected, this));
            this._options.$scheduler.on("igschedulercoreappointmentclicked", $.proxy(this._onAppointmentClicked, this));
        },
        _detachSchedulerEventHandlers: function () {
            this._options.$scheduler.off("igschedulercoredayclicked", this._onDayClicked);
            this._options.$scheduler.off("igschedulercoredaydoubleclicked", this._onDayDoubleClicked);
        },
        _attachDocumentEventHandlers: function () {
            $(document).on("click", $.proxy(this._onDocumentClicked, this));
        },
        _detachDocumentEventHandlers: function () {
            $(document).off("click", $.proxy(this._onDocumentClicked, this));
        },
        _onDayClicked: function (event, args) {
            if (this._options.preventDayClickedEvent) {
                this._options.preventDayClickedEvent = false;
                return;
            }

            if (this._options.$dayPopover === undefined) {
                this._renderDayPopover();
            }

            // month switch detection
            if (args.clickedDate.getMonth() != this.options.selectedDate.getMonth()) {
                this._options.$dayPopover.igPopover("hide");
                return;
            }

			setTimeout(function (self, clickedDate) {
				var selectedDayElement = self._options.$scheduler.igSchedulerCore("getElementForDay", clickedDate);
				self._options.$dayPopover.igPopover("show", $(selectedDayElement));
			}, 300, this, args.clickedDate);
		},
		_onMonthViewSelectedDateChanged: function (event, args) {
			this._selectDate(args.selectedDate);
		},
		_onAppointmentClicked: function (event, args) {
			// TODO: replace 2 with the enum
			if (args.viewMode === 2) {
				var element, fromTo;
				this._options.preventDayClickedEvent = true;

				if (this._options.$appointmentPopover === undefined) {
					this._renderAppointmentPopover();
				}

				this._options.currentAppointment = args.appointment;
				this._options.$appointmentPopoverSubject.text(args.appointment.subject());
				fromTo = this._formatDateToAMPM(args.appointment.start()) + " - " +
					this._formatDateToAMPM(args.appointment.end());
				this._options.$appointmentPopoverFromTo.text(fromTo);

				element = this._options.$scheduler.igSchedulerCore("getElementForActivity", args.appointment,
					args.viewMode, args.clickedInDate);
				
				this._options.$appointmentPopover.igPopover("show", $(element));
			}
		},
		_onAppointmentSelected: function (event, args) {
			var newSelectedDay = args.selectedAppointment.start();
			this.options.selectedDate = newSelectedDay;
			this._dateRangeButtonText(newSelectedDay);
			this._options.$calendar.datepicker("setDate", newSelectedDay);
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
            var $dayPopoverContent = $("<div></div>").addClass(this.css.dayPopoverContent);

            this._options.$dayPopoverCreateButton = $("<button></button>")
				.addClass(this.css.dayPopoverCreateButton)
				.text("Create appointment")
				.on("click", $.proxy(this._onDayPopoverCreateButtonClicked, this))
				.appendTo($dayPopoverContent);

            this._options.$dayPopover = $("<div></div>")
				.appendTo(this.element)
				.igPopover({
				    animationDuration: 50,
				    contentTemplate: $dayPopoverContent,
				    headerTemplate: {
				        closeButton: true,
				        title: "Create new appointment"
				    }
				});

            // TODO: fix the class
            this._options.$dayPopoverContainer = $dayPopoverContent.closest(".ui-igpopover");
        },
        _renderAppointmentPopover: function (appointment) {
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

            this._options.$appointmentPopoverDeleteButton = $("<button></button>")
				.addClass(this.css.appointmentPopoverDeleteButton)
				.text("Delete")
				.on("click", $.proxy(this._onDeleteAppointmentClicked, this))
				.appendTo($appointmentPopoverActions);

            this._options.$appointmentPopoverEditButton = $("<button></buton")
				.addClass(this.css.appointmentPopoverEditButton)
				.text("Open appointment")
				.on("click", $.proxy(this._onEditAppointmentClicked, this))
				.appendTo($appointmentPopoverActions);

            $appointmentPopoverContent.append($appointmentPopoverActions);

            this._options.$appointmentPopover = $("<div></div>")
				.appendTo(this.element)
				.igPopover({
				    animationDuration: 50,
				    contentTemplate: $appointmentPopoverContent,
				    headerTemplate: {
				        closeButton: true
				    }
				});
        },
        _renderDeleteAppointmentDialog: function () {
            var self = this, $dialogContainer = $("<div></div>"),
				$dialogConfirmation = $("<div></div>")
					.addClass(this.css.deleteAppointmentDialogConfirmation)
					.text("Do you want to delete this appointment?")
					.appendTo($dialogContainer),
				$dialogActions = $("<div></div>")
					.addClass(this.css.deleteAppointmentDialogActions);

            this._options.$deleteAppointmentDialogCancelButton = $("<button></button>")
				.addClass(this.css.deleteAppointmentDialogCancelButton)
				.on("click", $.proxy(this._onCancelDeletingAppointmentClicked, this))
				.text("Cancel")
				.appendTo($dialogActions);

            this._options.$deleteAppointmentDialogDeleteButton = $("<button></button>")
				.addClass(this.css.deleteAppointmentDialogDeleteButton)
				.on("click", $.proxy(this._onConfirmDeletingAppointmentClicked, this))
				.text("Delete")
				.appendTo($dialogActions);

            $dialogContainer.append($dialogActions);

            this._options.$deleteAppointmentDialog = $dialogContainer
				.appendTo(this.element)
				.dialog({
				    autoOpen: false,
				    title: "Delete Appointment",
				    modal: true,
				    width: "500px",
				    resizable: false
				});
        },
        _onConfirmDeletingAppointmentClicked: function () {
            this.deleteAppointment(this._options.currentAppointment);
            this._options.currentAppointment = null;
            this._options.$deleteAppointmentDialog.dialog("close");
        },
        _onCancelDeletingAppointmentClicked: function () {
            this._options.currentAppointment = null;
            this._options.$deleteAppointmentDialog.dialog("close");
        },
        _onDocumentClicked: function (event) {
            var dayPopoverContainer = this._options.$dayPopoverContainer,
				target = event.target, $target, schedulerCore;
            if (dayPopoverContainer === undefined) {
                return;
            }

            if (dayPopoverContainer.is(event.target) ||
				dayPopoverContainer.has(target).length) {
                return;
            }

            //TODO: fix point coordinates to be relative
            target = this._options.$scheduler.igSchedulerCore("getElementAtPoint",
				event.offsetX, event.offsetY);
            if (target === null) {
                this._options.$dayPopover.igPopover("hide");
            } else {
                $target = $(target);
                schedulerCore = this._options.$scheduler.data().igSchedulerCore;
                if (!$target.hasClass(schedulerCore.css.monthViewDay) &&
					!$target.hasClass(schedulerCore.css.monthViewDayToday)) {
                    this._options.$dayPopover.igPopover("hide");
                }
            }
        },
        _onDeleteAppointmentClicked: function (event) {
            event.preventDefault();

            if (this._options.$deleteAppointmentDialog === undefined) {
                this._renderDeleteAppointmentDialog();
            }

            this._options.$appointmentPopover.igPopover("hide");
            this._options.$deleteAppointmentDialog.dialog("open");
        },
        _onEditAppointmentClicked: function (event) {
            event.preventDefault();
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
        getAppointmentById: function (id) {
            var appointment,
                dataSource = this.options.dataSource,
                appoinments = dataSource.appointmentItemsSource();

            appointment = appoinments.findRecordByKey(id);;

            return appointment;
        },
        createAppointment: function (appointment) {
            var dataSource, newAppointment;

            dataSource = this.options.dataSource;
            dataSource.createAppointmentDataObjectCallback(function (obj) {
                var ret = new $.ig.AppointmentDataObject();
                ret.id(obj.id());
                ret.start(obj.start());
                ret.end(obj.end());
                ret.subject(obj.subject());
                ret.description(obj.description());

                return ret;
            });

            newAppointment = dataSource.createAppointment();

            if (appointment.id) {
                
            }

            newAppointment.start(appointment.start);
            newAppointment.end(appointment.end);
            newAppointment.location(appointment.location);
            newAppointment.subject(appointment.subject);
            newAppointment.description(appointment.description);

            var result = dataSource.endEdit(newAppointment, false);

            return result;
        },
        deleteAppointment: function (appointment) {
            if (!appointment) {
                return;
            }

            var dataSource, appointmentDataObject, appointmentItemsSource;
            dataSource = this.options.dataSource;
            //dataSource.deleteAppointment(appointment);
            appointmentItemsSource = dataSource.appointmentItemsSource();

            //appointmentDataObject = appointment.dataObject();
            //var result = dataSource.deleteAppointment(appointment);
            return appointmentItemsSource.deleteRow(appointment.id, true);

            //return result;
        },
        editAppointment: function (appointment, updateAppoinment) {
            if (!appointment) {
                return;
            }

            var dataSource = this.options.dataSource,
                appointmentItemsSource = dataSource.appointmentItemsSource();

            return appointmentItemsSource.updateRow(appointment.id, updateAppoinment, true);
        },
        _onDayPopoverCreateButtonClicked: function () {
            this._options.$dayPopover.igPopover("hide");
            this._openAppointmentDialog();
        },
        _formatDateToAMPM: function (date) {
            var time, hours = date.getHours(),
				minutes = date.getMinutes(),
				ampm = hours >= 12 ? "PM" : "AM";

			hours = hours % 12;
			hours = hours ? hours : 12; // the hour '0' should be '12'
			minutes = minutes < 10 ? "0" + minutes : minutes;
			var time = hours + ":" + minutes + " " + ampm;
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

        _triggerDataBinding: function (event) {
            var args = {
                owner: this,
                element: event.target
            };
            return this._trigger(this.events.dataBinding, event, args);
        },
        _triggerDataBound: function (event) {
            var args = {
                owner: this,
                element: event.target
            };
            this._trigger(this.events.dataBound, event, args);
        },
        _triggerDaySelected: function (event) {
            var args = {
                owner: this,
                element: event.target,
                date: this.options.selectedDate
            };
            this._trigger(this.events.daySelected, event, args);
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
		_triggerAppointmentOpening: function (event) {
			var args = {
				owner: this,
				element: event.target
			};
			return this._trigger(this.events.appointmentOpening, event, args)
		},
		_triggerAppointmentOpened: function (event) {
			var args = {
				owner: this,
				element: event.target
			};
			this._trigger(this.events.appointmentOpened, event, args);
		},
		_triggerAppointmentClosing: function (event) {
			var args = {
				owner: this,
				element: event.target
			};
			return this._trigger(this.events.appointmentClosing, event, args);
		},
		_triggerAppointmentClosed: function (event) {
			var args = {
				owner: this,
				element: event.target
			};
			this._trigger(this.events.appointmentClosed, event, args);
		},
		_setOption: function (key, value, checkPrev) {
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
				default:
					this._options.$scheduler.igSchedulerCore("option", key, value);
			}
		},
		_setAgendaViewSettings: function(settings) {
			var date = this.options.selectedDate, newValue;

			for (name in settings) {
				newValue = settings[name];
				switch (name) {
					case "dateRangeInterval":
						this._options.$scheduler.igSchedulerCore("option", "agendaViewDateRange",
							new $.ig.scheduler.DateTimeRange(date, new $.ig.Date.prototype.addDays(date, newValue)));
						break;
				}
			}
		},
		_setMonthViewSettings: function (settings) {
			var date = this.options.selectedDate, newValue;

			for (name in settings) {
				newValue = settings[name];
				switch (name) {
					case "isHorizontalSeparatorVisibile":
						this._options.$scheduler.igSchedulerCore("option", "monthViewHorizontalSeparatorVisibility",
							newValue ? "visible" : "collapsed");
						break;
					case "isVerticalSeparatorVisibile":
						this._options.$scheduler.igSchedulerCore("option", "monthViewVerticalSeparatorVisibility",
							newValue ? "visible" : "collapsed");
						break;
					case "isWeekdayVisisble":
						this._options.$scheduler.igSchedulerCore("option", "monthViewDayOfWeekHeaderVisibility",
							newValue ? "visible" : "collapsed");
						break;
					case "isWeekNumberVisible":
						this._options.$scheduler.igSchedulerCore("option", "monthViewWeekNumberVisibility",
							newValue ? "visible" : "collapsed");
						break;
					case "isPreviousMonthShown":
						this._options.$scheduler.igSchedulerCore("option", "monthViewLeadingDayVisibility",
							newValue ? "visible" : "collapsed");
						break;
					case "isNextMonthShown":
						this._options.$scheduler.igSchedulerCore("option", "monthViewTrailingDayVisibility",
							newValue ? "visible" : "collapsed");
						break;
				}
			}
		},
		_saveInitialState: function () {
			var index, element = this.element[0], attr;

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
                if (attr[index].name !== "id") {
                    this._initialAttributes.push({
                        name: attr[index].name,
                        attrValue: attr[index].value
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
                    if (this._initialAttributes[index].name !== "id") {
                        this.element.attr(this._initialAttributes[index].name,
							this._initialAttributes[index].attrValue);
                    }
                }
                delete this._initialAttributes;
            }
        },
        _removeAttributes: function () {
            var element = this.element,
				attr = element[0].attributes,
				concatenatedAttr = "", i;

            for (i = 0; i < attr.length; i++) {
                if (attr[i].name !== "id") {
                    concatenatedAttr += (attr[i].name + " ");
                }
            }
            element.removeAttr(concatenatedAttr.trim(" "));
        },
        _destroyAppointmentDialog: function () {
            // TODO: implement it after igCheckboxEditor is working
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
			this._destroyAppointmentDialog();
			this._options.$scheduler.igSchedulerCore("destroy");
			this.element.empty();
			delete this._options;
			$.Widget.prototype.destroy.apply(this, arguments);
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
    return $.ui.igScheduler;// REMOVE_FROM_COMBINED_FILES
}));// REMOVE_FROM_COMBINED_FILES
