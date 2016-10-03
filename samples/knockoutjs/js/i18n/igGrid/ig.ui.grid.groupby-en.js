(function ($) {

	$.ig = $.ig || {};
	$.ig.GridGroupBy = $.ig.GridGroupBy|| {};
	
	$.extend( $.ig.GridGroupBy , {
	
		locale : { 
			emptyGroupByAreaContent: "Drag a column here or {0} to Group By",
			emptyGroupByAreaContentSelectColumns: "select columns",
			expandTooltip: "Expand Grouped Row",
			collapseTooltip: "Collapse Grouped Row",
			removeButtonTooltip: "Remove Grouped Column", 
			featureChooserText: "Ungroup By", 
			featureChooserTextHide: "Group By"
		}
	});

}(jQuery));