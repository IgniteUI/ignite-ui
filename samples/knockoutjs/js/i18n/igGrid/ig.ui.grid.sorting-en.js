(function ($) {

	$.ig = $.ig || {};
	$.ig.GridSorting = $.ig.GridSorting || {};
	
	$.extend( $.ig.GridSorting , {
	
		locale : {
			sortedColumnTooltipFormat: 'sorted ${direction}',
			unsortedColumnTooltip: 'click to sort column',
			ascending: 'ascending',
			descending: 'descending'
		}
	});

}(jQuery));