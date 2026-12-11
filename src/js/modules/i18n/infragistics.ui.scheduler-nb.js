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
	$.ig.locale.nb = $.ig.locale.nb || {};

	$.ig.SchedulerLocale = $.ig.SchedulerLocale || {};
	$.ig.locale.nb.SchedulerLocale = {
		tag: "en-US", // DO NOT TRANSLATE
		agenda: "Dagsorden",
		month: "Måned",
		week: "Uke",
		day: "Dag",
		next: "Neste",
		previous: "Tidligere",
		dateRange: "Datointervall",
		todayButton: "I dag",
		nonDivError: "igScheduler kan bare instantieres på HTML DIV-element.",
		createNewAppointmentDialogTitle: "Opprett ny avtale",
		editAppointmentDialogTitle: "Rediger avtale",
		appointmentDialogSubjectLabel: "Emne",
		appointmentDialogLocationLabel: "Plassering",
		appointmentDialogFromLabel: "Fra",
		appointmentDialogToLabel: "Til",
		appointmentDialogDescriptionLabel: "Beskrivelse",
		appointmentDialogCreateButtonLabel: "Skape",
		appointmentDialogSaveButtonLabel: "Lagre",
		appointmentDialogCancelButtonLabel: "Avbryt",
		appointmentDialogCreateAppointmentButtonLabel: "Lag avtale",
		dayPopoverTitle: "Opprett ny avtale",
		appointmentPopoverTitle: "Rediger avtale",
		appointmentPopoverOpenButtonLabel: "Åpen avtale",
		appointmentPopoverDeleteButtonLabel: "Slett",
		deleteAppointmentDialogTitle: "Slett avtale",
		deleteAppointmentDialogConfirmation: "Vil du slette denne avtalen?",
		deleteAppointmentDialogDeleteButtonLabel: "Slett",
        deleteAppointmentDialogCancelButtonLabel: "Avbryt",
        deleteOccurrenceDialogTitle: "Slett gjentagende element",
        deleteOccurrenceDialogText: "Vil du slette denne forekomsten eller hele serien?",
        deleteOccurrenceDialogDeleteButtonLabel: "Slett forekomst",
        deleteOccurrenceDialogDeleteSeriesLabel: "Slett serien",
        deleteOccurrenceDialogCancelLabel: "Avbryt",
		appointmentDialogResourceLabel: "Ressurs",
		invalidIntervalErrorMessage: "Sluttdatoen du skrev inn, skjer før startdatoen.",
		dialogCloseButtonText: "Lukk",
		countNumericEditorLabel: "Telle",
		recurringEventLabel: "Gjentakende hendelse",
		frequencyComboLabel: "Frekvens",
		dateRecurrenceFrequencyDaily: "Daglig",
		dateRecurrenceFrequencyWeekly: "Ukentlig",
		dateRecurrenceFrequencyMonthly: "Månedlig",
		dateRecurrenceFrequencyYearly: "Årlig",
		editAppointmentDialogConfirmation: "Vil du redigere denne forekomsten eller hele serien?",
		editAppointmentDialogOccurrenceButtonLabel: "Rediger forekomst",
		editAppointmentDialogSeriesButtonLabel: "Rediger serie",
		editOccurrenceDialogTitle: "Rediger forekomst",
		editSeriesDialogTitle: "Rediger serie",
		editSeriesButtonText: "Rediger gjentagende element"
	};
	$.ig.SchedulerLocale.locale = $.ig.SchedulerLocale.locale || $.ig.locale.nb.SchedulerLocale;
	return $.ig.locale.nb;
}));// REMOVE_FROM_COMBINED_FILES
