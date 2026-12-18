/*
* Classes and plugins in the comment format.
*/
(function ($) {
	$.ig = $.ig || {};

	$.ig.FixtureSource = $.ig.FixtureSource || Class.extend({
		/* A data source of the fixtures.
		```
			var ds = new $.%%WidgetName%%({ type: "json" });
		```
		*/
		settings: {
			/* type="string" The type of the data. */
			type: "json",
			/* Settings for paging. */
			paging: {
				/* type="bool" Enables paging. */
				enabled: false
			}
		},
		/* Settings for the callbacks, an object of its own. */
		callbacks: {
			/* type="function" Called when the data is bound. */
			dataBound: null
		},
		init: function (options) {
			/* Creates a data source.
				paramType="object" optional="true" The settings.
			*/
			this.settings = options;
		},
		dataBind: function (callback, callee) {
			/* Binds to the data.
				paramType="string" optional="true" The function to call when the data is bound.
				paramType="object" optional="true" The object to call it on.
				returnType="object" The data source.
			*/
			return [ callback, callee ];
		},
		/* jshint eqnull:true */
		undocumentedMethod: function () {
			return null;
		}
	});

	$.ig.FixtureJSONSource = $.ig.FixtureJSONSource || $.ig.FixtureSource.extend({
		settings: {
			/* type="string" The key of the records. */
			responseDataKey: null
		},
		init: function (options) {
			this._super(options);
		}
	});

	// Not documented, and nothing documented derives from it: left out.
	$.ig.FixtureHelper = Class.extend({
		help: function () {
			/* jshint eqnull:true */
			return null;
		}
	});

	$.extend($.ig, {
		/* pluginName="fixtureLoader" */
		fixtureLoader: function (param1, param2) {
			/* Loads the fixtures.
				paramType="string" optional="true" What to load.
				paramType="function" optional="true" Called when they are loaded.
				returns="object" type="$.ig.fixtureLoader" The loader.
			*/
			return [ param1, param2 ];
		}
	});
}(jQuery));
