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
	$.ig.locale.cs = $.ig.locale.cs || {};

	$.ig.SchedulerLocale = $.ig.SchedulerLocale || {};
	$.ig.locale.cs.SchedulerLocale = {
		tag: "en-US", // DO NOT TRANSLATE
		agenda: "Denní program",
		month: "Měsíc",
		week: "Týden",
		day: "Den",
		next: "Další",
		previous: "Předchozí",
		dateRange: "Časové období",
		todayButton: "Dnes",
		nonDivError: "Instanci igScheduler lze vytvořit pouze na prvku HTML DIV.",
		createNewAppointmentDialogTitle: "Vytvořit novou událost",
		editAppointmentDialogTitle: "Upravit schůzku",
		appointmentDialogSubjectLabel: "Předmět",
		appointmentDialogLocationLabel: "Umístění",
		appointmentDialogFromLabel: "Z",
		appointmentDialogToLabel: "Na",
		appointmentDialogDescriptionLabel: "Popis",
		appointmentDialogCreateButtonLabel: "Vytvořit",
		appointmentDialogSaveButtonLabel: "Uložit",
		appointmentDialogCancelButtonLabel: "Zrušení",
		appointmentDialogCreateAppointmentButtonLabel: "Vytvořit schůzku",
		dayPopoverTitle: "Vytvořit novou schůzku",
		appointmentPopoverTitle: "Upravit schůzku",
		appointmentPopoverOpenButtonLabel: "Otevřená schůzka",
		appointmentPopoverDeleteButtonLabel: "Vymazat",
		deleteAppointmentDialogTitle: "Smazat schůzku",
		deleteAppointmentDialogConfirmation: "Chcete smazat tuto schůzku?",
		deleteAppointmentDialogDeleteButtonLabel: "Vymazat",
        deleteAppointmentDialogCancelButtonLabel: "Zrušení",
        deleteOccurrenceDialogTitle: "Odstranit opakující se položku",
        deleteOccurrenceDialogText: "Chcete smazat tento výskyt nebo celou sérii?",
        deleteOccurrenceDialogDeleteButtonLabel: "Smazat výskyt",
        deleteOccurrenceDialogDeleteSeriesLabel: "Odstranit sérii",
        deleteOccurrenceDialogCancelLabel: "Zrušení",
		appointmentDialogResourceLabel: "Zdroj",
		invalidIntervalErrorMessage: "Zadané datum ukončení nastává před datem zahájení.",
		dialogCloseButtonText: "Zavřít",
		countNumericEditorLabel: "Počet",
		recurringEventLabel: "Opakující se událost",
		frequencyComboLabel: "Frekvence",
		dateRecurrenceFrequencyDaily: "Denně",
		dateRecurrenceFrequencyWeekly: "Týdně",
		dateRecurrenceFrequencyMonthly: "Měsíční",
		dateRecurrenceFrequencyYearly: "Roční",
		editAppointmentDialogConfirmation: "Chcete upravit tento výskyt nebo celou sérii?",
		editAppointmentDialogOccurrenceButtonLabel: "Upravit výskyt",
		editAppointmentDialogSeriesButtonLabel: "Upravit sérii",
		editOccurrenceDialogTitle: "Upravit výskyt",
		editSeriesDialogTitle: "Upravit sérii",
		editSeriesButtonText: "Upravit opakující se položku"
	};
	$.ig.SchedulerLocale.locale = $.ig.SchedulerLocale.locale || $.ig.locale.cs.SchedulerLocale;
	return $.ig.locale.cs;
}));// REMOVE_FROM_COMBINED_FILES
