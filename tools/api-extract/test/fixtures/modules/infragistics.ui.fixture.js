/*!@license
* A fixture in the layout of the published modules: a base widget and a widget that derives from it.
*/
(function (factory) {
	if (typeof define === "function" && define.amd) {
		define([ "jquery" ], factory);
	} else {
		return factory(jQuery);
	}
}
(function ($) {
	/*
		Base widget of the fixtures.
	*/
	$.widget("ui.igFixtureBase", $.ui.igWidget, {
		css: {
			/* class applied to the top container element */
			baseClass: "ui-igfixture",
			"undocumentedClass": "ui-igfixture-undocumented"
		},
		options: {
			/* type="string|number|null" The width of the widget.
			```
				$(".selector").%%WidgetName%%({ width: 300 });
			```
				string type="string" The width in pixels (px) or percents (%).
				number type="number" The width in pixels.
				null type="object" Fits the content.
			*/
			width: null,
			/* type="object" Strings the widget shows. */
			locale: {
				/* type="string" The text of the clear button. */
				clearButtonTitle: undefined
			},
			/* type="bool" Shared by both widgets. */
			shared: true,
			/* type="bool" The base documents it; the derived widget hides it. */
			hiddenByDerived: false,
			undocumented: 5
		},
		events: {
			/* cancel="true" Fired before rendering.
			Return false to cancel it.
			```
				$(document).on("%%WidgetNameLowered%%rendering", ".selector", function (evt, ui) {});
			```
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" A reference to %%WidgetName%%.
			*/
			rendering: "rendering"
		},
		_create: function () {
			/* not public */
			return this;
		},
		value: function (newValue, silent) {
			/* Gets or sets the value.
			```
				var value = $(".selector").%%WidgetName%%("value");
			```
				paramType="number" optional="true" The new value.
				paramType="bool" optional="true" excluded="true"
				returnType="number|object" The value, or the widget when setting it.
			*/
			return newValue || silent;
		},
		destroy: function () {
			/* Destroys the widget. */
			return this;
		}
	});

	/*
		A widget that derives from the base and plugs into igGrid.
	*/
	$.widget("ui.igFixtureDerived", $.ui.igFixtureBase, {
		/* parentWidgetName="igGrid" */
		options: {
			/* @Deprecated@ type="string" Use width instead.
			```
				$(".selector").%%ParentWidgetName%%({ features: [ { name: "Fixture", legacyWidth: "10px" } ] });
			```
			*/
			legacyWidth: null,
			/* @Removed@ type="string" This option has been removed. */
			removedOption: undefined,
			/* @Ignored@ */
			hiddenByDerived: false,
			// A new default for an inherited option, without a comment.
			shared: false,
			locale: {
				/* type="string" The text of the new button. */
				newButtonTitle: undefined
			},
			/* type="array" The columns.
			```
				$(".selector").%%WidgetName%%({ columns: [ { key: "ID" } ] });
			```
			*/
			columns: [
				{
					/* type="string" The data field of the column. */
					key: null,
					/* type="left|right" The alignment.
						left type="string" Aligned to the left.
						right type="string" Aligned to the right.
					*/
					align: "left"
				}
			]
		},
		/*
		@Ignored@
		*/
		destroy: function () {
			return this;
		}
	});

	// A widget defined on demand inside a method is internal.
	$.ui.igFixtureDerived.prototype.openDialog = function () {
		$.widget("ui.igFixtureDialog", $.ui.igWidget, {
			options: {
				/* type="string" Never documented. */
				caption: null
			}
		});
	};

	// A widget no comment documents is left out.
	$.widget("ui.igFixtureUndocumented", {
		options: {
			plain: null
		}
	});
}));
