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
	$.ig.locale.bg = $.ig.locale.bg || {};

	$.ig.SchedulerLocale = $.ig.SchedulerLocale || {};
	$.ig.locale.bg.SchedulerLocale = {
		tag: "bg-BG", // DO NOT TRANSLATE
		agenda: "График",
		month: "Месец",
		week: "Седмица",
		day: "Ден",
		next: "Следващ",
		previous: "Предишен",
		dateRange: "Диапазон от дати",
		todayButton: "Днес",
		nonDivError: "Инстанция на igScheduler може да бъде създадена само върху HTML DIV елементи.",
		createNewAppointmentDialogTitle: "Създаване на новa среща",
		editAppointmentDialogTitle: "Редактиране на среща",
		appointmentDialogSubjectLabel: "Тема",
		appointmentDialogLocationLabel: "Локация",
		appointmentDialogFromLabel: "От",
		appointmentDialogToLabel: "До",
		appointmentDialogDescriptionLabel: "Описание",
		appointmentDialogCreateButtonLabel: "Създаване",
		appointmentDialogSaveButtonLabel: "Запазване",
		appointmentDialogCancelButtonLabel: "Отказ",
		appointmentDialogCreateAppointmentButtonLabel: "Създаване на нова среща",
		dayPopoverTitle: "Създаване на нова среща",
		appointmentPopoverTitle: "Редактиране на среща",
		appointmentPopoverOpenButtonLabel: "Отваряне на среща",
		appointmentPopoverDeleteButtonLabel: "Изтриване",
		deleteAppointmentDialogTitle: "Изтриване на среща",
		deleteAppointmentDialogConfirmation: "Искате ли да изтриете тази среща?",
		deleteAppointmentDialogDeleteButtonLabel: "Изтриване",
		deleteAppointmentDialogCancelButtonLabel: "Отказ",
        deleteOccurrenceDialogTitle: "Изтриване на повтарящо се събитие",
        deleteOccurrenceDialogText: "Изтриване на събитието или на цялата серия?",
        deleteOccurrenceDialogDeleteButtonLabel: "Изртий събитие",
        deleteOccurrenceDialogDeleteSeriesLabel: "Изтрий серия",
        deleteOccurrenceDialogCancelLabel: "Отказ",
		appointmentDialogResourceLabel: "Ресурс",
		invalidIntervalErrorMessage: "Крайната дата предхожда началната дата.",
		dialogCloseButtonText: "Затваряне",
		countNumericEditorLabel: "Брой",
		recurringEventLabel: "Повтарящо се събитие",
		frequencyComboLabel: "Честота",
		dateRecurrenceFrequencyDaily: "Ежедневно",
		dateRecurrenceFrequencyWeekly: "Седмично",
		dateRecurrenceFrequencyMonthly: "Месечно",
		dateRecurrenceFrequencyYearly: "Годишно",
		editAppointmentDialogConfirmation: "Редактиране на това събитие или цялата серия?",
		editAppointmentDialogOccurrenceButtonLabel: "Редактирай събитие",
		editAppointmentDialogSeriesButtonLabel: "Редактирай серия",
		editOccurrenceDialogTitle: "Редактиране на повтарящо се събитие",
		editSeriesDialogTitle: "Редактиране на серия",
		editSeriesButtonText: "Редактиране на серия"
	};
	$.ig.SchedulerLocale.locale = $.ig.SchedulerLocale.locale || $.ig.locale.bg.SchedulerLocale;
	return $.ig.locale.bg;
}));// REMOVE_FROM_COMBINED_FILES
