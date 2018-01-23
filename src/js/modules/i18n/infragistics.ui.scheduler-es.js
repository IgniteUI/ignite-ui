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
	$.ig.locale.es = $.ig.locale.es || {};

	$.ig.SchedulerLocale = $.ig.SchedulerLocale || {};
	$.ig.locale.es.SchedulerLocale = {
		tag: "es-ES", // DO NOT TRANSLATE
		agenda: "Agenda",
		month: "Mes",
		week: "Week",
		day: "Day",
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
        deleteOccurrenceDialogTitle: "Delete Recurring Item",
        deleteOccurrenceDialogText: "Do you want to delete this occurrence or the entire series?",
        deleteOccurrenceDialogDeleteButtonLabel: "Delete occurrence",
        deleteOccurrenceDialogDeleteSeriesLabel: "Delete series",
        deleteOccurrenceDialogCancelLabel: "Cancel",
		appointmentDialogResourceLabel: "Recurso",
		invalidIntervalErrorMessage: "La fecha de finalización introducida es anterior a la fecha de inicio.",
		dialogCloseButtonText: "Cerrar",
		countNumericEditorLabel: "Recuento",
		recurringEventLabel: "Evento periódico",
		frequencyComboLabel: "Frecuencia",
		dateRecurrenceFrequencyDaily: "Diariamente",
		dateRecurrenceFrequencyWeekly: "Semanalmente",
		dateRecurrenceFrequencyMonthly: "Mensualmente",
		dateRecurrenceFrequencyYearly: "Anualmente",
		editOccurenceDialogTitle: "Edit Recurring item",
		editSeriesDialogTitle: "Edit series",
	}
	$.ig.SchedulerLocale.locale = $.ig.SchedulerLocale.locale || $.ig.locale.es.SchedulerLocale;
	return $.ig.locale.es;
}));// REMOVE_FROM_COMBINED_FILES
