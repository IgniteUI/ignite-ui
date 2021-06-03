/*!@license
* Infragistics.Web.ClientUI Tree Grid localization resources <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
*/

/*global define, jQuery */
(function (factory) {
	if (typeof define === "function" && define.amd) {
		define( ["jquery"], factory );
	} else {
		return factory(jQuery);
	}
}
(function ($) {
	$.ig = $.ig || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.pt = $.ig.locale.pt || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.locale.pt.TreeGridHiding = $.extend({}, $.ig.locale.pt.GridHiding);

	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.locale.pt.TreeGridResizing = $.extend({}, $.ig.locale.pt.GridResizing);

	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.locale.pt.TreeGridSelection = $.extend({}, $.ig.locale.pt.GridSelection);

	$.ig.TreeGridColumnMoving = $.ig.TreeGridColumnMoving || {};
	$.ig.locale.pt.TreeGridColumnMoving = $.extend({}, $.ig.locale.pt.ColumnMoving);

	$.ig.TreeGridColumnFixing = $.ig.TreeGridColumnFixing || {};
	$.ig.locale.pt.TreeGridColumnFixing = $.extend({}, $.ig.locale.pt.ColumnFixing);
	
	
	$.ig.TreeGridMultiColumnHeaders = $.ig.TreeGridMultiColumnHeaders || {};
	$.ig.locale.pt.TreeGridMultiColumnHeaders = $.extend({}, $.ig.locale.pt.GridMultiColumnHeaders);

	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};
	$.ig.locale.pt.TreeGridSorting = $.extend({}, $.ig.locale.pt.GridSorting);

	$.ig.TreeGridTooltips = $.ig.TreeGridTooltips || {};
	$.ig.locale.pt.TreeGridTooltips = $.extend({}, $.ig.locale.pt.GridTooltips);

	$.ig.TreeGrid = $.ig.TreeGrid || {};
	$.ig.locale.pt.TreeGrid = $.extend({}, $.ig.locale.pt.Grid, {
		fixedVirtualizationNotSupported: "A Virtualização da linha requer uma configuração do virtualizationMode  diferente. O virtualizationMode deve ser definido como 'continuous'."
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};
	$.ig.locale.pt.TreeGridPaging =$.extend({}, $.ig.locale.pt.GridPaging, {
		contextRowLoadingText: "A carregar...",
		contextRowRootText: "Raiz",
		columnFixingWithContextRowNotSupported: "A fixação da coluna requer uma configuração modoDeLinhaDeContexto diferente. O modoDeLinhaDeContexto deve ser definido como 'nenhum' para permitir a fixação da coluna."
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};
	$.ig.locale.pt.TreeGridFiltering = $.extend({}, $.ig.locale.pt.GridFiltering, {
		filterSummaryInPagerTemplate: "${currentPageMatches} de ${totalMatches} registos correspondentes"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};
	$.ig.locale.pt.TreeGridRowSelectors = $.extend({}, $.ig.locale.pt.GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "A seleção múltipla requer uma configuração de checkBoxMode diferente. O checkBoxMod edeve ser definido como biState para ativar a seleção múltipla."
	});

	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.locale.pt.TreeGridUpdating = $.extend({}, $.ig.locale.pt.GridUpdating, {
		addChildButtonLabel: "Adicionar uma linha subordinada"
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.pt.TreeGrid;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.pt.TreeGridHiding;
	$.ig.TreeGridPaging.locale = $.ig.TreeGridPaging.locale || $.ig.locale.pt.TreeGridPaging;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.pt.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.pt.TreeGridSelection;
	$.ig.TreeGridRowSelectors.locale = $.ig.TreeGridRowSelectors.locale || $.ig.locale.pt.TreeGridRowSelectors;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.pt.TreeGridSorting;
	$.ig.TreeGridColumnMoving.locale = $.ig.TreeGridColumnMoving.locale || $.ig.locale.pt.TreeGridColumnMoving;
	$.ig.TreeGridColumnFixing.locale = $.ig.TreeGridColumnFixing.locale || $.ig.locale.pt.TreeGridColumnFixing;
	$.ig.TreeGridMultiColumnHeaders.locale = $.ig.TreeGridMultiColumnHeaders.locale || $.ig.locale.pt.TreeGridMultiColumnHeaders;
	$.ig.TreeGridFiltering.locale = $.ig.TreeGridFiltering.locale || $.ig.locale.pt.TreeGridFiltering;
	$.ig.TreeGridTooltips.locale = $.ig.TreeGridTooltips.locale || $.ig.locale.pt.TreeGridTooltips;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.pt.TreeGridUpdating;

	return $.ig.locale.pt;
}));// REMOVE_FROM_COMBINED_FILES
