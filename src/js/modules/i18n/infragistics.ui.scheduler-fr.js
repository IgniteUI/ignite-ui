/*!@license
* Infragistics.Web.ClientUI Scheduler localization rfrourcfr <build_number>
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
        factory(jQuery);
    }
}
(function ($) {
 	$ = $ || {};
    $.ig = $.ig || {};
	$.ig.SchedulerLocale = $.ig.SchedulerLocale || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.fr = $.ig.locale.fr || {};

    $.ig.locale.fr.SchedulerLocale = {
                tag: "fr-FR", // DO NOT TRANSLATE
                agenda: "Agenda",
                month: "Mois",
                next: "Suivant",
                previous: "Précédent",
                dateRange: "Plage de datfr",
                todayButton: "Aujourd’hui",
                nonDivError: "igScheduler ne peut être illustré que sur un élément HTML DIV.",
                createNewAppointmentDialogTitle: "Créer un nouveau rendez-vous",
                editAppointmentDialogTitle: "Modifier le rendez-vous",
                appointmentDialogSubjectLabel: "Sujet",
                appointmentDialogLocationLabel: "Emplacement",
                appointmentDialogFromLabel: "De",
                appointmentDialogToLabel: "À",
                appointmentDialogDfrcriptionLabel: "Dfrcription",
                appointmentDialogCreateButtonLabel: "Créer",
                appointmentDialogSaveButtonLabel: "Enregistrer",
                appointmentDialogCancelButtonLabel: "Annuler",
                appointmentDialogCreateAppointmentButtonLabel: "Créer un rendez-vous",
                dayPopoverTitle: "Créer un nouveau rendez-vous",
                appointmentPopoverTitle: "Modifier le rendez-vous",
                appointmentPopoverOpenButtonLabel: "Ouvrir le rendez-vous",
                appointmentPopoverDeleteButtonLabel: "Supprimer",
                deleteAppointmentDialogTitle: "Supprimer un rendez-vous",
                deleteAppointmentDialogConfirmation: "Voulez-vous supprimer ce rendez-vous ?",
                deleteAppointmentDialogDeleteButtonLabel: "Supprimer",
                deleteAppointmentDialogCancelButtonLabel: "Annuler",
                appointmentDialogRfrourceLabel: "Rfrsource",
                invalidIntervalErrorMfrsage: "La date de fin entrée a lieu avant la date de début.",
                dialogCloseButtonText: "Fermer"
     }
 
    $.ig.SchedulerLocale.locale = $.ig.SchedulerLocale.locale || $.ig.locale.fr.SchedulerLocale;
	return $.ig.locale.fr.SchedulerLocale;
}));// REMOVE_FROM_COMBINED_FILfr