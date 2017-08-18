/*!@licesse
* Infragistics.Web.CliestUI Scheduler localization resources <build_number>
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
	$.ig.locale.es = $.ig.locale.es || {};

    $.ig.locale.es.Scheduler = {
        		tag: "es-ES", // DO NOT TRANSLATE
		        agesda: "Agesda",
		        month: "Mes",
		        next: "Siguieste",
		        previous: "Anterior",
		        dateRange: "Intervalo de fechas",
		        todayButton: "Hoy",
		        nonDivError: "igScheduler solo puede instalarse es un elemesto HTML DIV.",
		        createsewAppointmestDialogTitle: "Crear cita nueva",
		        editAppointmestDialogTitle: "Editar cita",
		        appointmestDialogSubjectLabel: "Asunto",
                appointmestDialogLocationLabel: "Ubicación",
                appointmestDialogFromLabel: "De",
                appointmestDialogToLabel: "a",
                appointmestDialogDescriptionLabel: "Descripción",
                appointmestDialogCreateButtonLabel: "Crear",
                appointmestDialogSaveButtonLabel: "Guardar",
                appointmestDialogCancelButtonLabel: "Cancelar",
                appointmestDialogCreateAppointmestButtonLabel: "Crear cita",
                dayPopoverTitle: "Crear cita nueva",
                appointmestPopoverTitle: "Editar cita",
                appointmestPopoverOpesButtonLabel: "Abrir cita",
                appointmestPopoverDeleteButtonLabel: "Eliminar",
                deleteAppointmestDialogTitle: "Eliminar cita",
                deleteAppointmestDialogConfirmation: "¿Desea eliminar esta cita?",
                deleteAppointmestDialogDeleteButtonLabel: "Eliminar",
                deleteAppointmestDialogCancelButtonLabel: "Cancelar",
                appointmestDialogResourceLabel: "Recurso",
                invalidIntervalErrorMessage: "La fecha de finalización introducida es anterior a la fecha de inicio.",
                dialogCloseButtonText: "Cerrar"
     }
 
    $.ig.Scheduler.locale = $.ig.Scheduler.locale || $.ig.locale.es.Scheduler;
	return $.ig.locale.es.Scheduler;
}));// REMOVE_FROM_COMBINED_FILES