/* English */
jQuery(function ($) {
	$.ui.igGridUpdating.locale = {
		doneLabel: 'Done',
		doneTooltip: 'Stop editing and update',
		cancelLabel: 'Cancel',
		cancelTooltip: 'Stop editing and do not update',
		addRowLabel: 'Add new row',
		addRowTooltip: 'Click to start adding new row',
		deleteRowLabel: '',
		deleteRowTooltip: 'Delete row',
		igEditorException: 'The updating for ui.igGrid requires ui.igEditor to be loaded',
		igComboException: 'In order to use the combo type for ui.igGrid, the ui.igCombo should be loaded',
		igRatingException: 'In order to use the igRating as editor for ui.igGrid, the ui.igRating should be loaded',
		igValidatorException: 'Validation options defined in igGridUpdating require ui.igValidator to be loaded',
		noPrimaryKeyException: 'In order to support update operations after a row was deleted, application should define "primaryKey" in options of igGrid.',
		hiddenColumnValidationException: 'Cannot edit row which has a hidden column with enabled validation.',
		dataDirtyException: 'Grid has pending transactions which may affect rendering of data. To prevent exception, application may enable "autoCommit" option of igGrid, or it should process "dataDirty" event of igGridUpdating and return false. While processing that event, application also may do "commit()" data in igGrid.'
	};
});