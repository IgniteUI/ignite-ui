/*!@license
* Infragistics.Web.ClientUI Scheduler localization resources <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
*/

(function ($) {
    $.ig = $.ig || {};

    if (!$.ig.Scheduler) {
    	$.ig.Scheduler = {};
		
		$.extend($.ig.Scheduler, {
        	locale: {
        		tag: "es-ES", // DO NOT TRANSLATE
		        agenda: "Agenda",
		        month: "Mes",
		        next: "Siguiente",
		        previous: "Anterior",
		        dateRange: "Intervalo de fechas",
		        todayButton: "Hoy",
		        nonDivError: "igScheduler solo puede instalarse en un elemento HTML DIV.",
		        createNewAppointmentDialogTitle: "Crear cita nueva",
		        editAppointmentDialogTitle: "Editar cita",
		        appointmentDialogSubjectLabel: "Asunto",
                appointmentDialogLocationLabel: "Ubicación",
                appointmentDialogFromLabel: "De",
                appointmentDialogToLabel: "a",
                appointmentDialogDescriptionLabel: "Descripción",
                appointmentDialogCreateButtonLabel: "Crear",
                appointmentDialogSaveButtonLabel: "Guardar",
                appointmentDialogCancelButtonLabel: "Cancelar",
                appointmentDialogCreateAppointmentButtonLabel: "Crear cita",
                dayPopoverTitle: "Crear cita nueva",
                appointmentPopoverTitle: "Editar cita",
                appointmentPopoverOpenButtonLabel: "Abrir cita",
                appointmentPopoverDeleteButtonLabel: "Eliminar",
                deleteAppointmentDialogTitle: "Eliminar cita",
                deleteAppointmentDialogConfirmation: "¿Desea eliminar esta cita?",
                deleteAppointmentDialogDeleteButtonLabel: "Eliminar",
                deleteAppointmentDialogCancelButtonLabel: "Cancelar",
                appointmentDialogResourceLabel: "Recurso",
                invalidIntervalErrorMessage: "La fecha de finalización introducida es anterior a la fecha de inicio.",
                dialogCloseButtonText: "Cerrar",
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
})(jQuery);