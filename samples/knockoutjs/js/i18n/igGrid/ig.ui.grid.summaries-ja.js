(function ($) {

	$.ig = $.ig || {};
	$.ig.GridSummaries = $.ig.GridSummaries || {};
	
	$.extend( $.ig.GridSummaries , {
		locale : {
		    featureChooserText: "集計の非表示",
		    featureChooserTextHide: "集計の表示",
		    dialogButtonOKText: 'OK',
		    dialogButtonCancelText: 'キャンセル',
		    emptyCellText: '',
		    summariesHeaderButtonTooltip: '集計の表示/非表示',
		    defaultSummaryRowDisplayLabelCount: 'カウント',
		    defaultSummaryRowDisplayLabelMin: '最小値',
		    defaultSummaryRowDisplayLabelMax: '最大値',
		    defaultSummaryRowDisplayLabelSum: '合計',
		    defaultSummaryRowDisplayLabelAvg: '平均',
		    defaultSummaryRowDisplayLabelCustom: 'カスタム',
		    featureChooserNotReferenced: "機能選択スクリプトは参照されていません。このエラー メッセージを回避するには、ig.ui.grid.featurechooser.js ファイルを含むか、結合されたスクリプト ファイルを使用してください。"
		}
	});

}(jQuery));