/*
 * NetAdvantage for jQuery (tm)
 * Infragistics, Inc (c) <year>
 *
 * File version: <build_number>
 */

(function (factory) {
    if (typeof define === "function" && define.amd) {

        // AMD. Register as non anonymous module.
        define("watermark", [
			"jquery"
        ], factory );
    } else {

        // Browser globals
        factory(jQuery);
    }
}
(function ($) {
	$(document).ready(function () {
		var wm = $("#__ig_wm__").length > 0 ? $("#__ig_wm__") :
			$("<div id='__ig_wm__'></div>").appendTo(document.body);
		wm.css({
			position: "fixed",
			bottom: 0,
			right: 0,
			zIndex: 1000
		}).addClass("ui-igtrialwatermark");
	});
}));// REMOVE_FROM_COMBINED_FILES
