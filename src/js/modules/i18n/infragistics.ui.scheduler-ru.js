/*!@license
* Infragistics.Web.ClientUI Scheduler localization resources <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
*/

/*global define */
(function (factory) {
    if (typeof define === "function" && define.amd) {
        define( [], factory );
    } else {
        factory();
    }
}
(function () {
 	$ = $ || {};
    $.ig = $.ig || {};
	$.ig.Scheduler = $.ig.Scheduler || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.ru = $.ig.locale.ru || {};

    $.ig.locale.ru.Scheduler = {
        		tag: "ru-RU", // DO NOT TRANSLATE
        		agenda: "Деловой календарь",
        		month: "Месяц",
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
                appointmentDialogResourceLabel: "Ресурс",
                invalidIntervalErrorMessage: "Введенная дата окончания наступает до даты начала.",
                dialogCloseButtonText: "закрыть"
     }
 
    $.ig.Scheduler.locale = $.ig.Scheduler.locale || $.ig.locale.ru.Scheduler;
	return $.ig.locale.ru.Scheduler;
}));// REMOVE_FROM_COMBINED_FILES