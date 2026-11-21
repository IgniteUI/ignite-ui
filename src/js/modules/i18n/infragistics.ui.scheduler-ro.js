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
	$.ig.locale.ro = $.ig.locale.ro || {};

	$.ig.SchedulerLocale = $.ig.SchedulerLocale || {};
	$.ig.locale.ro.SchedulerLocale = {
		tag: "en-US", // DO NOT TRANSLATE
		agenda: "Agendă",
		month: "Lună",
		week: "Săptămână",
		day: "Zi",
		next: "Următorul",
		previous: "Anterior",
		dateRange: "Interval de date",
		todayButton: "Azi",
		nonDivError: "igScheduler poate fi instanțiat numai pe elementul HTML DIV.",
		createNewAppointmentDialogTitle: "Creați o nouă întâlnire",
		editAppointmentDialogTitle: "Editați întâlnirea",
		appointmentDialogSubjectLabel: "Subiect",
		appointmentDialogLocationLabel: "Locație",
		appointmentDialogFromLabel: "De la",
		appointmentDialogToLabel: "La",
		appointmentDialogDescriptionLabel: "Descriere",
		appointmentDialogCreateButtonLabel: "Creează",
		appointmentDialogSaveButtonLabel: "Salvați",
		appointmentDialogCancelButtonLabel: "Anulare",
		appointmentDialogCreateAppointmentButtonLabel: "Creați o întâlnire",
		dayPopoverTitle: "Creați o nouă întâlnire",
		appointmentPopoverTitle: "Editați întâlnirea",
		appointmentPopoverOpenButtonLabel: "Programare deschisă",
		appointmentPopoverDeleteButtonLabel: "Șterge",
		deleteAppointmentDialogTitle: "Ștergeți programarea",
		deleteAppointmentDialogConfirmation: "Doriți să ștergeți această întâlnire?",
		deleteAppointmentDialogDeleteButtonLabel: "Șterge",
        deleteAppointmentDialogCancelButtonLabel: "Anulare",
        deleteOccurrenceDialogTitle: "Ștergeți elementul recurent",
        deleteOccurrenceDialogText: "Doriți să ștergeți acest eveniment sau întreaga serie?",
        deleteOccurrenceDialogDeleteButtonLabel: "Ștergeți apariția",
        deleteOccurrenceDialogDeleteSeriesLabel: "Ștergeți seria",
        deleteOccurrenceDialogCancelLabel: "Anulare",
		appointmentDialogResourceLabel: "Resursă",
		invalidIntervalErrorMessage: "Data de încheiere introdusă are loc înainte de data de începere.",
		dialogCloseButtonText: "Închide",
		countNumericEditorLabel: "Numără",
		recurringEventLabel: "Eveniment recurent",
		frequencyComboLabel: "Frecvență",
		dateRecurrenceFrequencyDaily: "Zilnic",
		dateRecurrenceFrequencyWeekly: "Săptămânal",
		dateRecurrenceFrequencyMonthly: "Lunar",
		dateRecurrenceFrequencyYearly: "Anual",
		editAppointmentDialogConfirmation: "Doriți să editați acest eveniment sau întreaga serie?",
		editAppointmentDialogOccurrenceButtonLabel: "Editați apariția",
		editAppointmentDialogSeriesButtonLabel: "Editați seria",
		editOccurrenceDialogTitle: "Editați apariția",
		editSeriesDialogTitle: "Editați seria",
		editSeriesButtonText: "Editați elementul recurent"
	};
	$.ig.SchedulerLocale.locale = $.ig.SchedulerLocale.locale || $.ig.locale.ro.SchedulerLocale;
	return $.ig.locale.ro;
}));// REMOVE_FROM_COMBINED_FILES
