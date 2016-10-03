(function ($) {

	$.ig = $.ig || {};
	$.ig.GridSummaries = $.ig.GridSummaries || {};
	
	$.extend( $.ig.GridSummaries , {
		locale : { 
            featureChooserText: "Hide Summaries",
			featureChooserTextHide: "Show Summaries",
            dialogButtonOKText: 'OK',
            dialogButtonCancelText: 'Cancel',
            emptyCellText: '',
			summariesHeaderButtonTooltip: 'Show/hide summaries',
			// M.H. 13 Oct. 2011 Fix for bug 91008
			defaultSummaryRowDisplayLabelCount: 'Count',
			defaultSummaryRowDisplayLabelMin: 'Min',
			defaultSummaryRowDisplayLabelMax: 'Max',
			defaultSummaryRowDisplayLabelSum: 'Sum',
			defaultSummaryRowDisplayLabelAvg: 'AVG',
			defaultSummaryRowDisplayLabelCustom: 'Custom',
			featureChooserNotReferenced: "Feature Chooser script is not referenced. To avoid receiving this error message please include the file ig.ui.grid.featurechooser.js or use one of the combined script files."
		}
	});

}(jQuery));