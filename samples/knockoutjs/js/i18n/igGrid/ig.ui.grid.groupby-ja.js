(function ($) {

	$.ig = $.ig || {};
	$.ig.GridGroupBy = $.ig.GridGroupBy|| {};
	
	$.extend( $.ig.GridGroupBy , {
	
		locale : {
		    emptyGroupByAreaContent: "グループ化するには、列をここへドラッグするか、{0}します。",
		    emptyGroupByAreaContentSelectColumns: "列を選択",
		    expandTooltip: "グループ化された行を展開する",
		    collapseTooltip: "グループ化された行を縮小する",
		    removeButtonTooltip: "列のグループ化を解除する",
		    featureChooserText: "グループ化の解除",
		    featureChooserTextHide: "グループ化"
		}
	});

}(jQuery));