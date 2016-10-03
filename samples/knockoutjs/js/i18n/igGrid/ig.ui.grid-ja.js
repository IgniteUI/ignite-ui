(function ($) {

	$.ig = $.ig || {};
	$.ig.Grid = $.ig.Grid || {};
	
	$.extend( $.ig.Grid , {
	
		locale : {
		noSuchWidget: "ウィジェットは読み込まれていません: ",
		autoGenerateColumnsNoRecords: "autoGenerateColumns が有効ですが、データ ソースに列を決定するレコードがありません。",
		optionChangeNotSupported: "igGrid が作成された後のこのオプションを変更はサポートされません: ",
		optionChangeNotScrollingGrid: "最初のグリッドのスクロールが無効で、すべて再描画する必要があるため、グリッドを作成した後にこのオプションは変更できません: ",
		noPrimaryKeyDefined: "グリッドのプライマリ キーがありません。グリッド編集などの機能を使用するためには、プライマリ キーを定義する必要があります。",
		indexOutOfRange: "指定した行インデックスは範囲外です。",
		noSuchColumnDefined: "指定した列キーは定義したグリッド列と一致しません。",
		columnIndexOutOfRange: "指定した列インデックスは範囲外です。",
		recordNotFound: "指定した ID のレコードがデータ ビューで見つかりませんでした。",
		columnNotFound: "このキーと一致する列が見つかりませんでした: ",
		colPrefix: "列 ",
		columnVirtualizationRequiresWidth: "仮想化または columnVirtualization を True に設定しましたが、グリッド列の幅が推論できません。グリッドの幅、defaultColumnWidth、または各列の幅を設定する必要があります。",
		noColumnsButAutoGenerateTrue: "autoGenerateColumns は False に設定されていますが、グリッドに列が定義されていません。autoGenerateColumns を True に設定するか、手動的に列を指定する必要があります。",
		noPrimaryKey: "igHierarchicalGrid ウィジェットで定義されたプライマリ キーが必要です。",
		templatingEnabledButNoTemplate: "jQueryTemplating は True に設定されていますが、rowTemplate が定義されていません。",
		expandTooltip: "行の展開",
		collapseTooltip: "行の縮小"
		}
	});

}(jQuery));