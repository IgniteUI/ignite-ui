/*
* A module that starts with its widget's description and a "use strict" directive, as many do,
* and what a derived widget takes from its base.
*/
(function ($) {
	/*
		The base widget. Its description stands before the directive.
	*/
	"use strict";
	$.widget("ui.igStrictBase", {
		css: {
			/* Classes applied to the main element. */
			container: "ui-strict ui-widget " +
				"ui-widget-content " +
				"ui-corner-all",
			/* Classes applied to the header. */
			header: "ui-strict-header " + $.ui.igStrictBase.headerClass
		},
		options: {
			/* type="number|object" The delta of a spin.
				number type="number" Applied to every period.
				object type="object" A value per period, in the format:
					{ hours: 1, minutes: 30 }
				Periods without a value use 1.
			*/
			spinDelta: 1,
			/* type="string" optional="false" The URL of the server. */
			serverUrl: null,
			/* type="string" optional="true" The name of the catalog. */
			catalog: null,
			/* type="bool" Whether the widget is plain. */
			plain: false,
			/* typle="number" The width, with its type misspelt. */
			width: null,
			/* type="bool" deprecated="true" Deprecated with an attribute instead of the marker. */
			legacy: false,
			/* type="function" cancel="true" A handler given as an option, with the attribute of an event. */
			exporting: null
		},
		destroy: function () {
			/* Destroys the widget.
				returnType="object" The widget.
			*/
			return this;
		},
		refresh: function () {
			/* Refreshes the widget. */
		}
	});

	$.widget("ui.igStrictDerived", $.ui.igStrictBase, {
		destroy: function () {
			/*
			```
				$(".selector").igStrictDerived("destroy");
			```
			*/
			return this._super();
		},
		refresh: function () {
			/* Refreshes the derived widget. */
		}
	});
}(jQuery));
