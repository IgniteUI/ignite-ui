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
	$.ig.locale[ "zh-Hans" ] = $.ig.locale[ "zh-Hans" ] || {};

	$.ig.SchedulerLocale = $.ig.SchedulerLocale || {};
	$.ig.locale[ "zh-Hans" ].SchedulerLocale = {
		tag: "zh-Hans", // DO NOT TRANSLATE
		agenda: "议程",
		month: "月",
		week: "周",
		day: "日",
		next: "下一步",
		previous: "上一个",
		dateRange: "日期范围",
		todayButton: "今天",
		nonDivError: "igScheduler 只能在 HTML DIV 元素上实例化。",
		createNewAppointmentDialogTitle: "创建新的预约",
		editAppointmentDialogTitle: "编辑预约",
		appointmentDialogSubjectLabel: "主题",
		appointmentDialogLocationLabel: "位置",
		appointmentDialogFromLabel: "自",
		appointmentDialogToLabel: "至",
		appointmentDialogDescriptionLabel: "说明",
		appointmentDialogCreateButtonLabel: "创建",
		appointmentDialogSaveButtonLabel: "保存",
		appointmentDialogCancelButtonLabel: "取消",
		appointmentDialogCreateAppointmentButtonLabel: "创建预约",
		dayPopoverTitle: "创建新的预约",
		appointmentPopoverTitle: "编辑预约",
		appointmentPopoverOpenButtonLabel: "打开预约",
		appointmentPopoverDeleteButtonLabel: "删除",
		deleteAppointmentDialogTitle: "删除预约",
		deleteAppointmentDialogConfirmation: "是否要删除此预约？",
		deleteAppointmentDialogDeleteButtonLabel: "删除",
        deleteAppointmentDialogCancelButtonLabel: "取消",
        deleteOccurrenceDialogTitle: "删除重复项",
        deleteOccurrenceDialogText: "是否要删除此事件或整个序列？",
        deleteOccurrenceDialogDeleteButtonLabel: "删除事件",
        deleteOccurrenceDialogDeleteSeriesLabel: "删除系列",
        deleteOccurrenceDialogCancelLabel: "取消",
		appointmentDialogResourceLabel: "资源",
		invalidIntervalErrorMessage: "您输入的结束日期早于开始日期。",
		dialogCloseButtonText: "收盘",
		countNumericEditorLabel: "计算",
		recurringEventLabel: "重复事件",
		frequencyComboLabel: "频率",
		dateRecurrenceFrequencyDaily: "每日",
		dateRecurrenceFrequencyWeekly: "每周",
		dateRecurrenceFrequencyMonthly: "每月",
		dateRecurrenceFrequencyYearly: "每年",
		editAppointmentDialogConfirmation: "是否要编辑此事件或整个序列？",
		editAppointmentDialogOccurrenceButtonLabel: "编辑事件",
		editAppointmentDialogSeriesButtonLabel: "编辑系列",
		editOccurrenceDialogTitle: "编辑事件",
		editSeriesDialogTitle: "编辑系列",
		editSeriesButtonText: "编辑重复项目"
	};
	$.ig.SchedulerLocale.locale = $.ig.SchedulerLocale.locale || $.ig.locale[ "zh-Hans" ].SchedulerLocale;
	return $.ig.locale[ "zh-Hans" ];
}));// REMOVE_FROM_COMBINED_FILES
