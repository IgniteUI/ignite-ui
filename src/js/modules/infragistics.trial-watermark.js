/*
 * Marks the commercial controls as a trial, with the look of the igniteui-trial-watermark package. That package is an
 * ES module built on Lit, which a script tag, an AMD loader or the Ignite UI loader cannot load from the sources.
 *
 * The product does not ship this file. In the sources the commercial controls name it as a dependency, on lines marked
 * REMOVE_FROM_BUILD; the trial build puts it into infragistics.ui.widget.js instead.
 */
(function (factory) {
	if (typeof define === "function" && define.amd) {

		// AMD. Register as an anonymous module.
		define( [
			"jquery",
			"jquery-ui"
		], factory );
	} else {

		// Browser globals
		factory(jQuery);
	}
}(function ($) {
	"use strict";
	var text = "Trial version of Ignite UI",
		url = "https://www.infragistics.com/how-to-buy/renewal",
		svgNamespace = "http://www.w3.org/2000/svg",

		// The controls marked when they are created. Grids are marked when they are rendered.
		controls = [
			"igBulletGraph",
			"igCategoryChart",
			"igDataChart",
			"igDoughnutChart",
			"igFinancialChart",
			"igFunnelChart",
			"igLinearGauge",
			"igMap",
			"igPieChart",
			"igPivotDataSelector",
			"igQRCodeBarcode",
			"igRadialGauge",
			"igRadialMenu",
			"igScheduler",
			"igSchedulerCore",
			"igShapeChart",
			"igSparkline",
			"igSpreadsheet"
		],

		// The word "trial", repeated over the control.
		tilePath =
			"M16.72,10.148L10.3,8.434l1.806-6.723L7.09,0.369,5.283,7.092,2.308,6.3,1.15,1" +
			"0.609l2.975,0.8L1.235,22.161q-1.345,5.007-.367,7.207T5.8,32.623a28.163,28.16" +
			"3,0,0,0,4.9.664l0.851-4.1-3.85-.88q-1.721-.46-1.889-1.5a11.188,11.188,0,0,1," +
			".591-3.867l2.741-10.2,6.416,1.714ZM19.7,35.79l4.348-16.181,1.135-.144a33.871" +
			",33.871,0,0,1,7.382-.214L33.919,14.2a22.941,22.941,0,0,0-8.788,1.18L25.878,1" +
			"2.6l-5.021-1.342L14.629,34.436Zm16.783,4.485,6.229-23.182L37.64,15.738,31.41" +
			"2,38.921Zm7.287-27.123L45.2,7.82,40.132,6.466,38.7,11.8Zm20.042,11q-1.391-2." +
			"334-5.645-3.471a41.951,41.951,0,0,0-9.645-1.285l-0.773,3.62,1.513,0.3q4.563," +
			"0.822,7.538,1.617a3.562,3.562,0,0,1,2.2,1.382,3.528,3.528,0,0,1,.116,2.814L5" +
			"8.658,30.8,52.524,29.7a10.645,10.645,0,0,0-6.3.354q-2.306,1.074-3.253,4.6-1." +
			"981,7.372,4.946,9.223a18.357,18.357,0,0,0,7.946.285,10.134,10.134,0,0,0,5.72" +
			"2,3.368L62.76,43.72a2.665,2.665,0,0,1-1.343-1.03,2.273,2.273,0,0,1-.13-1.65l" +
			"2.84-10.571Q65.2,26.482,63.808,24.147ZM57.7,34.367l-1.657,6.166-0.912.055A18" +
			".635,18.635,0,0,1,50,40.013q-2.836-.758-1.976-3.957a3.237,3.237,0,0,1,4.142-" +
			"2.62ZM71.532,49.642l8.82-32.826-5.068-1.354-8.82,32.826Z",
		tile = "url(\"data:image/svg+xml," + encodeURIComponent(
			"<svg xmlns='" + svgNamespace + "' width='184' height='104' viewBox='0 0 184 104'>" +
			"<path d='" + tilePath + "'/></svg>"
		) + "\")",
		linkIconPath =
			"M17 7h-4v2h4c1.65 0 3 1.35 3 3s-1.35 3-3 3h-4v2h4c2.76 0 5-2.24 5-5s-2.24-5-5-" +
			"5zm-6 8H7c-1.65 0-3-1.35-3-3s1.35-3 3-3h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v" +
			"-2zm-3-4h8v2H8z",
		createWidget = $.Widget.prototype._createWidget;

	// A page can load this twice, in the core bundle and in the base widget's own file.
	if ($.Widget.igTrialWatermark) {
		return;
	}
	$.Widget.igTrialWatermark = true;

	function createTiles() {
		return $("<div></div>").css({
			position: "absolute",
			top: 0,
			right: 0,
			bottom: 0,
			left: 0,
			zIndex: 10000,
			pointerEvents: "none",
			backgroundColor: "rgba(0, 153, 255, 0.15)",
			"-webkit-mask-image": tile,
			"mask-image": tile,
			"-webkit-mask-size": "200px 150px",
			"mask-size": "200px 150px"
		});
	}

	// Only the icon takes clicks, so that what is under the text can still be used.
	function createLink(withText) {
		var svg = document.createElementNS(svgNamespace, "svg"),
			path = document.createElementNS(svgNamespace, "path"),
			link = $("<a target='_blank' rel='noopener'></a>");

		path.setAttribute("d", linkIconPath);
		path.setAttribute("fill", "currentColor");
		svg.setAttribute("viewBox", "0 0 24 24");
		svg.setAttribute("width", "18");
		svg.setAttribute("height", "18");
		svg.style.pointerEvents = "auto";
		svg.style.cursor = "pointer";
		svg.appendChild(path);

		link.attr({ href: url, title: text, "aria-label": text }).css({
			position: "absolute",
			right: 0,
			bottom: 0,
			zIndex: 10001,
			display: "inline-flex",
			alignItems: "center",
			boxSizing: "border-box",
			padding: "2px 4px",
			border: "1px solid #09f",
			borderRadius: "2px",
			color: "#fff",
			background: "#09f",
			font: "14px 'Titillium Web', sans-serif",
			whiteSpace: "nowrap",
			textDecoration: "none",
			pointerEvents: "none"
		}).append(svg);
		if (withText) {
			link.append($("<span></span>").css("marginLeft", "4px").text(text));
		}
		return link;
	}

	function mark(root) {
		// A child grid is covered by the mark of the grid it is in.
		if (!root.length || root.children(".ig-trial-watermark").length ||
			root.parent().closest(".ui-iggrid").length) {
			return;
		}
		if (root.css("position") === "static") {
			root.css("position", "relative");
		}

		// The grid adds up the heights of its container's children: "contents" gives this one none.
		$("<div class='ig-trial-watermark'></div>").css("display", "contents")
			.append(createTiles())
			.append(createLink(root.width() >= 260 && root.height() >= 100))
			.appendTo(root);
	}

	$.Widget.prototype._createWidget = function () {
		var result = createWidget.apply(this, arguments), element = this.element, destroy = this.destroy;

		if ($.inArray(this.widgetName, controls) !== -1) {
			mark(element);
			this.destroy = function () {
				element.children(".ig-trial-watermark").remove();
				return destroy.apply(this, arguments);
			};
		}
		return result;
	};

	$(document).on("iggridrendered igtreegridrendered", function (event, ui) {
		if (ui && ui.owner && ui.owner.container) {
			mark(ui.owner.container());
		}
	});
}));// REMOVE_FROM_COMBINED_FILES
