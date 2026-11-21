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
	$.ig.locale.de = $.ig.locale.de || {};

	$.ig.SchedulerLocale = $.ig.SchedulerLocale || {};
	$.ig.locale.de.SchedulerLocale = {
		tag: "de-DE", // DO NOT TRANSLATE
		agenda: "Terminübersicht",
		month: "Monat",
		week: "Woche",
		day: "Tag",
		next: "Nächster",
		previous: "Vorheriger",
		dateRange: "Datenbereich",
		todayButton: "Heute",
		nonDivError: "igScheduler kann nur an einem HTML DIV-Element instantiiert werden.",
		createNewAppointmentDialogTitle: "Neuen Termin anlegen",
		editAppointmentDialogTitle: "Termin bearbeiten",
		appointmentDialogSubjectLabel: "Betreff",
		appointmentDialogLocationLabel: "Ort",
		appointmentDialogFromLabel: "Von",
		appointmentDialogToLabel: "An",
		appointmentDialogDescriptionLabel: "Beschreibung",
		appointmentDialogCreateButtonLabel: "Erstellen",
		appointmentDialogSaveButtonLabel: "Speichern",
		appointmentDialogCancelButtonLabel: "Abbrechen",
		appointmentDialogCreateAppointmentButtonLabel: "Termin anlegen",
		dayPopoverTitle: "Neuen Termin anlegen",
		appointmentPopoverTitle: "Termin bearbeiten",
		appointmentPopoverOpenButtonLabel: "Termin öffnen",
		appointmentPopoverDeleteButtonLabel: "Löschen",
		deleteAppointmentDialogTitle: "Termin löschen",
		deleteAppointmentDialogConfirmation: "Möchten Sie diesen Termin löschen?",
		deleteAppointmentDialogDeleteButtonLabel: "Löschen",
        deleteAppointmentDialogCancelButtonLabel: "Abbrechen",
        deleteOccurrenceDialogTitle: "Terminserie löschen",
        deleteOccurrenceDialogText: "Möchten Sie dieses Ereignis oder die gesamte Serie löschen?",
        deleteOccurrenceDialogDeleteButtonLabel: "Ereignis löschen",
        deleteOccurrenceDialogDeleteSeriesLabel: "Serie löschen",
        deleteOccurrenceDialogCancelLabel: "Abbrechen",
		appointmentDialogResourceLabel: "Ressource",
		invalidIntervalErrorMessage: "Das von Ihnen eingegebene Ende liegt vor dem Beginn.",
		dialogCloseButtonText: "Schließen",
		countNumericEditorLabel: "Anzahl",
		recurringEventLabel: "Ereignisserie",
		frequencyComboLabel: "Häufigkeit",
		dateRecurrenceFrequencyDaily: "Täglich",
		dateRecurrenceFrequencyWeekly: "Wöchentlich",
		dateRecurrenceFrequencyMonthly: "Monatlich",
		dateRecurrenceFrequencyYearly: "Jährlich",
		editAppointmentDialogConfirmation: "Möchten Sie dieses Ereignis oder die gesamte Serie bearbeiten?",
		editAppointmentDialogOccurrenceButtonLabel: "Serienelement bearbeiten",
		editAppointmentDialogSeriesButtonLabel: "Serie bearbeiten",
		editOccurrenceDialogTitle: "Serienelement bearbeiten",
		editSeriesDialogTitle: "Serie bearbeiten",
		editSeriesButtonText: "Terminserie bearbeiten"
	};
    $.ig.SchedulerLocale.locale = $.ig.SchedulerLocale.locale || $.ig.locale.de.SchedulerLocale;
	return $.ig.locale.de;
}));// REMOVE_FROM_COMBINED_FILES
