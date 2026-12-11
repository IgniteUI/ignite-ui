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
		define( [ "jquery" ], factory );
	} else {
		return factory(jQuery);
	}
}(function ($) {
	$.ig = $.ig || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.it = $.ig.locale.it || {};

	$.ig.SchedulerLocale = $.ig.SchedulerLocale || {};
	$.ig.locale.it.SchedulerLocale = {
		tag: "it-IT", // DO NOT TRANSLATE
		agenda: "Ordine del giorno",
		month: "Mese",
		week: "Settimana",
		day: "Giorno",
		next: "Avanti",
		previous: "Precedente",
		dateRange: "Intervallo date",
		todayButton: "Oggi",
		nonDivError: "igScheduler può essere istanziato solo sull'elemento DIV HTML.",
		createNewAppointmentDialogTitle: "Crea nuovo appuntamento",
		editAppointmentDialogTitle: "Modifica appuntamento",
		appointmentDialogSubjectLabel: "Oggetto",
		appointmentDialogLocationLabel: "Posizione",
		appointmentDialogFromLabel: "Da",
		appointmentDialogToLabel: "A",
		appointmentDialogDescriptionLabel: "Descrizione",
		appointmentDialogCreateButtonLabel: "Crea",
		appointmentDialogSaveButtonLabel: "Salva",
		appointmentDialogCancelButtonLabel: "Annulla",
		appointmentDialogCreateAppointmentButtonLabel: "Crea appuntamento",
		dayPopoverTitle: "Crea nuovo appuntamento",
		appointmentPopoverTitle: "Modifica appuntamento",
		appointmentPopoverOpenButtonLabel: "Apri appuntamento",
		appointmentPopoverDeleteButtonLabel: "Elimina",
		deleteAppointmentDialogTitle: "Elimina appuntamento",
		deleteAppointmentDialogConfirmation: "Eliminare questo appuntamento?",
		deleteAppointmentDialogDeleteButtonLabel: "Elimina",
        deleteAppointmentDialogCancelButtonLabel: "Annulla",
        deleteOccurrenceDialogTitle: "Elimina elemento ricorrente",
        deleteOccurrenceDialogText: "Eliminare questa occorrenza o l'intera serie?",
        deleteOccurrenceDialogDeleteButtonLabel: "Elimina occorrenza",
        deleteOccurrenceDialogDeleteSeriesLabel: "Elimina serie",
        deleteOccurrenceDialogCancelLabel: "Annulla",
		appointmentDialogResourceLabel: "Risorsa",
		invalidIntervalErrorMessage: "La data di fine immessa si verifica prima della data di inizio.",
		dialogCloseButtonText: "Chiudi",
		countNumericEditorLabel: "Conteggio",
		recurringEventLabel: "Evento ricorrente",
		frequencyComboLabel: "Frequenza",
		dateRecurrenceFrequencyDaily: "Tutti i giorni",
		dateRecurrenceFrequencyWeekly: "Settimanalmente",
		dateRecurrenceFrequencyMonthly: "Una volta al mese",
		dateRecurrenceFrequencyYearly: "Una volta all'anno",
		editAppointmentDialogConfirmation: "Vuoi modificare questa occorrenza o l'intera serie?",
		editAppointmentDialogOccurrenceButtonLabel: "Modifica occorrenza",
		editAppointmentDialogSeriesButtonLabel: "Modifica serie",
		editOccurrenceDialogTitle: "Modifica occorrenza",
		editSeriesDialogTitle: "Modifica serie",
		editSeriesButtonText: "Modifica elemento ricorrente"
	};
	$.ig.SchedulerLocale.locale = $.ig.SchedulerLocale.locale || $.ig.locale.it.SchedulerLocale;
	return $.ig.locale.it;
}));// REMOVE_FROM_COMBINED_FILES
