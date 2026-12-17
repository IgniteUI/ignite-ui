/*
* What is and what is not the description of a class.
*/
(function ($) {
	$.ig = $.ig || {};

	// The comment of the first field, with its type, does not describe the class.
	$.ig.FixtureRule = $.ig.FixtureRule || Class.extend({
		/* type="string" The name of the rule. */
		name: "base",
		check: function () {
			/* Checks the value.
				returnType="bool" Whether it is valid.
			*/
			return true;
		}
	});

	// Nor does the comment of a settings object that has its type.
	$.ig.FixtureExporter = $.ig.FixtureExporter || Class.extend({
		/* type="object" Callbacks for the exporter events. */
		callbacks: {
			/* type="function" Called after a cell is exported. */
			cellExported: null
		}
	});

	// A description with a marker, before a method: the marker is the class's, not the method's.
	$.ig.FixtureThing = $.ig.FixtureThing || Class.extend({
		/* @Deprecated@ The thing class. */
		first: function () {
			/* The first method. */
		},
		second: function () {
			/* The second method. */
		}
	});
}(jQuery));
