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
	$.ig.locale.pt = $.ig.locale.pt || {};

	$.ig.SchedulerLocale = $.ig.SchedulerLocale || {};
	$.ig.locale.pt.SchedulerLocale = {
		tag: "en-US", // DO NOT TRANSLATE
		agenda: "Agenda",
		month: "Mês",
		week: "Semana",
		day: "Dia",
		next: "Seguinte",
		previous: "Anterior",
		dateRange: "Intervalo de datas",
		todayButton: "Hoje",
		nonDivError: "O igScheduler pode ser instanciado apenas no elemento HTML DIV.",
		createNewAppointmentDialogTitle: "Criar novo compromisso",
		editAppointmentDialogTitle: "Editar compromisso",
		appointmentDialogSubjectLabel: "Assunto",
		appointmentDialogLocationLabel: "Localização",
		appointmentDialogFromLabel: "De",
		appointmentDialogToLabel: "Para",
		appointmentDialogDescriptionLabel: "Descrição",
		appointmentDialogCreateButtonLabel: "Criar",
		appointmentDialogSaveButtonLabel: "Guardar",
		appointmentDialogCancelButtonLabel: "Cancelar",
		appointmentDialogCreateAppointmentButtonLabel: "Criar compromisso",
		dayPopoverTitle: "Criar novo compromisso",
		appointmentPopoverTitle: "Editar compromisso",
		appointmentPopoverOpenButtonLabel: "Abrir compromisso",
		appointmentPopoverDeleteButtonLabel: "Eliminar",
		deleteAppointmentDialogTitle: "Eliminar compromisso",
		deleteAppointmentDialogConfirmation: "Pretende eliminar este compromisso?",
		deleteAppointmentDialogDeleteButtonLabel: "Eliminar",
        deleteAppointmentDialogCancelButtonLabel: "Cancelar",
        deleteOccurrenceDialogTitle: "Eliminar item recorrente",
        deleteOccurrenceDialogText: "Pretende eliminar esta ocorrência ou toda a série?",
        deleteOccurrenceDialogDeleteButtonLabel: "Eliminar ocorrência",
        deleteOccurrenceDialogDeleteSeriesLabel: "Eliminar série",
        deleteOccurrenceDialogCancelLabel: "Cancelar",
		appointmentDialogResourceLabel: "Recurso",
		invalidIntervalErrorMessage: "A data final introduzida ocorre antes da data de início.",
		dialogCloseButtonText: "Fechar",
		countNumericEditorLabel: "Contagem",
		recurringEventLabel: "Evento recorrente",
		frequencyComboLabel: "Frequência",
		dateRecurrenceFrequencyDaily: "Diariamente",
		dateRecurrenceFrequencyWeekly: "Semanalmente",
		dateRecurrenceFrequencyMonthly: "Mensalmente",
		dateRecurrenceFrequencyYearly: "Anualmente",
		editAppointmentDialogConfirmation: "Deseja editar esta ocorrência ou toda a série?",
		editAppointmentDialogOccurrenceButtonLabel: "Editar ocorrência",
		editAppointmentDialogSeriesButtonLabel: "Editar série",
		editOccurrenceDialogTitle: "Editar ocorrência",
		editSeriesDialogTitle: "Editar série",
		editSeriesButtonText: "Editar item recorrente"
	};
	$.ig.SchedulerLocale.locale = $.ig.SchedulerLocale.locale || $.ig.locale.pt.SchedulerLocale;
	return $.ig.locale.pt;
}));// REMOVE_FROM_COMBINED_FILES
