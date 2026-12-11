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
	$.ig.locale.sv = $.ig.locale.sv || {};

	$.ig.SchedulerLocale = $.ig.SchedulerLocale || {};
	$.ig.locale.sv.SchedulerLocale = {
		tag: "en-US", // DO NOT TRANSLATE
		agenda: "Dagordning",
		month: "Månad",
		week: "Vecka",
		day: "Dag",
		next: "Nästa",
		previous: "Tidigare",
		dateRange: "Datumintervall",
		todayButton: "I dag",
		nonDivError: "igScheduler kan bara instantieras på HTML DIV-element.",
		createNewAppointmentDialogTitle: "Skapa nytt möte",
		editAppointmentDialogTitle: "Redigera möte",
		appointmentDialogSubjectLabel: "Ämne",
		appointmentDialogLocationLabel: "Plats",
		appointmentDialogFromLabel: "Från",
		appointmentDialogToLabel: "Till",
		appointmentDialogDescriptionLabel: "Beskrivning",
		appointmentDialogCreateButtonLabel: "Skapa",
		appointmentDialogSaveButtonLabel: "Spara",
		appointmentDialogCancelButtonLabel: "Avbryt",
		appointmentDialogCreateAppointmentButtonLabel: "Skapa möte",
		dayPopoverTitle: "Skapa nytt möte",
		appointmentPopoverTitle: "Redigera mötet",
		appointmentPopoverOpenButtonLabel: "Öppet möte",
		appointmentPopoverDeleteButtonLabel: "Radera",
		deleteAppointmentDialogTitle: "Ta bort möte",
		deleteAppointmentDialogConfirmation: "Vill du radera det här mötet?",
		deleteAppointmentDialogDeleteButtonLabel: "Radera",
        deleteAppointmentDialogCancelButtonLabel: "Avbryt",
        deleteOccurrenceDialogTitle: "Ta bort återkommande objekt",
        deleteOccurrenceDialogText: "Vill du ta bort denna förekomst eller hela serien?",
        deleteOccurrenceDialogDeleteButtonLabel: "Ta bort förekomst",
        deleteOccurrenceDialogDeleteSeriesLabel: "Ta bort serie",
        deleteOccurrenceDialogCancelLabel: "Avbryt",
		appointmentDialogResourceLabel: "Resurs",
		invalidIntervalErrorMessage: "Slutdatumet du angav inträffar före startdatumet.",
		dialogCloseButtonText: "Stänga",
		countNumericEditorLabel: "Räkna",
		recurringEventLabel: "Återkommande händelse",
		frequencyComboLabel: "Frekvens",
		dateRecurrenceFrequencyDaily: "Dagligen",
		dateRecurrenceFrequencyWeekly: "Varje vecka",
		dateRecurrenceFrequencyMonthly: "En gång i månaden",
		dateRecurrenceFrequencyYearly: "Årlig",
		editAppointmentDialogConfirmation: "Vill du redigera denna förekomst eller hela serien?",
		editAppointmentDialogOccurrenceButtonLabel: "Redigera förekomst",
		editAppointmentDialogSeriesButtonLabel: "Redigera serie",
		editOccurrenceDialogTitle: "Redigera förekomst",
		editSeriesDialogTitle: "Redigera serie",
		editSeriesButtonText: "Redigera återkommande objekt"
	};
	$.ig.SchedulerLocale.locale = $.ig.SchedulerLocale.locale || $.ig.locale.sv.SchedulerLocale;
	return $.ig.locale.sv;
}));// REMOVE_FROM_COMBINED_FILES
