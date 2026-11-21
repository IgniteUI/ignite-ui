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
	$.ig.locale.da = $.ig.locale.da || {};

	$.ig.SchedulerLocale = $.ig.SchedulerLocale || {};
	$.ig.locale.da.SchedulerLocale = {
		tag: "en-US", // DO NOT TRANSLATE
		agenda: "Dagsorden",
		month: "Måned",
		week: "Uge",
		day: "Dag",
		next: "Næste",
		previous: "Forrige",
		dateRange: "Datointerval",
		todayButton: "I dag",
		nonDivError: "igScheduler kan kun instantieres på HTML DIV-element.",
		createNewAppointmentDialogTitle: "Opret ny aftale",
		editAppointmentDialogTitle: "Rediger aftale",
		appointmentDialogSubjectLabel: "Emne",
		appointmentDialogLocationLabel: "Beliggenhed",
		appointmentDialogFromLabel: "Fra",
		appointmentDialogToLabel: "Til",
		appointmentDialogDescriptionLabel: "Beskrivelse",
		appointmentDialogCreateButtonLabel: "Opret",
		appointmentDialogSaveButtonLabel: "Gem",
		appointmentDialogCancelButtonLabel: "Annuller",
		appointmentDialogCreateAppointmentButtonLabel: "Opret aftale",
		dayPopoverTitle: "Opret ny aftale",
		appointmentPopoverTitle: "Rediger aftale",
		appointmentPopoverOpenButtonLabel: "Åben aftale",
		appointmentPopoverDeleteButtonLabel: "Slet",
		deleteAppointmentDialogTitle: "Slet aftale",
		deleteAppointmentDialogConfirmation: "Vil du slette denne aftale?",
		deleteAppointmentDialogDeleteButtonLabel: "Slet",
        deleteAppointmentDialogCancelButtonLabel: "Annuller",
        deleteOccurrenceDialogTitle: "Slet tilbagevendende element",
        deleteOccurrenceDialogText: "Vil du slette denne forekomst eller hele serien?",
        deleteOccurrenceDialogDeleteButtonLabel: "Slet forekomst",
        deleteOccurrenceDialogDeleteSeriesLabel: "Slet serie",
        deleteOccurrenceDialogCancelLabel: "Annuller",
		appointmentDialogResourceLabel: "Ressource",
		invalidIntervalErrorMessage: "Den slutdato, du indtastede, finder sted inden startdatoen.",
		dialogCloseButtonText: "Luk",
		countNumericEditorLabel: "Tæl",
		recurringEventLabel: "Tilbagevendende begivenhed",
		frequencyComboLabel: "Frekvens",
		dateRecurrenceFrequencyDaily: "Daglig",
		dateRecurrenceFrequencyWeekly: "Ugentlig",
		dateRecurrenceFrequencyMonthly: "Månedlig",
		dateRecurrenceFrequencyYearly: "Årligt",
		editAppointmentDialogConfirmation: "Vil du redigere denne forekomst eller hele serien?",
		editAppointmentDialogOccurrenceButtonLabel: "Rediger forekomst",
		editAppointmentDialogSeriesButtonLabel: "Rediger serie",
		editOccurrenceDialogTitle: "Rediger forekomst",
		editSeriesDialogTitle: "Rediger serie",
		editSeriesButtonText: "Rediger tilbagevendende element"
	};
	$.ig.SchedulerLocale.locale = $.ig.SchedulerLocale.locale || $.ig.locale.da.SchedulerLocale;
	return $.ig.locale.da;
}));// REMOVE_FROM_COMBINED_FILES
