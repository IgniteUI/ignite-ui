(function ($) {

	$.ig = $.ig || {};
	$.ig.GridSorting = $.ig.GridSorting || {};
	
	$.extend( $.ig.GridSorting , {
	
		locale : {
		sortedColumnTooltipFormat: '${direction} に並べ替え',
		unsortedColumnTooltip: '列を並べ替える',
		ascending: '昇順',
		descending: '降順'
		}
	});

}(jQuery));