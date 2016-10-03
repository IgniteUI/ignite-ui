(function ($) {

	$.ig = $.ig || {};
	$.ig.GridRowSelectors = $.ig.GridRowSelectors || {};
	
	$.extend( $.ig.GridRowSelectors , {
	
		locale : {
			selectionNotLoaded: "igGridSelection is not initialized. To avoid receiving this error message please enable the Selection feature for the grid or set the requireSelection property of the Row Selectors feature to false."
		}
	});

}(jQuery));