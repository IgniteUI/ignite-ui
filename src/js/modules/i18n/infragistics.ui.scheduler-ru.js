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
		define( ["jquery"], factory );
	} else {
		return factory(jQuery);
	}
}
(function ($) {
	$.ig = $.ig || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.ru = $.ig.locale.ru || {};

	$.ig.SchedulerLocale = $.ig.SchedulerLocale || {};
	$.ig.locale.ru.SchedulerLocale = {
		tag: "ru-RU", // DO NOT TRANSLATE
		agenda: "Деловой календарь",
		month: "Месяц",
		week: "Week",
		day: "Day",
		next: "Следующий",
		previous: "Предыдущий",
		dateRange: "Диапазон дат",
		todayButton: "Сегодня",
		nonDivError: "Экземпляр igScheduler можно создать только в элементе HTML DIV.",
		createNewAppointmentDialogTitle: "Создать новое назначение",
		editAppointmentDialogTitle: "Изменить назначение",
		appointmentDialogSubjectLabel: "Тема",
		appointmentDialogLocationLabel: "Местоположение",
		appointmentDialogFromLabel: "С",
		appointmentDialogToLabel: "По",
		appointmentDialogDescriptionLabel: "Описание",
		appointmentDialogCreateButtonLabel: "Создать",
		appointmentDialogSaveButtonLabel: "Сохранить",
		appointmentDialogCancelButtonLabel: "Отмена",
		appointmentDialogCreateAppointmentButtonLabel: "Создать назначение",
		dayPopoverTitle: "Создать новое назначение",
		appointmentPopoverTitle: "Изменить назначение",
		appointmentPopoverOpenButtonLabel: "Открыть назначение",
		appointmentPopoverDeleteButtonLabel: "Удалить",
		deleteAppointmentDialogTitle: "Удалить назначение",
		deleteAppointmentDialogConfirmation: "Удалить это назначение?",
		deleteAppointmentDialogDeleteButtonLabel: "Удалить",
		deleteAppointmentDialogCancelButtonLabel: "Отмена",
        deleteOccurrenceDialogTitle: "Delete Recurring Item",
        deleteOccurrenceDialogText: "Do you want to delete this occurrence or the entire series?",
        deleteOccurrenceDialogDeleteButtonLabel: "Delete occurrence",
        deleteOccurrenceDialogDeleteSeriesLabel: "Delete series",
        deleteOccurrenceDialogCancelLabel: "Cancel",
		appointmentDialogResourceLabel: "Ресурс",
		invalidIntervalErrorMessage: "Введенная дата окончания наступает до даты начала.",
		dialogCloseButtonText: "закрыть",
		countNumericEditorLabel: "Количество",
		recurringEventLabel: "Повторяющееся событие",
		frequencyComboLabel: "Частота",
		dateRecurrenceFrequencyDaily: "Ежедневно",
		dateRecurrenceFrequencyWeekly: "Еженедельно",
		dateRecurrenceFrequencyMonthly: "Ежемесячно",
		dateRecurrenceFrequencyYearly: "Ежегодно",
		editOccurenceDialogTitle: "Edit Recurring item",
		editSeriesDialogTitle: "Edit series",
	};
	$.ig.SchedulerLocale.locale = $.ig.SchedulerLocale.locale || $.ig.locale.ru.SchedulerLocale;
	return $.ig.locale.ru;
}));// REMOVE_FROM_COMBINED_FILES
