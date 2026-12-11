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
	$.ig.locale.hu = $.ig.locale.hu || {};

	$.ig.SchedulerLocale = $.ig.SchedulerLocale || {};
	$.ig.locale.hu.SchedulerLocale = {
		tag: "en-US", // DO NOT TRANSLATE
		agenda: "Naptár",
		month: "Hónap",
		week: "Hét",
		day: "Nap",
		next: "Következő",
		previous: "Előző",
		dateRange: "Időintervallum",
		todayButton: "Ma",
		nonDivError: "Az igScheduler csak HTML DIV elemen példányosítható.",
		createNewAppointmentDialogTitle: "Új esemény létrehozása",
		editAppointmentDialogTitle: "Esemény szerkesztése",
		appointmentDialogSubjectLabel: "Tárgy",
		appointmentDialogLocationLabel: "Helyszín",
		appointmentDialogFromLabel: "Kezdete",
		appointmentDialogToLabel: "Vége",
		appointmentDialogDescriptionLabel: "Leírás",
		appointmentDialogCreateButtonLabel: "Létrehozás",
		appointmentDialogSaveButtonLabel: "Mentés",
		appointmentDialogCancelButtonLabel: "Mégse",
		appointmentDialogCreateAppointmentButtonLabel: "Esemény létrehozása",
		dayPopoverTitle: "Új esemény létrehozása",
		appointmentPopoverTitle: "Esemény szerkesztése",
		appointmentPopoverOpenButtonLabel: "Esemény megnyitása",
		appointmentPopoverDeleteButtonLabel: "Törlés",
		deleteAppointmentDialogTitle: "Esemény törlése",
		deleteAppointmentDialogConfirmation: "Törli az eseményt?",
		deleteAppointmentDialogDeleteButtonLabel: "Törlés",
        deleteAppointmentDialogCancelButtonLabel: "Mégse",
        deleteOccurrenceDialogTitle: "Ismétlődő elem törlése",
        deleteOccurrenceDialogText: "Az adott elemet vagy az egész sorozatot szeretné törölni?",
        deleteOccurrenceDialogDeleteButtonLabel: "Előfordulás törlése",
        deleteOccurrenceDialogDeleteSeriesLabel: "Sorozat törlése",
        deleteOccurrenceDialogCancelLabel: "Mégse",
		appointmentDialogResourceLabel: "Erőforrás",
		invalidIntervalErrorMessage: "A megadott befejező dátum a kezdő dátum előtt van.",
		dialogCloseButtonText: "Bezárás",
		countNumericEditorLabel: "Darabszám",
		recurringEventLabel: "Ismétlődő esemény",
		frequencyComboLabel: "Gyakoriság",
		dateRecurrenceFrequencyDaily: "Naponta",
		dateRecurrenceFrequencyWeekly: "Hetente",
		dateRecurrenceFrequencyMonthly: "Havonta",
		dateRecurrenceFrequencyYearly: "Évente",
		editAppointmentDialogConfirmation: "Az adott elemet vagy az egész sorozatot szeretné törölni?",
		editAppointmentDialogOccurrenceButtonLabel: "Elem szerkesztése",
		editAppointmentDialogSeriesButtonLabel: "Sorozat szerkesztése",
		editOccurrenceDialogTitle: "Elem szerkesztése",
		editSeriesDialogTitle: "Sorozat szerkesztése",
		editSeriesButtonText: "Ismétlődő elem szerkesztése"
	};
	$.ig.SchedulerLocale.locale = $.ig.SchedulerLocale.locale || $.ig.locale.hu.SchedulerLocale;
	return $.ig.locale.hu;
}));// REMOVE_FROM_COMBINED_FILES
