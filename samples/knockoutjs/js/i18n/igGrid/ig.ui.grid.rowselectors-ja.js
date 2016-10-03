(function ($) {

	$.ig = $.ig || {};
	$.ig.GridRowSelectors = $.ig.GridRowSelectors || {};
	
	$.extend( $.ig.GridRowSelectors , {
	
		locale : {
		selectionNotLoaded: "igGridSelection は初期化されていません。このエラー メッセージを回避するには、グリッドの選択機能を有効にするか、行セレクター機能の requireSelection プロパティを false に設定してください。"
		}
	});

}(jQuery));