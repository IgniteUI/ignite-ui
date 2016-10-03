/* Japan */
jQuery(function ($) {
	$.ui.igGridUpdating.locale = {
		doneLabel: 'OK',
		doneTooltip: '編集を終了して更新します',
		cancelLabel: 'キャンセル',
		cancelTooltip: '更新せずに編集を終了します',
		addRowLabel: '新規行の追加',
		addRowTooltip: 'クリックすると、新しい行を追加します',
		deleteRowLabel: '',
		deleteRowTooltip: '行の削除',
		igEditorException: 'ui.igGrid の更新は ui.igEditor を読み込む必要があります。',
		igComboException: 'ui.igGrid のコンボ タイプを使用するには、ui.igCombo を読み込む必要があります。',
		igRatingException: 'ui.igGrid で igRating をエディターとして使用するには、ui.igRating を読み込む必要があります。',
		igValidatorException: 'igGridUpdating で定義された検証オプションは ui.igValidator を読み込む必要があります。',
		noPrimaryKeyException: '行が削除された後に更新操作をサポートするには、アプリケーションの igGrid のオプションで primaryKey を定義する必要があります。',
		hiddenColumnValidationException: '検証が有効な非表示の列がある行は編集できません。',
		dataDirtyException: 'グリッドに保留中のトランザクションがあります。データのレンダリングに影響する場合があります。例外を回避するには、アプリケーションで igGrid の autoCommit オプションを有効にするか、igGridUpdating の dataDirty イベントを処理して false を返す必要があります。イベントを処理する際に、アプリケーションで igGrid のデータを commit() することができます。'
	};
});