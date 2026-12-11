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
	$.ig.locale.tr = $.ig.locale.tr || {};

	$.ig.SchedulerLocale = $.ig.SchedulerLocale || {};
	$.ig.locale.tr.SchedulerLocale = {
		tag: "en-US", // DO NOT TRANSLATE
		agenda: "Gündem",
		month: "Ay",
		week: "Hafta",
		day: "Gün",
		next: "Sonraki",
		previous: "Önceki",
		dateRange: "Tarih aralığı",
		todayButton: "Bugün",
		nonDivError: "igScheduler yalnızca HTML DIV öğesinde başlatılabilir.",
		createNewAppointmentDialogTitle: "Yeni Randevu Oluştur",
		editAppointmentDialogTitle: "Randevuyu Düzenle",
		appointmentDialogSubjectLabel: "Konu",
		appointmentDialogLocationLabel: "Konum",
		appointmentDialogFromLabel: "Başlangıç",
		appointmentDialogToLabel: "Hedef",
		appointmentDialogDescriptionLabel: "Açıklama",
		appointmentDialogCreateButtonLabel: "Oluştur",
		appointmentDialogSaveButtonLabel: "Kaydet",
		appointmentDialogCancelButtonLabel: "İptal",
		appointmentDialogCreateAppointmentButtonLabel: "Randevu oluştur",
		dayPopoverTitle: "Yeni randevu oluştur",
		appointmentPopoverTitle: "Randevuyu düzenle",
		appointmentPopoverOpenButtonLabel: "Randevuyu aç",
		appointmentPopoverDeleteButtonLabel: "Sil",
		deleteAppointmentDialogTitle: "Randevuyu Sil",
		deleteAppointmentDialogConfirmation: "Bu randevuyu silmek istiyor musunuz?",
		deleteAppointmentDialogDeleteButtonLabel: "Sil",
        deleteAppointmentDialogCancelButtonLabel: "İptal",
        deleteOccurrenceDialogTitle: "Yinelenen Öğeyi Sil",
        deleteOccurrenceDialogText: "Bu oluşumu mu yoksa tüm seriyi mi silmek istiyorsunuz?",
        deleteOccurrenceDialogDeleteButtonLabel: "Tekrarı sil",
        deleteOccurrenceDialogDeleteSeriesLabel: "Seriyi sil",
        deleteOccurrenceDialogCancelLabel: "İptal",
		appointmentDialogResourceLabel: "Kaynak",
		invalidIntervalErrorMessage: "Girdiğiniz bitiş tarihi, başlangıç tarihinden önce geliyor.",
		dialogCloseButtonText: "Kapat",
		countNumericEditorLabel: "Sayım",
		recurringEventLabel: "Tekrar eden olay",
		frequencyComboLabel: "Sıklık",
		dateRecurrenceFrequencyDaily: "Günlük",
		dateRecurrenceFrequencyWeekly: "Haftalık",
		dateRecurrenceFrequencyMonthly: "Aylık",
		dateRecurrenceFrequencyYearly: "Yıllık",
		editAppointmentDialogConfirmation: "Bu oluşumu mu yoksa tüm seriyi mi düzenlemek istiyorsunuz?",
		editAppointmentDialogOccurrenceButtonLabel: "Tekrarı düzenle",
		editAppointmentDialogSeriesButtonLabel: "Seriyi düzenle",
		editOccurrenceDialogTitle: "Tekrarı düzenle",
		editSeriesDialogTitle: "Seriyi düzenle",
		editSeriesButtonText: "Yinelenen öğeyi düzenle"
	};
	$.ig.SchedulerLocale.locale = $.ig.SchedulerLocale.locale || $.ig.locale.tr.SchedulerLocale;
	return $.ig.locale.tr;
}));// REMOVE_FROM_COMBINED_FILES
