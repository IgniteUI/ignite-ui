(function ($) {

	$.ig = $.ig || {};
	$.ig.GridHiding = $.ig.GridHiding || {};
	
	$.extend( $.ig.GridHiding , {	
		locale : {
		    columnChooserDisplayText: "列の選択",
		    hiddenColumnIndicatorTooltipText: "非表示列",
		    columnHideText: "非表示",
		    columnChooserCaptionLabel: "列の選択",
		    columnChooserCheckboxesHeader: "ビュー",
		    columnChooserColumnsHeader: "列",
			columnChooserCloseButtonTooltip: "閉じる",
			hideColumnIconTooltip: "非表示",
			featureChooserNotReferenced: "機能選択スクリプトは参照されていません。このエラー メッセージを回避するには、ig.ui.grid.featurechooser.js ファイルを含むか、結合されたスクリプト ファイルを使用してください。",
			columnChooserShowText: "表示",
			columnChooserHideText: "非表示",
			columnChooserResetButtonLabel: "リセット"
		}
	});

}(jQuery));