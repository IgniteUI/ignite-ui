/*!@license
* Infragistics.Web.ClientUI Scheduler localization resources <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
*/

/*global define */
(function (factory) {
    if (typeof define === "function" && define.amd) {
        define( [], factory );
    } else {
        factory();
    }
}
(function () {
 	$ = $ || {};
    $.ig = $.ig || {};
	$.ig.Scheduler = $.ig.Scheduler || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.en = $.ig.locale.en || {};

    $.ig.locale.en.Scheduler = {
				tag: "en-US", // DO NOT TRANSLATE
		        agenda: "Agenda",
                month: "Month",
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
		        appointmentDialogResourceLabel: "Resource",
		        invalidIntervalErrorMessage: "The end date you entered occurs before the start date.",
		        dialogCloseButtonText: "Close"
     }
 
    $.ig.Scheduler.locale = $.ig.Scheduler.locale || $.ig.locale.en.Scheduler;
	return $.ig.locale.en.Scheduler;
}));// REMOVE_FROM_COMBINED_FILES