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
	$.ig.locale.pl = $.ig.locale.pl || {};

	$.ig.SchedulerLocale = $.ig.SchedulerLocale || {};
	$.ig.locale.pl.SchedulerLocale = {
		tag: "en-US", // DO NOT TRANSLATE
		agenda: "Plan",
		month: "Miesiąc",
		week: "Tydzień",
		day: "Dzień",
		next: "Dalej",
		previous: "Wstecz",
		dateRange: "Zakres dat",
		todayButton: "Dzisiaj",
		nonDivError: "Wystąpienie igScheduler można utworzyć wyłącznie w elemencie DIV języka HTML.",
		createNewAppointmentDialogTitle: "Utwórz nowy termin",
		editAppointmentDialogTitle: "Edytuj termin",
		appointmentDialogSubjectLabel: "Temat",
		appointmentDialogLocationLabel: "Lokalizacja",
		appointmentDialogFromLabel: "Od",
		appointmentDialogToLabel: "Do",
		appointmentDialogDescriptionLabel: "Opis",
		appointmentDialogCreateButtonLabel: "Utwórz",
		appointmentDialogSaveButtonLabel: "Zapisz",
		appointmentDialogCancelButtonLabel: "Anuluj",
		appointmentDialogCreateAppointmentButtonLabel: "Utwórz termin",
		dayPopoverTitle: "Utwórz nowy termin",
		appointmentPopoverTitle: "Edytuj termin",
		appointmentPopoverOpenButtonLabel: "Otwórz termin",
		appointmentPopoverDeleteButtonLabel: "Usuń",
		deleteAppointmentDialogTitle: "Usuń termin",
		deleteAppointmentDialogConfirmation: "Usunąć ten termin?",
		deleteAppointmentDialogDeleteButtonLabel: "Usuń",
        deleteAppointmentDialogCancelButtonLabel: "Anuluj",
        deleteOccurrenceDialogTitle: "Usuń element cykliczny",
        deleteOccurrenceDialogText: "Usunąć to wystąpienie czy całą serię?",
        deleteOccurrenceDialogDeleteButtonLabel: "Usuń wystąpienie",
        deleteOccurrenceDialogDeleteSeriesLabel: "Usuń serię",
        deleteOccurrenceDialogCancelLabel: "Anuluj",
		appointmentDialogResourceLabel: "Zasób",
		invalidIntervalErrorMessage: "Wprowadzona data zakończenia jest wcześniejsza niż data rozpoczęcia.",
		dialogCloseButtonText: "Zamknij",
		countNumericEditorLabel: "Liczba",
		recurringEventLabel: "Wydarzenie cykliczne",
		frequencyComboLabel: "Częstotliwość",
		dateRecurrenceFrequencyDaily: "Codziennie",
		dateRecurrenceFrequencyWeekly: "Cotygodniowo",
		dateRecurrenceFrequencyMonthly: "Comiesięcznie",
		dateRecurrenceFrequencyYearly: "Co rok",
		editAppointmentDialogConfirmation: "Edytować to wystąpienie czy całą serię?",
		editAppointmentDialogOccurrenceButtonLabel: "Edytuj wystąpienie",
		editAppointmentDialogSeriesButtonLabel: "Edytuj serię",
		editOccurrenceDialogTitle: "Edytuj wystąpienie",
		editSeriesDialogTitle: "Edytuj serię",
		editSeriesButtonText: "Edytuj element cykliczny"
	};
	$.ig.SchedulerLocale.locale = $.ig.SchedulerLocale.locale || $.ig.locale.pl.SchedulerLocale;
	return $.ig.locale.pl;
}));// REMOVE_FROM_COMBINED_FILES
