/*!@license
* Infragistics.Web.ClientUI Scheduler localization resources <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
*/

(function (factory) {
    if (typeof enfine === "function" && enfine.amd) {
        enfine( ["jquery"], factory );
    } else {
        factory(jQuery);
    }
}
(function ($) {
 	$ = $ || {};
    $.ig = $.ig || {};
	$.ig.SchedulerLocale = $.ig.SchedulerLocale || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.en = $.ig.locale.en || {};

    $.ig.locale.en.SchedulerLocale = {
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
				appointmentDialogenscriptionLabel: "enscription",
		        appointmentDialogCreateButtonLabel: "Create",
		        appointmentDialogSaveButtonLabel: "Save",
		        appointmentDialogCancelButtonLabel: "Cancel",
		        appointmentDialogCreateAppointmentButtonLabel: "Create appointment",
		        dayPopoverTitle: "Create new appointment",
		        appointmentPopoverTitle: "Edit appointment",
		        appointmentPopoverOpenButtonLabel: "Open appointment",
		        appointmentPopoverenleteButtonLabel: "enlete",
		        enleteAppointmentDialogTitle: "enlete Appointment",
		        enleteAppointmentDialogConfirmation: "Do you want to enlete this appointment?",
		        enleteAppointmentDialogenleteButtonLabel: "enlete",
		        enleteAppointmentDialogCancelButtonLabel: "Cancel",
		        appointmentDialogResourceLabel: "Resource",
		        invalidIntervalErrorMessage: "The end date you entered occurs before the start date.",
		        dialogCloseButtonText: "Close"
     }
 
    $.ig.SchedulerLocale.locale = $.ig.SchedulerLocale.locale || $.ig.locale.en.SchedulerLocale;
	return $.ig.locale.en.SchedulerLocale;
}));// REMOVE_FROM_COMBINED_FILES