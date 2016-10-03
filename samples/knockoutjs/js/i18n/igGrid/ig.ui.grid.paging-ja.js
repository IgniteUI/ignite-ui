(function ($) {

$.ig = $.ig || {};
$.ig.GridPaging = $.ig.GridPaging || {};

$.extend($.ig.GridPaging, {

    locale: {
        pageSizeDropDownLabel: "表示: ",
        pageSizeDropDownTrailingLabel: "レコード",
        //pageSizeDropDownTemplate: "${dropdown} レコードの表示",
        nextPageLabelText: "次へ",
        prevPageLabelText: "前へ",
        firstPageLabelText: "",
        lastPageLabelText: "",
        currentPageDropDownLeadingLabel: "ページ",
        currentPageDropDownTrailingLabel: " / ${count}",
        //currentPageDropDownTemplate: "ページ ${dropdown} / ${count}",
        currentPageDropDownTooltip: "ページ インデックスの選択",
        pageSizeDropDownTooltip: "ページのレコード数の選択",
        pagerRecordsLabelTooltip: "現在のレコード範囲",
        prevPageTooltip: "前ページに移動",
        nextPageTooltip: "次ページに移動",
        firstPageTooltip: "最初のページに移動",
        lastPageTooltip: "最後のページに移動",
        pageTooltipFormat: "ページ ${index}",
        pagerRecordsLabelTemplate: "${startRecord} - ${endRecord} / ${recordCount} レコード"
    }
});

}(jQuery));
