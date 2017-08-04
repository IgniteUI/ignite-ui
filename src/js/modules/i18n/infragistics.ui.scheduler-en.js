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
        factory(jQuery);
    }
}
(function ($) {
    $.ig = $.ig || {};

    if (!$.ig.Scheduler) {
    	$.ig.Scheduler = {};
		
		$.extend($.ig.Scheduler, {
    		locale: {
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
		        dialogCloseButtonText: "Close",
				countNumericEditorLabel: "Count",
				reccuringEventLabel: "Recurring event",
				frequencyComboLabel: "Frequency",
		        dateRecurrenceFrequencyDaily: "Daily",
		        dateRecurrenceFrequencyWeekly: "Weekly",
		        dateRecurrenceFrequencyMonthly: "Monthly",
		        dateRecurrenceFrequencyYearly: "Yearly"
		    }
	    });
    }
}));// REMOVE_FROM_COMBINED_FILES