/*!@license
* Infragistics.Web.ClientUI igEditors KnockoutJS extension <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
* Depends on:
*	jquery.js
*	infragistics.util.js
*   infragistics.util.jquery.js
*	infragistics.ui.editors.js
*/

/*global ko*/
"use strict";
(function (factory) {
	if (typeof define === "function" && define.amd) {
		define( [
			"../modules/infragistics.ui.editors",
			"knockout"
            ], factory );
	} else {
		factory(jQuery, ko);
	}
}(function ($, ko) {
	function updatePropertyValue(element, bindingType, viewModel, newValue, boundTo) {
		if (boundTo === undefined) {
			boundTo = "value";
		}

		var reg = new RegExp(bindingType + "\\s*:\\s*(?:{.*,?\\s*" + boundTo + "\\s*:\\s*)?([^{},\\s]+)"),
			key,
			res = $(element).attr("data-bind").match(reg);
		if (res) {
			key = res[ 1 ];
			if (viewModel.hasOwnProperty(key)) {
				viewModel[ key ] = newValue;
			}
		}
	}

	// #2466: the key under which an editor's element keeps the observable that says whether its binding is alive.
	var ALIVE_KEY = "igEditorKnockoutBindingAlive";

	// #2466: ends the binding of the editor `widgetName` on `element` with the editor. Once the editor's own
	// destroy has run (which can still commit a value the user typed), the binding's handlers are unbound and
	// its update stops reading the view model's observable, which drops its subscription; Knockout's cleanup
	// of the node destroys the editor only if it is still there. Returns the function the binding binds its
	// handlers to the editor with.
	function bindEditorLifetime(element, widgetName) {
		var editor = $(element),
			instance = editor.data(widgetName),
			destroy = instance.destroy,
			alive = ko.observable(true),
			handlers = [];

		ko.utils.domData.set(element, ALIVE_KEY, alive);
		instance.destroy = function () {
			var result = destroy.apply(this, arguments),
				handler;
			while (handlers.length) {
				handler = handlers.pop();
				editor.off(handler.type, handler.fn);
			}
			alive(false);
			return result;
		};
		ko.utils.domNodeDisposal.addDisposeCallback(element, function () {
			if (editor.data(widgetName)) {
				editor[ widgetName ]("destroy");
			}
		});
		return function (type, fn) {
			editor.on(type, fn);
			handlers.push({ type: type, fn: fn });
		};
	}

	// #2466: whether the editor of the binding on `element` is still there. The binding's update calls it
	// first, so that it depends on it and stops depending on anything else once the editor is destroyed.
	function editorIsAlive(element) {
		var alive = ko.utils.domData.get(element, ALIVE_KEY);
		return !alive || alive();
	}

	ko.bindingHandlers.igTextEditor = {
		init: function (element, valueAccessor, allBindingsAccessor, viewModel) {
			var editor = $(element), options, on;
			options = $.extend({}, valueAccessor());
			options.value = ko.utils.unwrapObservable(options.value);
			editor.igTextEditor(options);
			on = bindEditorLifetime(element, "igTextEditor");
			if (options.updateMode === undefined) {
				options.updateMode = "onChange";
			} else if (options.updateMode.toLowerCase() !== "onchange" &&
				options.updateMode.toLowerCase() !== "immediate") {
				throw new Error($.ig.Editor.locale.updateModeUnsupportedValue);
			}
			if (options.updateMode.toLowerCase() === "onchange") {

				//In that case the model is updated on valueChanged event
				on("igtexteditorvaluechanged", function (event, args) {
					if (ko.isObservable(valueAccessor().value)) {
						valueAccessor().value(args.newValue);
					} else {
						updatePropertyValue(element, "igTextEditor", viewModel, args.newValue);
					}
				});
			} else {

				//In that case the model is updated on textChanged event
				on("igtexteditortextchanged", function (event, args) {
					// N.A. December 9th, 2016 #577 Don't update editor value, while typing. It is updated only on blur.
					editor.data("igTextEditor")._doNotUpdate = true;
					if (ko.isObservable(valueAccessor().value)) {
						valueAccessor().value(args.text);
					} else {
						updatePropertyValue(element, "igTextEditor", viewModel, args.text);
					}
				});
				if (options.listItems !== undefined) {

					//In that case the model is updated dropDownItemSelecting event
					on("igtexteditordropdownitemselecting", function (event, args) {
						if (ko.isObservable(valueAccessor().value) && args.item !== undefined) {
							valueAccessor().value(args.item.innerText);
						} else if (args.item !== undefined) {
							updatePropertyValue(element, "igTextEditor", viewModel, args.item.innerText);
						}
					});
				}
			}
		},
		update: function (element, valueAccessor) {
			var value, current, editor = $(element);
			if (!editorIsAlive(element)) {
				return;
			}
			value = ko.utils.unwrapObservable(valueAccessor().value);
			current = editor.igTextEditor("value");
			if (current !== value && !editor.data("igTextEditor")._doNotUpdate) {
				editor.igTextEditor("value", value);
			}
			delete editor.data("igTextEditor")._doNotUpdate;
		}
	};
	ko.bindingHandlers.igDatePicker = {
		init: function (element, valueAccessor, allBindingsAccessor, viewModel) {
			var editor = $(element), options, on;
			options = $.extend({}, valueAccessor());
			options.value = ko.utils.unwrapObservable(options.value);
			editor.igDatePicker(options);
			on = bindEditorLifetime(element, "igDatePicker");
			if (options.updateMode === undefined) {
				options.updateMode = "onchange";
			} else if (options.updateMode.toLowerCase() !== "onchange" &&
				options.updateMode.toLowerCase() !== "immediate") {
				throw new Error($.ig.Editor.locale.updateModeUnsupportedValue);
			}
			if (options.updateMode.toLowerCase() === "onchange") {

				//In that case the model is updated on valueChanged event
				on("igdatepickervaluechanged", function (event, args) {
					if (ko.isObservable(valueAccessor().value)) {

						//T.P. #153479 Fix to use value instead of text, because editor sets date value and we should rely on that date, but not text.
						valueAccessor().value(args.owner.value());
					} else {
						updatePropertyValue(element, "igDatePicker", viewModel, args.owner.value());
					}
				});
			} else {
				throw new Error($.ig.Editor.locale.updateModeNotSupported);
			}
		},
		update: function (element, valueAccessor) {
			var value, current, editor = $(element), parsedDate, val;
			if (!editorIsAlive(element)) {
				return;
			}
			value = ko.utils.unwrapObservable(valueAccessor().value);

			//T.P. fix for bug #147833 When the value is null on initial state the extension should work correclty. #190615 When observable is created without value it's undefined
			//T.P. "value === ''" fix for bug 201698 when the view model updates the value to an empty string the value of the editor should be cleared.
			if (value === null || value === undefined || value === "") {
				editor.igDatePicker("value", value);
			} else {
				value = value.toString().replace(/_(\d)/g, "$1");
				parsedDate = Date.parse(value);
				if (value.toString().indexOf("/Date(") === 0) {

					//handle date data coming via json from Microsoft
					value = new Date(parseInt(value.replace(/\/Date\((.*?)\)\//gi, "$1"), 10));
					if (value.toString() === "Invalid Date") {
						value = undefined;
					}
				} else if (isNaN(parsedDate)) {
					val = new Date(value);
					if (val && isNaN(val) && val.toString() !== "Invalid Date") {
						val = $.ig.util.dateFromISO(value);
					}
					value = val;
					if (value.toString() === "Invalid Date") {
						value = undefined;
					}
				}
				current = editor.igDatePicker("value");
				current = Date.parse(current);
				if (current !== parsedDate) {

					//T.P. #153480 This is needed on initial state to allow the editor to accept string which is different locale than en-us
					if (value !== undefined && value !== editor.igDatePicker("displayValue")) {
						value = new Date(value);
					}
					editor.igDatePicker("value", value);
				}
			}
		}
	};
	ko.bindingHandlers.igDateEditor = {
		init: function (element, valueAccessor, allBindingsAccessor, viewModel) {
			var editor = $(element), options, on;
			options = $.extend({}, valueAccessor());
			options.value = ko.utils.unwrapObservable(options.value);
			editor.igDateEditor(options);
			on = bindEditorLifetime(element, "igDateEditor");
			if (options.updateMode === undefined) {
				options.updateMode = "onchange";
			} else if (options.updateMode.toLowerCase() !== "onchange" &&
				options.updateMode.toLowerCase() !== "immediate") {
				throw new Error($.ig.Editor.locale.updateModeUnsupportedValue);
			}
			if (options.updateMode.toLowerCase() === "onchange") {

				//In that case the model is updated on valueChanged event
				on("igdateeditorvaluechanged", function (event, args) {
					if (ko.isObservable(valueAccessor().value)) {

						//T.P. #153479 Fix to use value instead of text, because editor sets date value and we should rely on that date, but not text.
						valueAccessor().value(args.owner.value());
					} else {
						updatePropertyValue(element, "igDateEditor", viewModel, args.owner.value());
					}
				});
			} else {
				throw new Error($.ig.Editor.locale.updateModeNotSupported);
			}
		},
		update: function (element, valueAccessor) {
			var value, current, editor = $(element), parsedDate, val;
			if (!editorIsAlive(element)) {
				return;
			}
			value = ko.utils.unwrapObservable(valueAccessor().value);

			//T.P. fix for bug #147833 When the value is null on initial state the extension should work correclty. #190615 When observable is created without value it's undefined
			//T.P. "value === ''" fix for bug 201698 when the view model updates the value to an empty string the value of the editor should be cleared.
			if (value === null || value === undefined || value === "") {
				editor.igDateEditor("value", value);
			} else {
				value = String(value).replace(/_(\d)/g, "$1");
				parsedDate = Date.parse(value);
				if (value.toString().indexOf("/Date(") === 0) {

					//handle date data coming via json from Microsoft
					value = new Date(parseInt(value.replace(/\/Date\((.*?)\)\//gi, "$1"), 10));
					if (value.toString() === "Invalid Date") {
						value = undefined;
					}
				} else if (isNaN(parsedDate)) {
					val = new Date(value);
					if (val && isNaN(val) && val.toString() !== "Invalid Date") {
						val = $.ig.util.dateFromISO(value);
					}
					value = val;
					if (value.toString() === "Invalid Date") {
						value = undefined;
					}
				}
				current = editor.igDateEditor("value");
				current = Date.parse(current);
				if (current !== parsedDate) {

					//T.P. #153480 This is needed on initial state to allow the editor to accept string which is different locale than en-us
					if (value !== undefined && value !== editor.igDateEditor("displayValue")) {
						value = new Date(value);
					}
					editor.igDateEditor("value", value);
				}
			}
		}
	};
	ko.bindingHandlers.igNumericEditor = {
		init: function (element, valueAccessor, allBindingsAccessor, viewModel) {
			var editor = $(element), options, on;
			options = $.extend({}, valueAccessor());
			options.value = ko.utils.unwrapObservable(options.value);
			editor.igNumericEditor(options);
			on = bindEditorLifetime(element, "igNumericEditor");
			if (options.updateMode === undefined) {
				options.updateMode = "onchange";
			} else if (options.updateMode.toLowerCase() !== "onchange" &&
				options.updateMode.toLowerCase() !== "immediate") {
				throw new Error($.ig.Editor.locale.updateModeUnsupportedValue);
			}
			if (options.updateMode.toLowerCase() === "onchange") {

				//In that case the model is updated on valueChanged event
				on("ignumericeditorvaluechanged", function (event, args) {
					if (ko.isObservable(valueAccessor().value)) {
						valueAccessor().value(args.newValue);
					} else {
						updatePropertyValue(element, "igNumericEditor", viewModel, args.newValue);
					}
				});
			} else {

				//In that case the model is updated on textChanged event
				on("ignumericeditortextchanged", function (event, args) {
					args.owner._processValueChanging(args.text);
					editor.data("igNumericEditor")._doNotUpdate = true;
					if (ko.isObservable(valueAccessor().value)) {
						// #2530: for the same value Knockout calls no update, and the mark would skip the next one.
						if (valueAccessor().value.peek() === args.owner.value()) {
							delete editor.data("igNumericEditor")._doNotUpdate;
						}
						valueAccessor().value(args.owner.value());
					} else {
						updatePropertyValue(element, "igNumericEditor", viewModel, args.owner.value());
					}
				});
			}
		},
		update: function (element, valueAccessor) {
			var value, current, editor = $(element);
			if (!editorIsAlive(element)) {
				return;
			}
			value = ko.utils.unwrapObservable(valueAccessor().value);

			// Related to #695. Editors should allow empty string.
			// N.A. August 14th, 2017 #1078: Allow setting null values.
			if (value !== "" && value !== null) {
				// K.D. Good!
				if (isNaN(value)) {
					value = undefined;
				} else {
					// I.G. 16/1/2017 #695 Fix igNumericEditor 'Focusing the widget causes it's value to be multiplied by 10000 when using regional "de-DE"'
					value = parseFloat(value);
				}
			}

			current = editor.igNumericEditor("value");
			if (current !== value && !editor.data("igNumericEditor")._doNotUpdate) {
				editor.igNumericEditor("value", value);
			}
			delete editor.data("igNumericEditor")._doNotUpdate;
		}
	};
	ko.bindingHandlers.igCurrencyEditor = {
		init: function (element, valueAccessor, allBindingsAccessor, viewModel) {
			var editor = $(element), options, on;
			options = $.extend({}, valueAccessor());
			options.value = ko.utils.unwrapObservable(options.value);
			editor.igCurrencyEditor(options);
			on = bindEditorLifetime(element, "igCurrencyEditor");
			if (options.updateMode === undefined) {
				options.updateMode = "onchange";
			} else if (options.updateMode.toLowerCase() !== "onchange" &&
				options.updateMode.toLowerCase() !== "immediate") {
				throw new Error($.ig.Editor.locale.updateModeUnsupportedValue);
			}
			if (options.updateMode.toLowerCase() === "onchange") {

				//In that case the model is updated on valueChanged event
				on("igcurrencyeditorvaluechanged", function (event, args) {
					if (ko.isObservable(valueAccessor().value)) {
						valueAccessor().value(args.newValue);
					} else {
						updatePropertyValue(element, "igCurrencyEditor", viewModel, args.newValue);
					}
				});
			} else {

				//In that case the model is updated on textChanged event
				on("igcurrencyeditortextchanged", function (event, args) {
					args.owner._processValueChanging(args.text);
					editor.data("igCurrencyEditor")._doNotUpdate = true;
					if (ko.isObservable(valueAccessor().value)) {
						// #2530: for the same value Knockout calls no update, and the mark would skip the next one.
						if (valueAccessor().value.peek() === args.owner.value()) {
							delete editor.data("igCurrencyEditor")._doNotUpdate;
						}
						valueAccessor().value(args.owner.value());
					} else {
						updatePropertyValue(element, "igCurrencyEditor", viewModel, args.owner.value());
					}
				});
			}
		},
		update: function (element, valueAccessor) {
			var value, current, editor = $(element);
			if (!editorIsAlive(element)) {
				return;
			}
			value = ko.utils.unwrapObservable(valueAccessor().value);

			// Related to #695. Editors should allow empty string.
			// N.A. August 14th, 2017 #1078: Allow setting null values.
			if (value !== "" && value !== null) {
				if (isNaN(value)) {
					value = undefined;
				} else {
					// I.G. 16/1/2017 #695 Fix igCurrencyEditor 'Focusing the widget causes it's value to be multiplied by 10000 when using regional "de-DE"'
					value = parseFloat(value);
				}
			}
			current = editor.igCurrencyEditor("value");
			if (current !== value && !editor.data("igCurrencyEditor")._doNotUpdate) {
				editor.igCurrencyEditor("value", value);
			}
			delete editor.data("igCurrencyEditor")._doNotUpdate;
		}
	};
	ko.bindingHandlers.igPercentEditor = {
		init: function (element, valueAccessor, allBindingsAccessor, viewModel) {
			var editor = $(element), options, on;
			options = $.extend({}, valueAccessor());
			options.value = ko.utils.unwrapObservable(options.value);
			editor.igPercentEditor(options);
			on = bindEditorLifetime(element, "igPercentEditor");
			if (options.updateMode === undefined) {
				options.updateMode = "onChange";
			} else if (options.updateMode.toLowerCase() !== "onchange" &&
				options.updateMode.toLowerCase() !== "immediate") {
				throw new Error($.ig.Editor.locale.updateModeUnsupportedValue);
			}
			if (options.updateMode.toLowerCase() === "onchange") {

				//In that case the model is updated on valueChanged event
				on("igpercenteditorvaluechanged", function (event, args) {
					if (ko.isObservable(valueAccessor().value)) {
						valueAccessor().value(args.newValue);
					} else {
						updatePropertyValue(element, "igPercentEditor", viewModel, args.newValue);
					}
				});
			} else {

				//In that case the model is updated on textChanged event
				on("igpercenteditortextchanged", function (event, args) {
					args.owner._processValueChanging(args.text);
					editor.data("igPercentEditor")._doNotUpdate = true;
					if (ko.isObservable(valueAccessor().value)) {
						// #2530: for the same value Knockout calls no update, and the mark would skip the next one.
						if (valueAccessor().value.peek() === args.owner.value()) {
							delete editor.data("igPercentEditor")._doNotUpdate;
						}
						valueAccessor().value(args.owner.value());
					} else {
						updatePropertyValue(element, "igPercentEditor", viewModel, args.owner.value());
					}
				});
			}
		},
		update: function (element, valueAccessor) {
			var value, current, editor = $(element);
			if (!editorIsAlive(element)) {
				return;
			}
			value = ko.utils.unwrapObservable(valueAccessor().value);

			// Related to #695. Editors should allow empty string.
			// N.A. August 14th, 2017 #1078: Allow setting null values.
			if (value !== "" && value !== null) {
				if (isNaN(value)) {
					value = undefined;
				} else {
					// I.G. 16/1/2017 #695 '[igPercentEditor] Focusing the widget causes it's value to be multiplied by 10000 when using regional "de-DE"'
					value = parseFloat(value);
				}
			}
			current = editor.igPercentEditor("value");
			if (current !== value && !editor.data("igPercentEditor")._doNotUpdate) {
				editor.igPercentEditor("value", value);
			}
			delete editor.data("igPercentEditor")._doNotUpdate;
		}
	};
	ko.bindingHandlers.igMaskEditor = {
		init: function (element, valueAccessor, allBindingsAccessor, viewModel) {
			var editor = $(element), options, on;
			options = $.extend({}, valueAccessor());
			options.value = ko.utils.unwrapObservable(options.value);
			editor.igMaskEditor(options);
			on = bindEditorLifetime(element, "igMaskEditor");
			if (options.updateMode === undefined) {
				options.updateMode = "onChange";
			} else if (options.updateMode.toLowerCase() !== "onchange" &&
				options.updateMode.toLowerCase() !== "immediate") {
				throw new Error($.ig.Editor.locale.updateModeUnsupportedValue);
			}
			if (options.updateMode.toLowerCase() === "onchange") {

				//In that case the model is updated on valueChanged event
				on("igmaskeditorvaluechanged", function (event, args) {
					if (ko.isObservable(valueAccessor().value)) {
						valueAccessor().value(args.newValue);
					} else {
						updatePropertyValue(element, "igMaskEditor", viewModel, args.newValue);
					}
				});
			} else {

				//In that case the model is updated on textChanged event
				throw new Error($.ig.Editor.locale.updateModeNotSupported);
			}
		},
		update: function (element, valueAccessor) {
			var value, current, editor = $(element);
			if (!editorIsAlive(element)) {
				return;
			}
			value = ko.utils.unwrapObservable(valueAccessor().value);
			current = editor.igMaskEditor("value");
			if (current !== value) {
				editor.igMaskEditor("value", value);
			}
		}
	};
	ko.bindingHandlers.igCheckboxEditor = {
		init: function (element, valueAccessor, allBindingsAccessor, viewModel) {
			var editor = $(element), options, on;
			options = $.extend({}, valueAccessor());
			options.checked = ko.utils.unwrapObservable(options.checked);
			editor.igCheckboxEditor(options);
			on = bindEditorLifetime(element, "igCheckboxEditor");
			if (options.updateMode === undefined) {
				options.updateMode = "onchange";
			} else if (options.updateMode.toLowerCase() !== "onchange" &&
				options.updateMode.toLowerCase() !== "immediate") {
				throw new Error($.ig.Editor.locale.updateModeUnsupportedValue);
			}

			//In that case the model is updated on valueChanged event
			on("igcheckboxeditorvaluechanged", function (event, args) {
				if (ko.isObservable(valueAccessor().checked)) {
					valueAccessor().checked(args.newState);
				} else {
					updatePropertyValue(element, "igCheckboxEditor", viewModel, args.newState, "checked");
				}
			});
		},
		update: function (element, valueAccessor) {
			var value, current, editor = $(element);
			if (!editorIsAlive(element)) {
				return;
			}
			if (ko.isObservable(valueAccessor().checked)) {
				value = ko.utils.unwrapObservable(valueAccessor().checked());
			} else {
				return;
			}

			// DD - December 13th, 2017 - #1437
			// Use the checked option instead of the value, because it is not always synched with the checked state.
			current = editor.igCheckboxEditor("option", "checked");
			if (current !== value) {
				editor.igCheckboxEditor("option", "checked", value);
			}
		}
	};
	ko.bindingHandlers.igTimePicker = {
		init: function (element, valueAccessor, allBindingsAccessor, viewModel) {
			var editor = $(element), options, on;
			options = $.extend({}, valueAccessor());
			options.value = ko.utils.unwrapObservable(options.value);
			editor.igTimePicker(options);
			on = bindEditorLifetime(element, "igTimePicker");
			if (options.updateMode === undefined) {
				options.updateMode = "onchange";
			} else if (options.updateMode.toLowerCase() !== "onchange" &&
				options.updateMode.toLowerCase() !== "immediate") {
				throw new Error($.ig.Editor.locale.updateModeUnsupportedValue);
			}
			if (options.updateMode.toLowerCase() === "onchange") {

				//In that case the model is updated on valueChanged event
				on("igtimepickervaluechanged", function (event, args) {
					if (ko.isObservable(valueAccessor().value)) {
						valueAccessor().value(args.owner.value());
					} else {
						updatePropertyValue(element, "igTimePicker", viewModel, args.owner.value());
					}
				});
			} else {
				throw new Error($.ig.Editor.locale.updateModeNotSupported);
			}
		},
		update: function (element, valueAccessor) {
			var value, current, editor = $(element), parsedDate;
			if (!editorIsAlive(element)) {
				return;
			}
			value = ko.utils.unwrapObservable(valueAccessor().value);

			if (value === null || value === undefined || value === "") {
				editor.igTimePicker("value", value);
			} else {
				current = editor.igTimePicker("value");
				parsedDate = new Date(value);
				if (current !== parsedDate) {
					editor.igTimePicker("value", parsedDate);
				}
			}
		}
	};
	ko.bindingHandlers.igEditorDisable = {
        update: function (element, valueAccessor) {
            var disabled = valueAccessor(),
                editor = $(element),
				widgetNames = [
					"igTextEditor",
					"igNumericEditor",
					"igPercentEditor",
					"igCurrencyEditor",
					"igMaskEditor",
					"igDateEditor",
					"igDatePicker",
					"igCheckboxEditor",
					"igTimePicker"
				],
				name;

			// N.A. September 5th, 2017 #1168 Unwrap observable and using it instead of checking if it is such.
			disabled = ko.utils.unwrapObservable(disabled);
			for (name in editor.data()) {
				if ($.inArray(name, widgetNames) !== -1) {
					editor[ name ]("option", "disabled", disabled);
					break;
				}
			}
        }
    };
}));// REMOVE_FROM_COMBINED_FILES
