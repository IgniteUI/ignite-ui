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
	$.ig.locale.nl = $.ig.locale.nl || {};

	$.ig.SchedulerLocale = $.ig.SchedulerLocale || {};
	$.ig.locale.nl.SchedulerLocale = {
		tag: "en-US", // DO NOT TRANSLATE
		agenda: "Agenda",
		month: "Maand",
		week: "Week",
		day: "Dag",
		next: "Volgende",
		previous: "Vorige",
		dateRange: "Datumbereik",
		todayButton: "Vandaag",
		nonDivError: "igScheduler kan alleen worden geïnstantieerd op HTML DIV-element.",
		createNewAppointmentDialogTitle: "Maak een nieuwe afspraak",
		editAppointmentDialogTitle: "Afspraak bewerken",
		appointmentDialogSubjectLabel: "Onderwerp",
		appointmentDialogLocationLabel: "Locatie",
		appointmentDialogFromLabel: "Van",
		appointmentDialogToLabel: "Tot",
		appointmentDialogDescriptionLabel: "Beschrijving",
		appointmentDialogCreateButtonLabel: "Maken",
		appointmentDialogSaveButtonLabel: "Opslaan",
		appointmentDialogCancelButtonLabel: "Annuleren",
		appointmentDialogCreateAppointmentButtonLabel: "Afspraak maken",
		dayPopoverTitle: "Nieuwe afspraak maken",
		appointmentPopoverTitle: "Afspraak bewerken",
		appointmentPopoverOpenButtonLabel: "Afspraak openen",
		appointmentPopoverDeleteButtonLabel: "Verwijderen",
		deleteAppointmentDialogTitle: "Afspraak verwijderen",
		deleteAppointmentDialogConfirmation: "Wilt u deze afspraak verwijderen?",
		deleteAppointmentDialogDeleteButtonLabel: "Verwijderen",
        deleteAppointmentDialogCancelButtonLabel: "Annuleren",
        deleteOccurrenceDialogTitle: "Terugkerend item verwijderen",
        deleteOccurrenceDialogText: "Wilt u deze gebeurtenis of de hele reeks verwijderen?",
        deleteOccurrenceDialogDeleteButtonLabel: "Gebeurtenis verwijderen",
        deleteOccurrenceDialogDeleteSeriesLabel: "Reeks verwijderen",
        deleteOccurrenceDialogCancelLabel: "Annuleren",
		appointmentDialogResourceLabel: "Bron",
		invalidIntervalErrorMessage: "De einddatum die u hebt ingevoerd, valt vóór de startdatum.",
		dialogCloseButtonText: "Sluiten",
		countNumericEditorLabel: "Aantal",
		recurringEventLabel: "Terugkerende gebeurtenis",
		frequencyComboLabel: "Frequentie",
		dateRecurrenceFrequencyDaily: "Dagelijks",
		dateRecurrenceFrequencyWeekly: "Wekelijks",
		dateRecurrenceFrequencyMonthly: "Maandelijks",
		dateRecurrenceFrequencyYearly: "Jaarlijks",
		editAppointmentDialogConfirmation: "Wilt u deze gebeurtenis of de hele reeks bewerken?",
		editAppointmentDialogOccurrenceButtonLabel: "Gebeurtenis bewerken",
		editAppointmentDialogSeriesButtonLabel: "Reeks bewerken",
		editOccurrenceDialogTitle: "Gebeurtenis bewerken",
		editSeriesDialogTitle: "Reeks bewerken",
		editSeriesButtonText: "Terugkerend item bewerken"
	};
	$.ig.SchedulerLocale.locale = $.ig.SchedulerLocale.locale || $.ig.locale.nl.SchedulerLocale;
	return $.ig.locale.nl;
}));// REMOVE_FROM_COMBINED_FILES
