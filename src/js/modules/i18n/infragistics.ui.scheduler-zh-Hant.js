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
	$.ig.locale[ "zh-Hant" ] = $.ig.locale[ "zh-Hant" ] || {};

	$.ig.SchedulerLocale = $.ig.SchedulerLocale || {};
	$.ig.locale[ "zh-Hant" ].SchedulerLocale = {
		tag: "zh-Hant", // DO NOT TRANSLATE
		agenda: "議程",
		month: "月",
		week: "週",
		day: "天",
		next: "下一步",
		previous: "上一個",
		dateRange: "日期範圍",
		todayButton: "今天",
		nonDivError: "igScheduler 只能在 HTML DIV 元素上實例化。",
		createNewAppointmentDialogTitle: "建立新的預約",
		editAppointmentDialogTitle: "編輯預約",
		appointmentDialogSubjectLabel: "主題",
		appointmentDialogLocationLabel: "位置",
		appointmentDialogFromLabel: "自",
		appointmentDialogToLabel: "至",
		appointmentDialogDescriptionLabel: "說明",
		appointmentDialogCreateButtonLabel: "建立",
		appointmentDialogSaveButtonLabel: "儲存",
		appointmentDialogCancelButtonLabel: "取消",
		appointmentDialogCreateAppointmentButtonLabel: "建立約會",
		dayPopoverTitle: "建立新的預約",
		appointmentPopoverTitle: "編輯預約",
		appointmentPopoverOpenButtonLabel: "開啟預約",
		appointmentPopoverDeleteButtonLabel: "刪除",
		deleteAppointmentDialogTitle: "刪除預約",
		deleteAppointmentDialogConfirmation: "是否要刪除此約會？",
		deleteAppointmentDialogDeleteButtonLabel: "刪除",
        deleteAppointmentDialogCancelButtonLabel: "取消",
        deleteOccurrenceDialogTitle: "刪除重複項目",
        deleteOccurrenceDialogText: "是否要刪除此事件或整個系列？",
        deleteOccurrenceDialogDeleteButtonLabel: "刪除出現",
        deleteOccurrenceDialogDeleteSeriesLabel: "刪除系列",
        deleteOccurrenceDialogCancelLabel: "取消",
		appointmentDialogResourceLabel: "資源",
		invalidIntervalErrorMessage: "您輸入的結束日期早於開始日期。",
		dialogCloseButtonText: "關閉",
		countNumericEditorLabel: "計數",
		recurringEventLabel: "重複活動",
		frequencyComboLabel: "頻率",
		dateRecurrenceFrequencyDaily: "每日",
		dateRecurrenceFrequencyWeekly: "每週",
		dateRecurrenceFrequencyMonthly: "每月",
		dateRecurrenceFrequencyYearly: "每年",
		editAppointmentDialogConfirmation: "是否要編輯此事件或整個系列？",
		editAppointmentDialogOccurrenceButtonLabel: "編輯事件",
		editAppointmentDialogSeriesButtonLabel: "編輯系列",
		editOccurrenceDialogTitle: "編輯事件",
		editSeriesDialogTitle: "編輯系列",
		editSeriesButtonText: "編輯重複項目"
	};
	$.ig.SchedulerLocale.locale = $.ig.SchedulerLocale.locale || $.ig.locale[ "zh-Hant" ].SchedulerLocale;
	return $.ig.locale[ "zh-Hant" ];
}));// REMOVE_FROM_COMBINED_FILES
