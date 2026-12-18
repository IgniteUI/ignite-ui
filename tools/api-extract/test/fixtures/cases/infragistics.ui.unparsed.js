/*
* Lines meant as grammar that are not written as it, in every kind of comment.
*/
(function ($) {
	/* A widget with malformed comments.
		returnType=widget
	*/
	$.widget("ui.igUnparsed", $.ui.igWidget, {
		css: {
			/* The base class.
				type=string
			*/
			baseClass: "ui-igunparsed"
		},
		options: {
			/* type="number" The width.
				* paramType="number"
			*/
			width: null,
			/* paramType="function" optional="true" An option written as a parameter. */
			formatter: null,
			/* type="function" A callback.
				paramType="string" A parameter of the callback, which an option does not have.
			*/
			validate: null
		},
		events: {
			/*
				Fired before the child is created.
				cancel="true"
				eventArgument="evt" argType="event" jQuery event object.
			*/
			childCreating: "childCreating"
		},
		value: function () {
			/* Gets the value.
				* returnType="object"
			*/
			return null;
		},
		pathOf: function (record) {
			/* Gets the path of a record.
				paramType="object" returnType="string" The record, and the return value on its line.
				eventArgument="ui.owner" argType="object" An argument, which a method does not have.
			*/
			return record;
		}
	});

	$.ig.FixtureUnparsed = $.ig.FixtureUnparsed || Class.extend({
		/* A class with a malformed description.
			//returnType="bool"
		*/
		init: function () {
			/* Creates it. */
		}
	});
}(jQuery));
