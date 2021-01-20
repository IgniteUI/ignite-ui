/*!@license
* Infragistics.Web.ClientUI Scheduler localization resources <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
*/

(function (factory) {
	if (typeof define === "function" && define.amd) {
		define( ["jquery"], factory );
	} else {
		return factory(jQuery);
	}
}
(function ($) {
	$.ig = $.ig || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale['zh-tw'] = $.ig.locale['zh-tw'] || {};

	$.ig.SchedulerLocale = $.ig.SchedulerLocale || {};
	$.ig.locale['zh-tw'].SchedulerLocale = {
		tag: "en-US", // DO NOT TRANSLATE
		agenda: "Agenda",
		month: "Month",
		week: "Week",
		day: "Day",
		next: "Next",
		previous: "Previous",
		dateRange: "Date Range",
		todayButton: "Today",
		nonDivError: "igScheduler can be instantiated only on HTML DIV element.",
		createNewAppointmentDialogTitle: "Create New Appointment",
		editAppointmentDialogTitle: "Edit Appointment",
		appointmentDialogSubjectLabel: "Subject",
		appointmentDialogLocationLabel: "Location",
		appointmentDialogFromLabel: "From",
		appointmentDialogToLabel: "To",
		appointmentDialogDescriptionLabel: "Description",
		appointmentDialogCreateButtonLabel: "Create",
		appointmentDialogSaveButtonLabel: "Save",
		appointmentDialogCancelButtonLabel: "Cancel",
		appointmentDialogCreateAppointmentButtonLabel: "Create appointment",
		dayPopoverTitle: "Create new appointment",
		appointmentPopoverTitle: "Edit appointment",
		appointmentPopoverOpenButtonLabel: "Open appointment",
		appointmentPopoverDeleteButtonLabel: "Delete",
		deleteAppointmentDialogTitle: "Delete Appointment",
		deleteAppointmentDialogConfirmation: "Do you want to delete this appointment?",
		deleteAppointmentDialogDeleteButtonLabel: "Delete",
        deleteAppointmentDialogCancelButtonLabel: "Cancel",
        deleteOccurrenceDialogTitle: "Delete Recurring Item",
        deleteOccurrenceDialogText: "Do you want to delete this occurrence or the entire series?",
        deleteOccurrenceDialogDeleteButtonLabel: "Delete occurrence",
        deleteOccurrenceDialogDeleteSeriesLabel: "Delete series",
        deleteOccurrenceDialogCancelLabel: "Cancel",
		appointmentDialogResourceLabel: "Resource",
		invalidIntervalErrorMessage: "The end date you entered occurs before the start date.",
		dialogCloseButtonText: "Close",
		countNumericEditorLabel: "Count",
		recurringEventLabel: "Recurring event",
		frequencyComboLabel: "Frequency",
		dateRecurrenceFrequencyDaily: "Daily",
		dateRecurrenceFrequencyWeekly: "Weekly",
		dateRecurrenceFrequencyMonthly: "Monthly",
		dateRecurrenceFrequencyYearly: "Yearly",
		editAppointmentDialogConfirmation: "Do you want to edit this occurrence or the entire series?",
		editAppointmentDialogOccurrenceButtonLabel: "Edit occurrence",
		editAppointmentDialogSeriesButtonLabel: "Edit series",
		editOccurrenceDialogTitle: "Edit occurrence",
		editSeriesDialogTitle: "Edit series",
		editSeriesButtonText: "Edit Recurring item"
	};
	$.ig.SchedulerLocale.locale = $.ig.SchedulerLocale.locale || $.ig.locale['zh-tw'].SchedulerLocale;
	return $.ig.locale['zh-tw'];
}));// REMOVE_FROM_COMBINED_FILES
