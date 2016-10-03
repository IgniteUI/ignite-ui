/*
 * NetAdvantage for jQuery Mobile (tm)
 * Infragistics, Inc (c) <year>
 *
 * File version: <build_number>
 */

/*global jQuery, document*/
(function ($) {
	$(document).ready(function () {
		var wm = $("#__ig_wm__").length > 0 ?
					$("#__ig_wm__") :
					$("<div id='__ig_wm__'></div>").appendTo(document.body);
		wm.css({
			position: "fixed",
			bottom: 0,
			right: 0,
			zIndex: 1000
		}).addClass("ui-igtrialwatermark");
	});
}(jQuery));
