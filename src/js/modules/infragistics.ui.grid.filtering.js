/*!@license
 * Infragistics.Web.ClientUI Grid Sorting <build_number>
 *
 * Copyright (c) 2011-<year> Infragistics Inc.
 *
 * http://www.infragistics.com/
 *
 * Depends on:
 *	jquery-1.9.1.js
 *	jquery.ui.core.js
 *	jquery.ui.widget.js
 *	infragistics.ui.widget.js
 *	infragistics.ui.grid.framework.js
 *	infragistics.ui.grid.shared.js
 *	infragistics.ui.grid.featurechooser.js
 *	infragistics.ui.editors.js
 *	infragistics.ui.shared.js
 *	infragistics.dataSource.js
 *	infragistics.templating.js
 *	infragistics.util.js
 */

/*jscs:disable*/
/*global toStaticHTML */
(function (factory) {
	if (typeof define === "function" && define.amd) {

		// AMD. Register as an anonymous module.
		define( [
			"./infragistics.ui.grid.featurechooser",
			"./infragistics.ui.editors"
		], factory );
	} else {

		// Browser globals
		return factory(jQuery);
}
}
(function ($) {
	"use strict";
	/*
		igGridFiltering widget. The widget is pluggable to the element where the grid is instantiated and the actual igGrid object doesn't know about this
		the filtering widget just attaches its functionality to the grid
		it supports filtering dropdowns with various predefined filtering expressions based on the column type
		the widget also implements has full keyboard support with the TAB , SPACE/ENTER keys.
	*/
	$.widget("ui.igGridFiltering", $.ui.igWidget, {
		/* parentWidgetName="igGrid"*/
		/* property showing whether it should be rendered in feature chooser */
		renderInFeatureChooser: true,
		options: {
			/* type="bool" Enables or disables the filtering case sensitivity. Works only for local filtering. If true, it case sensitive filtering is performed. If false, filtering is case insensitive.
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features: [
					{
						name : "Filtering",
						caseSensitive : true
					}
				]
			});

			// Get
			var caseSensitive = $(".selector").%%WidgetName%%("option", "caseSensitive");

			// Set
			$(".selector").%%WidgetName%%("option", "caseSensitive", true);
			```
			*/
			caseSensitive: false,
			/* type="bool" Enable/disable footer visibility with summary info about the filter.
			When false, the filter summary row (in the footer) will only be visible when paging is enabled (or some other feature that renders a footer).
			When true, the filter summary row will only be visible when a filter is applied i.e. it's not visible by default.
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features: [
					{
						name : "Filtering",
						filterSummaryAlwaysVisible : false
					}
				]
			});

			// Get
			var showSummary = $(".selector").%%WidgetName%%("option", "filterSummaryAlwaysVisible");

			// Set
			$(".selector").%%WidgetName%%("option", "filterSummaryAlwaysVisible", false);
			```
			*/
			filterSummaryAlwaysVisible: true,
			/* type="bool" Render in [Feature Chooser](http://www.igniteui.com/help/iggrid-feature-chooser) 
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features: [
					{
						name : "Filtering",
						renderFC: false
					}
				]
			});

			// Get
			var filteringRenderFC = $(".selector").%%WidgetName%%("option", "renderFC");

			// Set
			$(".selector").%%WidgetName%%("option", "renderFC", false);
			```
			*/
			renderFC: true,
			/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release.
				Summary template that will appear in the bottom left corner of the footer. Has the format '${matches} matching records'. Use option [locale.filterSummaryTemplate](ui.iggridfiltering#options:locale.filterSummaryTemplate).
			*/
			filterSummaryTemplate: undefined,
			/*
				type="linear|none" Type of animations for the column filter dropdowns.
				linear type="string" The column filtering drop downs are shown with a linear animation.
				none type="string" No animation is used when showing the filtering drop downs.
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features: [
					{
						name : "Filtering",
						filterDropDownAnimations : "none"
					}
				]
			});

			// Get
			var animation = $(".selector").%%WidgetName%%("option", "filterDropDownAnimations");

			// Set
			$(".selector").%%WidgetName%%("option", "filterDropDownAnimations", "none");
			```
			*/
			filterDropDownAnimations: "linear",
			/* type="number" Animation duration in milliseconds for the [filterDropDownAnimations](ui.iggridfiltering#options:filterDropDownAnimations). 
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features: [
					{
						name : "Filtering",
						filterDropDownAnimationDuration : 300
					}
				]
			});

			// Get
			var duration = $(".selector").%%WidgetName%%("option", "filterDropDownAnimationDuration");

			// Set
			$(".selector").%%WidgetName%%("option", "filterDropDownAnimationDuration", 300);
			```
			*/
			filterDropDownAnimationDuration: 500,
			/* type="string|number" Width of the column filter dropdowns.
				```
				// Initialize
				$(".selector").%%ParentWidgetName%%({
					features: [
						{
							name : "Filtering",
							filterDropDownWidth : 100
						}
					]
				});

				// Get
				var width = $(".selector").%%WidgetName%%("option", "filterDropDownWidth");

				// Set
				$(".selector").%%WidgetName%%("option", "filterDropDownWidth", 100);
				```
				string type="string" The width in pixels (0px)
				number type="number" The width in pixels as a number (0)
			*/
			filterDropDownWidth: 0,
			/* type="object" Height of the column filter dropdowns.
				```
				// Initialize
				$(".selector").%%ParentWidgetName%%({
					features: [
						{
							name : "Filtering",
							filterDropDownHeight : 30
						}
					]
				});

				// Get
				var height = $(".selector").%%WidgetName%%("option", "filterDropDownHeight");

				// Set
				$(".selector").%%WidgetName%%("option", "filterDropDownHeight", 30);
				```
				string type="string" The height of the column filter dropdowns in pixels (0px).
				number type="number" The height of the column filter dropdowns in pixels as a number (0).
			*/
			filterDropDownHeight: 0,
			/* type="string" URL key name that specifies how the filtering expressions will be encoded for remote requests, e.g. &filter('col') = startsWith. Default is OData.
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features: [
					{
						name : "Filtering",
						filterExprUrlKey : "filter"
					}
				]
			});

			// Get
			var key = $(".selector").%%WidgetName%%("option", "filterExprUrlKey");

			// Set
			$(".selector").%%WidgetName%%("option", "filterExprUrlKey", "filter");
			```
			*/
			filterExprUrlKey: null,
			/* type="true|false" Enable/disable filter icons visibility.
				```
				// Initialize
				$(".selector").%%ParentWidgetName%%({
					features: [
						{
							name : "Filtering",
							filterDropDownItemIcons : false
						}
					]
				});

				// Get
				var showIcons = $(".selector").%%WidgetName%%("option", "filterDropDownItemIcons");

				// Set
				$(".selector").%%WidgetName%%("option", "filterDropDownItemIcons", false);
				```
				true type="bool" All predefined filters in the filter dropdowns will have icons rendered in front of the text.
				false type="bool" No icons will be rendered.
			*/
			filterDropDownItemIcons: true,
			/* type="array" A list of column settings that specifies custom filtering options on a per column basis. 
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features: [
					{
						name : "Filtering",
						columnSettings : [
							{
								columnKey: "ProductDescription", 
								condition: "endsWith"
							}
						]
					}
				]
			});

			// Get
			var colSettings = $(".selector").%%WidgetName%%("option", "columnSettings");

			// Set
			$(".selector").%%WidgetName%%("option", "columnSettings", 
				[{columnKey: "ProductDescription", 
					condition: "endsWith"
				}]
			);
			```
			*/
			columnSettings: [
				{
					/* type="string" Identifies the grid column by key. Either key or index must be set in every column setting. 
					```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								columnSettings : [
									{
										columnKey: "ProductDescription", 
										allowFiltering: false
									}
								]
							}
						]
					});

					//Get
					var colSettings = $(".selector").%%WidgetName%%("option", "columnSettings");
					var colKey = colSettings[0].columnKey;
					```
					*/
					columnKey: null,
					/* type="text|mask|date|datepicker|timepicker|numeric|checkbox|currency|percent|combo|rating" Specifies the type of editor to use for the column.
					```
						//Initialize
						$("#grid").%%ParentWidgetName%%({
							features: [
								{
									name: "Filtering",
									columnSettings: [
										{
											columnKey : "BirthDate",
											editorType: "datepicker"
										}
									]
								}
							]
						});

						//Get
						var columnSettings = $("#grid").%%WidgetName%%("option", "columnSettings")[0].editorType;

						//Set
						$("#grid").%%WidgetName%%("option", "columnSettings", columnSettings);
					```
						text type="string" An igTextEditor will be created
						mask type="string" An igMaskEditor will be created
						date type="string" An igDateEditor will be created
						datepicker type="string" An igDatePicker will be created
						timepicker type="string" An igTimePikcer will be created
						numeric type="string" An igNumericEditor will be created
						checkbox type="string" An igCheckboxEditor will be created
						currency type="string" An igCurrencyEditor will be created
						percent type="string" An igPercentEditor will be created
						combo type="string" An igCombo editor is created. Both the JS and CSS files used by ui.igCombo should be available.
						rating type="string" An igRating editor is created. Both the JS and CSS files used by ui.igRating should be available.
					*/
					editorType: null,
					/* type="object" Specifies а custom editor provider instance. More information about editor providers can be found [here](http://www.igniteui.com/help/implementing-custom-editor-provider) and [here](http://www.igniteui.com/help/working-with-combo-editor-provider).
						It should either extend $.ig.EditorProvider or have definitions for the following methods:
						$.ig.EditorProvider = $.ig.EditorProvider|| $.ig.EditorProvider.extend({
							createEditor: function (callbacks, key, editorOptions, tabIndex, format, element) {},
							attachErrorEvents: function (errorShowing, errorShown, errorHidden) {},
							getEditor: function () {},
							refreshValue: function () {},
							getValue: function () {},
							setValue: function (val) {},
							setSize: function (width, height) {},
							setFocus: function () {},
							removeFromParent: function () {},
							destroy: function () {},
							validator: function () {},
							validate: function (noLabel) {},
							isValid: function () {}
						});
						```
							// This editor provider demonstrates how to wrap HTML 5 number INPUT into editor provider for the %%WidgetName%%
							$.ig.EditorProviderNumber = $.ig.EditorProviderNumber || $.ig.EditorProvider.extend({
								// initialize the editor
								createEditor: function (callbacks, key, editorOptions, tabIndex, format, element) {
									element = element || $('<input type="number" />');
									// call parent createEditor
									this._super(callbacks, key, editorOptions, tabIndex, format, element);

									element.on("keydown", $.proxy(this.keyDown, this));
									element.on("change", $.proxy(this.change, this));

									this.editor = {};
									this.editor.element = element;
										return element;
								},
								keyDown: function(evt) {
									var ui = {};
									ui.owner = this.editor.element;
									ui.owner.element = this.editor.element;
									this.callbacks.keyDown(evt, ui, this.columnKey);
									// enable "Done" button only for numeric character
									if ((evt.keyCode >= 48 && evt.keyCode <= 57) || (evt.keyCode >= 96 && evt.keyCode <= 105)) {
										this.callbacks.textChanged(evt, ui, this.columnKey);
									}
								},
								change: function (evt) {
									var ui = {};
									ui.owner = this.editor.element;
									ui.owner.element = this.editor.element;
									this.callbacks.textChanged(evt, ui, this.columnKey);
								},
								// get editor value
								getValue: function () {
									return parseFloat(this.editor.element.val());
								},
								// set editor value
								setValue: function (val) {
									return this.editor.element.val(val || 0);
								},
								// size the editor into the TD cell
								setSize: function (width, height) {
									this.editor.element.css({
									width: width - 2,
									height: height - 2,
									borderWidth: "1px",
									backgroundPositionY: "9px"
								});
								},
								// focus the editor
								setFocus: function () {
									this.editor.element.select();
								},
								// validate the editor
								validator: function () {
									// no validator
									return null;
								},
								// destroy the editor
								destroy: function () {
									this.editor.remove();
								}
							});

							//Initialize
							$("#grid").%%ParentWidgetName%%({
								features: [
									{
										name: "Filtering",
										columnSettings: [
											{
												columnKey : "SafetyStockLevel",
												editorProvider: new $.ig.EditorProviderNumber()
											}
										]
									}
								]
							});

							//Get
							var columnSettings = $("#grid").%%WidgetName%%("option", "columnSettings")[0].editorProvider;
						```
					*/
					editorProvider: null,
					/* type="object" Specifies options to initialize the corresponding editor with.
					```
						//Initialize
						$("#grid").%%ParentWidgetName%%({
							features: [
								{
									name: "Filtering",
									columnSettings: [
										{
											columnKey : "Name",
											editorType: "text",
											editorOptions: {
												buttonType: "dropdown",
												listItems: names,
												readOnly: true
											}
										}
									]
								}
							]
						});

						//Get
						var columnSettings = $("#grid").%%WidgetName%%("option", "columnSettings")[0].editorOptions;

						//Set
						$("#grid").%%WidgetName%%("option", "columnSettings", columnSettings);
					```
					*/
					editorOptions: null,
					/* type="number" Identifies the grid column by index. Either key or index must be set in every column setting. 
					```
					// Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								columnSettings : [
									{
										columnIndex: 0,
										allowFiltering: false
									}
								]
							}
						]
					});

					// Get
					var colSettings = $(".selector").%%WidgetName%%("option", "columnSettings");
					var colIndex = colSettings[0].columnIndex;
					```
					*/
					columnIndex: null,
					/* type="bool" Enables/disables filtering for the column. 
					```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								columnSettings : [
									{
										columnKey: "ProductDescription", 
										allowFiltering: false
									}
								]
							}
						]
					});

					//Get
					var colSettings = $(".selector").%%WidgetName%%("option", "columnSettings");
					var filterAllowed = colSettings[0].allowFiltering;

					// Set
					$(".selector").%%WidgetName%%("option", "columnSettings", colSettings);
					```
					*/
					allowFiltering: true,
					/* type="empty|notEmpty|null|notNull|equals|doesNotEqual|startsWith|contains|doesNotContain|endsWith|greaterThan|lessThan|greaterThanOrEqualTo|lessThanOrEqualTo|true|false|on|notOn|before|after|today|yesterday|thisMonth|lastMonth|nextMonth|thisYear|nextYear|lastYear|at|notAt|atBefore|atAfter" Initial filtering condition for the column.
					```
					// Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								columnSettings : [
									{
										columnKey: "ProductDescription", 
										condition: "startsWith"
									}
								]
							}
						]
					});

					// Get
					var colSettings = $(".selector").%%WidgetName%%("option", "columnSettings");
					var condition = colSettings[0].condition;

					// Set
					$(".selector").%%WidgetName%%("option", "columnSettings", colSettings);
					```
					empty type="string"
					notEmpty type="string"
					null type="string"
					notNull type="string"
					equals type="string"
					doesNotEqual type="string"
					startsWith type="string"
					contains type="string"
					doesNotContain type="string"
					endsWith type="string"
					greaterThan type="string"
					lessThan type="string"
					greaterThanOrEqualTo type="string"
					lessThanOrEqualTo type="string"
					true type="bool"
					false type="bool"
					on type="string"
					notOn type="string"
					before type="string"
					after type="string"
					today type="string"
					yesterday type="string"
					thisMonth type="string"
					lastMonth type="string"
					nextMonth type="string"
					thisYear type="string"
					nextYear type="string"
					lastYear type="string"
					at type="string"
					notAt type="string"
					atBefore type="string"
					atAfter type="string"
					*/
					condition: null,
					/* type="array" An array of strings that determine which [conditions](ui.iggridfiltering#options:columnSettings.condition) to display for this column. 
					```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								columnSettings : [{
									columnKey: "ProductNumber",
									conditionList: ["startsWith", "contains"]
								}]
							}
						]
					});

					//Get
					var conditionList = $(".selector").%%WidgetName%%("option", "columnSettings")[2].conditionList;
					```
					*/
					conditionList: [],
					/* type="object" Initial filtering expressions - if set they will be applied on initialization together with the preset [condition](ui.iggridfiltering#options:columnSettings.condition). 
					```
					// Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								columnSettings : [
									{
										columnKey: "Name", 
										defaultExpressions: [
											{ expr: "B", cond: "startsWith" }
										]
									}
								]
							}
						]
					});

					// Get
					var defaultExpressions = $(".selector").%%WidgetName%%("option", "columnSettings")[0].defaultExpressions;
					```
					*/
					defaultExpressions: [],
					/* type="object" An object used to specify custom filtering conditions as objects for this column.
					```
					// Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								columnSettings : [{
									columnKey: "ProductNumber",
									customConditions: {
										BE: {
											labelText: "BE",
											expressionText: "BE-####",
											requireExpr: false,
											filterFunc: filterProductNumber
										},
										CA: {
											labelText: "CA",
											expressionText: "CA-####",
											requireExpr: false,
											filterFunc: filterProductNumber1
										}
									}
								}]
							}
						]
					});

					function filterProductNumber(value, expression, dataType, ignoreCase, preciseDateFormat) {
						return value.startsWith("BE");
					}

					function filterProductNumber1(value, expression, dataType, ignoreCase, preciseDateFormat) {
						return value.startsWith("CA");
					}
					// Get
					var customConditions = $(".selector").%%WidgetName%%("option", "columnSettings")[2].customConditions;
					```
					labelText type="string" The label as it will appear in the column's condition dropdown.
					expressionText type="string" The text to display in the editor when requireExpr is false.
					requireExpr type="bool" If this condition requires the user to input a filtering expression.
					filterImgIcon type="string" Class applied to the dropdown item when in simple mode.
					filterFunc type="function" The custom comparing filter function. Signature: function (value, expression, dataType, ignoreCase, preciseDateFormat).
					*/
					customConditions: null,
					/* type="string" Specifies the template to use for a visual label that then appears on top of each filtering editor. By default no label is created.
						The template context has the following signature: { column: <column object>, settings: <column seettings object> } 
					```
					// Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								columnSettings : [{
									columnKey: "ProductNumber",
									filterCellLabelTemplate: "Please enter a ${column.dataType}"
								}]
							}
						]
					});

					//Get
					var colSettings = $(".selector").%%WidgetName%%("option", "columnSettings");
					var template = colSettings[0].filterCellLabelTemplate;

					// Set
					$(".selector").%%WidgetName%%("option", "columnSettings", colSettings);
					```
					*/
					filterCellLabelTemplate: null
				}
			],
			/* type="remote|local" Type of filtering. Delegates all filtering functionality to the [$.ig.DataSource](ig.datasource).
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features: [
					{
						name : "Filtering",
						type : "local"
					}
				]
			});

			// Get
			var filterType = $(".selector").%%WidgetName%%("option", "type");
			```
			remote type="string" Filtering is performed by a remote end-point.
			local type="string" Filtering is performed locally by the [$.ig.DataSource](ig.datasource).
			 */
			type: null,
			/* type="number" Time in milliseconds for which widget will wait between keystrokes before sending filtering requests. 
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features: [
					{
						name : "Filtering",
						filterDelay : 1000
					}
				]
			});

			// Get
			var delay = $(".selector").%%WidgetName%%("option", "filterDelay");

			// Set
			$(".selector").%%WidgetName%%("option", "filterDelay", 1000);
			```
			*/
			filterDelay: 500,
			/* type="simple|advanced" Default is 'simple' for non-virtualized grids, and 'advanced' when [virtualization](ui.iggrid#options:virtualization) is enabled.
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features: [
					{
						name : "Filtering",
						mode : "advanced"
					}
				]
			});

			// Get
			var filterMode = $(".selector").%%WidgetName%%("option", "mode");

			// Set
			$(".selector").%%WidgetName%%("option", "mode", "advanced");
			```
				simple type="string" Renders just a filter row.
				advanced type="string" Allows to configure multiple filters from a dialog - Excel style.
			*/
			mode: null,
			/* type="bool" Defines whether to render editors in advanced [mode](ui.iggridfiltering#options:mode). If false, no editors will be rendered in the advanced [mode](ui.iggridfiltering#options:mode). 
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features: [
					{
						name : "Filtering",
						advancedModeEditorsVisible : true
					}
				]
			});

			// Get
			var editorsVisible = $(".selector").%%WidgetName%%("option", "advancedModeEditorsVisible");

			// Set
			$(".selector").%%WidgetName%%("option", "advancedModeEditorsVisible", true);
			```
			*/
			advancedModeEditorsVisible: false,
			/* type="left|right" Location of the advanced filtering button when [advancedModeEditorsVisible](ui.iggridfiltering#options:advancedModeEditorsVisible) is false (i.e. when the button is rendered in the header).
				```
				// Initialize
				$(".selector").%%ParentWidgetName%%({
					features: [
						{
							name : "Filtering",
							advancedModeHeaderButtonLocation : "right"
						}
					]
				});

				// Get
				var location = $(".selector").%%WidgetName%%("option", "advancedModeHeaderButtonLocation");

				// Set
				$(".selector").%%WidgetName%%("option", "advancedModeHeaderButtonLocation", "right");
				```
			left type="string"
			right type="string"
			*/
			advancedModeHeaderButtonLocation: "left",
			/* type="string|number" Default filter dialog width (used for Advanced filtering [mode](ui.iggridfiltering#options:mode)).
				```
				// Initialize
				$(".selector").%%ParentWidgetName%%({
					features: [
						{
							name : "Filtering",
							filterDialogWidth : 500
						}
					]
				});

				// Get
				var width = $(".selector").%%WidgetName%%("option", "filterDialogWidth");

				// Set
				$(".selector").%%WidgetName%%("option", "filterDialogWidth", 500);
				```
				string type="string" The dialog window width in pixels (500px).
				number type="number" The dialog window width in pixels as a number (500).
			*/
			filterDialogWidth: 500,
			/* type="string|number" default filter dialog height (used for Advanced filtering [mode](ui.iggridfiltering#options:mode)).
				```
				// Initialize
				$(".selector").%%ParentWidgetName%%({
					features: [
						{
							name : "Filtering",
							filterDialogHeight : 30
						}
					]
				});

				// Get
				var height = $(".selector").%%WidgetName%%("option", "filterDialogHeight");

				// Set
				$(".selector").%%WidgetName%%("option", "filterDialogHeight", 30);
				```
				string type="string" The dialog window height in pixels (350px).
				number type="number" The dialog window height in pixels as a number (350).
			*/
			filterDialogHeight: 340,
			/* type="string|number" Width of the filtering condition dropdowns in the advanced filter dialog.
				```
				// Initialize
				$(".selector").%%ParentWidgetName%%({
					features: [
						{
							name : "Filtering",
							filterDialogFilterDropDownDefaultWidth : 100
						}
					]
				});

				// Get
				var width = $(".selector").%%WidgetName%%("option", "filterDialogFilterDropDownDefaultWidth");

				// Set
				$(".selector").%%WidgetName%%("option", "filterDialogFilterDropDownDefaultWidth", 100);
				```
				string type="string" The filtering condition dropdowns width in pixels (80px).
				number type="number" The filtering condition dropdowns width in pixels as a number (80).
			*/
			filterDialogFilterDropDownDefaultWidth: 150,
			/* type="string|number" Width of the filtering expression input boxes in the advanced filter dialog.
				```
				// Initialize
				$(".selector").%%ParentWidgetName%%({
					features: [
						{
							name : "Filtering",
							filterDialogExprInputDefaultWidth : 100
					    }
					]
				});

				// Get
				var width = $(".selector").%%WidgetName%%("option", "filterDialogExprInputDefaultWidth");

				// Set
				$(".selector").%%WidgetName%%("option", "filterDialogExprInputDefaultWidth", 100);
				```
				string type="string" The filtering expression input boxes width in pixels (80px).
				number type="number" The filtering expression input boxes width in pixels as a number (80).
			*/
			filterDialogExprInputDefaultWidth: 100,
			/* type="string|number" Width of the column chooser dropdowns in the advanced filter dialog.
				```
				// Initialize
				$(".selector").%%ParentWidgetName%%({
					features: [
						{
							name : "Filtering",
							filterDialogColumnDropDownDefaultWidth : 100
					    }
					]
				});

				// Get
				var width = $(".selector").%%WidgetName%%("option", "filterDialogColumnDropDownDefaultWidth");

				// Set
				$(".selector").%%WidgetName%%("option", "filterDialogColumnDropDownDefaultWidth", 100);
				```
				string type="string" The column chooser dropdowns width in pixels (80px).
				number type="number" The column chooser dropdowns width in pixels  as a number (80).
			*/
			filterDialogColumnDropDownDefaultWidth: null,
			/* type="bool" Enable/disable filter button visibility. If false, no filter dropdown buttons will be rendered and a predefined list of filters will not be rendered for the columns.
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features: [
					{
						name : "Filtering",
						renderFilterButton : false
					}
				]
			});

			// Get
			var showButton = $(".selector").%%WidgetName%%("option", "renderFilterButton");

			// Set
			$(".selector").%%WidgetName%%("option", "renderFilterButton", false);
			```
			*/
			renderFilterButton: true,
			/* type="left|right" The filtering button for filter dropdowns can be rendered either on the left of the filter editor, or on the right.
				```
				// Initialize
				$(".selector").%%ParentWidgetName%%({
					features: [
						{
							name : "Filtering",
							filterButtonLocation : "right"
						}
					]
				});

				// Get
				var location = $(".selector").%%WidgetName%%("option", "filterButtonLocation");

				// Set
				$(".selector").%%WidgetName%%("option", "filterButtonLocation", "right");
				```
				left type="string" The button is rendered on the left.
				right type="string" The button is rendered on the right.
			*/
			filterButtonLocation: "left",
			/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release.
				List of configurable and localized null texts that will be used for the filter editors. Use option [locale](ui.iggridfiltering#options:locale).
			*/
			nullTexts: {
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release.*/
				"startsWith": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"endsWith": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"contains": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"doesNotContain": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"equals": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"doesNotEqual": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"greaterThan": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"lessThan": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"greaterThanOrEqualTo": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"lessThanOrEqualTo": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"on": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"notOn": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"after": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"before": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"thisMonth": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"lastMonth": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"nextMonth": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"thisYear": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"lastYear": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"nextYear": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"empty": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"notEmpty": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"null": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"notNull": undefined
			},
			/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release.
			A list of configurable and localized labels that are used for the predefined filtering conditions in the filter dropdowns. Use option [locale](ui.iggridfiltering#options:locale).*/
			labels: {
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				noFilter: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				clear: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				startsWith: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				endsWith: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				contains: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				doesNotContain: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				equals: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				doesNotEqual: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				greaterThan: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				lessThan: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				greaterThanOrEqualTo: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				lessThanOrEqualTo: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				trueLabel: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				falseLabel: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				after: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				before: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				today: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				yesterday: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				thisMonth: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				lastMonth: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				nextMonth: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				thisYear: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				lastYear: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				nextYear: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				on: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				notOn: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				advancedButtonLabel: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				filterDialogCaptionLabel: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				filterDialogConditionLabel1: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				filterDialogConditionLabel2: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				filterDialogOkLabel: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				filterDialogCancelLabel: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				filterDialogAnyLabel: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				filterDialogAllLabel: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				filterDialogAddLabel: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				filterDialogErrorLabel: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				filterSummaryTitleLabel: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				filterDialogClearAllLabel: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				empty: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				notEmpty: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				nullLabel: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				notNull: undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"true": undefined,
				/* @Removed@ type="string" This option has been removed as of 2017.2 Volume release. */
				"false": undefined
			},
			/*@Removed@ type="string"This option has been removed as of 2017.2 Volume release.
			Custom tooltip template for the filter button, when a filter is applied. Use option [locale.tooltipTemplate](ui.iggridfiltering#options:locale.tooltipTemplate).*/
			tooltipTemplate: undefined,
			/*@Removed@ type="string"This option has been removed as of 2017.2 Volume release.
			Feature chooser text when filter is shown and filter [mode](ui.iggridfiltering#options:mode) is simple. Use option [locale.featureChooserText](ui.iggridfiltering#options:locale.featureChooserText).
			*/
			featureChooserText: undefined,
			/*@Removed@ type="string"This option has been removed as of 2017.2 Volume release.
			Feature chooser text when filter is hidden and filter [mode](ui.iggridfiltering#options:mode) is simple. Use option [locale.featureChooserTextHide](ui.iggridfiltering#options:locale.featureChooserTextHide).*/
			featureChooserTextHide: undefined,
			/*@Removed@ type="string"This option has been removed as of 2017.2 Volume release.
			Feature chooser text when filter [mode](ui.iggridfiltering#options:mode) is advanced. Use option [locale.featureChooserTextAdvancedFilter](ui.iggridfiltering#options:locale.featureChooserTextAdvancedFilter).*/
			featureChooserTextAdvancedFilter: undefined,
			locale: {
				/* type="string" startsWith null text that will be used for the filter editors.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { startsWithNullText : "Starts With"}
							}
						]
					});

					//Get
					var startsWithNullText = $(".selector").%%WidgetName%%("option", "locale").startsWithNullText;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {startsWithNullText : "Starts With"});
				```
				*/
				startsWithNullText: undefined,
				/* type="string" endsWith null text that will be used for the filter editors.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { endsWithNullText : "Ends With"}
							}
						]
					});

					//Get
					var endsWithNullText = $(".selector").%%WidgetName%%("option", "locale").endsWithNullText;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {endsWithNullText : "Ends With"});
				```
				*/
				endsWithNullText: undefined,
				/* type="string" contains null text that will be used for the filter editors.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { containsNullText : "Contains"}
							}
						]
					});

					//Get
					var endsWithNullText = $(".selector").%%WidgetName%%("option", "locale").containsNullText;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {containsNullText : "Contains"});
				```
				*/
				containsNullText: undefined,
				/* type="string" does not contain null text that will be used for the filter editors.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { doesNotContainNullText : "Doesn't contain"}
							}
						]
					});

					//Get
					var doesNotContainNullText = $(".selector").%%WidgetName%%("option", "locale").doesNotContainNullText;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {doesNotContainNullText : "Doesn't contain"});
				```
				*/
				doesNotContainNullText: undefined,
				/* type="string" equals null text that will be used for the filter editors.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { equalsNullText : "Equals"}
							}
						]
					});

					//Get
					var equalsNullText = $(".selector").%%WidgetName%%("option", "locale").equalsNullText;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {equalsNullText : "Equals"});
				```
				*/
				equalsNullText: undefined,
				/* type="string" does not equal null text that will be used for the filter editors.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { doesNotEqualNullText : "Equals"}
							}
						]
					});

					//Get
					var doesNotEqualNullText = $(".selector").%%WidgetName%%("option", "locale").doesNotEqualNullText;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {doesNotEqualNullText : "Equals"});
				```
				*/
				doesNotEqualNullText: undefined,
				/* type="string" greater than null text that will be used for the filter editors.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { greaterThanNullText : "Greater than"}
							}
						]
					});

					//Get
					var greaterThanNullText = $(".selector").%%WidgetName%%("option", "locale").greaterThanNullText;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {greaterThanNullText : "Greater than"});
				```
				*/
				greaterThanNullText: undefined,
				/* type="string" less than null text that will be used for the filter editors.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { lessThanNullText : "Less Than Null"}
							}
						]
					});

					//Get
					var lessThanNullText = $(".selector").%%WidgetName%%("option", "locale").lessThanNullText;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {lessThanNullText : "Less Than Null"});
				```
				*/
				lessThanNullText: undefined,
				/* type="string" greater than or equal to null text that will be used for the filter editors.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { greaterThanOrEqualToNullText : "Greater Than or Equals to"}
							}
						]
					});

					//Get
					var greaterThanOrEqualToNullText = $(".selector").%%WidgetName%%("option", "locale").greaterThanOrEqualToNullText;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {greaterThanOrEqualToNullText : "Greater Than or Equals to"});
				```
				*/
				greaterThanOrEqualToNullText: undefined,
				/* type="string" less than or equal to null text that will be used for the filter editors.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { lessThanOrEqualToNullText : "Less Than or Equals to"}
							}
						]
					});

					//Get
					var lessThanOrEqualToNullText = $(".selector").%%WidgetName%%("option", "locale").lessThanOrEqualToNullText;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {lessThanOrEqualToNullText : "Less Than or Equals to"});
				```
				*/
				lessThanOrEqualToNullText: undefined,
				/* type="string" on null text that will be used for the filter editors.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { onNullText : "On"}
							}
						]
					});

					//Get
					var onNullText = $(".selector").%%WidgetName%%("option", "locale").onNullText;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {onNullText : "On"});
				```
				*/
				onNullText: undefined,
				/* type="string" not on null text that will be used for the filter editors.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { notOnNullText : "Not On"}
							}
						]
					});

					//Get
					var notOnNullText = $(".selector").%%WidgetName%%("option", "locale").notOnNullText;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {notOnNullText : "Not On"});
				```
				*/
				notOnNullText: undefined,
				/* type="string" after null text that will be used for the filter editors.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { afterNullText : "After"}
							}
						]
					});

					//Get
					var afterNullText = $(".selector").%%WidgetName%%("option", "locale").afterNullText;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {afterNullText : "After"});
				```
				*/
				afterNullText: undefined,
				/* type="string" before null text that will be used for the filter editors.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { beforeNullText : "Before"}
							}
						]
					});

					//Get
					var beforeNullText = $(".selector").%%WidgetName%%("option", "locale").beforeNullText;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {beforeNullText : "Before"});
				```
				*/
				beforeNullText: undefined,
				/* type="string" empty null text that will be used for the filter editors.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { beforeNullText : "Before"}
							}
						]
					});

					//Get
					var beforeNullText = $(".selector").%%WidgetName%%("option", "locale").beforeNullText;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {beforeNullText : "Before"});
				```
				*/
				emptyNullText: undefined,
				/* type="string" not empty null text that will be used for the filter editors.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { notEmptyNullText : "Empty"}
							}
						]
					});

					//Get
					var notEmptyNullText = $(".selector").%%WidgetName%%("option", "locale").notEmptyNullText;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {notEmptyNullText : "Empty"});
				```
				*/
				notEmptyNullText: undefined,
				/* type="string" not empty null text that will be used for the filter editors.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { nullNullText : "Null"}
							}
						]
					});

					//Get
					var nullNullText = $(".selector").%%WidgetName%%("option", "locale").nullNullText;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {nullNullText : "Null"});
				```
				*/
				nullNullText: undefined,
				/* type="string" not empty null text that will be used for the filter editors.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { notNullNullText : "Not Null"}
							}
						]
					});

					//Get
					var notNullNullText = $(".selector").%%WidgetName%%("option", "locale").notNullNullText;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {notNullNullText : "Not Null"});
				```
				*/
				notNullNullText: undefined,
				/* type="string" 'Starts with' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { startsWithLabel : "Starts With"}
							}
						]
					});

					//Get
					var startsWithLabel = $(".selector").%%WidgetName%%("option", "locale").startsWithLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {startsWithLabel : "Starts With"});
				```
				*/
				startsWithLabel: undefined,
				/* type="string" 'Starts with' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { endsWithLabel : "Starts With"}
							}
						]
					});

					//Get
					var endsWithLabel = $(".selector").%%WidgetName%%("option", "locale").endsWithLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {endsWithLabel : "Ends With"});
				```
				*/
				endsWithLabel: undefined,
				/* type="string" 'Contains' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { containsLabel : "Contains"}
							}
						]
					});

					//Get
					var containsLabel = $(".selector").%%WidgetName%%("option", "locale").containsLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {containsLabel : "Contains"});
				```
				*/
				containsLabel: undefined,
				/* type="string" 'Does not contain' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { doesNotContainLabel : "Does not contain"}
							}
						]
					});

					//Get
					var doesNotContainLabel = $(".selector").%%WidgetName%%("option", "locale").doesNotContainLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {doesNotContainLabel : "Does not contain"});
				```
				*/
				doesNotContainLabel: undefined,
				/* type="string" 'Equals' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { equalsLabel : "Equals"}
							}
						]
					});

					//Get
					var equalsLabel = $(".selector").%%WidgetName%%("option", "locale").equalsLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {equalsLabel : "Equals"});
				```
				*/
				equalsLabel: undefined,
				/* type="string" 'Does not Equal' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { doesNotEqualLabel : "Does not Equal"}
							}
						]
					});

					//Get
					var doesNotEqualLabel = $(".selector").%%WidgetName%%("option", "locale").doesNotEqualLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {doesNotEqualLabel : "Does not Equal"});
				```
				*/
				doesNotEqualLabel: undefined,
				/* type="string" 'Greater Than' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { greaterThanLabel : "Greater Than"}
							}
						]
					});

					//Get
					var greaterThanLabel = $(".selector").%%WidgetName%%("option", "locale").greaterThanLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {greaterThanLabel : "Greater Than"});
				```
				*/
				greaterThanLabel: undefined,
				/* type="string" 'Less Than' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { lessThanLabel : "Less Than"}
							}
						]
					});

					//Get
					var lessThanLabel = $(".selector").%%WidgetName%%("option", "locale").lessThanLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {lessThanLabel : "Less Than"});
				```
				*/
				lessThanLabel: undefined,
				/* type="string" 'Greater Than or Equal' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { greaterThanOrEqualToLabel : "Greater Than or Equal"}
							}
						]
					});

					//Get
					var greaterThanOrEqualToLabel = $(".selector").%%WidgetName%%("option", "locale").greaterThanOrEqualToLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {greaterThanOrEqualToLabel : "Greater Than or Equal"});
				```
				*/
				greaterThanOrEqualToLabel: undefined,
				/* type="string" 'Less Than or Equal' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { lessThanOrEqualToLabel : "Less Than or Equal"}
							}
						]
					});

					//Get
					var lessThanOrEqualToLabel = $(".selector").%%WidgetName%%("option", "locale").lessThanOrEqualToLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {lessThanOrEqualToLabel : "Less Than or Equal"});
				```
				*/
				lessThanOrEqualToLabel: undefined,
				/* type="string" 'True' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { trueLabel : "True"}
							}
						]
					});

					//Get
					var trueLabel = $(".selector").%%WidgetName%%("option", "locale").trueLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {trueLabel : "True"});
				```
				*/
				trueLabel: undefined,
				/* type="string" 'False' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { falseLabel : "False"}
							}
						]
					});

					//Get
					var falseLabel = $(".selector").%%WidgetName%%("option", "locale").falseLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {falseLabel : "False"});
				```
				*/
				falseLabel: undefined,
				/* type="string" 'After' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { afterLabel : "After"}
							}
						]
					});

					//Get
					var afterLabel = $(".selector").%%WidgetName%%("option", "locale").afterLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {afterLabel : "After"});
				```
				*/
				afterLabel: undefined,
				/* type="string" 'Before' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { beforeLabel : "Before"}
							}
						]
					});

					//Get
					var beforeLabel = $(".selector").%%WidgetName%%("option", "locale").beforeLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {beforeLabel : "Before"});
				```
				*/
				beforeLabel: undefined,
				/* type="string" 'Today' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { todayLabel : "Today"}
							}
						]
					});

					//Get
					var todayLabel = $(".selector").%%WidgetName%%("option", "locale").todayLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {todayLabel : "Today"});
				```
				*/
				todayLabel: undefined,
				/* type="string" 'Yesterday' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { yesterdayLabel : "Yesterday"}
							}
						]
					});

					//Get
					var yesterdayLabel = $(".selector").%%WidgetName%%("option", "locale").yesterdayLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {yesterdayLabel : "Yesterday"});
				```
				*/
				yesterdayLabel: undefined,
				/* type="string" 'This Month' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { thisMonthLabel : "This Month"}
							}
						]
					});

					//Get
					var thisMonthLabel = $(".selector").%%WidgetName%%("option", "locale").thisMonthLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {thisMonthLabel : "This Month"});
				```
				*/
				thisMonthLabel: undefined,
				/* type="string" 'Last Month' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { lastMonthLabel : "Last Month"}
							}
						]
					});

					//Get
					var lastMonthLabel = $(".selector").%%WidgetName%%("option", "locale").lastMonthLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {lastMonthLabel : "Last Month"});
				```
				*/
				lastMonthLabel: undefined,
				/* type="string" 'Next Month' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { nextMonthLabel : "Next Month"}
							}
						]
					});

					//Get
					var nextMonthLabel = $(".selector").%%WidgetName%%("option", "locale").nextMonthLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {nextMonthLabel : "Next Month"});
				```
				*/
				nextMonthLabel: undefined,
				/* type="string" 'This Year' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { thisYearLabel : "This Year"}
							}
						]
					});

					//Get
					var thisYearLabel = $(".selector").%%WidgetName%%("option", "locale").thisYearLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {thisYearLabel : "This Year"});
				```
				*/
				thisYearLabel: undefined,
				/* type="string" 'Last Year' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { lastYearLabel : "Last Year"}
							}
						]
					});

					//Get
					var lastYearLabel = $(".selector").%%WidgetName%%("option", "locale").lastYearLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {lastYearLabel : "Last Year"});
				```
				*/
				lastYearLabel: undefined,
				/* type="string" 'Next Year' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { nextYearLabel : "Next Year"}
							}
						]
					});

					//Get
					var nextYearLabel = $(".selector").%%WidgetName%%("option", "locale").nextYearLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {nextYearLabel : "Next Year"});
				```
				*/
				nextYearLabel: undefined,
				/* type="string" 'At' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { atLabel : "At"}
							}
						]
					});

					//Get
					var atLabel = $(".selector").%%WidgetName%%("option", "locale").atLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {atLabel : "At"});
				```
				*/
				atLabel: undefined,
				/* type="string" 'Not at' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { notAtLabel : "Not at"}
							}
						]
					});

					//Get
					var notAtLabel = $(".selector").%%WidgetName%%("option", "locale").notAtLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {notAtLabel : "Not at"});
				```
				*/
				notAtLabel: undefined,
				/* type="string" 'At or before' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { atBeforeLabel : "At or before"}
							}
						]
					});

					//Get
					var atBeforeLabel = $(".selector").%%WidgetName%%("option", "locale").atBeforeLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {atBeforeLabel : "At or before"});
				```
				*/
				atBeforeLabel: undefined,
				/* type="string" 'At or after' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { atAfterLabel : "At or after"}
							}
						]
					});

					//Get
					var atAfterLabel = $(".selector").%%WidgetName%%("option", "locale").atAfterLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {atAfterLabel : "At or after"});
				```
				*/
				atAfterLabel: undefined,
				/* type="string" 'Clear' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { clearLabel : "Clear"}
							}
						]
					});

					//Get
					var clearLabel = $(".selector").%%WidgetName%%("option", "locale").clearLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {clearLabel : "Clear"});
				```
				*/
				clearLabel: undefined,
				/* type="string" 'No Filter' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { noFilterLabel : "No Filter"}
							}
						]
					});

					//Get
					var noFilterLabel = $(".selector").%%WidgetName%%("option", "locale").noFilterLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {noFilterLabel : "No Filter"});
				```
				*/
				noFilterLabel: undefined,
				/* type="string" 'On' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { onLabel : "On"}
							}
						]
					});

					//Get
					var onLabel = $(".selector").%%WidgetName%%("option", "locale").onLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {onLabel : "On"});
				```
				*/
				onLabel: undefined,
				/* type="string" 'Not On' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { notOnLabel : "Not On"}
							}
						]
					});

					//Get
					var notOnLabel = $(".selector").%%WidgetName%%("option", "locale").notOnLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {notOnLabel : "Not On"});
				```
				*/
				notOnLabel: undefined,
				/* type="string" 'Advance Button' label that is used for the predefined filtering conditions in the filter dropdowns.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { advancedButtonLabel : "Advance Button"}
							}
						]
					});

					//Get
					var advancedButtonLabel = $(".selector").%%WidgetName%%("option", "locale").advancedButtonLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {advancedButtonLabel : "Advance Button"});
				```
				*/
				advancedButtonLabel: undefined,
				/* type="string" Specifies the filter dialog caption label.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { filterDialogCaptionLabel : "Label"}
							}
						]
					});

					//Get
					var filterDialogCaptionLabel = $(".selector").%%WidgetName%%("option", "locale").filterDialogCaptionLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {filterDialogCaptionLabel : "Label"});
				```
				*/
				filterDialogCaptionLabel: undefined,
				/* type="string" Specifies the filter condition label.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { filterDialogConditionLabel1 : "Show records matching"}
							}
						]
					});

					//Get
					var filterDialogConditionLabel1 = $(".selector").%%WidgetName%%("option", "locale").filterDialogConditionLabel1;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {filterDialogConditionLabel1 : "Show records matching"});
				```
				*/
				filterDialogConditionLabel1: undefined,
				/* type="string" Specifies the filter condition label.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { filterDialogConditionLabel2 : " of the following criteria"}
							}
						]
					});

					//Get
					var filterDialogConditionLabel2 = $(".selector").%%WidgetName%%("option", "locale").filterDialogConditionLabel2;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {filterDialogConditionLabel2 : " of the following criteria"});
				```
				*/
				filterDialogConditionLabel2: undefined,
				/* type="string" Specifies the filter condition drop-down label.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { filterDialogConditionDropDownLabel : "Filtering condition"}
							}
						]
					});

					//Get
					var filterDialogConditionDropDownLabel = $(".selector").%%WidgetName%%("option", "locale").filterDialogConditionDropDownLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {filterDialogConditionDropDownLabel : "Filtering condition"});
				```
				*/
				filterDialogConditionDropDownLabel: undefined,
				/* type="string" Specifies the dialog's Ok button label.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { filterDialogOkLabel : "Search"}
							}
						]
					});

					//Get
					var filterDialogOkLabel = $(".selector").%%WidgetName%%("option", "locale").filterDialogOkLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {filterDialogOkLabel : "Search"});
				```
				*/
				filterDialogOkLabel: undefined,
				/* type="string" Specifies the dialog's Cancel button label.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { filterDialogCancelLabel : "Search"}
							}
						]
					});

					//Get
					var filterDialogCancelLabel = $(".selector").%%WidgetName%%("option", "locale").filterDialogCancelLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {filterDialogCancelLabel : "Search"});
				```
				*/
				filterDialogCancelLabel: undefined,
				/* type="string" Specifies the Any label for the filtering dialog.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { filterDialogAnyLabel : "Any"}
							}
						]
					});

					//Get
					var filterDialogAnyLabel = $(".selector").%%WidgetName%%("option", "locale").filterDialogAnyLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {filterDialogAnyLabel : "Any"});
				```
				*/
				filterDialogAnyLabel: undefined,
				/* type="string" Specifies the All label for the filtering dialog.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { filterDialogAllLabel : "All"}
							}
						]
					});

					//Get
					var filterDialogAllLabel = $(".selector").%%WidgetName%%("option", "locale").filterDialogAllLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {filterDialogAllLabel : "All"});
				```
				*/
				filterDialogAllLabel: undefined,
				/* type="string" Specifies the Add button label for the filtering dialog.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { filterDialogAddLabel : "Add"}
							}
						]
					});

					//Get
					var filterDialogAddLabel = $(".selector").%%WidgetName%%("option", "locale").filterDialogAddLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {filterDialogAddLabel : "Add"});
				```
				*/
				filterDialogAddLabel: undefined,
				/* type="string" Specifies the Error label for the filtering dialog.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { filterDialogErrorLabel : "You reached the maximum number of filters supported."}
							}
						]
					});

					//Get
					var filterDialogErrorLabel = $(".selector").%%WidgetName%%("option", "locale").filterDialogErrorLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {filterDialogErrorLabel : "You reached the maximum number of filters supported."});
				```
				*/
				filterDialogErrorLabel: undefined,
				/* type="string" Specifies the Close label for the filtering dialog.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { filterDialogCloseLabel : "Close"}
							}
						]
					});

					//Get
					var filterDialogCloseLabel = $(".selector").%%WidgetName%%("option", "locale").filterDialogCloseLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {filterDialogCloseLabel : "Close"});
				```
				*/
				filterDialogCloseLabel: undefined,
				/* type="string" Specifies the Filtering summary title.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { filterSummaryTitleLabel : "Search results"}
							}
						]
					});

					//Get
					var filterSummaryTitleLabel = $(".selector").%%WidgetName%%("option", "locale").filterSummaryTitleLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {filterSummaryTitleLabel : "Search results"});
				```
				*/
				filterSummaryTitleLabel: undefined,
				/* type="string" Specifies the summary template for the matching records.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { filterSummaryTemplate : "${matches} matching records"}
							}
						]
					});

					//Get
					var filterSummaryTemplate = $(".selector").%%WidgetName%%("option", "locale").filterSummaryTemplate;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {filterSummaryTemplate : "${matches} matching records"});
				```
				*/
				filterSummaryTemplate: undefined,
				/* type="string" Specifies clear all label in the filter dialog.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { filterDialogClearAllLabel : "Clear ALL"}
							}
						]
					});

					//Get
					var filterDialogClearAllLabel = $(".selector").%%WidgetName%%("option", "locale").filterDialogClearAllLabel;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {filterDialogClearAllLabel : "Clear ALL"});
				```
				*/
				filterDialogClearAllLabel: undefined,
				/* type="string" Custom tooltip template for the filter button, when a filter is applied. 
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { tooltipTemplate : "${condition} filter applied"}
							}
						]
					});

					//Get
					var tooltipTemplate = $(".selector").%%WidgetName%%("option", "locale").tooltipTemplate;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {tooltipTemplate : "${condition} filter applied"});
				```
				*/
				tooltipTemplate: undefined,
				/* type="string" Feature chooser text when filter is shown and filter [mode](ui.iggridfiltering#options:mode) is simple.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { featureChooserText : "Hide Filter"}
							}
						]
					});

					//Get
					var featureChooserText = $(".selector").%%WidgetName%%("option", "locale").featureChooserText;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {featureChooserText : "Hide Filter"});
				```
				*/
				featureChooserText: undefined,
				/* type="string" Feature chooser text when filter is hidden and filter [mode](ui.iggridfiltering#options:mode) is simple.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { featureChooserTextHide : "Hide Filter"}
							}
						]
					});

					//Get
					var featureChooserTextHide = $(".selector").%%WidgetName%%("option", "locale").featureChooserTextHide;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {featureChooserTextHide : "Hide Filter"});
				```
				*/
				featureChooserTextHide: undefined,
				/* type="string" Feature chooser text when filter [mode](ui.iggridfiltering#options:mode) is advanced.
				```
					//Initialize
					$(".selector").%%ParentWidgetName%%({
						features: [
							{
								name : "Filtering",
								locale: { featureChooserTextAdvancedFilter : "Advanced Filter"}
							}
						]
					});

					//Get
					var featureChooserTextAdvancedFilter = $(".selector").%%WidgetName%%("option", "locale").featureChooserTextAdvancedFilter;

					//Set
					$(".selector").%%WidgetName%%("option", "locale", {featureChooserTextAdvancedFilter : "Advanced Filter"});
				```
				*/
				featureChooserTextAdvancedFilter: undefined
			},
			/* type="string" Custom template for add condition area in the filter dialog. The default template is "<div><span>${label1}</span><div><input></input></div><span>${label2}</span></div>".
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features: [
					{
						name : "Filtering",
						filterDialogAddConditionTemplate: "<div><div><select></select></div><span>${label1}</span><span>${label2}</span></div>"
					}
				]
			});

			// Get
			var addConditionTemplate = $(".selector").%%WidgetName%%("option", "filterDialogAddConditionTemplate");

			// Set
			$(".selector").%%WidgetName%%("option",
										   "filterDialogAddConditionTemplate",
										   "<div><div><select></select></div><span>${label1}</span><span>${label2}</span></div>");
			```
			*/
			filterDialogAddConditionTemplate: null,
			/* type="string" Custom template for options in dropdown in add condition area in the filter dialog. The default template is "<option value='${value}'>${text}</option>"
				and it is used when [filterDialogAddConditionTemplate](ui.iggridfiltering#options:filterDialogAddConditionTemplate) is applied
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features: [
					{
						name : "Filtering",
						filterDialogAddConditionDropDownTemplate: "<option value='${text}'>${text}</option>"
					}
				]
			});

			// Get
			var dropDownTemplate = $(".selector").%%WidgetName%%("option", "filterDialogAddConditionDropDownTemplate");

			// Set
			$(".selector").%%WidgetName%%("option",
										   "filterDialogAddConditionDropDownTemplate",
										   "<option value='${text}'>${text}</option>");
			```
			*/
			filterDialogAddConditionDropDownTemplate: null,
			/* type="string" Custom template for filter dialog.
				Each DOM element which is used for selecting filter conditions/columns/filter expressions has "data-*" attribute.
				E.g.: DOM element used for selecting column has attribute "data-af-col", for selecting filter condition - "data-af-cond", for filter expression- "data-af-expr".
				NOTE: The template is supported only with <tr />.
				The default template is "<tr data-af-row><td><input data-af-col/></td><td><input data-af-cond/></td><td><input data-af-expr /> </td><td><span data-af-rmv></span></td></tr>".
				```
				// Initialize
				$(".selector").%%ParentWidgetName%%({
					features: [
						{
							name : "Filtering",
							filterDialogFilterTemplate: "<tr><td>Choose column<input/></td><td>Condition<select></select></td><td>Search value<input /> </td><td><span></span></td></tr>"
						}
					]
				});

				// Get
				var dialogFilterTemplate = $(".selector").%%WidgetName%%("option", "filterDialogFilterTemplate");

				// Set
				$(".selector").%%WidgetName%%("option",
											   "filterDialogFilterTemplate",
											   "<tr><td>Choose column<input/></td><td>Condition<select></select></td><td>Search value<input /> </td><td><span></span></td></tr>");
				```
			*/
			filterDialogFilterTemplate: null,
			/* type="string" Custom template for options in condition list in filter dialog. The default template is "<option value='${condition}'>${text}</option>"
				and it is used for custimizing DOM elemenent with attribute "data-af-cond".
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features: [
					{
						name : "Filtering",
						filterDialogFilterConditionTemplate: "<option value='${conditionName}'>${conditionLabel}</option>"
					}
				]
			});

			// Get
			var filterConditionTemplate = $(".selector").%%WidgetName%%("option", "filterDialogFilterConditionTemplate");

			// Set
			$(".selector").%%WidgetName%%("option",
										   "filterDialogFilterConditionTemplate",
										   "<option value='${conditionName}'>${conditionLabel}</option>");
			```
			*/
			filterDialogFilterConditionTemplate: null,
			/* type="string|number" Add button width - in the advanced filter dialog.
				```
				// Initialize
				$(".selector").%%ParentWidgetName%%({
					features: [
						{
							name : "Filtering",
							filterDialogAddButtonWidth : 75
						}
					]
				});

				// Get
				var width = $(".selector").%%WidgetName%%("option", "filterDialogAddButtonWidth");

				// Set
				$(".selector").%%WidgetName%%("option", "filterDialogAddButtonWidth", 75);
				```
				string type="string" The dialog Add button width in pixels (100px).
				number type="number" The dialog Add button width in pixels as a number (100).
			*/
			filterDialogAddButtonWidth: 100,
			/* type="string|number" Width of the Ok and Cancel buttons in the advanced filtering dialogs.
				```
				// Initialize
				$(".selector").%%ParentWidgetName%%({
					features: [
						{
							name : "Filtering",
							filterDialogOkCancelButtonWidth : 120
						}
					]
				});

				// Get
				var width = $(".selector").%%WidgetName%%("option", "filterDialogOkCancelButtonWidth");

				// Set
				$(".selector").%%WidgetName%%("option", "filterDialogOkCancelButtonWidth", 120);
				```
				string type="string" The advanced filter dialog Ok and Cancel buttons width in pixels (120px).
				number type="number" The advanced filter dialog Ok and Cancel buttons width in pixels as a number (120).
			*/
			filterDialogOkCancelButtonWidth: 120,
			/* type="number" Maximum number of filter rows in the advanced filtering dialog. If this number is exceeded, an error message will be rendered.
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features: [
					{
						name : "Filtering",
						filterDialogMaxFilterCount : 3
					}
				]
			});

			// Get
			var count = $(".selector").%%WidgetName%%("option", "filterDialogMaxFilterCount");

			// Set
			$(".selector").%%WidgetName%%("option", "filterDialogMaxFilterCount", 3);
			```
			 */
			filterDialogMaxFilterCount: 5,
			/* type="string" Controls containment behavior.
				```
				// Initialize
				$(".selector").%%ParentWidgetName%%({
					features: [
						{
							name : "Filtering",
							filterDialogContainment : "window"
					    }
					]
				});

				// Get
				var filterDialogContainment = $(".selector").%%WidgetName%%("option", "filterDialogContainment");
				```
				owner type="string" The filter dialog will be draggable only within the grid area.
				window type="string" The filter dialog will be draggable within the whole window area.
			*/
			filterDialogContainment: "owner",
			/* type="bool" Enable/disable empty condition visibility in the filter. If true, shows empty and not empty filtering conditions in the dropdowns.
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features: [
					{
						name : "Filtering",
						showEmptyConditions : true
					}
				]
			});

			// Get
			var showConditions = $(".selector").%%WidgetName%%("option", "showEmptyConditions");

			// Set
			$(".selector").%%WidgetName%%("option", "showEmptyConditions", true);
			```
			*/
			showEmptyConditions: false,
			/* type="bool" Enable/disable visibility of null and not null filtering conditions in the dropdowns. If true, shows null and not null filtering conditions in the dropdowns.
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features: [
					{
						name : "Filtering",
						showNullConditions : true
					}
				]
			});

			// Get
			var showConditions = $(".selector").%%WidgetName%%("option", "showNullConditions");

			// Set
			$(".selector").%%WidgetName%%("option", "showNullConditions", true);
			```
			*/
			showNullConditions: false,
			/* type="string" Name of the dialog widget to be used. It should inherit from $.ui.igGridModalDialog. 
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features: [
					{
						name : "Filtering",
						dialogWidget: "advancedModalDialog"
					}
				]
			});

			// Get
			var widgetName = $(".selector").%%WidgetName%%("option", "dialogWidget");
			```
			*/
			dialogWidget: "igGridModalDialog",
			/* type="bool" Enables/disables filtering persistence between states.
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features : [
					{
						name: "Filtering",
						persist: false
					}
				]
			});

			// Get
			var persist = $(".selector").%%WidgetName%%("option", "persist");

			// Set
			$(".selector").%%WidgetName%%("option", "persist", false);
			```
			*/
			persist: true,
			/* type="string" Specifies the template to use for a visual label that then appears on top of each filtering editor. By default no label is created.
				The template context has the following signature: { column: <column object>, settings: <column seettings object> }
				If a label template is specified, it can be overriden on a per-column basis through the columnSettings property.
			```
			// Initialize
			$(".selector").%%ParentWidgetName%%({
				features: [
					{
						name : "Filtering",
						filterCellLabelTemplate: "Please enter a ${column.dataType}"
					}
				]
			});

			//Get
			var labelTemplate = $(".selector").%%WidgetName%%("option", "filterCellLabelTemplate");

			// Set
			$(".selector").%%WidgetName%%("option", "filterCellLabelTemplate", null);
			```
			*/
			filterCellLabelTemplate: null,
			/* type="bool" Enables/disables feature inheritance for the child [layouts](ui.ighierarchicalgrid#options:columnLayouts). NOTE: It only applies for [igHierarchicalGrid](ui.ighierarchicalgrid). 
			```
			// Initialize
			$(".selector").igHierarchicalGrid({
				features: [
					{
						name: "Filtering",
						inherit: true
					}
				]
			});

			// Get
			var inherit = $(".selector").%%WidgetName%%("option", "inherit");
			```
			*/
			inherit: false
		},
		css: {
			/* Classes applied to the filter row TR in the headers table */
			"filterRow": "ui-iggrid-filterrow ui-widget", // A.T. 15 Feb 2011 - removing ui-widget-content as it messes up hover and focus styles for buttons
			/* Classes applied to every filter cell TH */
			"filterCell": "ui-iggrid-filtercell",
			/* Classes applied to every filter editor element (igEditor) */
			"filterCellEditor": "ui-iggrid-filtereditor",
			/* Classes applied to the UL filter dropdown list */
			"filterDropDownList": "ui-menu ui-widget ui-widget-content ui-iggrid-filterddlist ui-corner-all",
			/* Classes applied to the DIV which wraps the dropdown UL */
			"filterDropDown": "ui-iggrid-filterdd",
			/* Classes applied to the element that holds the text in every filter list item (LI) */
			"filterDropDownListItemTextContainer": "ui-iggrid-filterddlistitemcontainer",
			/* Classes applied to each filter dropdown list item  (LI) */
			"filterDropDownListItem": "ui-iggrid-filterddlistitem",
			/* Class applied to the list item that holds the Advanced button, if options are configured such that editors are shown when mode = "advanced" */
			"filterDropDownListItemAdvanced": "ui-iggrid-filterddlistitemadvanced",
			/* Classes applied to the list item when filtering icons are visible for it */
			"filterDropDownListItemWithIcons": "ui-iggrid-filterddlistitemicons ui-state-default",
			/* Classes applied to the "clear" filter list item */
			"filterDropDownListItemClear": "ui-iggrid-filterddlistitemclear",
			/* Classes applied to the list item when it is hovered */
			"filterDropDownListItemHover": "ui-iggrid-filterddlistitemhover ui-state-hover",
			/* Classes applied to the list item when it is selected */
			"filterDropDownListItemActive": "ui-iggrid-filterddlistitemactive ui-state-active",
			"filterDateCell": "",
			"filterTextCell": "",
			"filterNumberCell": "",
			"filterBoolCell": "",
			/* Classes applied to every filtering dropdown button */
			"filterButton": "ui-iggrid-filterbutton ui-corner-all ui-icon ui-icon-triangle-1-s",
			/* Classes applied to the button when mode = advanced. This also applies to the button when it's rendered in the header (which is the default behavior). */
			"filterButtonAdvanced": "ui-iggrid-filterbutton ui-iggrid-filterbuttonadvanced ui-icon ui-icon-search", // icon similar to Excel's filtering
			/* Classes applied to the advanced filtering button when it is rendered on the right */
			"filterButtonAdvancedRight": "ui-iggrid-filterbuttonright ui-iggrid-filterbuttonadvanced ui-icon ui-icon-search",
			/* Class applied to the simple filtering editor container when the button is rendered on the right */
			"filterButtonSimpleRight": "ui-iggrid-filterbuttonright",
			/* Classes applied to the filter button when it is hovered */
			"filterButtonHover": "ui-iggrid-filterbuttonhover ui-state-hover",
			/* Classes applied to the filter button when it is selected */
			"filterButtonActive": "ui-iggrid-filterbuttonactive ui-state-active",
			/* Classes applied to the filter button when it has focus but is not selected. */
			"filterButtonFocus": "ui-iggrid-filterbuttonfocus ui-state-focus",
			/* Classes applied to the filtering button when it is disabled  */
			"filterButtonDisabled": "ui-iggrid-filterbuttondisabled ui-state-disabled",
			/* Classes applied to the filter button when a date filter is defined for the column */
			"filterButtonDate": "ui-iggrid-filterbuttondate",
			/* Classes applied to the filter button when a string filter is applied for the column (default) */
			"filterButtonString": "ui-iggrid-filterbuttonstring",
			/* Classes applied to the filter button when a number filter is applied for the column (default) */
			"filterButtonNumber": "ui-iggrid-filterbuttonnumber",
			/* Classes applied to the filter button when a boolean filter is applied for the column (default) */
			"filterButtonBoolean": "ui-iggrid-filterbuttonbool",
			/* Classes applied on the advanced button when it is hovered */
			"filterButtonAdvancedHover": "ui-iggrid-filterbuttonadvancedhover ui-state-hover",
			/* Classes applied on the advanced button when it is selected */
			"filterButtonAdvancedActive": "ui-iggrid-filterbuttonadvancedactive ui-state-active",
			/* Classes applied on the advanced button when it has focus */
			"filterButtonAdvancedFocus": "ui-iggrid-filterbuttonadvancedfocus ui-state-focus",
			/* Classes applied on the advanced button when it is disabled */
			"filterButtonAdvancedDisabled": "ui-iggrid-filterbuttonadvanceddisabled ui-state-disabled",
			/* Classes applied to every filter dropdown list item's image icon area */
			"filterItemIcon": "ui-iggrid-filtericon",
			/* Classes applied to the item icon's container element */
			"filterItemIconContainer": "ui-iggrid-filtericoncontainer",
			/* Classes applied to the item icon's span when the item holds a startsWith condition */
			"filterItemIconStartsWith": "ui-iggrid-filtericonstartswith",
			/* Classes applied to the item icon's span when the item holds an endsWith condition */
			"filterItemIconEndsWith": "ui-iggrid-filtericonendswith",
			/* Classes applied to the item icon's span when the item holds a contains condition */
			"filterItemIconContains": "ui-iggrid-filtericoncontains",
			/* Classes applied to the item icon's span when the item holds a contains condition */
			"filterItemIconEquals": "ui-iggrid-filtericonequals",
			/* Classes applied to the item icon's span when the item holds a doesNotEqual condition */
			"filterItemIconDoesNotEqual": "ui-iggrid-filtericondoesnotequal",
			/* Classes applied to the item icon's span when the item holds a doesNotContain condition */
			"filterItemIconDoesNotContain": "ui-iggrid-filtericondoesnotcontain",
			/* Classes applied to the item icon's span when the item holds a greaterThan condition */
			"filterItemIconGreaterThan": "ui-iggrid-filtericongreaterthan",
			/* Classes applied to the item icon's span when the item holds a lessThan condition */
			"filterItemIconLessThan": "ui-iggrid-filtericonlessthan",
			/* Classes applied to the item icon's span when the item holds a greaterThanOrEqualTo condition */
			"filterItemIconGreaterThanOrEqualTo": "ui-iggrid-filtericongreaterthanorequalto",
			/* Classes applied to the item icon's span when the item holds a lessThanOrEqualTo condition */
			"filterItemIconLessThanOrEqualTo": "ui-iggrid-filtericonlessthanorequalto",
			/* Classes applied to the item icon's span when the item holds a true condition */
			"filterItemIconTrue": "ui-iggrid-filtericontrue",
			/* Classes applied to the item icon's span when the item holds a false condition */
			"filterItemIconFalse": "ui-iggrid-filtericonfalse",
			/* Classes applied to the item icon's span when the item holds an after condition */
			"filterItemIconAfter": "ui-iggrid-filtericonafter",
			/* Classes applied to the item icon's span when the item holds a before condition */
			"filterItemIconBefore": "ui-iggrid-filtericonbefore",
			/* Classes applied to the item icon's span when the item holds a today condition */
			"filterItemIconToday": "ui-iggrid-filtericontoday",
			/* Classes applied to the item icon's span when the item holds a yesterday condition */
			"filterItemIconYesterday": "ui-iggrid-filtericonyesterday",
			/* Classes applied to the item icon's span when the item holds a thisMonth condition */
			"filterItemIconThisMonth": "ui-iggrid-filtericonthismonth",
			/* Classes applied to the item icon's span when the item holds a lastMonth condition */
			"filterItemIconLastMonth": "ui-iggrid-filtericonlastmonth",
			/* Classes applied to the item icon's span when the item holds a nextMonth condition */
			"filterItemIconNextMonth": "ui-iggrid-filtericonnextmonth",
			/* Classes applied to the item icon's span when the item holds a thisYear condition */
			"filterItemIconThisYear": "ui-iggrid-filtericonthisyear",
			/* Classes applied to the item icon's span when the item holds a lastYear condition */
			"filterItemIconLastYear": "ui-iggrid-filtericonlastyear",
			/* Classes applied to the item icon's span when the item holds a nextYear condition */
			"filterItemIconNextYear": "ui-iggrid-filtericonnextyear",
			/* Classes applied to the item icon's span when the item holds an on condition */
			"filterItemIconOn": "ui-iggrid-filtericonon",
			/* Classes applied to the item icon's span when the item holds a notOn condition */
			"filterItemIconNotOn": "ui-iggrid-filtericonnoton",
			/* Classes applied to the item icon's span when the item holds a clear condition */
			"filterItemIconClear": "ui-iggrid-filtericonclear",
			/* Classes applied to the filtering block area, when the advanced filter dialog is opened and the area behind it is grayed out (that's the block area) */
			"blockArea": "ui-widget-overlay ui-iggrid-blockarea",
			/* Classes applied to the filter dialog element */
			"filterDialog": "ui-dialog ui-draggable ui-resizable ui-iggrid-dialog ui-widget ui-widget-content ui-corner-all",
			/* Classes applied to the filter dialog header caption area */
			"filterDialogHeaderCaption": "ui-dialog-titlebar ui-iggrid-filterdialogcaption ui-widget-header ui-corner-all ui-helper-reset ui-helper-clearfix",
			/* Class applied to the filter dialog header caption title */
			"filterDialogHeaderCaptionTitle": "ui-dialog-title",
			/* Classes applied to the filter dialog add condition area */
			"filterDialogAddCondition": "ui-iggrid-filterdialogaddcondition",
			/* Classes applied to the filter dialog add condition SELECT dropdown. */
			"filterDialogAddConditionDropDown": "ui-iggrid-filterdialogaddconditionlist",
			/* Classes applied to the filter dialog add button */
			"filterDialogAddButton": "ui-iggrid-filterdialogaddbuttoncontainer ui-helper-reset",
			/* Classes applied to the filter dialog OK and Cancel buttons. */
			"filterDialogOkCancelButton": "ui-dialog-buttonpane ui-widget-content ui-helper-clearfix ui-iggrid-filterdialogokcancelbuttoncontainer",
			/* Classes applied to the filter dialog filters table */
			"filterDialogFiltersTable": "ui-iggrid-filtertable ui-helper-reset",
			/* Classes applied to the "X" button used to remove filters from the filters table */
			"filterDialogFilterRemoveButton": "ui-icon ui-icon-closethick",
			/* Classes applied to the filter dialog "Clear All" button. */
			"filterDialogClearAllButton": "ui-iggrid-filterdialogclearall",
			/*Classes applied to the feature chooser icon when filter shows advanced dialog*/
			"featureChooserModalDialogIcon": "ui-icon ui-iggrid-icon-advanced-filter",
			/* Classes applied to the parent div of the input container provided from custom editor provider */
			"customEditorInputContainerDiv": "ui-igeditor-input-container ui-corner-all",
			"customEditorParentDiv": "ui-igedit ui-igedit-container ui-widget ui-corner-all ui-state-default"
		},
		events: {
			/* cancel="true" Event fired before a filtering operation is executed (remote request or local).
			Return false in order to cancel filtering operation.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets reference to GridFiltering.
			eventArgument="ui.owner.grid" argType="object" Gets reference to the grid.
			eventArgument="ui.columnIndex" argType="number" Gets the column index. Applicable only when filtering mode is "simple".
			eventArgument="ui.columnKey" argType="string" Gets the column key. Applicable only when filtering mode is "simple".
			eventArgument="ui.newExpressions" argType="array" Gets the filtering expressions. Filtering expressions could be changed in this event handler and after that data binding is applied. In this way the user could control filtering more easily before applying data-binding.
            ```
                //Bind after initialization
                $(document).on("%%WidgetNameLowered%%datafiltering", ".selector", function (evt, ui) {
                    //return column key
                    ui.columnKey;
                    //return column index
                    ui.columnIndex;
                    //return reference to %%WidgetName%%
                    ui.owner;
                    //return reference to %%ParentWidgetName%%
                    ui.owner.grid;
                    //return the new filtering expressions that are going to be applied to the data source
                    ui.newExpressions;
                });
                
                //Initialize
                $(".selector").%%ParentWidgetName%%({
                    features: [
                        {
                            name : "Filtering",
                            dataFiltering: function (evt, ui) {...}
                        }
                    ]
                });
            ```
			*/
			dataFiltering: "dataFiltering",
			/* Event fired after the filtering has been executed and results are rendered.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets reference to GridFiltering.
			eventArgument="ui.owner.grid" argType="object" Gets reference to the grid.
			eventArgument="ui.columnIndex" argType="number" Gets the column index. Applicable only when filtering mode is "simple".
			eventArgument="ui.columnKey" argType="string" Gets the column key. Applicable only when filtering mode is "simple".
			eventArgument="ui.expressions" argType="array" Gets the filtered expressions.
            ```
                //Bind after initialization
                 $(document).on("%%WidgetNameLowered%%datafiltered", ".selector", function (evt, ui) {
                     //return column key
                     ui.columnKey;
                     //return column index
                     ui.columnIndex;
                     //return reference to %%WidgetName%%
                     ui.owner;
                     //return reference to %%ParentWidgetName%%
                     ui.owner.grid;
                     //return filtering expressions from the data source
                     ui.expressions;
                 });
                 
                 //Initialize
                 $(".selector").%%ParentWidgetName%%({
                     features: [
                         {
                             name : "Filtering",
                             dataFiltered: function (evt, ui) {...}
                         }
                     ]
                 });
            ```
			*/
			dataFiltered: "dataFiltered",
			/* cancel="true" Event fired before the filter dropdown is opened for a specific column.
			Return false in order to cancel dropdown opening.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets reference to GridFiltering.
			eventArgument="ui.owner.grid" argType="object" Gets reference to the grid.
			eventArgument="ui.dropDown" argType="$" Gets reference to dropdown DOM element.
			            ```
                //Bind after initialization
                $(document).on("%%WidgetNameLowered%%dropdownopening", ".selector", function (evt, ui) {
                    //return reference to %%WidgetName%%
                    ui.owner;
                    //return reference to %%ParentWidgetName%%
                    ui.owner.grid;
                    //return dropdown html element in the DOM
                    ui.dropDown;
                });
                
                //Initialize
                $(".selector").%%ParentWidgetName%%({
                    features: [
                        {
                            name : "Filtering",
                            dropDownOpening: function (evt, ui) {...}
                        }
                    ]
                });
            ```
			*/
			dropDownOpening: "dropDownOpening",
			/* Event fired after the filter dropdown is opened for a specific column.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets reference to GridFiltering.
			eventArgument="ui.owner.grid" argType="object" Gets reference to the grid.
			eventArgument="ui.dropDown" argType="$" Gets reference to the dropdown DOM element.
            ```
                //Bind after initialization
                $(document).on("%%WidgetNameLowered%%dropdownopened", ".selector", function (evt, ui) {
                    //return reference to %%ParentWidgetName%%Filtering
                    ui.owner;
                    //return reference to %%ParentWidgetName%%
                    ui.owner.grid;
                    //return dropdown html element in the DOM
                    ui.dropDown;
                });
                
                //Initialize
                $(".selector").%%ParentWidgetName%%({
                    features: [
                        {
                            name : "Filtering",
                            dropDownOpened: function (evt, ui) {...}
                        }
                    ]
                });
            ```
			*/
			dropDownOpened: "dropDownOpened",
			/* cancel="true" Event fired before the filter dropdown starts closing.
			Return false in order to cancel dropdown closing.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets reference to GridFiltering.
			eventArgument="ui.owner.grid" argType="object" Gets reference to the grid.
			eventArgument="ui.dropDown" argType="$" Gets reference to the dropdown DOM element.
            ```
                //Bind after initialization
                $(document).on("%%WidgetNameLowered%%dropdownclosing", ".selector", function (evt, ui) {
                    //return reference to %%WidgetName%%
                    ui.owner;
                    //return reference to %%ParentWidgetName%%
                    ui.owner.grid;
                    //return dropdown html element in the DOM
                    ui.dropDown;
                });
                
                //Initialize
                $(".selector").%%ParentWidgetName%%({
                    features: [
                        {
                            name : "Filtering",
                            dropDownClosing: function (evt, ui) {...}
                        }
                    ]
                });
            ```
			*/
			dropDownClosing: "dropDownClosing",
			/* Event fired after a filter column dropdown is completely closed.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets reference to GridFiltering.
			eventArgument="ui.owner.grid" argType="object" Gets reference to the grid.
			eventArgument="ui.dropDown" argType="$" Gets reference to the dropdown DOM element.
            ```
                //Bind after initialization
                $(document).on("%%WidgetNameLowered%%dropdownclosed", ".selector", function (evt, ui) {
                    //return reference to %%WidgetName%%
                    ui.owner;
                    //return reference to %%ParentWidgetName%%
                    ui.owner.grid;
                    //return dropdown html element in the DOM
                    ui.dropDown;
                });
                
                //Initialize
                $(".selector").%%ParentWidgetName%%({
                    features: [
                        {
                            name : "Filtering",
                            dropDownClosed: function (evt, ui) {...}
                        }
                    ]
                });
            ```
			*/
			dropDownClosed: "dropDownClosed",
			/* cancel="true" Event fired before the advanced filtering dialog is opened.
			Return false in order to cancel filter dialog opening.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets reference to GridFiltering.
			eventArgument="ui.owner.grid" argType="object" Gets reference to the grid.
			eventArgument="ui.dialog" argType="$" Gets reference to the filtering dialog DOM element.
            ```
                //Bind after initialization
                $(document).on("%%WidgetNameLowered%%filterdialogopening", ".selector", function (evt, ui) {
                    //return reference to %%WidgetName%%
                    ui.owner;
                    //return reference to %%ParentWidgetName%%
                    ui.owner.grid;
                    //return dialog html element in the DOM
                    ui.dialog;
                });
                
                //Initialize
                $(".selector").%%ParentWidgetName%%({
                    features: [
                        {
                            name : "Filtering",
                            filterDialogOpening: function (evt, ui) {...}
                        }
                    ]
                });
            ```
			*/
			filterDialogOpening: "filterDialogOpening",
			/* Event fired after the advanced filter dialog is already opened.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets reference to GridFiltering.
			eventArgument="ui.owner.grid" argType="object" Gets reference to the grid.
			eventArgument="ui.dialog" argType="$" Gets reference to the filtering dialog DOM element.
            ```
                //Bind after initialization
                $(document).on("%%WidgetNameLowered%%filterdialogopened", ".selector", function (evt, ui) {
                    //return reference to %%WidgetName%%
                    ui.owner;
                    //return reference to %%ParentWidgetName%%
                    ui.owner.grid;
                    //return dialog html element in the DOM
                    ui.dialog;
                });
                
                //Initialize
                $(".selector").%%ParentWidgetName%%({
                    features: [
                        {
                            name : "Filtering",
                            filterDialogOpened: function (evt, ui) {...}
                        }
                    ]
                });
            ```
			*/
			filterDialogOpened: "filterDialogOpened",
			/* Event fired every time the advanced filter dialog changes its position.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets reference to GridFiltering.
			eventArgument="ui.owner.grid" argType="object" Gets reference to the grid.
			eventArgument="ui.dialog" argType="$" Gets reference to filtering dialog DOM element.
			eventArgument="ui.originalPosition" argType="object" Gets the original position of the groupby dialog div as { top, left } object, relative to the page.
			eventArgument="ui.position" argType="object" Gets the current position of the groupby dialog div as { top, left } object, relative to the page.
            ```
                //Bind after initialization
                $(document).on("%%WidgetNameLowered%%filterdialogmoving", ".selector", function (evt, ui) {
                    //return reference to %%WidgetName%%
                    ui.owner;
                    //return reference to %%ParentWidgetName%%
                    ui.owner.grid;
                    //return dialog html element in the DOM
                    ui.dialog;
                });
                
                //Initialize
                $(".selector").%%ParentWidgetName%%({
                    features: [
                        {
                            name : "Filtering",
                            filterDialogMoving: function (evt, ui) {...}
                        }
                    ]
                });
            ```
			*/
			filterDialogMoving: "filterDialogMoving",
			/* cancel="true" Event fired before a filter row is added to the advanced filter dialog.
			Return false in order to cancel filter adding to the advanced filtering dialog.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets reference to GridFiltering.
			eventArgument="ui.owner.grid" argType="object" Gets reference to the grid.
			eventArgument="ui.filtersTableBody" argType="$" Gets reference to filters table body DOM element.
            ```
                //Bind after initialization
                $(document).on("%%WidgetNameLowered%%filterdialogfilteradding", ".selector", function (evt, ui) {
                    //return reference to %%WidgetName%%
                    ui.owner;
                    //return reference to %%ParentWidgetName%%
                    ui.owner.grid;
                    //return filters table body element in the DOM
                    ui.filtersTableBody;
                });
                
                //Initialize
                $(".selector").%%ParentWidgetName%%({
                    features: [
                        {
                            name : "Filtering",
                            filterDialogFilterAdding: function (evt, ui) {...}
                        }
                    ]
                });
            ```
			*/
			filterDialogFilterAdding: "filterDialogFilterAdding",
			/* Event fired after a filter row is added to the advanced filter dialog.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets reference to GridFiltering.
			eventArgument="ui.owner.grid" argType="object" Gets reference to the grid.
			eventArgument="ui.filter" argType="$" Gets reference to the filters table row DOM element.
            ```
                //Bind after initialization
                $(document).on("%%WidgetNameLowered%%filterdialogfilteradded", ".selector", function (evt, ui) {
                    //return reference to %%WidgetName%%
                    ui.owner;
                    //return reference to %%ParentWidgetName%%
                    ui.owner.grid;
                    //return filters table row element in the DOM
                    ui.filter;
                });
                
                //Initialize
                $(".selector").%%ParentWidgetName%%({
                    features: [
                        {
                            name : "Filtering",
                            filterDialogFilterAdded: function (evt, ui) {...}
                        }
                    ]
                });
            ```
			*/
			filterDialogFilterAdded: "filterDialogFilterAdded",
			/* cancel="true" Event fired before the advanced filter dialog is closed.
			Return false in order to cancel filtering dialog closing.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets reference to GridFiltering.
			eventArgument="ui.owner.grid" argType="object" Gets reference to the grid.
            ```
                //Bind after initialization
                $(document).on("%%WidgetNameLowered%%filterdialogclosing", ".selector", function (evt, ui) {
                    //return reference to %%WidgetName%%
                    ui.owner;
                    //return reference to %%ParentWidgetName%%
                    ui.owner.grid;
                });
                
                //Initialize
                $(".selector").%%ParentWidgetName%%({
                    features: [
                        {
                            name : "Filtering",
                            filterDialogClosing: function (evt, ui) {...}
                        }
                    ]
                });
            ```
			*/
			filterDialogClosing: "filterDialogClosing",
			/* Event fired after the advanced filter dialog has been closed.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets reference to GridFiltering.
			eventArgument="ui.owner.grid" argType="object" Gets reference to the grid.
            ```
                //Bind after initialization
                $(document).on("%%WidgetNameLowered%%filterdialogclosed", ".selector", function (evt, ui) {
                    //return reference to %%WidgetName%%
                    ui.owner;
                    //return reference to %%ParentWidgetName%%
                    ui.owner.grid;
                });
                
                //Initialize
                $(".selector").%%ParentWidgetName%%({
                    features: [
                        {
                            name : "Filtering",
                            filterDialogClosed: function (evt, ui) {...}
                        }
                    ]
                });
            ```
			*/
			filterDialogClosed: "filterDialogClosed",
			/* cancel="true" Event fired before the contents of the advanced filter dialog are rendered.
			Return false in order to cancel filtering dialog rendering.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets reference to GridFiltering.
			eventArgument="ui.owner.grid" argType="object" Gets reference to the grid.
			eventArgument="ui.dialogElement" argType="$" Gets reference to the filtering dialog DOM element.
            ```
                //Bind after initialization
                $(document).on("%%WidgetNameLowered%%filterdialogcontentsrendering", ".selector", function (evt, ui) {
                    //return reference to %%WidgetName%%
                    ui.owner;
                    //return reference to %%ParentWidgetName%%
                    ui.owner.grid;
                    //return dialog html element in the DOM
                    ui.dialogElement;
                });
                
                //Initialize
                $(".selector").%%ParentWidgetName%%({
                    features: [
                        {
                            name : "Filtering",
                            filterDialogContentsRendering: function (evt, ui) {...}
                        }
                    ]
                });
            ```
			*/
			filterDialogContentsRendering: "filterDialogContentsRendering",
			/* Event fired after the contents of the advanced filter dialog are rendered.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets reference to GridFiltering.
			eventArgument="ui.owner.grid" argType="object" Gets reference to the grid.
			eventArgument="ui.dialogElement" argType="$" Gets reference to the filtering dialog DOM element.
            ```
                //Bind after initialization
                $(document).on("%%WidgetNameLowered%%filterdialogcontentsrendered", ".selector", function (evt, ui) {
                    //return reference to %%WidgetName%%
                    ui.owner;
                    //return reference to %%ParentWidgetName%%
                    ui.owner.grid;
                    //return dialog html element in the DOM
                    ui.dialogElement;
                });
                
                //Initialize
                $(".selector").%%ParentWidgetName%%({
                    features: [
                        {
                            name : "Filtering",
                            filterDialogContentsRendered: function (evt, ui) {...}
                        }
                    ]
                });
            ```
			*/
			filterDialogContentsRendered: "filterDialogContentsRendered",
			/* Event fired when the OK button in the advanced filter dialog is pressed.
			eventArgument="evt" argType="event" jQuery event object.
			eventArgument="ui.owner" argType="object" Gets reference to GridFiltering.
			eventArgument="ui.owner.grid" argType="object" Gets reference to the grid.
			eventArgument="ui.dialog" argType="$" Gets reference to filtering dialog DOM element.
            ```
                //Bind after initialization
                $(document).on("%%WidgetNameLowered%%filterdialogfiltering", ".selector", function (evt, ui) {
                    //return reference to %%WidgetName%%
                    ui.owner;
                    //return reference to %%ParentWidgetName%%
                    ui.owner.grid;
                    //return dialog html element in the DOM
                    ui.dialog;
                });
                
                //Initialize
                $(".selector").%%ParentWidgetName%%({
                    features: [
                        {
                            name : "Filtering",
                            filterDialogFiltering: function (evt, ui) {...}
                        }
                    ]
                });
            ```
			*/
			filterDialogFiltering: "filterDialogFiltering"
		},
		/*jscs:enable*/
		_createWidget: function () {
			/* !Strip dummy objects from options, because they are defined for documentation purposes only! */
			this.options.columnSettings = [];
			$.Widget.prototype._createWidget.apply(this, arguments);
		},
		_create: function () {
			this._editorProviders = [];
			this._filteringRequestCount = 0;
			if (!$.fn.fadeToggle) {
				$.fn.fadeToggle = $.fn.toggle;
			}
			/* feature chooser data */
			this._fcData = {};
			/* flag for feature chooser whether summary columns are analyzed */
			this._isInitFC = false;
			/*	Object of custom developer defined conditions */
			this._dsTransformedCustomConditions = null;
			if (this.options.filterDropDownAnimations === "none") {
				this.options.filterDropDownAnimationDuration = 1;
				this.options.filterDropDownAnimations = "linear";
			}
		},
		changeGlobalLanguage: function () {
			/*@Ignored@*/
		},
		changeGlobalRegional: function () {
			/*@Ignored@*/
		},
		/* change locale */
		_getLabelTextByCondition: function (condition) {
			return this._getLocaleValue(condition + "Label");
		},
		_getNullTextByCondition: function (condition) {
			var nullText = this._getLocaleValue(condition + "NullText");
			return nullText === "" ? this._getLabelTextByCondition(condition) : nullText;
		},
		_changeLocaleForFeatureChooser: function () {
			var fc = this.grid.element.data("igGridFeatureChooser");
			if (fc && this.renderInFeatureChooser) {
				fc._removeFeature("Filtering");
				fc._removeFeature("AdvancedFiltering");
			}
			this._initFC();
		},
		_changeLocaleForFilterDialog: function () {
			var $filterDialog = this._getFilterDialog(), rows, $row, condEditor, exprEditorProvider,
				self = this;
			$.ui.igWidget.prototype.changeLocale.call(this, $filterDialog);
			$filterDialog[ this.options.dialogWidget ]("option", {
				locale: {
					modalDialogCaptionText: this._getLocaleValue("filterDialogCaptionLabel"),
					buttonApplyText: this._getLocaleValue("filterDialogOkLabel"),
					buttonCancelText: this._getLocaleValue("filterDialogCancelLabel")
				}
			});
			$filterDialog
				.find("[data-af-clear-all-button]")
				.igButton("option", "labelText", this._getLocaleValue("filterDialogClearAllLabel"));

			//change locale for editors
			rows = $filterDialog.find("[data-af-row]");
			rows.each(function () {
				$row = $(this);
				condEditor = self._getDialogColSelByRow($row);
				exprEditorProvider = self._getDialogExprSelByRow($row).data("provider");
				condEditor.data("igTextEditor").option("language", self.grid.options.language);
				self._setEditorOption(exprEditorProvider.getEditor(), "language", self.grid.options.language);
			});
		},
		changeLocale: function () {
			/* changes the all locales into the widget element to the language specified in [options.language](ui.iggridfiltering#options:language)
			Note that this method is for rare scenarios, see [language](ui.iggridfiltering#options:language) or [locale](ui.iggridfiltering#options:locale) option setter
			```
				$(".selector").%%WidgetName%%("changeLocale");
			```
			*/
			var self = this,
				$container = this.grid._rootContainer(),
				$summaryContainer = $container.find("[data-filter-summary-template]"),
				$filterDialog = this._getFilterDialog(), i;
			this._setNullTextsInFilteringEditors();
			this._changeLocaleForFeatureChooser();
			$container
				.find("[data-filter-dropdown]")
				.each(function () {
					self._super($(this));
				});
			this._updateTooltips(this.grid.dataSource.settings.filtering.expressions);
			/* update locale in advanced filter dialog(if rendered) */
			if ($filterDialog.length) {
				this._changeLocaleForFilterDialog();
			}
			if (this._editorProviders && this._editorProviders.length > 0) {
				for ( i = 0; i < this._editorProviders.length; i++) {
					if (!this._hasEditor(this._editorProviders[ i ])) {
						continue;
					}
					this._setEditorOption(this._editorProviders[ i ].getEditor(), "language",
						this.grid.options.language);
				}
			}
			if ($summaryContainer.length) {
				this._changeLocaleForElement($summaryContainer);
				$summaryContainer.text(this._getLocaleValue("filterSummaryTemplate")
										.replace("${matches}",
												$summaryContainer.attr("data-filter-summary-template")));
			}
		},
		changeRegional: function() {
			/* changes the the regional settings of widget element to the language specified in [options.regional](ui.iggridfiltering#options:regional)
			Note that this method is for rare scenarios, use [regional](ui.iggridfiltering#options:regional) option setter
			```
				$(".selector").%%WidgetName%%("changeRegional");
			```
			*/
			var regional = this.grid.options.regional, colKey, i;
			if (this._editorProviders && this._editorProviders.length > 0) {
				for ( i = 0; i < this._editorProviders.length; i++) {
					if (!this._hasEditor(this._editorProviders[ i ])) {
						continue;
					}
					colKey = this._editorProviders[ i ].getEditor().element.data("colKey");
					if (!this.grid.columnByKey(colKey).regional) {
						this._setEditorOption(this._editorProviders[ i ].getEditor(),
							"regional", regional);
					}
				}
			}
		},
		_registerWidget: $.noop,
		_unregisterWidget: $.noop,
		/* //change locale */
		_setOption: function (key, value) {
			/* handle new settings and update options hash */
			this._super(key, value);
			/* options that are supported: filterDropDownWidth, filterDropDownHeight, filterDialogWidth, filterDialogHeight */
			/* start by throwing an error for the options that aren't supported: */
			if (key === "mode" || key === "renderFilterButton" ||
				key === "filterButtonLocation" || key === "type") {
				throw new Error(this._getLocaleValue("optionChangeNotSupported").replace("{optionName}", key));
			}
			/* handle filterDropDownWidth */
			if (key === "filterDropDownWidth") {
				this.grid._rootContainer().find("div ul").parent().css("width", value);
				/* handle filterDropDownHeight */
			} else if (key === "filterDropDownHeight") {
				this.grid._rootContainer().find("div ul").parent().css("height", value);
				/* handle filterDialogWidth */
			} else if (key === "filterDialogWidth") {
				this._getFilterDialog().css("width", value);
				/* handle filterDialogHeight */
			} else if (key === "filterDialogHeight") {
				this._getFilterDialog().css("height", value);
				/* handle columnSettings */
			} else if (key === "columnSettings") {
				/* M.H. 1 Apr 2013 Fix for bug #130581: Rebinding igGrid after setting igGridFiltering.columnSetting at runtime causes an error */
				this._initDefaultSettings();
			}
		},
		_isBool: function(val) {
			return val === "bool" || val === "boolean" ? true : false;
		},
		_setEditorOption: function(editor, optionName, optionValue) {
			if (editor._setOption) {
				editor._setOption(optionName, optionValue);
			} else {
				if (optionName === "width") {
					editor.element.width(optionValue);
				} else if (optionName === "readOnly") {
					editor.element.prop("readonly", optionValue);
				}
			}
		},
		destroy: function () {
		    /* Destroys the filtering widget - remove fitler row, unbinds events, returns the grid to its previous state.
			```
				$(".selector").%%WidgetName%%("destroy");
			```
			*/
			var fc, gridId = this.grid.id(), cols = this.grid.options.columns, i,
				rootContainer = this.grid._rootContainer(),
				block = rootContainer.find("#" + gridId + "_container_block"),
				dialog = rootContainer.find("#" + gridId + "_container_dialog");

			this._destroyAllEditors();

			/* remove the filter row, and it will take care of unbinding all events, also remove all filtering dropdowns */
			this.grid.container().find(".ui-iggrid-filterrow, .ui-iggrid-filterdd").remove();
			/* In case of hierarchical grid dropdown containers are rendered outside child grid container */
			if (this.element.closest(".ui-iggrid-root").length) {
					rootContainer
						.find("#" + gridId + "filtering_dd")
						.remove();
			}
			/* M.H. 1 Mar 2017 Fix for bug 229852: When igGridFiltering destroy method is called not all UI elements are destroyed. */
			if (this.options &&
				this.options.advancedModeEditorsVisible === false &&
				this.options.mode === "advanced" &&
				this.options.renderFilterButton === true) {
				for (i = 0; i < cols.length; i++) {
					rootContainer
						.find("#" + gridId + "_dd_" + cols[ i ].key + "_button")
						.remove();
				}
			}
			/* and the advanced filter dialog and block area, if present (if Advanced filtering is enabled) */
			/* M.H. 29 Oct 2012 Fix for bug #120642 */
			block.remove();
			dialog.remove();
			rootContainer.off("keydown.focusChecker");
			this.grid.element.off("iggridheadercellrendered", this._headerCellRenderedHandler);
			this.grid.element.off("iggridheaderrendered", this._headerRenderedHandler);
			this.grid.element.off("iggridvirtualhorizontalscroll", this._virtualHorizontalScrollHandler);
			this.grid.element.off("iggridresizingcolumnresized", this._columnResizedHandler);
			this.grid.element.off("iggridheaderextracellsmodified", this._headerInitHandler);
			this.grid.element.off("iggriddatabound", this._dataBoundHandler);
			this.grid.element.off("iggrid_columnsmoved", this._columnsAlteredHandler);
			this.grid.element.off("iggriduidirty", this._onUIDirtyHandler);
			delete this._headerRenderedHandler;
			delete this._virtualHorizontalScrollHandler;
			delete this._columnResizedHandler;
			delete this._headerInitHandler;
			delete this._onUIDirtyHandler;
			delete this._columnsAlteredHandler;

			this._fcData = null;
			this.options = null;
			if (this._loadingIndicator) {
				delete this._loadingIndicator;
			}
			if (this._filterInternal) {
				delete this._filterInternal;
			}
			if (this._toggleFilterRowHandler) {
				delete this._toggleFilterRowHandler;
			}
			/* M.H. 4 Oct 2013 Fix for bug #151434: When filtering is advanced and advancedModeEditorsVisible = true the button for advanced filtering dialog is missing from the feature chooser. */
			if (this._openFilterDialogFromFCHandler) {
				delete this._openFilterDialogFromFCHandler;
			}
			fc = this.grid.element.data("igGridFeatureChooser");
			if (fc && this.renderInFeatureChooser) {
				fc._removeFeature("Filtering");
				fc._removeFeature("AdvancedFiltering");
			}
			this._superApply(arguments);
			return this;
		},
		_destroyAllEditors: function () {
			var key;
			for (key in this._editorProviders) {
				if (this._editorProviders.hasOwnProperty(key) &&
					this._editorProviders[ key ].destroy) {
					this._editorProviders[ key ].getEditor().element.remove();
				}
			}
			this._editorProviders = null;
		},
		_initLoadingIndicator: function () {
			/* attach loading indicator widget */
			this._loadingIndicator = this.grid._rootContainer().length > 0 ?
						this.grid._rootContainer().igLoading().data("igLoading") :
						this.grid.element.igLoading().data("igLoading").indicator();
		},
		_setNullTextsInFilteringEditors: function () {
			var i, condition, cs = this.options.columnSettings,
				editorProviders = this._editorProviders, cols = this.grid.options.columns;
			if (editorProviders) {
				for (i = 0; i < editorProviders.length; i++) {
					if (cs[ i ] && cs[ i ].allowFiltering !== false) {
						if (editorProviders[ i ].getValue() === null) {
							editorProviders[ i ].setValue(null);
						}
						/* M.H. 2 Apr 2013 Fix for bug #138427: The condition set in the columnSettings of filtering feature is returned back to default after dataBind. */
						condition = this._getNullTextByCondition(
											this._findColumnSetting(cs[ i ].columnKey).condition);
						if (condition === null || condition === undefined) {
							condition = this._getNullTextByCondition(
											this._getDefaultCondition(this._getColType(cols[ i ].key)));
						}
						this._setEditorOption(editorProviders[ i ].getEditor(), "placeHolder", condition);
					}
				}
			}
		},
		/* if uiDirty event is fired, it means that all subscribed features will need to reset their state. For example page size change triggers onUIDirty */
		_onUIDirty: function (e, args) {
			/* M.H. 19 Aug 2014 Fix for bug #166879: Changing page size with remote paging does not persist remote sorting and filtering */
			if (this.options.persist && this.options.type === "remote") {
				return;
			}
			var i, cols = this.grid.options.columns;
			/* A.T. 23 Aug 2011 - add additional checks so that events don't propagate across hierarchical grids */
			if (args.owner === this || args.owner.element[ 0 ].id !== this.element[ 0 ].id) {
				return;
			}
			/* reset all filtering states & UI */
			this._filterDialogClearAll();
			this._setNullTextsInFilteringEditors();
			/* clear selected items in the dropdowns: */
			for (i = 0; i < cols.length; i++) {
				this.grid._rootContainer()
					.find("#" + this.grid.id() + "filtering_dd")
					.find("li")
					.removeClass("ui-iggrid-filterddlistitemactive ui-state-active");
			}
			/* clear tooltips */
			$(".ui-iggrid-filterbutton", this.grid._rootContainer())
				.parent().attr("title",
						this._getLocaleValue("tooltipTemplate").replace("${condition}",
						this._getLocaleValue("noFilterLabel")));
			/* last but not least clear the filter expressions */
			this.grid.dataSource.settings.filtering.expressions = [];
		},
		getFilteringMatchesCount: function () {
			/* Returns the count of data records that match filtering conditions
				```
				var matchesCount = $(".selector").%%WidgetName%%("getFilteringMatchesCount");
				```
				returnType="number" Count of filtered records.
			*/
			var o = this.options, ds = this.grid.dataSource, matches;
			if (o.type === "local" || (o.type === "remote" && ds.hasTotalRecordsCount() === false)) {
				if (ds._filter) {
					/*matches = this.grid.dataSource.dataView().length; // this should be used when applyToAllData = false */
					matches = ds._filteredData.length;
				} else {
					matches = ds._data.length;
				}
				/* we need that when, say, both paging and filtering are enabled, and both are remote */
			} else {
				matches = ds.totalRecordsCount();
			}
			return matches;
		},
		_dataRendered: function () {
			var w, fCntnr, defExpr, expr, matches = 0, grid = this.grid,
				summary = grid.container().find(".ui-iggrid-footer .ui-iggrid-results").eq(0),
				footer = summary.parent(), shouldInitHeights = false, isInitiallyFiltered = false,
				i, isFiltering = false, exprs, reInitHeights = false,
				paging = grid.element.data("igGridPaging");

			if (!this._loadingIndicator) {
				this._initLoadingIndicator();
			}
			/* M.H. 6 Feb 2014 Fix for bug #160331: Hidden column is visible until the data is being fetched */
			if (this._hiddenCells && this._hiddenCells.length > 0) {
				for (i = 0; i < this._hiddenCells.length; i++) {
					this._hiddenCells[ i ].show();
				}
				this._hiddenCells = undefined;
			}
			/* M.H. 19 Jul 2013 Fix for bug #147233: cannot set default filtering expressions in ig.DataSource (they aren't taken into account , similar to sorting default expressions) */
			if (this._defaultExpressions && this._defaultExpressions.length > 0) {
				defExpr = this._defaultExpressions;
				this._defaultExpressions = [];
				this._updateFiltersUI(defExpr, false);
				isInitiallyFiltered = true;
				this._filteringRequestCount++;
			}
			if (this._shouldFireDataFiltered) {
				exprs = this._getDataColumnFilteringExpressions(grid.dataSource.settings.filtering.expressions);
				this._shouldFireDataFiltered = false;
				this._trigger(this.events.dataFiltered, null, {
					columnKey: this._curColKey,
					columnIndex: this._curColIndex,
					owner: this, expressions: exprs
				});
			}
			/* M.H. 17 May 2013 Fix for bug #142492: When you filter a column and then clear the filter the height of the grid decreases. */
			if (!summary.is(":visible")) {
				shouldInitHeights = true;
			}
			/* change filter summary */
			if (this._filteringRequestCount > 0) {
				if (this.options.filterSummaryAlwaysVisible === true && summary.length === 0) {
					/* we need to render a footer */
					footer = $("<div></div>")
								.appendTo(grid.container())
						.addClass("ui-widget ui-helper-clearfix ui-corner-bottom ui-widget-header ui-iggrid-footer");
					if (grid.hasFixedColumns()) {
						footer.css("clear", "both");
						/* M.H. 26 Feb 2016 Fix for bug 214934: When there's a fixed column and filtering is applied the grid height becomes smaller */
						/* Strange issue - height of the footer becomes over 14K pixels - ONLY in Chrome - probably caused by CSS class "ui-helper-clearfix" applied on footer */
						reInitHeights = ($.ig.util.isChrome && footer.height() > grid._rootContainer().height());
					}
					summary = $("<span></span>").appendTo(footer).addClass("ui-iggrid-results");
					/* M.H. 19 Jul 2013 Fix for bug #147233: cannot set default filtering expressions in ig.DataSource (they aren't taken into account , similar to sorting default expressions) */
					if (isInitiallyFiltered && paging) {
						footer.attr("id", grid.element[ 0 ].id + "_pager").addClass("ui-iggrid-pager");
						summary
							.attr("id", grid.element[ 0 ].id + "_pager_label")
							.addClass("ui-iggrid-pagerrecordslabel");
					}
					shouldInitHeights = true;
				}
				matches = this.getFilteringMatchesCount();
				/* M.H. 30 Jan 2014 Fix for bug #162407: Footer area remains after filter condition is removed */
				if (!summary.parent().is(":visible")) {
					summary.parent().show();
					shouldInitHeights = true;
				}
				summary
					.text(this._getLocaleValue("filterSummaryTemplate").replace("${matches}", matches))
					.attr({
						"title": this._getLocaleValue("filterSummaryTitleLabel"),
						"data-filter-summary-template": matches,
						"data-localeid": "filterSummaryTitleLabel",
						"data-localeattr": "title"
					});
				summary.show();
				isFiltering = true;
				this._filteringRequestCount--;
			} else if (this._filteringRequestCount <= 0) {
				/* M.H. 30 Jan 2014 Fix for bug #162407: Footer area remains after filter condition is removed */
				/* if we have sorting + filtering in case we filter and then apply sorting twice we should check whether there are filtering expressions - and if there are we shouldn't hide footer/ footer info */
				expr = grid.dataSource.settings.filtering.expressions || [];
				if (summary.data("hideflag") !== false && expr.length === 0 && !(paging && paging._plabel())) {
					isFiltering = true;
					summary.hide();
					/* M.H. 30 Jan 2014 Fix for bug #162407: Footer area remains after filter condition is removed */
					/* we should be sure that we want to hide footer only if there aren't any other children(for instance paging is enabled and pager is rendered as a child) */
					/* for instance if there is paging + filtering + sorting - when we filter column after that clear filtering, only label should be hidden. When sort by column summary.data('hideflag') will be true but we shouldn't hide the whole footer if paging is rendered */
					if (summary.parent().children().length === 1) {
						summary.parent().hide();
					}
				} else {
					summary.data("hideflag", true);
				}
				/* M.H. 17 May 2013 Fix for bug #142492: When you filter a column and then clear the filter the height of the grid decreases. */
				shouldInitHeights = true;
			}
			this._loadingIndicator.hide();
			if (shouldInitHeights) {
				if (grid.hasFixedColumns()) {
					fCntnr = grid.fixedContainer()[ 0 ];
					if (fCntnr) {
						w = fCntnr.style.width;
						fCntnr.style.width = "";
					}
				}
				grid._initializeHeights();
				if (w) {
					fCntnr.style.width = w;
				}
				/* M.H. 26 Feb 2016 Fix for bug 214934: When there's a fixed column and filtering is applied the grid height becomes smaller */
				/* Dirty hack - this issue could be reproduced ONLY in Chrome - footer is too huge and height of the containers is not properly calculated - it should be re-calculated */
				if (reInitHeights) {
					grid._initializeHeights();
				}
				/* M.H. 14 May 2013 Fix for bug #135074: With continuous virtualization rows expand to fill the height of the grid. */
				/* M.H. 1 Sep 2013 Fix for bug #153659: When fixed virtualization rows expand to fill the height of the grid after the grid is filtered */
				/* M.H. 29 Jul 2014 Fix for bug #176755: When there a certain number of records in the grid with Virtualization enabled the rows display at an incorrect height. */
				if (isFiltering && (grid.options.virtualization || grid.options.rowVirtualization)) {
					grid._updateVirtualScrollContainer();
					/* we should reRender virtual records */
					grid._virtualDom = null;
					grid._renderVirtualRecords();
				}
			}
			this._setEditorsWidth();
		},
		_initFC: function () {
			/* check whether it should be rendered in Feature Chooser */
			var columnKey, i,
				fc = this.grid.element.data("igGridFeatureChooser"),
				o = this.options,
				cs = this.options.columnSettings,
				showAdvancedButton = (o.mode === "advanced" && o.advancedModeEditorsVisible === true),
				isAdvanced = (o.mode !== "simple" && o.advancedModeEditorsVisible === false);

			this._isInitFC = true;
			/* if renderFC is disabled or column key is not found return */
			if (o.renderFC === false) {
				return;
			}
			/* instantiate igGridFeatureChooser = if it is defined */
			if (fc && this.renderInFeatureChooser) {
				/* M.H. 29 Oct 2012 Fix for bug #120642 */
				if (this._toggleFilterRowHandler === null || this._toggleFilterRowHandler === undefined) {
					this._toggleFilterRowHandler = $.proxy(this.toggleFilterRowByFeatureChooser, this);
				}
				/* M.H. 4 Oct 2013 Fix for bug #151434: When filtering is advanced and advancedModeEditorsVisible = true the button for advanced filtering dialog is missing from the feature chooser. */
				if (this._openFilterDialogFromFCHandler === null ||
						this._openFilterDialogFromFCHandler === undefined) {
					this._openFilterDialogFromFCHandler = $.proxy(this._openFilterDialogFromFC, this);
				}
				for (i = 0; i < cs.length; i++) {
					/* check for the specified column whether allowFiltering is enabled */
					columnKey = cs[ i ].columnKey;
					if (columnKey &&
							cs[ i ].allowFiltering === true &&
							fc._shouldRenderInFeatureChooser(columnKey) === true) {
						this._filterRowShown = true;
						this._fcData[ columnKey ] = true;
						/* M.H. 4 Oct 2013 Fix for bug #151434: When filtering is advanced and advancedModeEditorsVisible = true the button for advanced filtering dialog is missing from the feature chooser. */
						if (isAdvanced || showAdvancedButton) {
							fc._renderInFeatureChooser(columnKey, {
								name: "AdvancedFiltering",
								/* M.H. 13 Oct. 2011 Fix for bug #91007 */
								text: this._getLocaleValue("featureChooserTextAdvancedFilter"),
								iconClass: this.css.featureChooserModalDialogIcon,
								isSelected: true,
								/* M.H. 29 Oct 2012 Fix for bug #120642 */
								method: this._openFilterDialogFromFCHandler,
								updateOnClickAll: true,
								groupName: "modaldialog",
								groupOrder: 3,
								order: 3
							});
						}
						if (!isAdvanced) {
							fc._renderInFeatureChooser(columnKey, {
								name: "Filtering",
								/* M.H. 13 Oct. 2011 Fix for bug #91007 */
								text: this._getLocaleValue("featureChooserText"),
								textHide: this._getLocaleValue("featureChooserTextHide"),
								iconClass: this.css.featureChooserModalDialogIcon,
								isSelected: true,
								/* M.H. 29 Oct 2012 Fix for bug #120642 */
								method: this._toggleFilterRowHandler,
								updateOnClickAll: true,
								groupName: "toggle",
								groupOrder: 1,
								order: 2,
								type: "toggle",
								state: "hide"
							});
						}
					}
				}
			}
		},
		_columnResized: function () {
			if (this._filterRowShown !== false) {
				this._setEditorsWidth();
			}
		},
		_setEditorsWidth: function () {
			if (this.options.mode !== "simple" && this.options.advancedModeEditorsVisible !== true) {
				return;
			}

			var cs = this.options.columnSettings,
				cols = this.grid._visibleColumns(),
				cells = this.grid.headersTable()
					.find("thead tr[data-role=filterrow]")
					.first()
					.find("td")
					.not("[data-skip=true]"),
				cellWidth,
				i,
				j,
				skipColumn,
				editorProvider;

			for (i = 0; i < cols.length; i++) {
				/* continue if filtering is disabled for that particular column */
				for (j = 0; j < cs.length; j++) {
					if (cs[ j ].columnKey === cols[ i ].key && cs[ j ].allowFiltering === false) {
						skipColumn = true;
						break;
					}
				}
				if (skipColumn) {
					skipColumn = false;
					continue;
				}

				if (!$.ig.util.isOpera &&
					((this.grid.options.height && this.grid.options.fixedHeaders === true) ||
						$.ig.util.isWebKit)) {
					/*A.T. 10 April 2011 - changing from outerWidth to innerWidth, so that the borders width is accounted for, and excluded from the calculations */
					/* if inner height is used, there is the border space remaining. if outer height is used, the editors /dropdowns are a bit cut on the right. */
					cellWidth = cells.eq(i).innerWidth();
				} else {
					cellWidth = cells.eq(i).width();
				}
				cellWidth -= cells.eq(i).data("buttonWidth");
				editorProvider = cells.eq(i).find("span[data-filter-editor]").first().data("provider");
				if (!editorProvider) {
					editorProvider = this._editorProviders[ i ];
				}

				if (editorProvider.getEditor) {
					this._setEditorOption(editorProvider.getEditor(), "width", cellWidth);
					this._setEditorInputWidth(editorProvider);
				}
			}
		},
		_setEditorInputWidth: function (editorProvider) {
			/* Adjust the editor's input element width according to parent editor's width and the amount of buttons (clear/spin/dropdown) in the editor. */

			if (!editorProvider.getEditor()._editorContainer) {
				/* Custom providers' editors doesn't have our clear/spin/dropdown buttons so they don't need width adjustment. */
				return;
			}

			var editorWidth, editorInputElement, buttonWidth, padding = 2,
				editorButtons = editorProvider.getEditor()._editorContainer
				.find("div.ui-igedit-button-common");

			if (editorButtons.length > 0) {
				editorInputElement = editorProvider.getEditor()._editorContainer
					.find("div.ui-igeditor-input-container").first();

				if (editorInputElement.length > 0) {
					editorWidth = editorProvider.getEditor()._editorContainer.width();
					buttonWidth = editorButtons.first().outerWidth();
					editorInputElement.width(editorWidth - editorButtons.length * buttonWidth - padding);
				}
			}
		},
		_headerRendered: function (sender) {
			// render the filter row
			var thead, filterrow, i = 0, cell, w, button, cols = this.grid.options.columns, thCell,
				id, j, cs = this.options.columnSettings, skipColumn = false, buttonCss,
				showAdvancedInHeader = false, indicatorContainer,
				cancelFunc, ci, buttonWidth,
				isSimpleMode = (this.options.mode === "simple" ||
								this.options.advancedModeEditorsVisible === true),
				/* M.H. 17 Oct 2013 Fix for bug #155162: When it is used simple filtering and jquery version 1.9.1+ js error is thrown */
				isToCheck = (this.grid._initialHiddenColumns &&
							this.grid._initialHiddenColumns.length > 0), cond, tkey, tmpl,
				jsrnd = String(this.grid.options.templatingEngine).toLowerCase() === "jsrender";
			/*A.T. if the event is fired from another grid, return ! (hierarchical grid scenarios where events are bubbling */
			if (sender.target.id !== this.grid.element[ 0 ].id) {
				return;
			}
			/* 1. find the correct THEAD */
			thead = this.grid.container().find("thead");

			/*A.T. take into account hierarchy */
			/*
			if (this._hc === undefined) {
				this._hc = this.grid._rootContainer().find('.ui-iggrid-expandheadercell').length > 0;
			}
			*/
			/* add the filter row */
			/*V1 */
			if (this.options.mode === "simple" || this.options.advancedModeEditorsVisible === true) {
				filterrow = $("<tr></tr>")
							.appendTo(thead)
							.addClass(this.css.filterRow)
							.attr("data-role", "filterrow");
				/*if (this._hc === true) {
					$('<td></td>').appendTo(filterrow).css('border-width', 0);
				} */
				this.grid._headerInit(filterrow);
			} else {
				/*V2: A.T. 27 Jan 2011 */
				filterrow = thead.find("tr:first");
			}
			cancelFunc = function (e) { e.preventDefault(); e.stopPropagation(); };
			/* render the filter row cells */
			/*
			if (this._hc === true) {
				ci = i + 1;
			} else {
				ci = i;
			}
			*/
			/* M.H. 15 Oct 2013 Fix for bug #154835: When the grid has 100% width,  filtering is enabled and a column is hidden there is a white space on the right of the grid. */
			if (isToCheck) {
				this._hiddenCells = [];
			}
			/* find all cells marked with a data-skip attribute */
			ci = i + filterrow.find("[data-skip=true]").length;
			if (this.options.advancedModeEditorsVisible === true || this.options.mode !== "advanced") {
				this._renderDropDownElement(this.grid.id() + "_filtering_dd", cols[ 0 ].key);
			}

			for (i = 0; i < cols.length; i++, ci++) {
				var colSettings = this._findColumnSetting(cols[ i ].key);
				cond = colSettings.defaultExpressions ? colSettings.defaultExpressions[ 0 ].cond :
					colSettings.condition;
					colSettings.condition =
					cond ? cond : this._getDefaultCondition(this._getColType(cols[ i ].key));
				/* A.T. V1 */
				if (isSimpleMode === true) {
					cell = $("<td></td>").appendTo(filterrow).addClass(this.css.filterCell);
					if (this.options.filterCellLabelTemplate) {
						tmpl = colSettings.filterCellLabelTemplate || this.options.filterCellLabelTemplate;
						if (!this.grid._tmplWrappers) {
							this.grid._tmplWrappers = jsrnd ? $.render : {};
						}
						tkey = cols[ i ].key + "_celllabeltmpl";
						if (jsrnd) {
							$.templates(tkey, tmpl);
						} else {
							this.grid._tmplWrappers[ tkey ] = this.grid._defaultTemplateFunc;
						}
						cell.attr("data-column-label",
							this.grid._tmplWrappers[ tkey ]
							(
								$.extend({}, { column: cols[ i ], settings: colSettings }),
								jsrnd ? undefined : tmpl
							)
						);
					}
					/* M.H. 15 Oct 2013 Fix for bug #154835: When the grid has 100% width,  filtering is enabled and a column is hidden there is a white space on the right of the grid. */
					/* this bug is caused because td for filtering cell is rendered and the IE8 layout engine takes into account its width. That's why we should hide this cell */
					/* NOTE: later we should show this cell because if feature hiding is enabled and we show filtered cell then editors should be shown too */
					/* M.H. 6 Feb 2014 Fix for bug #160331: Hidden column is visible until the data is being fetched */
					if (isToCheck && this._hiddenCells.length < this.grid._initialHiddenColumns.length) {
						for (j = this.grid._initialHiddenColumns.length - 1; j >= 0; j--) {
							if (this.grid._initialHiddenColumns[ j ].key === cols[ i ].key) {
								cell.hide();
								this._hiddenCells.push(cell);
								break;
						}
					}
				}
					/* A.T. V2 27 Jan 2011 */
					cell.attr("aria-describedBy", this.grid.id() + "_" + cols[ i ].key);
				} else {
					cell = this.grid.container().find("#" + this.grid.id() + "_" + cols[ i ].key);
					/* Sorting and other features which modify the header */
					if (cell.children().first().is("a")) {
						cell.children().first().css("display", "inline");
						cell.css("cursor", "pointer");
					}
					/*cell.data("colName", cols[ i ].headerText); */
					cell.data("colName", cols[ i ].key);
					cell.attr("aria-describedBy", this.grid.id() + "_" + cols[ i ].key);
			}

				if (this.grid._isMultiColumnGrid !== true || isSimpleMode === true) {
					if (i === cols.length - 1 &&
						this.grid.options.height &&
						parseInt(this.grid.options.height, 10) > 0) {
						/* set last col width explicitly */
						cell.css("width", parseInt(cols[ i ].width, 10) + this.grid._scrollbarWidth());
					} else {
						cell.css("width", cols[ i ].width);
				}
			}
				/* continue if filtering is disabled for that particular column */
				for (j = 0; j < cs.length; j++) {
					if (cs[ j ].columnKey === cols[ i ].key && cs[ j ].allowFiltering === false) {
						if (this.options.advancedModeEditorsVisible === true || this.options.mode !== "advanced") {
							this._editorProviders.push({});
					}
						skipColumn = true;
						break;
				}
			}
				if (skipColumn) {
					skipColumn = false;
					continue;
			}
				thCell = thead.children().first().find("th:nth-child(" + (ci + 1) + ")");
				/* M.H. 14 Mar 2013 Fix for bug #135924: Column headers are misalign in Safari when using filtering */
				/* M.H. 3 Apr 2013 Fix for bug #138576: DataSourceUrl with Filtering and RowSelectors throws error in Google Chrome */
				/* M.H. 8 Nov 2013 Fix for bug #157211: Column header misalignment when there are initially hidden columns under Android stock browser */
				if ($.ig.util.isWebKit && thCell.length > 0) {
					w = thCell[ 0 ].offsetWidth;
				} else if ((this.grid.options.height && this.grid.options.fixedHeaders === true) ||
						 $.ig.util.isWebKit) {
					/* render editor in cell */
					/* L.A. 24 April 2012 - Fixed bug #83009 Last column's cell in the filter row doesn't look correct in Opera */
					/* Removed opera condition. It seems that the latest Opera version is rendering the content correctly. */
					/*A.T. 10 April 2011 - changing from outerWidth to innerWidth, so that the borders width is accounted for, and excluded from the calculations */
					/* if inner height is used, there is the border space remaining. if outer height is used, the editors /dropdowns are a bit cut on the right. */
					w = thCell.innerWidth();
				} else {
					w = thCell.width();
			}
				/* M.H. 12 Sep 2013 Fix for bug #151972: Setting renderFilterButton to false does not hide the filter button. */
				showAdvancedInHeader = (this.options.advancedModeEditorsVisible === false &&
						this.options.mode === "advanced" &&
						this.options.renderFilterButton === true);
				if ((this.options.renderFilterButton === true && !showAdvancedInHeader) ||
						(showAdvancedInHeader && this._renderFCFor(cols[ i ].key) === false)) {
					id = this.grid.element.attr("id") + "_dd_" + cols[ i ].key;
					buttonCss = this.options.mode === "advanced" ?
									this.css.filterButtonAdvanced :
									this.css.filterButton;
					if (showAdvancedInHeader && this.options.advancedModeHeaderButtonLocation === "right") {
						buttonCss = this.css.filterButtonAdvancedRight;
						button = $("<span></span>").appendTo(cell).addClass(buttonCss).data("colIndex", i);
					} else {
						button = $("<span></span>").prependTo(cell).addClass(buttonCss).data("colIndex", i);
				}
					/* M.H. 1 Nov 2013 Fix for bug #156411: Advanced filtering icon spans the header of the grid on two rows */
					if (this.options.mode === "advanced") {
						if (!cell.hasClass(this.grid.css.headerCellFeatureEnabledClass)) {
							cell.addClass(this.grid.css.headerCellFeatureEnabledClass);
					}
				}
					if (this.options.mode === "simple" ||
							(this.options.mode === "advanced" && this.options.advancedModeEditorsVisible === true)) {
						button.wrap("<a id=\"" + id + "_button\" data-col-key=\"" +
							cols[ i ].key  + "\" href=\"#\" role=\"button\"" +
							" aria-expanded=\"false\" aria-controls=\"" + this.grid.id() + "_filtering_dd\"" +
							" aria-label=\"" + this._getLocaleValue("dropDownButtonLabel") + "\"" +
							" title=\"" + this._getLocaleValue("tooltipTemplate")
								.replace("${condition}", this._getLocaleValue("noFilterLabel")) +
								"\" ></a>");
					} else {
						button.wrap("<a id=\"" + id + "_button\" data-col-key=\"" +
							cols[ i ].key  + "\" href=\"#\" role=\"button\"" +
							"aria-label=\"" + this._getLocaleValue("advancedFilterButtonLabel") + "\" " +
							"title=\"" + this._getLocaleValue("tooltipTemplate")
								.replace("${condition}", this._getLocaleValue("noFilterLabel")) +
							"\" style=\"display:inline;\"></a>");
				}
					indicatorContainer = cell.find(".ui-iggrid-indicatorcontainer");

					if (indicatorContainer.length === 0) {
						indicatorContainer = $("<div></div>").appendTo(cell).addClass("ui-iggrid-indicatorcontainer");
				}
					indicatorContainer.append(button.parent());
					w = parseInt(w, 10);
					if (this.grid.options.height === null && $.ig.util.isFF) {
						buttonWidth = button.outerWidth(true);
					} else {
						buttonWidth = button.outerWidth(false);
				}
					w -= buttonWidth;
					cell.data("buttonWidth", buttonWidth);
			}
				if (this.options.renderFilterButton === true) {
					if (this.options.advancedModeEditorsVisible === true || this.options.mode !== "advanced") {
						button.parent().on({
								mousedown: $.proxy(this._toggleDropDown, this),
								mouseup: cancelFunc,
								click: cancelFunc,
								blur: $.proxy(this._deactivateButton, this),
								keydown: $.proxy(this._toggleDropDownKeyboard, this),
								mouseover: $.proxy(this._hoverButton, this),
								mouseout: $.proxy(this._unhoverButton, this),
								focus: $.proxy(this._activateButton, this)
						});
						/* L.A. 08 May 2012 Fixing bug #106229 - Filtering dropdown item list does not close after you select item in IE7. */
						/* L.A. 17 October 2012 Fixing bug #120937 - Filter dropdown is not hiding in IE 9 compatibility mode when the grid is inside tab */
						/* Browser mode may be IE9, but rendering mode may be IE7 or IE8 */
						/* D.K. 20 Sep 2017 Fixing bug #237407 - Filtering dropdowns do not close when opening in sequence */
						if ($.ig.util.isIE) {
							button.parent().on({
									focusout: $.proxy(this._deactivateButton, this)
							});
						}
					} else if (this._renderFCFor(cols[ i ].key) === false) {
						button.parent().on({
								click: $.proxy(this._openFilterDialog, this),
								keydown: $.proxy(this._openFilterDialogFromKeyboard, this),
								focus: $.proxy(this._activateButton, this),
								blur: $.proxy(this._deactivateButton, this)
						});
				}
			}
				if (this.options.advancedModeEditorsVisible === true || this.options.mode !== "advanced") {
					this._createEditor(cell, w, i, cols[ i ]);
			}
			}
				/* if advanced filtering is enabled we will also render the advanced filtering dialog */
				/* NOTE that it is only a single dialog for the whole grid, not per column ! */
			if (this._getFilterDialog().length > 0) {
				this._getFilterDialog().remove();
			}
			this._renderFilterDialog();
		},
		_renderFCFor: function (columnKey) {
			/* returns whether it should be rendered in Feature Chooser for the specified columnKey */
			return !(this._fcData === null ||
						this._fcData === undefined ||
						this.options.renderFC === false ||
						this._fcData[ columnKey ] !== true
					);
		},
		_columnMap: function () {
			var o = this.options,
				i,
				elem,
				cs = o.columnSettings,
				csLength = cs.length,
				result = [];

			if (o.renderFC === false) {
				return false;
			}

			for (i = 0; i < csLength; i++) {
				elem = { columnKey: cs[ i ].columnKey, enabled: true };
				if (cs[ i ].allowFiltering === false) {
					elem.enabled = false;
				}
				result.push(elem);
			}

			return result;
		},
		_headerCellRendered: function () {
			if (this._isInitFC !== true) {
				this._initFC();
			}
		},
		_dataBound: function () {
			// go through date editors and change offsets based on bound values
			var i, editorProvider, editor;
			for (i = 0; i < this._editorProviders.length || 0; i++) {
				editorProvider = this._editorProviders[ i ];
				editor = editorProvider.getEditor ? editorProvider.getEditor() : null;
				if (editor && editor.widgetName &&
					(editor.widgetName === "igDateEditor" ||
					 editor.widgetName === "igDatePicker" ||
					 editor.widgetName === "igTimePicker") &&
					$.contains(document.documentElement, editor.element)) {
					this._setEditorOption(editor, "displayTimeOffset",
						this.grid._calcOffsetForCol(
							null,
							this.grid.getColumnByTD(editor.element.closest("td")).column)
					);
				}
			}
		},
		/* M.H. 4 Oct 2013 Fix for bug #151434: When filtering is advanced and advancedModeEditorsVisible = true the button for advanced filtering dialog is missing from the feature chooser. */
		_openFilterDialogFromFC: function (event, columnKey) {
			this._openFilterDialog(event, columnKey);
		},
		/* M.H. 30 March 2012 Fix for bug #106217 */
		toggleFilterRowByFeatureChooser: function (event) {
			/* toggle filter row when mode is simple or [advancedModeEditorsVisible](ui.iggridfiltering#options:advancedModeEditorsVisible) is true. Otherwise show/hide advanced dialog.
				```
				$(".buttonSelector").igButton({
					labelText: $(".buttonSelector").val(),
					click: function (event) {
						$(".gridSelector").%%WidgetName%%("toggleFilterRowByFeatureChooser", event);
					}
				});
				```
				paramType="object" Represents click event object
				paramType="string" Column key
			*/
			var fc, $filterRow, o = this.options,
				isShown = this._filterRowShown,
				$thead = this.grid._rootContainer().find("thead"),
				isAdvanced = !(o.mode === "simple" || o.advancedModeEditorsVisible === true);

			if (isShown === null || isShown === undefined) {
				this._filterRowShown = true;
				isShown = this._filterRowShown;
			}
			if (isAdvanced === false || (isAdvanced && o.advancedModeEditorsVisible)) {
				$filterRow = $thead.find("tr[data-role=\"filterrow\"]");
				if (isShown === true) {
					$filterRow.hide();
					/* M.H. 14 Feb 2013 Fix for bug #132858 */
					if (document.documentMode === 7 || $.ig.util.isIE7) {
						$filterRow.children().hide();
					}
					isShown = false;
				} else {
					$filterRow.show();
					/* M.H. 14 Feb 2013 Fix for bug #132858 */
					if (document.documentMode === 7 || $.ig.util.isIE7) {
						$filterRow.children().show();
					}
					this._setEditorsWidth();
					isShown = true;
				}
				/* M.H. 2 Aug 2012 Fix for bug #118136 */
				/* not called by FeatureChooser */
				/* M.H. 9 Apr 2014 Fix for bug #169578: igGridFiltering.toggleFilterRowByFeatureChooser method doesn't update feature chooser labels. */
				if (event === null || event === undefined) {
					fc = this.grid.element.data("igGridFeatureChooser");
					if (fc) {
						fc._toggleSelectedItems("Filtering");
					}
				}
				/* M.H. 21 Jun 2013 Fix for bug #143614: When grid is hierarchical with continuous virtualization and feature chooser is enabled height of rows is unnecessarily increased */
				this._filterRowShown = isShown;
				this.grid._initializeHeights();
				/* M.H. 10 May 2012 Fix for bug #110952 */
				/* M.H. 30 Mar 2015 Fix for bug 190585: Ignite UI Tree grid - hide/show filter hides a column in the grid */
				if (this.grid.options.autofitLastColumn &&
					this.grid.options.height &&
					this.grid.hasVerticalScrollbar() !== this.grid._hasVerticalScrollbar) {
					/* if we pass TRUE as an argument(rerenderedColgroups ) of the function _adjustLastColumnWidth - in case there are data-skip columns width of the last column decreases(minus width of the last column width) */
					this.grid._adjustLastColumnWidth();
				}
			}
		},
        _getEditorVal: function (editorProvider) {
            /* checks if the editor is empty */
            if (Object.keys(editorProvider).length === 0) {
                return null;
            }
			var editor = editorProvider.getEditor();
			if (editor._focused && editor.widgetName !== "igDatePicker") {
				var newValue = editor._editorInput.val();
				if (newValue === editor._maskWithPrompts) {
					newValue = "";
				}
				editor._processInternalValueChanging(newValue);
			}
			return editorProvider.getValue();
		},
		_createEditor: function (parent, w, colIndex, col) {
			var $editor, colType, colKey, self = this, editorType, buttonType,
				colSetting, isReadOnly = false, cond, provider, editorOptions, editorContainer,
				placeHolderText, editorInput, editorLabel,
				editorCallbacks = {
					keyDown: $.noop,
					textChanged: $.noop
				};
			colType = col.dataType;
			colKey = col.key;
			if (colType === "object") {
				colType = this._getColType(colKey);
			}
			colSetting = this._findColumnSetting(colKey);
			cond = colSetting.condition;
			placeHolderText =  this._getNullTextByCondition(cond);
			editorOptions = colSetting ? colSetting.editorOptions || {} : {};
			editorType = colSetting ? this._getEditorProviderType(colType,
				colSetting.editorType) : null;
			provider = colSetting ? colSetting.editorProvider : null;
			if (!provider) {
				try {
					provider = $.ig.GetEditorProvider(this.grid, col, editorType);
				} catch (err) {
					/* In case the provider couldn't be determined the grid should behave similar to the case when the filtering is disabled. */
					this._editorProviders.push({});
					return;
				}

				$editor = $("<span />")
					.attr("data-filter-editor", true);
				/*.css("float", 'left').css("width", '5px'); */
				if (this.options.filterButtonLocation === "left") {
					$editor.appendTo(parent);
				} else {
					$editor.prependTo(parent);
				}
			}

			if (this._isBool(colType)) {
				isReadOnly = true;
				placeHolderText = "";
			}

			/*check if there's a default condition to be applied and if so if it requires entry */
			if (colSetting.defaultExpressions && colSetting.defaultExpressions.length > 0) {
				$(colSetting.defaultExpressions).each(function () {
					if (colSetting.customConditions && colSetting.customConditions.hasOwnProperty(this.cond)) {
						/*if it's a custom condition */
						cond = colKey + "_" + this.cond;
						placeHolderText = this.cond;
					} else {
						cond = this.cond;
						placeHolderText = self._getNullTextByCondition(cond);
					}
					isReadOnly = !self.requiresFilteringExpression(cond);
				});
			}

			if (editorType === "datepicker") {
				buttonType = "dropdown,clear";
			} else if (editorOptions.buttonType) {
				buttonType = editorOptions.buttonType;
			} else {
				buttonType = editorType === "timepicker" || colType === "time" ? "spin,clear" : "clear";
			}

			/* M.H. 29 Oct 2012 Fix for bug #120642 */
			editorOptions = $.extend({},
				{
					width: w,
					language: this.grid.options.language,
					regional: col.regional || this.grid.options.regional,
					preventSubmitOnEnter: editorOptions.preventSubmitOnEnter || true,
					suppressNotifications: editorOptions.suppressNotifications || true,
					readOnly: isReadOnly,
					textAlign: editorOptions.textAlign || "left",
					buttonType: buttonType,
					displayTimeOffset: this.grid._calcOffsetForCol(null, col),
					/*button: isDatePicker ? 'dropdown' : null, */
					/* fix for bug #76266 */
					/*maxDecimals: 6, */
					/* M.H. 14 Sep 2015 Fix for bug 206312: The value of the editor is not removed when Clear Filter option is used for column of type number */
					revertIfNotValid: editorOptions.revertIfNotValid || false,
					placeHolder: placeHolderText,
					allowNullValue: editorOptions.allowNullValue || true,
					tabIndex: this.grid.options.tabIndex,
					rendered: function (e, args) {
						var edtr = args.owner, $edtrCont, $indCont;

						// determine the wrapper element of the editor
						if (edtr.editorContainer) {
							$edtrCont = edtr.editorContainer();
						} else {
							$edtrCont = edtr.element;
						}

						if ($edtrCont) {
							$indCont = parent.find(".ui-iggrid-indicatorcontainer");

							if (self.options.filterButtonLocation === "left") {
								$indCont.prependTo($edtrCont);
								/* M.H. 14 Sep 2015 Fix for bug 206389: When the input of the editor is disabled the filter button is not tapable */
								/* the issue is caused by the DOM architecture of editors. Indicator container overflows disabled input - on touch device event is first triggered on disabled input */
							} else {
								$indCont.appendTo($edtrCont);
							}
						}

						if (!self.options.renderFilterButton) {
							args.owner.element.on({
								mousedown: function (e) {
									if (edtr.options.readOnly) {
										self._toggleDropDown(e);
									}
								},
								blur: $.proxy(self._closeDropDown, self),
								keydown: $.proxy(self._toggleDropDownKeyboard, self)
							});
						}
					}
				}, editorOptions);

			if (colType === "date" || colType === "datetime" || colType === "time") {
				editorOptions = $.extend({},
					editorOptions,
					{
						enableUTCDates: this.options.type === "remote" ? true : this.grid.options.enableUTCDates,
						displayTimeOffset: this.options.type === "remote" ?
										0 :
										this.grid._calcOffsetForCol(null, col),
						valueChanged: $.proxy(this._filter, this),
						revertIfNotValid: false
					});
				editorCallbacks = $.extend(editorCallbacks, {
					valueChanged: $.proxy(this._filter, this)
				});
					/* M.H. 28 May 2014 Fix for bug #172388: Date filter editor doesn't take into account grid's column format */
				if (col.format) {
					editorOptions.dateInputFormat = col.format;
				}
			} else {
				editorCallbacks = $.extend(editorCallbacks, {
					textChanged: $.proxy(this._filter, this)
				});
			}

			if (this._isBool(colType)) {
				/* In case of bool column the editor show allow null values */
				editorOptions = $.extend({},
					editorOptions, {
						isLimitedToListValues: false,
						allowNullValue: true
					});
			}

			editorContainer = provider.createEditor(
				editorCallbacks,
				colKey,
				editorOptions,
				this.grid.options.tabIndex,
				col.format,
				$editor,
				this.options.type === "remote" ? 0 : this.grid._calcOffsetForCol(null, col)
			);

			if (!$editor) {
				/* Wrap the editor from a custom editor provider in the same divs as the predefined editors */
				$editor = editorContainer;

				var $indCont = parent.find(".ui-iggrid-indicatorcontainer");
				var parentDiv = $("<div />").addClass(this.css.customEditorParentDiv);
				var wrapperDiv = $("<div />").addClass(this.css.customEditorInputContainerDiv);
				var wrapperSpan = $("<span />").attr("data-filter-editor", true);

				$editor.appendTo(wrapperSpan);
				wrapperSpan.appendTo(wrapperDiv);

				if (self.options.filterButtonLocation === "left") {
					wrapperDiv.appendTo(parentDiv);
					$indCont.prependTo(parentDiv);
				} else {
					wrapperDiv.prependTo(parentDiv);
					$indCont.appendTo(parentDiv);
				}

				parentDiv.appendTo(parent);

				provider.setSize(parentDiv.width(), parentDiv.height());
			}

			$editor.data("colIndex", colIndex).data("colKey", colKey).data("provider", provider);
			this._editorProviders.push(provider);
			/* A.T. 29 Dec 2010 */
			if ($editor.is("input")) {
				$editor.addClass(this.css.filterCellEditor);
			} else {
				$editor.find("input").addClass(this.css.filterCellEditor);
			}
			/* replace the default editor aria-label with something more descriptive */
			editorInput = $editor.find("[aria-label]").first();
			editorLabel = editorInput.attr("aria-label");
			editorInput.attr("aria-label",
				this._getLocaleValue("filterEditorLabel")
					.replace("${columnName}", col.headerText ? col.headerText : colKey)
					.replace("${editorType}", editorLabel)
			);
			/* M.H. 29 Oct 2012 Fix for bug #120642 */
			/*return editor; */
		},
		_fixedColumnsChanged: function (args) {
			var i, start = args.start, $edtr,
				len = args.length,
				at = args.at;
			this.grid._rearrangeArray(this.options.columnSettings, start, len, at);
			this.grid._rearrangeArray(this._editorProviders, start, len, at);
			for (i = 0; i < this._editorProviders.length; i++) {
			    /* Add check in case column does not have filtering editor */
			    if (!this._hasEditor(this._editorProviders[ i ])) {
					continue;
				}
				$edtr = $(this._editorProviders[ i ].getEditor().element);
				$edtr.data("colIndex", i);
				$edtr.closest("td").find("span.ui-iggrid-filterbutton").data("colIndex", i);
			}
		},
		_columnsAltered: function (event, args) {
			var i, cs, start = args.start, len = args.len, idx = args.index;
			if (args.owner.id() !== this.grid.id() || (!start && !len && !idx)) {
				return;
			}
			for (i = 0; i < this.options.columnSettings.length; i++) {
				cs = this.options.columnSettings[ i ];
				if (this.grid._isColumnHidden(cs.columnKey) === true) {
					start += i <= start ? 1 : 0;
					len += i >= start && i < start + len ? 1 : 0;
					idx += i <= idx ? 1 : 0;
				}
			}
			this.grid._rearrangeArray(this.options.columnSettings, start, len, idx);
			this.grid._rearrangeArray(this._editorProviders, start, len, idx);
			for (i = 0; i < this._editorProviders.length; i++) {
				if (!this._hasEditor(this._editorProviders[ i ])) {
					continue;
				}
				$(this._editorProviders[ i ].getEditor().element).data("colIndex", i);
				$(this._editorProviders[ i ].getEditor().element)
					.closest("td")
					.find("span.ui-iggrid-filterbutton")
					.data("colIndex", i);
			}
		},
		_findColumnSetting: function (key) {
			var i;
			for (i = 0; i < this.options.columnSettings.length; i++) {
				if (this.options.columnSettings[ i ].columnKey === key) {
					return this.options.columnSettings[ i ];
				}
			}
		},
		/* Accepts parameters: */
		/* expressions - a list of filtering expressions (objects) */
		/* updateUI - flag specifying whether the filter row UI should also be updated when applying the filter */
		filter: function (expressions, updateUI, addedFromAdvanced) {
			/* Applies filtering programmatically and updates the UI by default.
				paramType="array" An array of filtering expressions, each one having the format {fieldName: , expr: , cond: , logic: } where  fieldName is the key of the column, expr is the actual expression string with which we would like to filter, logic is 'AND' or 'OR', and cond is one of the following strings: "equals", "doesNotEqual", "contains", "doesNotContain", "greaterThan", "lessThan", "greaterThanOrEqualTo", "lessThanOrEqualTo", "true", "false", "null", "notNull", "empty", "notEmpty", "startsWith", "endsWith", "today", "yesterday", "on", "notOn", "thisMonth", "lastMonth", "nextMonth", "before", "after", "thisYear", "lastYear", "nextYear". The difference between the empty and null filtering conditions is that empty includes null, NaN, and undefined, as well as the empty string.
				paramType="bool" optional="true" specifies whether the filter row should be also updated once the grid is filtered
				paramType="bool" excluded="true"
			*/
			var i, cond;
			this._loadingIndicator.show();
			if (expressions === undefined || expressions === null ||
				expressions.length === 0) {
				//clear filter condition if condition does not require expression
				for (i = 0; i < this.options.columnSettings.length; i++) {
					cond = this.options.columnSettings[ i ].condition;
					if (!this.requiresFilteringExpression(cond)) {
						this.options.columnSettings[ i ].condition = null;
					}
				}
			}
			if (!addedFromAdvanced) {
				this._filterDataSource(expressions, true);
				/* M.H. 5 Mar 2013 Fix for bug #120009: When filtering through the API method you are unable to apply multiple filters through separate calls. */
				this._updateFiltersUI([], false);
			} else {
				this._filterDataSource(expressions);
			}
			if (updateUI === undefined || updateUI === true) {
				this._updateFiltersUI(expressions === undefined ?
										this._generateExpressions() :
										expressions,
										addedFromAdvanced);
			}
		},
		_filter: function (ui, args) {
			clearTimeout(this._timeoutId);
			this._ui = ui;
			this._args = args;
			if (parseInt(this.options.filterDelay, 10) === 0) {
				this._filterInternal();
			} else {
				this._timeoutId = setTimeout($.proxy(this._filterInternal, this), this.options.filterDelay);
			}
		},
		/*jshint -W106 */
		_filterInternal: function (colIndex, colKey) {
			/* determine the column */
			var args = this._args, _colIndex, _colKey, noCancel, editorProvider, exprs;
			if (args !== undefined) {
				_colIndex = $(args.owner.element).data("colIndex");
				_colKey = $(args.owner.element).data("colKey");
			} else {
				_colIndex = colIndex;
				_colKey = colKey;
			}
			/* M.H. 14 Jan 2014 Fix for bug #161067: Using the after filter condition will leave values from the selected date unfiltered. */
			/* we want first to generate expressions so we pass it as arguments to the dataFiltering event. In this way we will allow users to manipulate filtering expressions before databinding */
			exprs = this._generateExpressions(true);
			noCancel = this._trigger(this.events.dataFiltering, null,
									{
										columnKey: _colKey,
										columnIndex: _colIndex,
										owner: this, newExpressions: exprs
									});
			if (noCancel) {
				this._loadingIndicator.show();
				editorProvider = this._editorProviders ? this._editorProviders[ _colIndex ] : null;
				/* mark the column so that we know it's not generated from the advanced filters */
				if (editorProvider) {
					editorProvider._addedFromAdvanced = false;
				}
				this._curColKey = _colKey;
				this._curColIndex = _colIndex;
				this._filterDataSource(exprs, false, true);
				/*this._trigger(this.events.dataFiltered, null, {columnKey: _colKey, columnIndex: _colIndex, owner: this, expressions: exprs}); */
			}
		},
		_filterDataSource: function (expressions, apiCall, updateUI) {
			/* updateUI is bool - it is possible expressions to be generated but we should update button title */
			var exprs, i, j, expr, col, button, cols = this.grid.options.columns,
				found = false, defaultTooltip, noCancel;
			defaultTooltip = this._getLocaleValue("tooltipTemplate")
								.replace("${condition}", this._getLocaleValue("noFilterLabel"));
			/* M.H. 27 Mar 2015 Fix for bug 190869: Using advanced filtering on unbound combobox-column causes endless loading */
			/* it should be verified for all columns (NOT only for unbound) - M.H. 3 Apr 2015 Fix for bug 162227: When column dataType is not defined filtering a column will throw a JavaScript error */
			/* when it is called from API(from filter) some of the expressions(for unbound columns) if it is possible to not have dataType(then they should be set) */
			if (apiCall) {
				if ($.ig.util.getType(expressions) === "array" && expressions.length) {
					for (i = 0; i < expressions.length; i++) {
						expr = expressions[ i ];
						if (expr.dataType) {
							continue;
						}
						col = this.grid.columnByKey(expr.fieldName);
						if (col) {
							if (col.dataType) {
								expr.dataType = col.dataType;
							} else {
								/* M.H. 19 Feb 2014 Fix for bug #162227: Handle Invalid Column Config in igGrid */
								expr.dataType = "string";
							}
						}
					}
				}
			}
			if (expressions !== undefined && !updateUI) {
				/* L.A. 09 May 2012 - reset all filtering states & UI on each new api call */
				if (apiCall === true) {
					/* M.H. 5 Mar 2013 Fix for bug #120009: When filtering through the API method you are unable to apply multiple filters through separate calls. */
					this.grid.dataSource.settings.filtering.expressions = expressions;
					/*ensure filter dialog specific API is called only when mode is advanced. */
					if (this.options.mode === "advanced") {
						this._filterDialogClearAll();
						for (i = 0; i < expressions.length; i++) {
							this._addFilterFromDialog(null, expressions[ i ]);
						}
					}
				} else {
					/* L.A. 24 September 2012 - fixing bug #122228 */
					/* Grid -> Advanced Filtering sample-> filter condition is not cleared */
					/* Different behavior needs to be applied. If the call is from the API */
					/* then the expressions should be agregated */
					/* Otherwise the call is made from the UI and the expressions needs */
					/* to be replaced */
					this.grid.dataSource.settings.filtering.expressions = expressions;
				}
			} else {
				if (expressions !== undefined && updateUI) {
					exprs = expressions;
				} else {
					exprs = this._generateExpressions(true);
				}
				/* update the tooltips, since we are doing simple filtering (expressions are not provided) */
				for (i = 0; i < cols.length; i++) {
					found = false;
					button = this.grid._rootContainer()
						.find("#" + this.grid.element[ 0 ].id + "_dd_" + cols[ i ].key + "_button");
					for (j = 0; j < exprs.length; j++) {
						if (cols[ i ].key === exprs[ j ].fieldName) {
							found = true;
							if ((exprs[ j ].expr === undefined ||
									exprs[ j ].expr === null || exprs[ j ].expr === "") &&
									this.requiresFilteringExpression(exprs[ j ].cond)) {
								button.attr("title", defaultTooltip);
							} else {
								/*button.attr('title', exprs[ j ].fieldName + ' ' + exprs[ j ].cond + ' ' + exprs[ j ].expr + ' '); */
								/*M.K. 1/19/2015 Fix for bug 187532: Filter icon shows tooltip content inconsistently */
								button.attr("title",
									this._getLocaleValue("tooltipTemplate")
										.replace("${condition}", this._getLabelTextByCondition(exprs[ j ].cond )));
							}
							break;
						}
					}
					if (!found) {
						/* place the default no filter */
						button.attr("title", defaultTooltip);
					}
				}
				this.grid.dataSource.settings.filtering.expressions = exprs;
			}
			if (this.options.persist) {
				this._saveFilteringExpressions();
			}
			/* M.H. 23 Jan 2013 Fix for bug #130586 */
			if (this.grid._hasUnboundColumns) {
				this.grid._rebindUnboundColumns = true;
			}
			/* A.T. 13 April 2011 fix for bug #72284 */
			this.grid.element.trigger("iggriduisoftdirty", { owner: this });
			noCancel = this.grid._trigger(this.grid.events.dataBinding, null,
								{
									owner: this.grid,
									dataSource: this.grid.dataSource
								});
			if (noCancel) {
				exprs = this.grid.dataSource.settings.filtering.expressions;

				/* A.T. fix for bug #73509 */
				/* it's important that paging also resets its "current" page Index, otherwise the paging dropdown, etc. won't be refreshed. */
				/* L.A. 03 May 2012 Fixed bug #110881 */
				/* If filtering is done local (only the selected page is filtered) then the pageIndex should not be changed to 0 */
				if (this.options.type === "remote") {
					this.grid.dataSource.settings.paging.pageIndex = 0;
					this.grid._shouldResetPaging = true;
				} else if (this.grid.container().find(".ui-iggrid-footer .ui-iggrid-results").length > 0) {
					/* M.H. 8 Mar 2013 Fix for bug #135130: When paging is defined after filtering and on filtering the footer is pagerRecordsLabelTemplate istead of filterSummaryTemplate */
					this.grid.container()
						.find(".ui-iggrid-footer .ui-iggrid-results")
						.data("overrideLabel", exprs.length);
				}
				this._filteringRequestCount++;
				this._preserveSorting();
				if (exprs.length === 0) {
					/* A.T. 4 April 2011 - Fix for bug #66210 */
					/*this._isFilteringRequest = false; */
					if (!apiCall) {
						this._shouldFireDataFiltered = true;
					}
					/* M.H. 15 Feb 2013 Fix for bug #132957 */
					if (this.options.type === "remote") {
						this._filteringRequestCount = 0;
						this.grid.dataSource.dataBind();
					} else {
						this.grid.dataSource.settings.filtering.type = "local";
						this._filteringRequestCount = 0;
						this.grid.dataSource.clearLocalFilter();
						this.grid._renderData();
					}
				} else {
					if (this.options.type === "remote") {
						if (!apiCall) {
							this._shouldFireDataFiltered = true;
						}
						this.grid.dataSource.dataBind();
					} else {
						this.grid.dataSource.settings.filtering.type = "local";
						this.grid.dataSource.filter(exprs);
						/* L.A. 07 January 2013 - Fixing bug #129527 dataBound event is fired twice on filtering */
						/* dataBound event is immediately fired in _renderData, therefore it should be commented here */
						/*this.grid._trigger(this.grid.events.dataBound, null, {owner: this.grid}); */
						this.grid._renderData();
						if (!apiCall) {
							this._trigger(this.events.dataFiltered, null,
											{
												columnKey: this._curColKey,
												columnIndex: this._curColIndex,
												owner: this, expressions: exprs
											});
						}
					}
				}
			}
		},
		_filterDataSourceClear: function (colKey, colIndex) {
			var i, exprs = this.grid.dataSource.settings.filtering.expressions,
				noCancel, noCancelFiltering,
				clearFiltering = false;
			for (i = 0; i < exprs.length; i++) {
				if (exprs[ i ].fieldName === colKey) {
					clearFiltering = true;
					/*A.T. 8 March 2012 - Fix for bug #104244 */
					/*exprs.remove(i); */
					$.ig.removeFromArray(exprs, i);
					break;
				}
			}
			/*M.H. Fix for bug 207107: When I clear filter with no filter applied the grid requests data from the server */
			/*When there are no expressions to clear there's no need to apply filtering. */
			if (!clearFiltering) {
				return;
			}
			this.grid.dataSource.settings.filtering.expressions = exprs;
			/* M.H. 25 Feb 2014 Fix for bug #165286: Filter expression is kept after dataBind when  "Clear Filter" condition is applied and persistence is enabled */
			if (this.options.persist) {
				this._saveFilteringExpressions();
			}
			/* trigger dirty so that any other features reset their UI and state */
			/*this.grid.element.trigger('iggriduidirty', {owner: this}); */
			/* A.T. 22 Nov 2011 - fix for bug #90396 */
			if (!this._curColKey || colKey) {
				this._curColKey = colKey;
				this._curColIndex = colIndex;
			}
			/* M.H. 14 Jan 2014 Fix for bug #161067: Using the after filter condition will leave values from the selected date unfiltered. */
			noCancelFiltering = this._trigger(this.events.dataFiltering, null,
													{
														columnKey: this._curColKey,
														columnIndex: this._curColIndex,
														owner: this, newExpressions: exprs
													});
			/*M.K. Fix for bug 207107: When I clear filter with no filter applied the grid requests data from the server */
			/*When there are no expressions to clear there's no need to apply filtering. */
			if (noCancelFiltering) {
				noCancel = this.grid._trigger(this.grid.events.dataBinding, null,
												{
													owner: this.grid,
													dataSource: this.grid.dataSource
												});

				if (noCancel) {
					this.grid.dataSource.settings.paging.pageIndex = 0;
					this._preserveSorting();
					this.grid._shouldResetPaging = true;
					/* M.H. 8 July 2015 Fix for bug 202230: When you clear filter the loading indicator is not rendered. */
					this._loadingIndicator.show();
					/* L.A. 24 October 2012 - Fixing bug #125473 Clearing the last remaining filtering expression causes a data rebinding (local filtering) */
					if (this.options.type === "remote") {
						if (exprs.length > 0) {
							this._shouldFireDataFiltered = true;
							this._filteringRequestCount++;
						} else {
							/* M.H. 13 Feb 2013 Fix for bug #131548 */
							this._filteringRequestCount = 0;
							this._shouldFireDataFiltered = true;
						}
						this.grid.dataSource.dataBind();
					} else {
						this.grid.dataSource.settings.filtering.type = "local";
						/* M.H. 8 Mar 2013 Fix for bug #135130: When paging is defined after filtering and on filtering the footer is pagerRecordsLabelTemplate istead of filterSummaryTemplate */
						if (this.grid.container().find(".ui-iggrid-footer .ui-iggrid-results").length > 0) {
							this.grid.container()
								.find(".ui-iggrid-footer .ui-iggrid-results")
								.data("overrideLabel", exprs.length);
						}
						if (exprs.length > 0) {
							this._filteringRequestCount++;
							this.grid.dataSource.filter(exprs);
						} else {
							this._filteringRequestCount = 0;
							this.grid.dataSource.clearLocalFilter();
						}
						this.grid._renderData();
						this._trigger(this.events.dataFiltered, null,
									{
										columnKey: this._curColKey,
										columnIndex: this._curColIndex,
										owner: this, expressions: exprs
									});
					}
				}
			}
		},
		_preserveSorting: function () {
			/* we need to be aware if there are groupedColumns or not. If there aren't we shouldn't do this. */
			/* A.T. Fix for bug #91599 */
			var hasGroupedCols = false, groupBy = this.grid.element.data("igGridGroupBy"),
				sortSettings = this.grid.dataSource.settings.sorting;
			if (groupBy && groupBy.options &&
				groupBy.options.groupedColumns &&
				groupBy.options.groupedColumns.length > 0) {
				hasGroupedCols = true;
			}
			if (sortSettings.expressions.length > 0 && hasGroupedCols) {
				sortSettings.defaultFields = sortSettings.expressions;
			}
		},
		/* M.H. 11 Mar 2014 Fix for bug #166528: Sorting and Filtering does not persist its state, when they are applied to unbound column */
		_getDataColumnFilteringExpressions: function (fe) {
			/* return only those filtering expressions that are for data bound columns(for which property unbound is not equal to TRUE) */
			if (!this.grid._hasUnboundColumns) {
				return fe;
			}
			var grid = this.grid, newFE;
			newFE = $.grep(fe, function (s) {
				var col = grid.columnByKey(s.fieldName);
				return !col || col.unbound !== true;
			});
			return newFE;
		},
		_saveFilteringExpressions: function () {
			var fe = this._getDataColumnFilteringExpressions(
					this.grid.dataSource.settings.filtering.expressions);
			if (this.element.closest(".ui-iggrid-root").data("igGrid")) {
				this.grid._savePersistenceData(fe, "filtering", this.grid.element[ 0 ].id);
			}
			this._filteringExpressions = fe;
		},
		_preserveFiltering: function () {
			var fe = this._filteringExpressions ||
						this.grid._getPersistenceData("filtering", this.grid.element[ 0 ].id);
			if (fe) {
				/* M.H. 11 Mar 2014 Fix for bug #166528: Sorting and Filtering does not persist its state, when they are applied to unbound column */
				/* because the first time we rebind _onUIDirty is not called we use a hack for removing the value in editors */
				if (this.grid._hasUnboundColumns) {
					this._updateFiltersUI([], false);
				}
				this.grid.dataSource.settings.filtering.expressions = fe;
				this.grid.dataSource.settings.filtering.defaultFields = fe;
				/* we need to set _defaultExpressions - used to populate UI editors */
				this._defaultExpressions = fe;
			}
		},
		_updateFiltersUI: function (expressions) {
			var i, editorProvider, condName, $li, exprLen = expressions.length,
				clearButton;
			/* L.A. 10 October 2012 - Fixing bug #124163 */
			/* Filter method does not update the UI when empty array is used and updateUI=true */
			/* M.H. 20 May 2013 Fix for bug #141618: When advancedModeEditorsVisible option is true, deleting an expression from the advanced filtering dialog does not change the value from the filtering editor. */
			if (this._editorProviders) {//expressions.length === 0 &&
				/* make sure we update (clear) the inputs */
				for (i = 0; i < this._editorProviders.length; i++) {
					if (this.options.columnSettings[ i ].allowFiltering !== false &&
						this._editorProviders[ i ].setValue) {
						this._editorProviders[ i ].setValue(null);
						/*this._editorProviders[i]._addedFromAdvanced = false; */
					}
				}
			}
			/* M.H. 21 Sep 2015 Fix for bug 206864: Calling filter with empty expressions array does not clear "Empty" and "NotEmpty" conditions with subsequent filtering operations */
			if (this.options.showEmptyConditions && !exprLen) {
				/* we should traverse all columnSetting and check whether there are filter conditions set to empty/notEmpty/null/notNull. */
				/* If so then dropdown selected conditions should be set to default values. If this is not done then bug 206864 will be reproduced - in generateExpressions it will be added these (empty)expressions as well. */
				for (i = 0; i < this.options.columnSettings.length; i++) {
					condName = this.options.columnSettings[ i ].condition;
					if (condName === "empty" || condName === "notEmpty" ||
						condName === "null" || condName === "notNull") {
						/* we need to reset to default filter condition in this case - to work properly _selectDropDownItem it is necessary to pass LI from the proper dropdown(no matter which LI) */
						$li = this.grid._rootContainer()
							.find("#" + this.grid.element[ 0 ].id + "_filtering_dd")
							.find("ul").children().first();
						if ($li.length) {
							this._selectDropDownItem({ currentTarget: $li }, null);
						}
					}
                }
			}
			this._updateFilterSelectionUI(expressions);
			for (i = 0; i < exprLen; i++) {
				condName = this._resolveConditionNameFromExpression(expressions[ i ]);
				/*2. update the editor text (and value) */
				editorProvider = this._editorProviders[ this._columnIndexFromKey(expressions[ i ].fieldName) ];
				/* L.A. 06 November 2012 - Fixing bug #126543 */
				/* igGridFiltering.filter method throws an error when filtered column is configured with allowFiltering: false */
				if (editorProvider !== undefined && editorProvider !== null && editorProvider.getEditor) {
					if (this.requiresFilteringExpression(condName)) {
						editorProvider.setValue(expressions[ i ].expr);
					} else {
						this._editorValueForCondition(condName, editorProvider);
						if (editorProvider.renderFormat !== "checkbox") {
							clearButton = editorProvider.editor.clearButton();
							if (clearButton !== undefined && clearButton.attr("id") &&
							clearButton.attr("id").indexOf("clearButton") !== -1) {
								clearButton.hide();
							}
						}
					}
					editorProvider._addedFromAdvanced = true;
				}
			}
			this._updateTooltips(expressions);
		},
		_updateFilterSelectionUI: function (expression) {
			var j, condName,
				filterList, items;
			/*1.  update the selected item in the filter dropdown */
			filterList = this.grid._rootContainer()
				.find("#" + this.grid.element[ 0 ].id + "_filtering_dd")
				.find("ul");
			items = filterList.children();
			/*	M.W.H. Fix for bug #204763: When custom filter is set as default its text is not in the editor. */
			condName = this._resolveConditionNameFromExpression(expression);
			for (j = 0; j < items.length; j++) {
				if ($(items[ j ]).attr("data-cond") === condName ||
					($(items[ j ]).attr("data-cond") === "" && condName === undefined)) {
					/* update selection */
					/* L.A. 29 October 2012 - Fixing bug #124166 - Filter client API method doesn't rebind the grid */
					this._selectDropDownItem({ currentTarget: items[ j ] }, null, expression);
					break;
				}
			}
		},
		_updateTooltips: function (expressions) {
			var button, title, found, titleText, tempTooltipExpr,
				condName, conditionLabel, i, j, expressionFieldName,
				cols = this.grid.options.columns, colsLength = cols.length,
				isSimpleMode = (this.options.mode === "simple" ||
								this.options.advancedModeEditorsVisible === true);
			titleText = this._getLocaleValue("tooltipTemplate")
							.replace("${condition}", this._getLocaleValue("noFilterLabel"));
			title = "";
			for (i = 0; i < expressions.length; i++) {
				/* update the advanced filtering tooltips */
				/* 1. find the tooltip for the column */
				button = this.grid._rootContainer()
					.find("#" + this.grid.element[ 0 ].id + "_dd_" + expressions[ i ].fieldName + "_button");
				/* A.T. 1 Sept 2011 - fix for bug #85220 */
				if (!this.requiresFilteringExpression(expressions[ i ].cond) ||
					expressions[ i ].expr === undefined || expressions[ i ].expr === null) {
					tempTooltipExpr = "";
				} else {
					tempTooltipExpr = expressions[ i ].expr;
					/* M.H. 1 Apr 2013 Fix for bug #137908: Date filter value is one day behind the selected date */
					if (expressions[ i ].type === "date" || expressions[ i ].type === "time") {
						if ($.ig.util.getType(tempTooltipExpr) === "number") {
							tempTooltipExpr = new Date(tempTooltipExpr);
						}
						if (expressions[ i ].type === "time") {
							tempTooltipExpr = tempTooltipExpr.toTimeString ?
								tempTooltipExpr.toTimeString() :
								tempTooltipExpr;
						} else if (this.grid.options.enableUTCDates &&
							$.ig.util.getType(tempTooltipExpr) === "date" &&
							tempTooltipExpr.toUTCString) {
							tempTooltipExpr = tempTooltipExpr.toUTCString();
						}
					}
				}
				/* M.H. 2 Apr 2013 Fix for bug #137910: Column filter tooltip shows the column key instead of column header when using Advanced filtering */
				expressionFieldName = expressions[ i ].fieldName;
				for (j = 0; j < colsLength; j++) {
					if (cols[ j ].key === expressionFieldName) {
						expressionFieldName = cols[ j ].headerText;
						break;
					}
				}
				/*	M.W.H. Fix for bug #204760: When custom condition is set as default expression the title of the dropdown button is not correct. */
				/*	Check for custom conditions. */
				condName = this._resolveConditionNameFromExpression(expressions[ i ]);
				conditionLabel = this._getLabelTextByCondition(condName);
				/* M.H. 17 Sep 2013 Fix for bug #148955: Filtering tooltip is different when filter through UI and API */
				if (isSimpleMode) {
					button
						.attr("title",
							this._getLocaleValue("tooltipTemplate")
								.replace("${condition}", conditionLabel));
					continue;
				}
				if (i === 0) {
					button.attr("title", expressionFieldName + " " + conditionLabel + " " + tempTooltipExpr + " ");
				} else {
					button.attr("title",
									title + expressions[ i ].logic + " " +
									expressionFieldName + " " + conditionLabel + " " + tempTooltipExpr + " ");
				}
				title = button.attr("title");
			}
			/* if some column doesn't have a filter applied, we should update its tooltip to match the "no filter" tooltip */
			for (i = 0; i < colsLength; i++) {
				found = false;
				for (j = 0; j < expressions.length; j++) {
					if (expressions[ j ].fieldName === cols[ i ].key) {
						found = true;
						break;
					}
				}
				if (!found) {
					/* update tooltip */
					this.grid._rootContainer()
						.find("#" + this.grid.element[ 0 ].id + "_dd_" + cols[ i ].key + "_button")
						.attr("title", titleText);
				}
			}
		},
		_resolveConditionNameFromExpression: function (expression) {
			var expressionFieldName,
				custConds = this._dsTransformedCustomConditions;

				expressionFieldName = expression.fieldName;
			/*	Check if the expression is a custom condition. */
			if (custConds && custConds[ expressionFieldName + "_" + expression.cond ]) {
				return expressionFieldName + "_" + expression.cond;
			} else {
				return expression.cond;
			}
		},
		_columnIndexFromKey: function (key) {
			var i, cols = this.grid.options.columns;
			for (i = 0; i < cols.length; i++) {
				if (cols[ i ].key === key) {
					return i;
				}
			}
		},
		_generateExpressions: function (filterRowTrigger) {
			/* iterate over the columns and generate the current filtering expressions array */
			var exprs = [], cols = this.grid.options.columns, expr, i,
				currentCondition, requiresEntry, isExprAdded, dt, isDateObject,
				defExpr, precise, format, preciseInd;
			for (i = 0; i < cols.length; i++) {
				if (this._editorProviders && this._editorProviders[ i ] &&
					this._editorProviders[ i ]._addedFromAdvanced && !filterRowTrigger) {
					continue;
				}
				/* if filtering is disabled for this column, exit - MH: for now exit if there aren't default expressions. */
				/* Otherwise get the first from the default expressions */
				/* M.H. 8 Apr 2015 Fix for bug 190504: Clearing a filter with the UI clears filters set with the defaultExpressions property in the column settings for columns without the filtering UI allowed */
				if (this.options.columnSettings[ i ].allowFiltering !== true) {
					defExpr = this.options.columnSettings[ i ].defaultExpressions;
					if (defExpr && defExpr.length) {
						expr = defExpr[ 0 ].expr;
						currentCondition = defExpr[ 0 ].cond;
					} else {
						continue;
					}
				} else {
					expr = this._getEditorVal(this._editorProviders[ i ]);
					currentCondition = this.options.columnSettings[ i ].condition;
				}
				requiresEntry = this.requiresFilteringExpression(currentCondition);
				if (currentCondition === undefined || currentCondition === null || currentCondition === "") {
					continue;
				}
				if ((expr === undefined || expr === null ||  expr === "") && requiresEntry) {
					continue;
				} /* else if (!requiresEntry) {
					expr = null;
				}
				*/
				precise = "";
				dt = cols[ i ].dataType;
				isDateObject = dt === "date" || dt === "time";
				/* M.H. 17 Jun 2013 Fix for bug #144579: Filtering by date when browser timezone is negative gives wrong results (date is one day behind) */
				if (isDateObject && expr) {
					if (this.options.type === "remote" &&
						this.options.filterExprUrlKey !== null &&
						this.options.filterExprUrlKey !== undefined) {
						expr = Date.UTC(expr.getUTCFullYear(),
										expr.getUTCMonth(),
										expr.getUTCDate(),
										expr.getUTCHours(),
										expr.getUTCMinutes());
					} else {
						/* detect whether there is precise datetime format */
						format = cols[ i ].format;
						if (format && format.indexOf) {
						/* M.K. 12 Nov 2014 Fix for bug 185048:Local filtering does not work as expected */
						/*with date values when the date column's format contains "H" */
							preciseInd = format.toLowerCase().indexOf("h");
							if (preciseInd === -1) {
								preciseInd = format.indexOf("m");
							}
							if (preciseInd === -1) {
								preciseInd = format.indexOf("s");
							}
							if (preciseInd > -1) {
								precise = format.substr(preciseInd);
							}
						}
						if ($.ig.util.getType(expr) === "date") {
							/* M.H. 23 Feb 2016 Fix for bug 214690: Filter condition "Before" is not giving the correct results */
							expr = new Date(expr.valueOf());
							if (precise === "" && currentCondition === "after") {
								/* M.H. 14 Jan 2014 Fix for bug #161067: Using the after filter condition will leave values from the selected date unfiltered. */
								expr.setHours(23);
								expr.setMinutes(59);
								expr.setSeconds(59);
								expr.setMilliseconds(999);
							}
						}
					}
				}
				isExprAdded = false;
				/*A.T. 28 March 2011 - Fix for bug #69561 */
				if (!isDateObject || (isDateObject && expr !== null &&
						expr !== undefined && currentCondition !== "empty" &&
						currentCondition !== "notEmpty" &&
						currentCondition !== "null" && currentCondition !== "notNull") ||
						(isDateObject && !this.requiresFilteringExpression(currentCondition))) {
					if (expr !== "" && (!this._isBool(dt)) && !this.options.filterExprUrlKey) {
						isExprAdded = true;
						this._addExpressions(exprs, cols[ i ].key, currentCondition, expr);
					} else if ((this._isBool(dt) && expr !== "" && expr !== null) ||
							((!this._isBool(dt)) &&
							((this.options.filterExprUrlKey !== undefined &&
								this.options.filterExprUrlKey !== null) ||
									this.options.type === "local"))) {
						isExprAdded = true;
						this._addExpressions(exprs, cols[ i ].key, currentCondition, expr);
					} else if (this._isBool(dt) && (expr === "" || expr === null) &&
								(currentCondition === "null" || currentCondition === "notNull" ||
							currentCondition === "empty" || currentCondition === "notEmpty")) {
						isExprAdded = true;
						this._addExpressions(exprs, cols[ i ].key, currentCondition, expr);
					}
					/* M.H. 6 Feb 2014 Fix for bug #162227: Handle Invalid Column Config in igGrid */
					if (isExprAdded) {
						if (dt === undefined && $.ig.util.getType(expr) === "string") {
							exprs[ exprs.length - 1 ].dataType = "string";
						}
						/* M.H. 10 Sep 2012 Fix for bug #120759 */
						if (cols[ i ].unbound) {
							exprs[ exprs.length - 1 ].dataType = dt;
						}
						if (precise) {
							exprs[ exprs.length - 1 ].preciseDateFormat = precise;
						}
					}
				}
			}
			return exprs;
		},
		_addExpressions: function (expressionsList, fieldName, condition, expressionValue) {
			if ($.ig.util.getType(expressionValue) === "array") {
				var i;
				for (i = 0; i < expressionValue.length; i++) {
					expressionsList.push({ fieldName: fieldName,
									   cond: condition,
									   expr: expressionValue[ i ],
									   logic: "OR" });
				}
			} else {
				expressionsList.push({ fieldName: fieldName, cond: condition, expr: expressionValue });
			}
		},
		_getDefaultCondition: function (type) {
			var result = "equals";
			if (type === undefined || type === null || type === "string") {
				result = "contains";
			} else if (type === "number") {
				result = "equals";
			} else if (type === "date") {
				result = "on";
			} else if (type === "time") {
				result = "at";
			} else if (this._isBool(type)) {
				result = "true";
			} else if (type === "object") {
				result = "";
			}
			return result;
		},
		_initDefaultSettings: function () {
			// fill in default column settings, so that later on we can get the current sort state of every sortable column
			// iterate through columns
			var settings = [], key, de, cs = this.options.columnSettings,
				i, j, k, l, cols = this.grid.options.columns, allowFiltering, defExpr,
				isToCheckUnboundColumns = (this.grid._hasUnboundColumns === true &&
											this.options.type === "remote"),
				conditionIsValid, conds, custConds;
			/* M.H. 19 Jul 2013 Fix for bug #147233: cannot set default filtering expressions in ig.DataSource (they aren't taken into account , similar to sorting default expressions)*/
			this._defaultExpressions = this.grid.dataSource.settings.filtering.expressions || [];
			/* initialize */
			if (cols && cols.length > 0) {
				for (i = 0; i < cols.length; i++) {
					allowFiltering = true;
					/* remote filtering should be forbidden for unbound columns */
					if (isToCheckUnboundColumns && this.grid.getUnboundColumnByKey(cols[ i ].key) !== null) {
						allowFiltering = false;
					}
					settings[ i ] = {
						"columnIndex": i,
						"columnKey": cols[ i ].key,
						"allowFiltering": allowFiltering
					};
				}
			}
			/* M.H. 24 Mar 2014 Fix for bug #165993: Sorting is not working with initial sorting, autogenerate column and no columns definition */
			/* we got defaultExpressions from columnSettings(only for those which have defined columnKey - NOTE: columnKey should be properly defined) */
			if (settings.length === 0 &&
				this.grid.options.autoGenerateColumns &&
				cs.length > 0) {
				for (i = 0; i < cs.length; i++) {
					if (!cs[ i ].columnKey) {
						continue;
					}
					/*	M.W.H.: Get the column type from the schema since the columns are not auto-generated yet.*/
					conds = this._populateConditionsList(cs[ i ].columnKey,
						this._getColType(cs[ i ].columnKey));
					defExpr = cs[ i ].defaultExpressions;
					custConds = cs[ i ].customConditions;
					if (defExpr && defExpr.length > 0) {
						for (k = 0; k < defExpr.length; k++) {
							/*	Check if the condition for the defExpr is allowed. */
							conditionIsValid = false;

							for (l = 0; l < conds.length; ++l) {
								/*	M.W.H. Fix for bug 203365: When you set the custom condition is set as a default expression the grid throws an error. */
								for (key in custConds) {
									if (custConds.hasOwnProperty(key)) {
										if (conds[ l ].condition === cs[ i ].columnKey + "_" + defExpr[ k ].cond) {
											conditionIsValid = true;
											break;
										}
									}
								}
								if (conditionIsValid) {
									break;
								}

								if (conds[ l ].condition === defExpr[ k ].cond) {
									conditionIsValid = true;
									break;
								}
							}
							if (!conditionIsValid) {
								throw new Error($.ig.util.stringFormat(
									this._getLocaleValue("defaultConditionContainsInvalidCondition"),
									cs[ i ].columnKey));
							}
							de = {
								fieldName: cs[ i ].columnKey,
								expr: defExpr[ k ].expr,
								cond: defExpr[ k ].cond
							};
							if (defExpr[ k ].logic) {
								de.logic = defExpr[ k ].logic;
							}
							this._defaultExpressions.push(de);
						}
					}
				}
			} else {
				for (i = 0; i < cs.length; i++) {
					for (j = 0; j < settings.length; j++) {
						/* M.H. 11 August 2015 Fix for bug 204196: Calling dataBind twice after moving a column with a custom filtering combobox causes an error */
						if (settings[ j ].columnKey === cs[ i ].columnKey ||
							(cs[ i ].columnKey === undefined && settings[ j ].columnIndex === cs[ i ].columnIndex)) {
							cs[ i ].columnKey = settings[ j ].columnKey;
							break;
						}
					}
					if (j === settings.length) {
						continue;
					}
					conds = this._populateConditionsList(cs[ i ].columnKey,
						this._getColType(cs[ i ].columnKey));
					for (key in cs[ i ]) {
						if (cs[ i ].hasOwnProperty(key)) {
							if (key !== "columnKey" && key !== "columnIndex") {
								settings[ j ][ key ] = cs[ i ][ key ];
							}
							/* M.H. 19 Jul 2013 Fix for bug #147233: cannot set default filtering expressions in ig.DataSource (they aren't taken into account , similar to sorting default expressions) */
							if (key === "defaultExpressions" && cs[ i ][ key ]) {
								defExpr = cs[ i ][ key ];
								custConds = cs[ i ].customConditions;
								for (k = 0; k < defExpr.length; k++) {
									/*	Check if the condition for the defExpr is allowed. */
									conditionIsValid = false;
									for (l = 0; l < conds.length; ++l) {
										/*	M.W.H. Fix for bug 203365: When you set the custom condition is set as a default expression the grid throws an error. */
										for (key in custConds) {
											if (custConds.hasOwnProperty(key)) {
												if (conds[ l ].condition === cs[ i ].columnKey + "_" + defExpr[ k ].cond) {
													conditionIsValid = true;
													break;
												}
											}
										}
										if (conditionIsValid) {
											break;
										}
										if (conds[ l ].condition === defExpr[ k ].cond) {
											conditionIsValid = true;
											break;
										}
									}
									if (!conditionIsValid) {
										throw new Error($.ig.util.stringFormat(
												this._getLocaleValue("defaultConditionContainsInvalidCondition"),
												cs[ i ].columnKey));
									}
									de = {
										fieldName: cs[ i ].columnKey,
										expr: defExpr[ k ].expr,
										cond: defExpr[ k ].cond
									};
									if (defExpr[ k ].logic) {
										de.logic = defExpr[ k ].logic;
									}
									this._defaultExpressions.push(de);
								}
							}
						}
					}
				}
			}
			/* copy */
			this.options.columnSettings = settings;
			/* store default expressions */
			/* L.A. 03 December 2012 - Fixing bug #128401 - $.ig.DataSource.filtering.expressions are cleared by igGridFiltering */
			this.grid.dataSource.settings.filtering.expressions = this._defaultExpressions;// || this.grid.dataSource.settings.filtering.expressions;
			/* M.H. 19 Jul 2013 Fix for bug #147233: cannot set default filtering expressions in ig.DataSource (they aren't taken into account , similar to sorting default expressions) */
			this.grid.dataSource.settings.filtering.defaultFields = this._defaultExpressions;
		},
		_transformCustomConditionsForDataSource: function () {
			var i, cs = this.options.columnSettings, curCS,
				custConds, curCond, newCond, key, keyCond;
			for (i = 0; i < cs.length; ++i) {
				curCS = cs[ i ];
				custConds = curCS.customConditions;
				if (custConds) {
					this._dsTransformedCustomConditions = this._dsTransformedCustomConditions || {};
					for (key in custConds) {
						if (custConds.hasOwnProperty(key)) {
							curCond = custConds[ key ];
							keyCond = curCS.columnKey + "_" + key;
							newCond = {
								requireExpr: !!curCond.requireExpr,
								filterFunc: curCond.filterFunc,
								expressionText: curCond.expressionText || key
							};
							/*	M.W.H. Fix for bug 203332: When you select the custom condition its text is not displayed in the editor. */
							if (!this._getLabelTextByCondition(keyCond)) {
								this.options.locale = this.options.locale || {};
								this.options.locale[ keyCond + "Label" ] = curCond.labelText;
								this.options.locale[ keyCond + "NullText" ] = curCond.labelText;
							}
							this._dsTransformedCustomConditions[ keyCond ] = newCond;
			}
				}
				}
			}
			this.grid.dataSource.settings.filtering.customConditions = this._dsTransformedCustomConditions;
		},
		_renderDropDown: function (type, id, colName) {
			var ul, i, item, obj, conds,
			cs = this.options.columnSettings, shouldClose,
			self = this, liHtml = "", dsExpr, listItems;
			if ($("#" + this.grid.id() + "_filtering_dd").length) {
				ul = $("#" + this.grid.id() + "_filtering_dd").find("ul");
			} else {
				ul = this._renderDropDownElement(id, colName);
			}
			conds = this._populateConditionsList(colName, this._getColType(colName));
			if (this.options.filterDropDownItemIcons !== true && conds.length > 0 ) {
				liHtml += "<li tabindex='" + this.grid.options.tabIndex + "' class='" +
				this.css.filterDropDownListItem + " " + this.css.filterDropDownListItemClear +
					"'> <a  class='ui-corner-all'>" + this._getLocaleValue("clearLabel") + "</a> </li>";
				for (i = 0; i < conds.length; ++i) {
					liHtml += "<li tabindex='" + this.grid.options.tabIndex + "' class='" +
					this.css.filterDropDownListItem + "' data-cond='" +
						(conds[ i ].condition === undefined ? "" : conds[ i ].condition) + "' >" +
						"<a  class='ui-corner-all'>" + conds[ i ].text + "</a> </li>";
				}
				ul.append(liHtml);
			} else if (this.options.filterDropDownItemIcons === true  && conds.length > 0) {
				obj = {
					itemClass: this.css.filterDropDownListItemWithIcons,
					imgContainerClass: this.css.filterItemIconContainer,
					textClass: this.css.filterDropDownListItemTextContainer
				};
				this._renderDropDownToList(obj, [{
					text: this._getLocaleValue("clearLabel"),
					localeId: "clearLabel",
					imgClass: this.css.filterItemIconClear,
					itemClass: this.css.filterDropDownListItemClear
				}], ul);
				this._renderDropDownToList(obj, conds, ul);
			}
			ul.parent().on({

			//bind mousedown of the div element containing the scrollbar
			mousedown: function() {
					self._cancelNextBlur = true;
				}
			});
			listItems = ul.children();
			listItems.on({
				focus: function (evt) {
					$(evt.target).parent().data("focussed", true);
				},
				blur: function (evt) {
					setTimeout(function () {
						shouldClose = true;
						for (i = 0; i < listItems.length; i++) {
							if (document.activeElement === listItems.eq(i)[ 0 ]) {
								shouldClose = false;
								break;
							}
						}
						if (shouldClose) {
							$(evt.target).parent().data("focussed", false);
							self._checkCloseDropDown(evt);
						}
					}, 10);
				},
				keydown: $.proxy(this._changeSelectionKeyboard, this)
			});
			/* if the mode is "Advanced", add the "Advanced" button */
			if (this.options.mode === "advanced") {
				this._renderAdvancedButton(ul);
			}
			for (i = 0; i < this.grid.dataSource.settings.filtering.expressions.length; i++) {
				if (this.grid.dataSource.settings.filtering.expressions[ i ].fieldName === colName) {
					dsExpr = this.grid.dataSource.settings.filtering.expressions[ i ];
				}
			}
			/*A.T. 14 Feb 2011 - Fix for bug #65814 */
			/* set initially selected value, if any */
			for (i = 0; i < cs.length; i++) {
				if (cs[ i ].columnKey === colName) {
					// find the item
					if (cs[ i ].condition === "null") {
						item = ul.find(":contains(\"" + this._getLabelTextByCondition("null") + "\")");
					} else if (!this.requiresFilteringExpression(cs[ i ].condition) && !dsExpr) {
						continue;
					} else {
						item = ul.find(":contains(\"" + this._getLabelTextByCondition(cs[ i ].condition) + "\")");
					}
					item = item.children().first().closest("li");
					item.addClass(this.css.filterDropDownListItemActive)
						.parent()
						.data("selectedItem", $("li", item.parent()).index(item));
				}
			}
			if (dsExpr) {
			    this._updateFilterSelectionUI(dsExpr);
			}
		},
		_renderAdvancedButton: function (ul) {
			var li;
			li = $("<li></li>")
				.appendTo(ul)
				.addClass(this.css.filterDropDownListItemAdvanced);
			/* render the igButton inside the LI */
			this._currentButton = $(toStaticHTML("<input type=\"button\"></input>"));
			this._currentButton
				.igButton({ labelText: this._getLocaleValue("advancedButtonLabel") })
				.attr({
					"data-localeid": "advancedButtonLabel",
					"data-localeattr": "value"
				})
				.on({
				mousedown: $.proxy(this._openFilterDialog, this)
			});
			li.append(this._currentButton);
		},
		_openFilterDialogFromKeyboard: function (event) {
			if (event.keyCode === $.ui.keyCode.ENTER) {
				this._openFilterDialog(event);
			}
		},
		_checkModalDialogFocus: function () {
			/* if modal dialog is opened and the user starts tabbing through grid elements(inside grid container) - like grid data cells/ grid header cells/etc. focus first element inside modal dialog(fix for bug 186625) */
			/* M.H. 29 June 2015 Fix for bug 186625: When a Feature Chooser is used and one of the dialogs is displayed you can move focus back to the grid (using TAB) */
			var $dialog = this._getFilterDialog(),
				$container = this.grid._rootContainer();
			$container.off("keydown.focusChecker");
			$container.on("keydown.focusChecker", function (e) {
				var tabElems, target, gridContainer = $container[ 0 ];
				if (e.keyCode === $.ui.keyCode.TAB) {
					target = document.activeElement;
					if (!target || !gridContainer) {
						return;
					}
					if (target === gridContainer ||
							($.contains(gridContainer, target) &&
								!$.contains($dialog[ 0 ], target))) {
						tabElems = $(":tabbable", $dialog);
						tabElems.first().trigger("focus");
						return;
					}
				}
			});
		},
		_removeFilterDialog: function () {
			this._getFilterDialog().remove();
			this._filterDialog = null;
		},
		_getFilterDialog: function () {
			this._filterDialog = this._filterDialog && this._filterDialog.length ?
									this._filterDialog :
									this.grid._rootContainer()
									.find("#" + this.grid.container().attr("id") + "_dialog");
			return this._filterDialog;
		},
		_filterDialogOkClicked: function (event, ui) {
			var noCancel = this._trigger(this.events.filterDialogFiltering, null, {
				dialog: this._getFilterDialog(),
				owner: this
			});
			if (noCancel) {
				ui.toClose = true;
			}
		},
		_openFilterDialog: function (event, columnKey) {
			var $target = $(event.target),
				dialog = this._getFilterDialog();
			/* fire filterDialogOpening event */
			this._dialogCurrentColumn = $target.closest("ul").data("colName");
			if (this._dialogCurrentColumn === undefined ||
				this._dialogCurrentColumn === null) {
				/* M.H. 30 March 2012 Fix for bug #106217 */
				if (columnKey !== null && columnKey !== undefined) {
					this._dialogCurrentColumn = columnKey;
				} else {
					/* in advanced mode when we don't render dropdowns there is no UL, so we take the col name from the closest TH which is the header's TH */
					this._dialogCurrentColumn = $target.closest("th").data("colName");
				}
			}
			/* L.A. 10 May 2012 Fixing bug #110975 */
			if (this._dialogCurrentColumn === undefined ||
				this._dialogCurrentColumn === null) {
				this._dialogCurrentColumn = $target.attr("data-col-key");
			}
			dialog[ this.options.dialogWidget ]("openModalDialog");
			event.preventDefault();
			event.stopPropagation();
		},
		/* M.H. 30 March 2012 Fix for bug #106217 */
		_filterDialogOpening: function (event) {
			/* show the dialog that has been created before */
			var maxZ, left, top, pos, h, w, bh, dh, dw, bw, addDefault = true,
				noCancel = true, block = this.grid._rootContainer()
				.find("#" + this.grid.container().attr("id") + "_block"),
				dialog = this._getFilterDialog(),
				rOffset, i, expressions = this.grid.dataSource.settings.filtering.expressions;
			/* M.H. 29 June 2015 Fix for bug 186625: When a Feature Chooser is used and one of the dialogs is displayed you can move focus back to the grid (using TAB) */
			this._checkModalDialogFocus();
			/* M.H. 10 July 2012 Fix for bug #106407 */
			maxZ = $.ig.getMaxZIndex(this.grid.container().attr("id") + "_dialog");
			block.css("zIndex", maxZ + 1);
			dialog.css("zIndex", maxZ + 2);
			/* recalc containment */
			/* L.A. 13 June 2012 Fixing bug #114457 Advanced search filtering dialog cannot be dragged outside of the grid */
			if (this.options.filterDialogContainment === "owner") {
				dialog.draggable("option", "containment", this.grid._rootContainer());
			} else {
				/* M.H. 22 May 2014 Fix for bug #162225: Allow Users to Position the igGrid Advanced Filter Dialog Anywhere in Browser Window */
				dialog.draggable("option", "containment", "document");
			}
			/* M.H. 5 Mar 2013 Fix for bug #120009: When filtering through the API method you are unable to apply multiple filters through separate calls. */
			dialog.find(".ui-iggrid-filtertable tbody tr").remove();
			this._dialogCurrentType = this.grid.columnByKey(this._dialogCurrentColumn).dataType;
			/* M.H. 8 Mar 2013 Fix for bug #135184: Columns are added for filtering if you open the advanced filtering dialog and click Cancel */
			dialog.find(".ui-iggrd-filtertable tbody tr").remove();
			if (expressions && expressions.length > 0) {
				addDefault = true;
				for (i = 0; i < expressions.length; i++) {
					/* M.H. 8 Mar 2013 Fix for bug #135184: Columns are added for filtering if you open the advanced filtering dialog and click Cancel */
					if (!addDefault || expressions[ i ].fieldName === this._dialogCurrentColumn) {
						addDefault = false;
					}
					/*this._addFilterFromDialog(null, expressions[ i ]); */
					this._addFilterFromDialog(null, expressions[ i ]);
				}
				if (addDefault) {
					this._addFilterFromDialog();
				}
				/* V.K. 31 October 2017 Fixing bug #244549 */
				this._setFilteringConditions(expressions, dialog);
			} else {
				this._addFilterFromDialog();
			}
			noCancel = this._trigger(this.events.filterDialogOpening, null, { dialog: dialog, owner: this });
			if (noCancel) {
				/* M.H. 9 Nov 2012 Fix for bug #126471 */
				pos = $.ig.util.offset(this.grid._rootContainer());
				left = pos.left;
				top = pos.top;
				if (block.outerWidth() !== this.grid._rootContainer().outerWidth()) {
					block.css("width", this.grid._rootContainer().outerWidth());
				}
				if (block.outerHeight() !== this.grid._rootContainer().outerHeight()) {
					block.css("height", this.grid._rootContainer().outerHeight());
				}
				/* hide any error messages that are shown */
				this.grid._rootContainer()
					.find("#" + this.grid.container().attr("id") + "_dialog_error").hide();
				rOffset = $.ig.util.getRelativeOffset(block);
				block.css({ left: left - rOffset.left, top: top - rOffset.top }).fadeToggle();
				/* show the actual dialog */
				w = this.grid._rootContainer().outerWidth();
				h = this.grid._rootContainer().outerHeight();
				/* calculate browser height and width, and if the grid's w  & h exceed the browser ones, position the advanced filtering dialog */
				/* so that it can be seen on screen */
				bw = $(window).width();
				bh = $(window).height();
				if (w + left > bw) {
					w = w - (w + left - bw);
				}
				if (w <= 0) {
					w = this.grid._rootContainer().outerWidth();
				}
				if (h + top > bh) {
					h = h - (h + top - bh);
				}
				if (h <= 0) {
					h = this.grid._rootContainer().outerHeight();
				}
				dh = parseInt(this.options.filterDialogHeight, 10);
				dw = parseInt(this.options.filterDialogWidth, 10);
				if (isNaN(dh) || dh <= 0) {
					dh = dialog.outerHeight();
				}
				if (isNaN(dw) || dw <= 0) {
					dw = dialog.outerWidth();
				}
				/* L.A. 05 September 2012 Fixing bug #120390 */
				/* When the grid is shorter than the Advanced filtering dialog the pop up window hides its titlebar */
				top = top + parseInt(h / 2, 10) - dh / 2;
				left = left + parseInt(w / 2, 10) - dw / 2;
				top = top < 0 ? pos.top : top;
				left = left < 0 ? pos.left : left;
				rOffset = $.ig.util.getRelativeOffset(dialog);
				/* focus dialog so that the dropdown closes (on blur), and the advanced dialog can be closed with the ESCAPE key */
				dialog.trigger("focus");
				/* close dropdown */
				/* M.H. 4 Oct 2013 Fix for bug #151434: When filtering is advanced and advancedModeEditorsVisible = true the button for advanced filtering dialog is missing from the feature chooser. */
				if (!(this.options.mode === "advanced" && this.options.advancedModeEditorsVisible === false) &&
						this._currentTarget !== null && this._currentTarget !== undefined) {
					this._toggleDropDown({ currentTarget: this._currentTarget }, true);
				}
			} else {
				event.preventDefault();
				event.stopPropagation();
			}
		},
		_filterDialogOpened: function () {
			var dialog = this._getFilterDialog();
			this._trigger(this.events.filterDialogOpened, null, { dialog: dialog, owner: this });
		},
		_closeFilterDialog: function (event) {
			var dialog = this._getFilterDialog();
			dialog[ this.options.dialogWidget ]("closeModalDialog", false, event);
            event.preventDefault();
            event.stopPropagation();
		},
		/* V.K. 31 October 2017 Fixing bug #244549 */
		_setFilteringConditions: function(filtExpr, dialog) {
			var boolLogicDropDown = dialog.find("div." +
								    this.css.filterDialogAddConditionDropDown + " input:first");
			if ( filtExpr.length > 0 ) {
                if (filtExpr[ 0 ].logic === "AND") {
                    boolLogicDropDown.val(this._getLocaleValue("filterDialogAllLabel"));
                } else {
                    boolLogicDropDown.val(this._getLocaleValue("filterDialogAnyLabel"));
				}
			}
		},
		_filterDialogClosing: function (evt, ui) {
			var noCancel = this._trigger(this.events.filterDialogClosing, null, { owner: this });
			if (!noCancel) {
				ui.toClose = false;
				evt.preventDefault();
				evt.stopPropagation();
			} else {
				ui.toClose = true;
				}
		},
		_filterDialogClosed: function (evt, ui) {
			this._trigger(this.events.filterDialogClosed, null, { owner: this });
			if (ui.accepted) {
				this._searchFilterDialog();
			}
		},
		_getColumnCondByText: function (text, colKey) {
			var conds = this._populateConditionsList(colKey, this._getColType(colKey));
			var cond = conds.filter(function(cond) {
				return cond.text === text;
			});
			return cond.length !== 0 ? cond[ 0 ].condition : "";
		},
		_searchFilterDialog: function () {
			var expressions = [], rows, boolLogic, filterLogic, i, type, exprObj, $row, selectedCol,
				expr, noCancelFiltering = true, cond, col, $input, hrs, mins, sec, ms, provider;

				/* construct filter expressions from table */
			rows = this._getFilterDialog().find("[data-af-row]");
			if (!rows.length) {
				rows = this.grid._rootContainer()
					.find("#" + this.grid.container().attr("id") + "_dialog table tbody").children();
			}
				boolLogic = "and";
				filterLogic = this.grid._rootContainer()
					.find("#" + this.grid.container().attr("id") + "_dialog input:first");
				if (filterLogic.length > 0) {
					boolLogic =
						this.grid._rootContainer()
						.find("#" + this.grid.container().attr("id") +
						"_dialog input:first")[ 0 ].value === this._getLocaleValue("filterDialogAllLabel") ?
							"AND" : "OR";
				}
				for (i = 0; i < rows.length; i++) {
				$row = $(rows[ i ]);
					/* M.H. 3 June 2015 Fix for bug 192909: Advanced filtering mode in igGrid builds wrong filtering expression */
				$input = this._getDialogColSelByRow($row);
				selectedCol = $input.data("igTextEditor").getSelectedListItem().data("colKey");
				if (selectedCol !== undefined) {
					col = this.grid.columnByKey(selectedCol);
				}
				if (!col) {
					col = this.grid.columnByText($input[ 0 ].value);
				}
				if (!col) {
					continue;
				}
				type = col.dataType; // get the column type
				provider = this._getDialogExprSelByRow($row).data("provider");
				expr = provider.getValue();
				/* M.H. 2 Mar 2016 Fix for bug 215135: Filtering by "Ends with" condition from the advanced filtering dialog  when there's no input throws an error */
				expr = (!expr && type === "string") ? "" : expr;
				cond = this._getColumnCondByText(this._getDialogCondSelByRow($row)[ 0 ].value, col.key);
					/* M.H. 1 Apr 2013 Fix for bug #137908: Date filter value is one day behind the selected date */
					if ($.ig.util.getType(expr) === "date") {
						/* M.H. 14 Jan 2014 Fix for bug #161067: Using the after filter condition will leave values from the selected date unfiltered. */
						/* M.H. 14 Sep 2015 Fix for bug 206390: When conditions are changed on the same date valie, filtering results are incorret in advanced filtering mode */
						/* M.H. 18 Sep 2015 Fix for bug 206802: Uncaught TypeError: expr.setHours is not a function occurred when using advanced filter on datetime columns and set filter condition "After" */
						/* when col.format is set to DateTime(longTime etc) then we should not change dateTime object */
						/* TODO: implement filtering in DataSource when filtering is local and should be performed only for dates(exclude hours/mins, secs, milisecs) */
						if (this.options.type === "local" && (!col.format || col.format === "date")) {
							/* when filtering by date(if col.format is not set - it is by date) */
							if (cond === "after") {
								hrs = 23;
								mins = 59;
								sec = 59;
								ms = 999;
							} else {// if (cond === "before")
								/* if filtered by "after" and after that filtering cond is changed to On/Before/etc. hrs, mins, sec, ms are not changed */
								hrs = 0;
								mins = 0;
								sec = 0;
								ms = 0;
							}
						}
						if (provider.editor && provider.editor.options.enableUTCDates) {
							if (hrs === undefined) {
								hrs = expr.getUTCHours();
								mins = expr.getUTCMinutes();
							}
							expr = Date.UTC(expr.getUTCFullYear(), expr.getUTCMonth(), expr.getUTCDate(), hrs, mins);
						} else if (hrs !== undefined) {
							expr.setHours(hrs);
							expr.setMinutes(mins);
							expr.setSeconds(sec);
							expr.setMilliseconds(ms);
						}
					}
					exprObj = {
						/* fire user-defined function to extract expression from row */
						fieldName: col.key,
						cond: cond,
						expr: expr,
						logic: boolLogic,
						type: type
					};
					/* M.H. 20 Mar 2015 Fix for bug 190869: Using advanced filtering on unbound combobox-column causes endless loading */
					if (col.unbound && type) {
						exprObj.dataType = type;
					} else if (type === undefined && $.ig.util.getType(expr) === "string") {
						/* M.H. 19 Feb 2014 Fix for bug #162227: Handle Invalid Column Config in igGrid */
						exprObj.dataType = "string";
					}
					expressions.push(exprObj);
				}
				/* when the editors are visible and the mode is advanced, make sure we are not ignoring the filter row (Bug #70099) */
				/*if (this.options.advancedModeEditorsVisible === true && this.options.mode === "advanced") {
					merge the two arrays of expressions
					$.merge(expressions, this._generateExpressions());
				} */
				this._currentAdvancedExpressions = expressions;
				/* there are no column key / index here, because advanced filtering may include many colum filters, it doesn't have to be just one. */
				/* M.H. 14 Jan 2014 Fix for bug #161067: Using the after filter condition will leave values from the selected date unfiltered. */
				/* passing filtering expressions to the dataFiltering event. In this way we will allow users easily to manipulate filtering expressions before databinding */
				noCancelFiltering = this._trigger(this.events.dataFiltering, null,
												{
													owner: this,
													newExpressions: expressions
												});
				if (noCancelFiltering) {
					this.filter(expressions, true, true); // the third parameter denotes that those filters have been added from the advanced window
				}
		},
		_filterDialogStartMove: function () {
			this._isFilterDialogMouseDown = true;
		},
		_filterDialogStopMove: function () {
			this._isFilterDialogMouseDown = false;
			this._dialogClientX = undefined;
			this._dialogClientY = undefined;
		},
		_filterDialogMove: function (e, ui) {
			$(e.target).find(".ui-igedit-fieldincontainer").igTextEditor("hideDropDown");
			/*var dialog = $('#' + this.grid._rootContainer().attr('id') + '_dialog'), left, top, newLeft, newTop, noCancel = true; */
			this._trigger(this.events.filterDialogMoving, null, {
				/* M.H. 22 May 2014 Fix for bug #162225: Allow Users to Position the igGrid Advanced Filter Dialog Anywhere in Browser Window */
				dialog: e.target, owner: this, originalPosition: ui.originalPosition, position: ui.position
			});
		},
		_renderFilterDialog: function () {
			var dialog, condObj, dropDownData, condElement, condDropDown, closeButton, f = this,
				opts = this.options,
				id = this.grid.container().attr("id"),
				captionsContainer, dialogContent,
				noCancel = true, addClearButtons, limit, container, containment,
				titleLabel = this._getLocaleValue("filterDialogCaptionLabel"),
				searchButtonLabel = this._getLocaleValue("filterDialogOkLabel"),
				cancelButtonLabel = this._getLocaleValue("filterDialogCancelLabel");
			container = this.grid._rootContainer();
			if (this.options.filterDialogContainment === "owner") {
				containment = this.grid._rootContainer();
			} else {
				containment = "window";
			}
			dialog = $("<div></div>")
				.appendTo(container)
				.attr("id", id + "_dialog");
			dialog[ this.options.dialogWidget ]({
				containment: containment,
				locale: {
					modalDialogCaptionText: titleLabel,
					buttonApplyText: searchButtonLabel,
					buttonCancelText: cancelButtonLabel
				},
				modalDialogWidth: opts.filterDialogWidth,
				modalDialogHeight: opts.filterDialogHeight,
				gridContainer: this.grid._rootContainer(),
				/*events */
				modalDialogOpening: $.proxy(this._filterDialogOpening, this),
				modalDialogOpened: $.proxy(this._filterDialogOpened, this),
				modalDialogMoving: $.proxy(this._filterDialogMove, this),
				modalDialogClosing: $.proxy(this._filterDialogClosing, this),
				modalDialogClosed: $.proxy(this._filterDialogClosed, this),
				buttonOKClick: $.proxy(this._filterDialogOkClicked, this),
				tabIndex: this._getNextTabIndex()
			});
            captionsContainer = dialog[ this.options.dialogWidget ]("getCaptionButtonContainer");
            closeButton = $("<span></span>")
                .appendTo($("<a></a>")
                    .appendTo(captionsContainer)
                    .attr({
                        "href": "#",
                        "role": "button",
                        "data-localeid": "filterDialogCloseLabel",
                        "data-localeattr": "title",
                        "title": this._getLocaleValue("filterDialogCloseLabel"),
                        "tabindex": this._getNextTabIndex()
                    })
                    .on({
                        click: $.proxy(this._closeFilterDialog, this)
                    })
                    .addClass("ui-dialog-titlebar-close ui-corner-all"))
                    .addClass("ui-icon ui-icon-closethick");
			noCancel = this._trigger(this.events.filterDialogContentsRendering, null,
										{
											dialogElement: dialog,
											owner: this
										});
			if (noCancel) {
				dialogContent = dialog[ this.options.dialogWidget ]("getContent");
				/* add condition dialog */
				condObj = {
					label1: this._getLocaleValue("filterDialogConditionLabel1"),
					label2: this._getLocaleValue("filterDialogConditionLabel2")
				};
				dropDownData = [
					{
						text: this._getLocaleValue("filterDialogAllLabel"),
						dataLocale: "filterDialogAllLabel",
						value: "all"
					},
					{
						text: this._getLocaleValue("filterDialogAnyLabel"),
						dataLocale: "filterDialogAnyLabel",
						value: "any"
					}
				];
				if (this.options.filterDialogAddConditionTemplate &&
					typeof this.options.filterDialogAddConditionTemplate === "string") {
					condElement = $(this._fTmplWrappers[ this.grid.id() +
									"_filterDialogAddConditionTemplate" ](condObj));
				} else {
					/* K.D. July 15, 2015 Bug #201576 Adding title to the select. */
					condElement = $("<div><span data-localeid='filterDialogConditionLabel1'>" + condObj.label1 +
									"</span><div><input tabindex='" + this._getNextTabIndex() + "' " +
									"data-localeattr='title' " +
									"data-localeid='filterDialogConditionDropDownLabel' " +
									" title='" +
									this._getLocaleValue("filterDialogConditionDropDownLabel") +
									"'/></div><span data-localeid='filterDialogConditionLabel2'>" +
									condObj.label2 + "</span></div>");
				}
				condElement.appendTo(dialogContent).addClass(this.css.filterDialogAddCondition);
				if (this.options.filterDialogAddConditionDropDownTemplate &&
					typeof this.options.filterDialogAddConditionDropDownTemplate === "string") {
					condDropDown = $(this._fTmplWrappers[ this.grid.id() +
							"_filterDialogAddConditionDropDownTemplate" ](dropDownData));
					condDropDown.appendTo(condElement.find("div")
						.addClass(this.css.filterDialogAddConditionDropDown)
						.find("select"));
				} else {
					condElement.find("div")
					.addClass(this.css.filterDialogAddConditionDropDown)
					.find("input").igTextEditor({
						language: this.grid.options.language,
						preventSubmitOnEnter: true,
						listItems: [ dropDownData[ 0 ].text, dropDownData[ 1 ].text ],
						button: "dropdown",
						isLimitedToListValues: true,
						allowNullValue: false,
						buttonType: "dropdown",
						height: 24,
						width: "80px",
						value: dropDownData[ 0 ].text,
						dropDownAttachedToBody: true
					});
				}

				addClearButtons = $("<div></div>").appendTo(dialogContent);
				/* add filters table */
				$(toStaticHTML("<input type=\"button\"></input>"))
							.attr({
								"tabindex": this._getNextTabIndex(),
								"data-af-add-button": true,
								"data-localeid": "filterDialogAddLabel",
								"data-localeattr": "value"
							})
							.appendTo($("<span></span>")
							.appendTo(addClearButtons)
							.addClass(this.css.filterDialogAddButton))
							.igButton({
								labelText: this._getLocaleValue("filterDialogAddLabel"),
								width: this.options.filterDialogAddButtonWidth,
								tabindex: this._getNextTabIndex()
							}).on({
								click: $.proxy(this._addFilterFromDialog, this)
							});
				/* add Clear All button */
				/* if (this.options.showFilterDialogClearAllButton === true) { */
				$("<button type='button' />")
						.attr({
							"id": id + "_afd_clearall",
							"tabindex": this._getNextTabIndex(),
							"data-af-clear-all-button": true
						})
						.appendTo(addClearButtons)
						.css("float", "right")
						.igButton({
							labelText: this._getLocaleValue("filterDialogClearAllLabel"),
							click: $.proxy(this._filterDialogClearAll, this),
							css: {
								"buttonClasses": this.css.filterDialogClearAllButton,
								"buttonHoverClasses": "",
								"buttonActiveClasses": "", //when button is clicked
								"buttonFocusClasses": "", //when button get focus
								"buttonLabelClass": ""
							}
						});
				$("<label></label>")
					.appendTo(dialogContent)
					.attr("id", dialog.attr("id") + "_error")
					.hide()
					.text(this._getLocaleValue("filterDialogErrorLabel"))
					.addClass("ui-widget ui-state-error ui-igvalidator-label");
				$("<table><tbody></tbody></table>")
					.appendTo(dialogContent)
					.addClass(this.css.filterDialogFiltersTable)
					.css("width", "100%")
					.css("border-collapse", "collapse")
					.css("border-spacing", "0px");
				/*A.T. 14 Feb 2011 - Fix for #64483 */
				if (this._hc === true) {
					limit = this.grid._rootContainer()
						.find("#" + this.grid.element[ 0 ].id.split("_")[ 0 ] + "_container");
				} else {
					limit = this.grid._rootContainer();
				}
				dialog.on({
					keydown: function (e) {
						var tabElems, first, last;
						if (e.keyCode === $.ui.keyCode.ESCAPE) {
							f._closeFilterDialog(e);
						}
						/* M.H. 29 June 2015 Fix for bug 186625: When a Feature Chooser is used and one of the dialogs is displayed you can move focus back to the grid (using TAB) */
						if (e.keyCode !== $.ui.keyCode.TAB) {
							return;
						}
						tabElems = $(":tabbable", dialog);
						first = tabElems.first();
						last = tabElems.last();
						if (e.target === last[ 0 ] && !e.shiftKey) {
							first.trigger("focus");
							return false;
						}
						if (e.target === first[ 0 ] && e.shiftKey) {
							last.trigger("focus");
							return false;
						}
					},
					drag: function () {
						dialog.find("input[data-af-col]").igTextEditor("hideDropDown");
					}
				});
				dialog.find(".ui-dialog-content").on({
					scroll: function () {
						dialog.find("input[data-af-col]").igTextEditor("hideDropDown");
					}
				});
				this._trigger(this.events.filterDialogContentsRendered, null,
								{
									dialogElement: dialog,
									owner: this
								});
			}
		},
		_setResizableEnv: function () {
			var initH, e = this._getFilterDialog(),
				rCont = e.find(">.ui-dialog-content"),
				hCont = e.find(">.ui-dialog-titlebar"),
				bCont = e.find(">.ui-dialog-buttonpane");
			if (!this._resizeCont) {
				this._resizeCont = rCont;
				initH = e.height() - hCont.outerHeight() -
					(rCont.outerHeight() - rCont.height()) - bCont.outerHeight();
				this._setFilterDialogContentHeight(initH);
			}
			this._resizeCont = rCont;
			/* M.H. 1 Dec 2014 Fix for bug #185815: Filter dialog window changes its height as its width changes */
			if (e[ 0 ].style.height === "") {
				e.css("height", e.height());
			}
			this._trigger(this.events.filterDialogOpened, null, { dialog: e, owner: this });
		},
		_resizeHandler: function (event, ui) {
			var u = ui.originalElement, heightDifference,
				e = this._getFilterDialog(),
				rCont = e.find(">.ui-dialog-content"),
				hCont = e.find(">.ui-dialog-titlebar"),
				bCont = e.find(">.ui-dialog-buttonpane"),
				pad = rCont.outerHeight() - rCont.height();

			/*M.K. 4/2/2015 Fix for bug 186204: After resizing the Filter dialog window the second button in the dialog is not visible. */
			heightDifference = hCont.outerHeight(true) + bCont.outerHeight(true) + pad;
			this._setFilterDialogContentHeight(u.height() - heightDifference);
		},
		_setFilterDialogContentHeight: function (height) {
			this._resizeCont.css({
				height: height + "px"
			});
		},
		_changeFilterCondition: function (e) {
			/* if the condition does not require an entry, set the value in the third dropdown and disable it */
			var editor, condition, $target = $(e.target),
				$row = $target.closest("[data-af-row]");
			if (!$row.length) {
				$row = $target.closest("tr");
			}
			condition = this._getColumnCondByText(e.target.value, this._dialogCurrentColumn);
			editor = this._getDialogExprSelByRow($row);
			this._setFilterDialogInput(editor, condition);
		},
		_setFilterDialogInput: function (editor, condition) {
			var editorProvider = editor.data("provider"),
				requiresEntry = this.requiresFilteringExpression(condition);
			if (!editorProvider) {
				return;
			}

			this._setEditorOption(editorProvider.getEditor(), "readOnly", !requiresEntry);
			if (!requiresEntry) {
				/* set correct input value if it doesn't require an entry */
				this._editorValueForCondition(condition, editorProvider);
			}
		},
		/* Advanced filter dialog element selectors by row */
		_getDialogColSelByRow: function ($frow) {
			/* get column selector field(by default it is dropdown) */
			var $elem = $frow.find("[data-af-col]");
			if (!$elem.length) {
				$elem = $frow.find("td:first").find("input").first();
			}
			return $elem;
		},
		_getDialogCondSelByRow: function ($frow) {
			/* get filtering condition field(by default it is dropdown) */
			var $elem = $frow.find("[data-af-cond]");
			if (!$elem.length) {
				$elem = $frow.find("td:nth-child(2)").find("input").first();
			}
			return $elem;
		},
		_getDialogExprSelByRow: function ($frow) {
			/* get filtering expression field(by default it is textbox) */
			var $elem = $frow.find("[data-af-expr]");
			if (!$elem.length) {
				$elem = $frow.find("td:nth-child(3)").find("input").first();
			}
			return $elem;
		},
		_getDialogRmvBtnByRow: function ($frow) {
			/* get button which removes filtering row */
			var $elem = $frow.find("[data-af-rmv]");
			if (!$elem.length) {
				$elem = $frow.find("td:last").find("span");
			}
			return $elem;
		},
		_getNextTabIndex: function () {
			var gti = this.grid.options.tabIndex;
			return gti + 1;
		},
		_getIntialConditionForCol: function (colSettings, key) {
			var colSetting = colSettings.filter(function(obj) { return obj.columnKey === key; })[ 0 ],
				cond = colSetting.condition,
				condList = this._populateConditionsList(key, this._getColType(key)).
						map(function(obj) {return obj.condition;});

			//check for custom condition in conditionList
			if (colSetting.customConditions && colSetting.customConditions.hasOwnProperty(cond)) {
				cond = key + "_" + cond;
			}

			//check if there is conditionList set in the columnSettings and if so check wether the intial condition belongs to this list
			if (condList && cond) {
				if (condList.indexOf(cond) !== -1) {
					return condList[ condList.indexOf(cond) ];
				} else {
					if ( cond === this._getDefaultCondition(this._getColType(key)) ) {
						return condList[ 0 ];
					} else {
							throw new Error($.ig.util.stringFormat(
											this._getLocaleValue
											("initialConditionIsNotInTheConditionsListArrayOrIsNotInTheDefaultConditions"), key));
					}
				}
			}
			return this._getDefaultCondition(this._getColType(key));
		},
		/* //Advanced filter dialog element selectors by row */
		_addFilterFromDialog: function (e, expression) {
			var tableBody = this.grid._rootContainer()
				.find("#" + this.grid.container().attr("id") + "_dialog table tbody"),
				cs = this.options.columnSettings, rows,
				filterObj = {}, filterRow, colKeys, colTexts, i, noCancel = true, field, type, cnd,
				 defaultValue, condition, col, conds, shouldDisable = false,
				 input, matchingConditions, owner = this,
				 editorWidth = this.options.filterDialogFilterDropDownDefaultWidth || 120;
			noCancel = this._trigger(this.events.filterDialogFilterAdding, null,
									{
										filtersTableBody: tableBody,
										owner: this
									});
			if (noCancel) {
				rows = this._getFilterDialog().find("[data-af-row]");
				if (!rows.length) {
					rows = tableBody.children();
				}
				if (rows.length >= this.options.filterDialogMaxFilterCount) {
					/* use the validation framework to validate the button? */
					this.grid._rootContainer().find("#" + this.grid.container()
							.attr("id") + "_dialog_error")
							.show();
					return;
				}
				/* L.A. 10 May 2012 Fixing bug #110975 */
				if (expression === undefined) {
					/* M.H. 30 May 2014 Fix for bug #172388: Date filter editor doesn't take into account grid's column format */
					col = this.grid.columnByKey(this._dialogCurrentColumn);
					field = col.headerText;
					if (this._dialogCurrentType === "object") {
						this._dialogCurrentType = this._getColType(this._dialogCurrentColumn);
					}
					type = this._dialogCurrentType;
				} else {
					col = this.grid.columnByKey(expression.fieldName);
					if (col !== null) {
						field = col.headerText;
						if (col.dataType === "object") {
							type = this._getColType(expression.fieldName);
						} else {
							type = col.dataType;
						}
					}
					/*	M.W.H. Fix for bug #204763: When custom filter is set as default its text is not in the editor. */
					condition = this._resolveConditionNameFromExpression(expression);
					defaultValue = expression.expr;
					/* M.H. 20 May 2013 Fix for bug #142681: When enableUTCDates is set to true and the Filtering is advanced after filtering a date column the value in the date picker is removed the second time you open the dialog. */
					if ((type === "date" || type === "time") && $.ig.util.getType(defaultValue) === "number" &&
						this.grid.options.enableUTCDates) {
						defaultValue = new Date(defaultValue);
					}
				}

				/* fire filter adding event */
				if (this.options.filterDialogFilterTemplate &&
					typeof this.options.filterDialogFilterTemplate === "string") {
					filterRow = $(this._fTmplWrappers[ this.grid.id() +
									"_filterDialogFilterTemplate" ](filterObj));
				} else {
					filterRow = $("<tr data-af-row><td><input data-af-col/></td>" +
								"<td><input data-af-cond tabindex='" +
								this._getNextTabIndex() + "' title='" +
								this._getLocaleValue("filterDialogConditionDropDownLabel") +
								"' data-localeid='filterDialogConditionDropDownLabel' " +
								"data-localeattr='title' " +
								"/></td><td><input data-af-expr /> " +
								"</td><td><span data-af-rmv></span></td></tr>");
				}
				filterRow.appendTo(tableBody);
				/*filterRow = $.tmpl(this.options.filterDialogFilterTemplate, filterObj).appendTo(tableBody).hide(); */
				/* instantiate editors and fill in values */
				/* 1. list of columns */
				colKeys = [];
				colTexts = [];

				for (i = 0; i < cs.length; i++) {
					if (cs[ i ].columnKey === col.key &&
						cs[ i ].allowFiltering === false) {
						/*if current filtering column does not allow filtering, disable all editors for it. */
						shouldDisable = true;
					} else if (cs[ i ].allowFiltering === true) {
						colTexts.push(this.grid.columnByKey(cs[ i ].columnKey).headerText);
						colKeys.push(cs[ i ].columnKey);
					}

				}
				/* M.H. 1 Dec 2014 Fix for bug #185893: Condition drop down widget is missing when using Safari and filtering */
				/* only on iPad2(Safari) select could not be found if igEditor is instantiated */
				cnd = this._getDialogCondSelByRow(filterRow);
				/* column selector */
				this._getDialogColSelByRow(filterRow).igTextEditor({
					language: this.grid.options.language,
					preventSubmitOnEnter: true,
					listItems: colTexts,
					disabled: shouldDisable,
					button: "dropdown",
					isLimitedToListValues: true,
					allowNullValue: false,
					buttonType: "dropdown",
					width: editorWidth,
					valueChanged: $.proxy(this._polulateFilterConditionDropDown, this),
					dropDownAttachedToBody: true,
					/*value: this.grid.columnByKey(field).headerText */
					/* M.H. 3 June 2015 Fix for bug 192909: Advanced filtering mode in igGrid builds wrong filtering expression */
					value: field,
					tabIndex: this._getNextTabIndex(),
					validatorOptions: {
						notificationOptions:
							{
								appendTo: "#" + this.grid.container().attr("id") + "_dialog",
								maxWidth: editorWidth
							}
					},
					rendering: function (evt, ui) {
						ui.owner._updateDropdownSelection =
						$.proxy(owner._updateDropdownSelection, ui.owner, ui.owner._updateDropdownSelection);
					},
					rendered: function(evt, ui) {
						$.each(ui.owner._listItems(), function (index, item) {
							$(item).data("colKey", colKeys[ index ]);
							if (colKeys[ index ] === col.key) {
								ui.owner._setSelectedItemByIndex(index);
							}
						});
					}
				});
				/* 2. conditions for the respective column will be populated later dynamically, when the column is changed */
				conds = this._populateConditionsList(col.key, this._getColType(col.key));
				this._renderAdvancedConditionsDropDown(cnd, conds, this._getIntialConditionForCol(cs, col.key));
				/* M.H. 2 Apr 2013 Fix for bug #138403: The condition of the applied expression in the advanced dialog is not persisted after you open the dialog for the second time. */
				if (condition !== undefined && cnd.length > 0) {
					matchingConditions = conds.filter(function (c) {
						return c.condition === condition;
					});
					cnd.igTextEditor("value", matchingConditions.length > 0 ?
						matchingConditions[ 0 ].text : condition);
				}
				cnd.attr("disabled", shouldDisable);
				/* attach a handler to the conditions list for value change */
				cnd.on("igtexteditordropdownitemselected", $.proxy(this._changeFilterCondition, this));
				input = this._getDialogExprSelByRow(filterRow);
				this._populateFilterDialogInput(input, type, defaultValue, col, condition,
					shouldDisable);
				input.attr("disabled", shouldDisable);
				/* M.H. 4 Dec 2015 Fix for bug 210323: When applying a boolean filter "true" from dialog in igGrid filtering expression returns null */
				if (cnd.length && !this.requiresFilteringExpression(condition)) {
					this._dialogCurrentColumn = this._dialogCurrentColumn || col.key;
					this._changeFilterCondition({ target: cnd[ 0 ],
						initCond: this._getIntialConditionForCol(cs, col.key) });
				}
				/*3. remove button for the filter */
				this._getDialogRmvBtnByRow(filterRow)
						.attr("tabindex", this._getNextTabIndex())
						.addClass(this.css.filterDialogFilterRemoveButton)
						.on({
					mousedown: $.proxy(this._removeFilterFromDialog, this)
				});
				/* fire filter added */
				this._trigger(this.events.filterDialogFilterAdded, null, {
					filter: filterRow,
					owner: this
				});
			}
		},
		_updateDropdownSelection: function (origHandler, value) {
			var current = this.getSelectedListItem(), currentValue = current.text();
			if (currentValue !== "" && currentValue !== value) {
				origHandler.call(this, value);
			}
		},
		_filterDialogClearAll: function (e) {
			/* events? */
			var tableBody = this.grid._rootContainer()
				.find("#" + this.grid.container().attr("id") + "_dialog table tbody");
			tableBody.empty();
			/*A.T. 12 Feb 2011 - Fix for bug #64538 */
			/* clear validation error message if any */
			this.grid._rootContainer()
				.find("#" + this.grid.container().attr("id") + "_dialog_error").hide();
			if (e) {
				e.preventDefault();
			}
		},
		_polulateFilterConditionDropDown: function (e, args) {
			var selectedColName = args.newValue, conditionListElem,
				cols = this.grid.options.columns, type,
				input, i, col, conds, $tr, $target = $(e.target),
				cs = this.options.columnSettings;
			$tr = $target.closest("[data-af-row]");
			if (!$tr.length) {
				$tr = $target.closest("tr");
			}
			/* find the column, and populate the conditions based on the type */
			conditionListElem = this._getDialogCondSelByRow($tr);
			input = this._getDialogExprSelByRow($tr);
			/* Target contains column names not column keys so search for a column by it's header text. */
			for (i = 0; i < cols.length; i++) {
				if (cols[ i ].headerText === selectedColName) {
					type = cols[ i ].dataType;
					col = cols[ i ];
					break;
				}
			}

			//if type is object, check if we have a mapped value
			if (type === "object") {
				type = this._getColType(col.key);
			}
			/* no full match */
			if (type === undefined) {
				return;
			}
			conds = this._populateConditionsList(col.key, type);
			this._renderAdvancedConditionsDropDown(conditionListElem, conds,
					this._getIntialConditionForCol(cs, col.key));
			this._populateFilterDialogInput(input, type, undefined,
											col, conds[ 0 ].condition);
		},
		_populateFilterDialogInput: function (input, type, defaultValue, col, condition) {
			var options, provider, oldInputProvider, isCustomProvider = true,
				editorCallbacks = { keyDown: $.noop, textChanged: $.noop, valueChanged: $.noop },
				colSetting = this._findColumnSetting(col.key),
				editorOptions = colSetting ? colSetting.editorOptions || {} : {},
				editorType = colSetting ? this._getEditorProviderType(col.dataType,
					colSetting.editorType) : null, editorLabel, editorInput;

			provider = colSetting ? colSetting.editorProvider : null;
			if (!provider) {
				provider = $.ig.GetEditorProvider(this.grid, col, editorType);
				isCustomProvider = false;
			}

			options = $.extend({}, editorOptions, {
				language: this.grid.options.language,
				regional: col.regional || this.grid.options.regional,
				preventSubmitOnEnter: true,
				suppressNotifications: true,
				tabIndex: this._getNextTabIndex(),
				buttonHidden: type !== "date",
				button: "dropdown",
				readOnly:this. _isBool(type),
				maxDecimals: 12,
				textAlign: (type === "number") ? "right" : "left",
				width: this.options.filterDialogExprInputDefaultWidth,
				value: defaultValue,
				/*_utc: true */
				enableUTCDates: this.options.type === "remote" ?
					true :
					this.grid.options.enableUTCDates
			});
			/* M.H. 30 May 2014 Fix for bug #172388: Date filter editor doesn't take into account grid's column format */
			if (type === "date" || type === "time") {
				if (col && col.format) {
					options.dateInputFormat = col.format;
				}
				options.displayTimeOffset = this.options.type === "remote" ?
											0 :
											this.grid._calcOffsetForCol(null, col);
			}
			/* do not allow to create same igEditor for different elements. First time it is INPUT, but later it can be SPAN or INPUT */
			if (!input.is("input")) {
				input = input.find("INPUT").eq(0);
			}
			/* remove old editor and re-create new editor */
			oldInputProvider = input.data("provider");
			if (oldInputProvider) {
				oldInputProvider.destroy();
			}

			provider.createEditor(
				editorCallbacks,
				col.key,
				options,
				this._getNextTabIndex(),
				col.format,
				input,
				this.options.type === "remote" ? 0 : this.grid._calcOffsetForCol(null, col)
			);
			input.data("provider", provider);
			input.data("colKey", col.key);
			/* replace the default editor aria-label with something more descriptive */
			editorInput = input.find("[aria-label]").first();
			editorLabel = editorInput.attr("aria-label");
			editorInput.attr("aria-label",
				this._getLocaleValue("filterEditorLabel")
					.replace("${columnName}", col.headerText ? col.headerText : col.key)
					.replace("${editorType}", editorLabel)
			);
			if (isCustomProvider) {
				provider.setValue(defaultValue);
			}

			/*	M.W.H. Fix for bug #204736: When the mode is advanced and requireExpr is false you are able to write in the editor the second time you open the filtering dialog. */
			if (condition) {
				this._setFilterDialogInput(input, condition);
			}
		},
		_getEditorProviderType: function(colType, editorType) {
			if (!editorType && colType === "date") {
				editorType = "datepicker";
			}
			if (colType === "time" && editorType !== "timepicker" && editorType !== "date") {
				editorType = "timepicker";
			}
			if (!editorType && (colType === "bool" || colType === "boolean")) {
				editorType = "text";
			}
			return editorType;
		},
		_populateConditionsList: function (selectedColKey, type) {
			var conditions = [], i, j,
				cs = this.options.columnSettings, css = this.css, validConditions = [],
				matchingCondition, custConds, curCond, newCond, key;
			if (type === "number") {
				validConditions.push({
					condition: "equals",
					text: this._getLocaleValue("equalsLabel"),
					imgClass: css.filterItemIconEquals
				});
				validConditions.push({
					condition: "doesNotEqual",
					text: this._getLocaleValue("doesNotEqualLabel"),
					imgClass: css.filterItemIconDoesNotEqual
				});
				validConditions.push({
					condition: "greaterThan",
					text: this._getLocaleValue("greaterThanLabel"),
					imgClass: css.filterItemIconGreaterThan
				});
				validConditions.push({
					condition: "lessThan",
					text: this._getLocaleValue("lessThanLabel"),
					imgClass: css.filterItemIconLessThan
				});
				validConditions.push({
					condition: "greaterThanOrEqualTo",
					text: this._getLocaleValue("greaterThanOrEqualToLabel"),
					imgClass: css.filterItemIconGreaterThanOrEqualTo
				});
				validConditions.push({
					condition: "lessThanOrEqualTo",
					text: this._getLocaleValue("lessThanOrEqualToLabel"),
					imgClass: css.filterItemIconLessThanOrEqualTo
				});
			} else if (this._isBool(type)) {
				validConditions.push({
					condition: "true",
					text: this._getLocaleValue("trueLabel"),
					imgClass: css.filterItemIconTrue
				});
				validConditions.push({
					condition: "false",
					text: this._getLocaleValue("falseLabel"),
					imgClass: css.filterItemIconFalse
				});
			} else if (type === "date") {
				validConditions.push({
					condition: "on",
					text: this._getLocaleValue("onLabel"),
					imgClass: css.filterItemIconOn
				});
				validConditions.push({
					condition: "notOn",
					text: this._getLocaleValue("notOnLabel"),
					imgClass: css.filterItemIconNotOn
				});
				validConditions.push({
					condition: "after",
					text: this._getLocaleValue("afterLabel"),
					imgClass: css.filterItemIconAfter
				});
				validConditions.push({
					condition: "before",
					text: this._getLocaleValue("beforeLabel"),
					imgClass: css.filterItemIconBefore
				});
				validConditions.push({
					condition: "today",
					text: this._getLocaleValue("todayLabel"),
					imgClass: css.filterItemIconToday
				});
				validConditions.push({
					condition: "yesterday",
					text: this._getLocaleValue("yesterdayLabel"),
					imgClass: css.filterItemIconYesterday
				});
				validConditions.push({
					condition: "thisMonth",
					text: this._getLocaleValue("thisMonthLabel"),
					imgClass: css.filterItemIconThisMonth
				});
				validConditions.push({
					condition: "lastMonth",
					text: this._getLocaleValue("lastMonthLabel"),
					imgClass: css.filterItemIconLastMonth
				});
				validConditions.push({
					condition: "nextMonth",
					text: this._getLocaleValue("nextMonthLabel"),
					imgClass: css.filterItemIconNextMonth
				});
				validConditions.push({
					condition: "thisYear",
					text: this._getLocaleValue("thisYearLabel"),
					imgClass: css.filterItemIconThisYear
				});
				validConditions.push({
					condition: "lastYear",
					text: this._getLocaleValue("lastYearLabel"),
					imgClass: css.filterItemIconLastYear
				});
				validConditions.push({
					condition: "nextYear",
					text: this._getLocaleValue("nextYearLabel"),
					imgClass: css.filterItemIconNextYear
				});
			} else if (type === "time") {
				validConditions.push({
					condition: "at",
					text: this._getLocaleValue("atLabel"),
					imgClass: css.filterItemIconOn
				});
				validConditions.push({
					condition: "notAt",
					text: this._getLocaleValue("notAtLabel"),
					imgClass: css.filterItemIconNotOn
				});
				validConditions.push({
					condition: "before",
					text: this._getLocaleValue("beforeLabel"),
					imgClass: css.filterItemIconBefore
				});
				validConditions.push({
					condition: "after",
					text: this._getLocaleValue("afterLabel"),
					imgClass: css.filterItemIconAfter
				});
				validConditions.push({
					condition: "atBefore",
					text: this._getLocaleValue("atBeforeLabel"),
					imgClass: css.filterItemIconToday
				});
				validConditions.push({
					condition: "atAfter",
					text: this._getLocaleValue("atAfterLabel"),
					imgClass: css.filterItemIconYesterday
				});
			} else if ( type === "string") { // string
				validConditions.push({
					condition: "startsWith",
					text: this._getLocaleValue("startsWithLabel"),
					imgClass: css.filterItemIconStartsWith
				});
				validConditions.push({
					condition: "endsWith",
					text: this._getLocaleValue("endsWithLabel"),
					imgClass: css.filterItemIconEndsWith
				});
				validConditions.push({
					condition: "contains",
					text: this._getLocaleValue("containsLabel"),
					imgClass: css.filterItemIconContains
				});
				validConditions.push({
					condition: "doesNotContain",
					text: this._getLocaleValue("doesNotContainLabel"),
					imgClass: css.filterItemIconDoesNotContain
				});
				validConditions.push({
					condition: "equals",
					text: this._getLocaleValue("equalsLabel"),
					imgClass: css.filterItemIconEquals
				});
				validConditions.push({
					condition: "doesNotEqual",
					text: this._getLocaleValue("doesNotEqualLabel"),
					imgClass: css.filterItemIconDoesNotEqual
				});
			}
			if (this.options.showEmptyConditions) {
				validConditions.push({
					condition: "empty",
					text: this._getLocaleValue("emptyLabel"),
					imgClass: css.filterItemIcon
				});
				validConditions.push({
					condition: "notEmpty",
					text: this._getLocaleValue("notEmptyLabel"),
					imgClass: css.filterItemIcon
				});
			}
			if (this.options.showNullConditions) {
				validConditions.push({
					condition: "null", text: this._getLocaleValue("nullLabel"), imgClass: css.filterItemIcon
				});
				validConditions.push({
					condition: "notNull", text: this._getLocaleValue("notNullLabel"), imgClass: css.filterItemIcon
				});
			}
			for (i = 0; i < cs.length; ++i) {
				if (cs[ i ].columnKey === selectedColKey) {
					cs = cs[ i ];
					break;
				}
			}
			/*	Include any custom conditions for this column. */
			custConds = cs.customConditions;
			for (key in custConds) {
				if (custConds.hasOwnProperty(key)) {
					curCond = custConds[ key ];
					newCond = {
						condition: cs.columnKey + "_" + key, //	Transform custom conditions so the dataSource knows which one to use.
						text: curCond.labelText,
						imgClass: curCond.filterImgIcon
					};
					validConditions.push(newCond);
				}
			}

			if (cs.conditionList && cs.conditionList.length > 0) {
				/*	Loop through the supplied conditionList */
				for (i = 0; i < cs.conditionList.length; ++i) {
					matchingCondition = null;
					for (j = 0; j < validConditions.length; ++j) {
						if (validConditions[ j ].condition === cs.conditionList[ i ] ||
							validConditions[ j ].condition === cs.columnKey + "_" + cs.conditionList[ i ]) {
							matchingCondition = validConditions[ j ];
							break;
						}
					}
					if (!matchingCondition) {
						throw new Error($.ig.util.stringFormat(
							this._getLocaleValue("conditionNotValidForColumnType"),
							cs.conditionList[ i ], type));
					}
					conditions.push(matchingCondition);
				}
			} else {
				for (i = 0; i < validConditions.length; ++i) {
					conditions.push(validConditions[ i ]);
				}
			}
			return conditions;
		},
		_renderAdvancedConditionsDropDown: function (conditionListElem, conditions, initCond) {
			var i, condList = [],
			editorWidth = this.options.filterDialogFilterDropDownDefaultWidth || 120,
			cond = conditions.filter(function(obj) { return obj.condition === initCond; });
			if (cond.length !== 0) { cond = cond[ 0 ].text; } else { cond = conditions[ 0 ].text; }

			/* clear the list from existing conditions */
			conditionListElem.empty();
			/* reset selected value */
			if (this.options.filterDialogFilterConditionTemplate &&
				typeof this.options.filterDialogFilterConditionTemplate === "string") {
				condList = $(this._fTmplWrappers[ this.grid.id() +
								"_filterDialogFilterConditionTemplate" ](conditions));
				condList.appendTo(conditionListElem);
			} else {
				for (i = 0; i < conditions.length; i++) {
					condList.push(conditions[ i ].text);
				}
				conditionListElem.igTextEditor({
					language: this.grid.options.language,
					preventSubmitOnEnter: true,
					listItems: condList,
					button: "dropdown",
					isLimitedToListValues: true,
					allowNullValue: false,
					buttonType: "dropdown",
					width: editorWidth,
					dropDownAttachedToBody: true,
					value: cond,
					validatorOptions: {
						notificationOptions:
							{
								appendTo: "#" + this.grid.container().attr("id") + "_dialog",
								maxWidth: editorWidth
							}
					}
				});
			}
		},
		_removeFilterFromDialog: function (e) {
			/* remove filter row */
			var filterR, $target = $(e.target),
				$tr = $target.closest("[data-af-row]");
			if (!$tr.length) {
				$target.closest("tr").remove();
				filterR = this._getFilterDialog().find("tr");
			} else {
				$tr.remove();
				filterR = this._getFilterDialog().find("[data-af-row]");
			}
			/* hide the error message if it is shown */
			if (filterR.length < this.options.filterDialogMaxFilterCount) {
				this.grid._rootContainer()
					.find("#" + this.grid.container().attr("id") + "_dialog_error").hide();
			}
		},
		_renderDropDownToList: function (obj, list, ul) {
			var i, cond, classes, liHtml = "", c;
			/* the template is: "<li class='${itemClass}'><span class='${imgContainerClass}'><span class='${imgClass}'></span></span><span class='${textClass}'> ${text} </span></li>" */
			for (i = 0; i < list.length; i++) {
				classes = list[ i ].itemClass !== undefined ?
					obj.itemClass + " " + list[ i ].itemClass : obj.itemClass;
				c  = list[ i ].condition;
				cond = "<li class='" + classes + "' tabindex='" +
					this.grid.options.tabIndex +
					"' data-cond='" + (c || "") +
					"'><span class='" + obj.imgContainerClass + "'>" +
					"<span class='" + this.css.filterItemIcon + " " + list[ i ].imgClass + "'></span></span>" +
					"<span class='" + obj.textClass + "' " +
						"data-localeid='" + (c ? (c + "Label") : list[ i ].localeId) + "'>" +
							list[ i ].text + "</span></li>";
				liHtml += cond;
			}
				ul.append(liHtml);
		},
		_checkCloseDropDown: function (evt) {
			var colKey =  $(evt.target).closest("ul").parent().attr("aria-describedby"),
			colIndex;
			if (!$(evt.target).closest("ul").data("focussed") && !this._cancelNextBlur && this.options) {
				$.each(this.options.columnSettings, function (index, col) {
					if (col.columnKey === colKey) {
						colIndex = index;
						return false;
					}
				});
				if (this._editorProviders[ colIndex ] &&
					typeof this._editorProviders[ colIndex ].getEditor === "function") {
					this._closeDropDown({ target: this._editorProviders[ colIndex ].getEditor().element,
						currentTarget: this._editorProviders[ colIndex ].getEditor().element });
				}
			} else if (this._cancelNextBlur) {
				this.grid._rootContainer()
					.find("#" + this.grid.id() + "_dd_" + colKey + "_button").trigger("focus");
				this._cancelNextBlur = false;
			}
		},
		/* append dropdowns as children of the grid container */
		_renderDropDownElement: function (id, colName) {
			var ul, container;
			ul = $("<ul></ul>").appendTo(this.grid._rootContainer()).addClass(this.css.filterDropDownList);
			container = $("<div></div>")
				.appendTo(this.grid._rootContainer())
				.attr({
					"id": id,
					"data-filter-dropdown": true,
					"aria-describedBy": colName
				})
				.addClass(this.css.filterDropDown)
				.css("overflow", "hidden")
				.css("position", "absolute")
				.hide();
			if (!$.ig.util.isIE) {
				container.css("overflow-y", "auto");
			}
			container.remove();
			if (this.options.filterDropDownWidth > 0) {
				ul.css("width", this.options.filterDropDownWidth);
			}
			if (this.options.filterDropDownHeight > 0) {
				container.css("height", this.options.filterDropDownHeight);
			}
			ul.data("colName", colName);
			ul.wrap(container);
			/* mark it with the "efh" attribute - "excludeFromHeight" */
			ul.parent().data("efh", "1");
			/* attach events */
			this.grid._rootContainer().find("#" + id).on({
				mousedown: $.proxy(this._selectDropDownItem, this),
				mouseover: $.proxy(this._hoverDropDownItem, this),
				mouseout: $.proxy(this._unhoverDropDownItem, this)
			}, "li");
			return ul;
		},
		_hoverButton: function (event) {
			var $target  = $(event.currentTarget).find("span");
			if (this.options.mode === "advanced") {
				$target.addClass(this.css.filterButtonAdvancedHover);
			} else {
				$target.addClass(this.css.filterButtonHover);
			}
		},
		_unhoverButton: function (event) {
			var $target  = $(event.currentTarget).find("span");
			if (this.options.mode === "advanced") {
				$target.removeClass(this.css.filterButtonAdvancedHover);
			} else {
				$target.removeClass(this.css.filterButtonHover);
			}
		},
		_activateButton: function (event) {
			var $target = $(event.currentTarget).find("span"),
				 dd = this.grid._rootContainer().find("#" + this.grid.id() + "_filtering_dd");
			dd.data("focussed", true);
			if (this._dontApplyStyles) {
				this._dontApplyStyles = false;
				return;
			}
			if (this.options.mode === "advanced") {
				$target.addClass(this.css.filterButtonAdvancedActive);
			} else {
				$target.addClass(this.css.filterButtonActive);
			}
		},
		_deactivateButton: function (event) {
			var target = $(event.target).find("span"),
			id = $(event.target).attr("id") || $(event.currentTarget).attr("id"),
			ddId, dd, colKey, index;
			if (this.options.mode === "advanced" && !this.options.advancedModeEditorsVisible) {
				target.removeClass(this.css.filterButtonAdvancedActive);
			} else {
				ddId =  this.grid.id() + "_filtering_dd";
				dd = this.grid._rootContainer()
				.find("#" + ddId).find("ul");
				index = (this.grid.id() + "_dd_").length;
				colKey = id.substring(index, id.lastIndexOf("_button"));
				dd.data("focussed", false);
				/* S.S. 7 August 2024 Removing the dropdown close functionality as we want to be
				able to focus items in the dropdown for ARIA purposes */
				/* closeOnBlurTO = this._animating && colKey === this._animatingId ?
					this.options.filterDropDownAnimationDuration : 0;
				if (colKey === this._animatingId) {
					setTimeout(function () {
						self._checkCloseDropDown({ target: dd, currentTarget: dd });

					}, closeOnBlurTO);
				} */
				target.removeClass(this.css.filterButtonActive);
			}
		},
		_toggleDropDown: function (event, close, dontFocus) {
			var eTarget = $(event.currentTarget),
				$target = eTarget.is("li") ? this._currentTarget : eTarget,
				colKey = this.grid.getColumnByTD($target.closest("td")).column.key,
				id = this.grid.id() + "_filtering_dd", maxZ,
				ddButton = this.grid.id() + "_dd_" + colKey + "_button",
				dd, left, top, noCancel = true, button = $target, rOffset,
				block = this.grid._rootContainer().find("#" + this.grid.container().attr("id") + "_block"),
				dialog = this._getFilterDialog();
			/* M.H. 19 Sep 2016 Fix for bug 225655: When renderFilterButton is false clicking on the input element of a boolen column throws an error */
			if (this._animating && (id === this._animatingId || colKey === this._animatingId)) {
				return;
			}
			/* L.A. 18 October 2012 - Fixing bug #123537 */
			/* IE 7: When jQuery dialog with igGrid in it is opened for the second time filter containers are shown behind dialog */
			/* Using // M.H. 10 July 2012 Fix for bug #106407 */
			maxZ = $.ig.getMaxZIndex(this.grid.container().attr("id") + "_dialog");
			block.css("zIndex", maxZ + 1);
			dialog.css("zIndex", maxZ + 2);
			/* find the dropdown */
			dd = this.grid._rootContainer().find("#" + id);
			this._isClosing = false;

			if (dd.attr("aria-describedby") === colKey && dd.is(":visible")) {
				this._isClosing = true;
			}
			dd.attr("aria-describedby", colKey);
			/* trigger dropdown opening / closing */
			/* trigger opening */
			if (!this._isClosing && noCancel) {
				$(dd.children()[ 0 ]).empty();
				this._renderDropDown(this._getColType(colKey), this.grid.id() + "_dd_filtering", colKey);
				if (!close) {
					noCancel = this._trigger(this.events.dropDownOpening, null, {
						dropDown: dd, owner: this
					});
				}
			}

			if (dd.is(":visible")) {
				noCancel = this._trigger(this.events.dropDownClosing, null, {
					dropDown: dd, owner: this
				});
			}
			/* M.H. 1 Nov 2012 Fix for bug #123537 */
			dd.css("zIndex", maxZ + 3);
			if (!(!dd.is(":visible") && close === true)) {
				this._animating = true;
				this._animatingId = colKey;
			}
			if (this._openingAnimation !== true) {
				this._dontFocus = dontFocus;
			} else {
				this._dontFocus = null;
			}

			if (dd.find("ul > li").length === 0) {
				/*there are no conditions to show. */
				return;
			}
			if (noCancel) {
				/* looks like this issue is fixed in FF4, therefore i am not going to */
				/*if (!$.ig.util.isWebKit && !$.ig.util.isIE) {
					leftScroll = $(document).scrollLeft();
					topScroll = $(document).scrollTop();
				}*/
				if (close === undefined) {
					// this means that the dropdown is toggled
					close = $("#" + ddButton).attr("aria-expanded") === "true";
				}
				$("#" + ddButton).attr("aria-expanded", close ? "false" : "true");
				left = $.ig.util.offset(button).left;
				top = $.ig.util.offset(button).top + button.outerHeight();
				/* account for body padding */
				/*left = left + parseInt($('body').css('margin-left'), 10) + parseInt($('body').css('padding-left'), 10); */
				/*top = top + parseInt($('body').css('margin-top'), 10) + parseInt($('body').css('padding-top'), 10); */
				/* finally, show the dropdown, if it is hidden, or hide it alternatively */
				if (dd.igOffset().left !== left || dd.igOffset().top !== top) {
					rOffset = $.ig.util.getRelativeOffset(dd);
					left -= rOffset.left;
					top -= rOffset.top;
					dd.css("left", left).css("top", top);
				}
				this._currentTarget = $target;
				this._dd = dd;
				if (!this._isClosing) {
					this._opendd = dd;
				}
				if ($.ig.util.isIE) {
					dd.css("overflow-x", "hidden");
					dd.css("overflow-y", "hidden");
				}
				if (close !== undefined && close === true) {
					if (dd.is(":visible")) {
						if (this.options.filterDropDownAnimations !== "none") {
							dd.hide(this.options.filterDropDownAnimationDuration,
									$.proxy(this._animationEnd, this));
						} else {
							dd.hide();
							/* trigger closed event */
							this._trigger(this.events.dropDownClosed, null,
											{
												dropDown: dd,
												owner: this
											});
						}
					}
				} else {
					if (this.options.filterDropDownAnimations !== "none") {
						if (dd.is(":visible") && !this._isClosing) {
							if (noCancel) {
								dd.hide();
								this._trigger(this.events.dropDownClosed, null,
									{
										dropDown: dd,
										owner: this
									});
							} else {
								return;
							}
						}
						this._openingTarget = this._currentTarget;
						this._openingAnimation = true;
						dd.toggle(this.options.filterDropDownAnimationDuration, $.proxy(this._animationEnd, this));
					} else {
						dd.toggle();
						/* trigger closed/opened events */
						if (this._isClosing) {
							this._trigger(this.events.dropDownClosed, null, { dropDown: dd, owner: this });
						} else {
							this._trigger(this.events.dropDownOpened, null, { dropDown: dd, owner: this });
							dd.scrollTop(0);
						}
						/* we need to focus the button manually */
						if (dontFocus !== true) {
							this._dontApplyStyles = true;
							$target.trigger("focus");
						}
					}
				}
			}
			if ($.ig.util.getType(event.stopPropagation) === "function") {
				event.stopPropagation();
			}
		},
		_animationEnd: function () {
			/* M.H. 21 Mar 2015 Fix for bug 190834: Uncaught TypeError is thrown when grid is destroyed while filter dialog opens */
			if (this.options === null) {
				return;
			}
			if (this._isClosing === true) {
				this._trigger(this.events.dropDownClosed, null, { dropDown: this._dd, owner: this });
			} else {
				this._trigger(this.events.dropDownOpened, null, { dropDown: this._opendd, owner: this });
				this._origSelected = $("#" + this.grid.id() + "_filtering_dd").find("li.ui-state-active");
				this._origSelected.trigger("focus");
				this._openingAnimation = false;
				this._dd.scrollTop(0);
			}
			if (this._dd && $.ig.util.isIE) {
				this._dd.css("overflow-y", "auto");
			}
			this._isClosing = null;
			/* we need to focus the button manually */
			if (this._dontFocus !== true) {
				this._dontApplyStyles = true;
			}
			this._animating = false;
		},
		_toggleDropDownKeyboard: function (event) {
			var parent, selectedItem, $target = $(event.target), ddVisible,
			dd = $("#" + this.grid.id() + "_filtering_dd").find("ul");
			if (event.keyCode === $.ui.keyCode.ENTER || event.keyCode === $.ui.keyCode.SPACE) {
				/*V.K fix for bug 248288: Empty space can not be entered in filtering input when renderFilterButton option is set to false
					Prevent default behavior only when there is a filter button rendered */
				if (!$target.is("input")) {
					event.stopPropagation();
					event.preventDefault();
				}
				parent = dd;
				if (parent.data("selectedItem") ||
					parent.data("selectedItem") === 0) {
					selectedItem = parent.find("li:nth-child(" + (parent.data("selectedItem") + 1) + ")");
					ddVisible = $("#" + this.grid.id() + "_filtering_dd").find("ul")
									.is(":visible");
					if ($(selectedItem).hasClass("ui-iggrid-filterddlistitemadvanced") && ddVisible) {
						/* open advanced filter dialog */
						this._openFilterDialog(event);
					}
				}
				/*M.K. fix for bug 200936 :Using the keyboard to navigate filter dropdown options would instead trigger default editor behavior and hide the dropdown */
				/*Apply filtering only when Enter/Space is hit while an item from the dropdown is selected */
				if (selectedItem && ddVisible) {
					event.currentTarget = selectedItem;
					this._selectDropDownItem(event);
				} else {
					this._toggleDropDown(event);
				}
			} else if (event.keyCode === $.ui.keyCode.DOWN || event.keyCode === $.ui.keyCode.UP) {
				this._handleKeyboardNavigation(event);
			} else if ($.ui.keyCode.TAB) {
				this._toggleDropDown(event, true);
			}
		},
		_handleKeyboardNavigation: function (event) {
				var $target = $(event.target), dd, colKey;
				if ($target.is("a") || $target.is("input")) {
					colKey = this.grid.getColumnByTD($target.closest("td")).column.key;
					dd = $("#" + this.grid.id() + "_filtering_dd").find("ul");
					$target = dd.find("li.ui-iggrid-filterddlistitemactive").length > 0 ?
						 dd.find("li.ui-iggrid-filterddlistitemactive") : dd;
				}
				event.stopPropagation();
				event.preventDefault();
				if (event.keyCode === $.ui.keyCode.DOWN) {
					this._selectDropDownItem({ currentTarget: $target }, "next");
			} else if (event.keyCode === $.ui.keyCode.UP) {
					this._selectDropDownItem({ currentTarget: $target }, "prev");
			}
		},
		_changeSelectionKeyboard: function (event) {
			var buttonId, $target, prevElem;
			if (event.keyCode === $.ui.keyCode.DOWN || event.keyCode === $.ui.keyCode.UP) {
				this._handleKeyboardNavigation(event);
			} else if (event.keyCode === $.ui.keyCode.ENTER) {
				event.stopPropagation();
				event.preventDefault();
				this._selectDropDownItem(event);
			} else if (event.keyCode === $.ui.keyCode.ESCAPE) {
				this._selectDropDownItem({ currentTarget: this._origSelected });
				this._toggleDropDown(event);
			} else if (event.keyCode === $.ui.keyCode.TAB) {
				event.stopPropagation();
				event.preventDefault();
				buttonId = this.grid.id() + "_dd_" +
				$(event.target).closest("div").attr("aria-describedby") + "_button";
				$target = this.grid.container().find("#" + buttonId);
				if (!event.shiftKey) {
					//In all cases we can focus the input since even readOnly inputs are tabbable.
					$target.closest("td").find("input:tabbable").trigger("focus");
				} else {
					prevElem = $target.closest("td").prev("td");
					if (prevElem.length === 0) {
						//if we're on the first td we should move to the prev tr
						prevElem = $target.closest("tr").prev();
					}
					prevElem.find(":tabbable").last().trigger("focus");
				}
			}
		},
		_closeDropDown: function (event) {
			var curTarget = $(event.currentTarget),
				id = this.grid.id() + "_filtering_dd",
				closestUL = curTarget.closest("ul"),
				$target = curTarget.find("span"), dd;
			if (this._openingTarget &&
				event.target.id === this._openingTarget.attr("id") &&
				this._openingAnimation === true) {
				return;
			}
			dd = closestUL.length !== 0 ?
				closestUL.closest("ul") :
				this.grid._rootContainer().find("#" + id);
			if (dd && !dd.is(":visible")) {
				/* remove focus styles */
				$target.removeClass(this.css.filterButtonActive);
				return; // no need to close the dropdown if it has been already closed
			}
			this._toggleDropDown({ currentTarget: event.currentTarget }, true, true);
			if (this._dontApplyStyles) {
				this._dontApplyStyles = false;
				return;
			}
			if (this.options.mode === "advanced") {
				$target.removeClass(this.css.filterButtonAdvancedActive);
			} else {
				$target.removeClass(this.css.filterButtonActive);
			}
		},
		_getColType: function (colkey) {
			var type = this.grid.dataSource._getFieldTypeFromSchema(colkey);
			if (type === undefined) {
				type = this.grid.columnByKey(colkey).dataType;
			}
			return type;
		},
		_hasEditor: function (editorProvider) {
			return ($.ig.util.getType(editorProvider.getEditor) === "function");
		},
		_selectDropDownItem: function (event, nav, expr) {
			var $target = $(event.currentTarget), filterCondition, colIndex, sel, parent, requiresEntry,
				button, currentCond, targetParent, evtArgs, focT, type, colKey, colType,
				currEditorProvider, editor, clearButton;
			if ($target.find("input").length > 0 && this.options.mode === "advanced" &&
				!this.options.advancedModeEditorsVisible) {
				return;
			}
			if (nav === "next" || nav === "prev") {
				parent = $target.parent();
			}
			if (nav === "next") {
				/* get the currently selected item */
				if (parent.data("selectedItem") === undefined) {
					$target = parent.find("li:first");
				} else {
					$target = parent.find("li:nth-child(" + (parent.data("selectedItem") + 1) + ")");
					if ($target.next().length === 0) {
						/* last, get the first */
						$target = parent.find("li:first");
					} else {
						$target = $target.next();
					}
				}
			}
			if (nav === "prev") {
				/* get the currently selected item */
				if (parent.data("selectedItem") === undefined) {
					$target = parent.find("li:last");
				} else {
					$target = parent.find("li:nth-child(" + (parent.data("selectedItem") + 1) + ")");
					if ($target.prev().length === 0) {
						/* last, get the first */
						$target = parent.find("li:last");
					} else {
						$target = $target.prev();
					}
				}
			}
			filterCondition = $target.attr("data-cond");
			colKey = $target.closest("div").attr("aria-describedBy");
			/* update tooltip */
			/* M.H. 23 Mar 2015 Fix for bug 190769: Filter condition icon tooltip is misleading */
			button = this.grid._rootContainer().find("#" + this.grid.id() + "_dd_" + colKey + "_button");
			/*button.attr("title",
				this._getLocaleValue("tooltipTemplate")
					.replace("${condition}", this._getLocaleValue("noFilterLabel")));*/
            if ($target.attr("data-cond") === "" || $target.attr("data-cond") === undefined) {
				button.attr("title",
					this._getLocaleValue("tooltipTemplate")
						.replace("${condition}", this._getLocaleValue("noFilterLabel")));
			}

			//index in col settings
			$.each(this.options.columnSettings, function (index, col) {
				if (col.columnKey === colKey) {
					colIndex = index;
					return false;
				}
			});
			/* L.A. 29 October 2012 - Fixing bug #124166 - Filter client API method doesn't rebind the grid */
			if (!colIndex && expr) {
				$.each(this.options.columnSettings, function (index, col) {
					if (col.columnKey === expr.fieldName) {
						colIndex = index;
						return false;
					}
				});
			}
			currentCond = this.options.columnSettings[ parseInt(colIndex, 10) ].condition;
			/*M.K. Fix for bug #187533: Filter placeholder text disappears after filter is cleared */
			targetParent = $target.parent();
			sel = targetParent.data("selectedItem");
			type = this._getColType(this.grid.options.columns[ colIndex ].key);
			requiresEntry = this.requiresFilteringExpression(filterCondition);
			if ($target[ 0 ] !== document.activeElement) {
				$target.parent().data("focussed", true);
				$target.trigger("focus");
			}
			if (filterCondition !== undefined && filterCondition !== "") {
				/* change the editor condition */
				this.options.columnSettings[ parseInt(colIndex, 10) ].condition = filterCondition;
				/* apply active state on target */
				if (sel !== undefined) {
					targetParent
						.find("li:nth-child(" + (sel + 1) + ")")
						.removeClass(this.css.filterDropDownListItemActive);
				}
				$target.addClass(this.css.filterDropDownListItemActive);
				targetParent.data("selectedItem", $("li", targetParent).index($target));
				/* reinitialize editor */
				this._setEditorOption(this._editorProviders[ colIndex ].getEditor(),
					"placeHolder", this._getNullTextByCondition(filterCondition));
			} else if (currentCond === "empty" ||
				currentCond === "notEmpty" ||
				currentCond === "null" ||
				currentCond === "notNull" ||
				!this.requiresFilteringExpression(currentCond)) {
				/* should not be null but the default condition ! */
				this.options.columnSettings[ parseInt(colIndex, 10) ].condition =
					this._getDefaultCondition(type);
				/*clear selection */
				if (sel !== undefined) {
					targetParent
						.find("li:nth-child(" + (sel + 1) + ")")
						.removeClass(this.css.filterDropDownListItemActive);
					targetParent.data("selectedItem", null);
					/*	M.W.H. Fix for bug #204724: When requireExpr is false and you clear a custom filter for column the text in the editor is not correct. */
					/*if (this.grid.options.columns[colIndex].dataType !== "bool") {
						this._editorProviders[colIndex].getEditor()._setOption("placeHolder", this._getDefaultCondition(this.grid.options.columns[colIndex].dataType));
					} else { */
					if (this._isBool(this.grid.options.columns[ colIndex ].dataType)) {
						this._setEditorOption(this._editorProviders[ colIndex ].getEditor(), "placeHolder",
							"");
					} else {
						this._setEditorOption(this._editorProviders[ colIndex ].getEditor(), "placeHolder",
							this._getNullTextByCondition(this._getDefaultCondition(type)));
					}
					/*}*/
				}
				/* M.H. 11 Mar 2013 Fix for bug #134207: null condition label is misleading after clearing a Null filter */
				/* M.H. 7 Nov 2013 Fix for bug #157107: Date column preset filter nullText is retained after the filter is cleared */
				if (currentCond === "null" ||
					this.grid.options.columns[ colIndex ].dataType === "date" ||
					this.grid.options.columns[ colIndex ].dataType === "time") {
					this._setEditorOption(this._editorProviders[ colIndex ].getEditor(), "placeHolder",
						this._getNullTextByCondition(this._getDefaultCondition(type)));
				}
			}

			if ($target.hasClass("ui-iggrid-filterddlistitemclear")) {
				/*Clear filter is selected */
				if (sel !== undefined) {
					targetParent
						.find("li:nth-child(" + (sel + 1) + ")")
						.removeClass(this.css.filterDropDownListItemActive);
				}
				$target.addClass(this.css.filterDropDownListItemActive);
				targetParent.data("selectedItem", $("li", targetParent).index($target));
			}

			currEditorProvider = this._editorProviders[ colIndex ];
			editor = currEditorProvider.getEditor();
			if (nav === undefined ||
				event.keyCode === $.ui.keyCode.ENTER ||
				event.keyCode === $.ui.keyCode.SPACE) {
				/* we should always clear the filter after a new one has been selected */
				if ($target.hasClass("ui-iggrid-filterddlistitemclear") ||
					(this.options.filterDropDownItemIcons === true &&
						$target.find(".ui-iggrid-filtericonclear").length > 0)) {
					/* clear editor */
					/* if the default condition does not require an entry, set disabled to false on the editor */
					if (!requiresEntry || filterCondition === undefined || filterCondition === "") {
						colType = this._getColType(this.grid.options.columns[ colIndex ].key);
						this._setEditorOption(editor, "readOnly",
							this._isBool(colType));
					}

					currEditorProvider.setValue(null);

					this._filterDataSourceClear(this.grid.options.columns[ colIndex ].key, colIndex);
					/*close drop-down when Clear filter is selected. */
					this._toggleDropDown({ currentTarget: editor.element }, true);
					button.trigger("focus");
				} else {
					/* determine if the condition requires entry */
					/* M.H. 19 Jul 2013 Fix for bug #147233: cannot set default filtering expressions in ig.DataSource (they aren't taken into account , similar to sorting default expressions) */
					/* update filters UI updates also dropdowns - e.g. when filtering column is boolean then it causes infinite rebinding because _updateFiltersUI calls _selectDropDownItem which in these cases calls filtering again */
					if (!requiresEntry && !expr) {
						this._setEditorOption(editor, "readOnly", true);
						/* set correct input value if it doesn't require an entry */
						this._editorValueForCondition(filterCondition, currEditorProvider);
						clearButton = this._editorProviders[ colIndex ].editor.clearButton();
						if (clearButton.attr("id") && clearButton.attr("id").indexOf("clearButton") !== -1) {
							clearButton.hide();
						}
						/* M.H. 25 Jun 2013 Fix for bug #143295: Wrong data in ui.columnKey and ui.columnIndex for dataFiltering and dataFiltered events */
						this._args = undefined;
						this._filterInternal(colIndex, this.grid.options.columns[ colIndex ].key);
						button.trigger("focus");
						/*A.T. 14 Feb 2011 - Fix for bug #64465 */
					} else {
						var editorValue = this._getEditorVal(currEditorProvider);
						if (editorValue !== "" && editorValue !== null) {
							if (editor.setFocus) {
								/*M.K. 21 May 2015 Fix for bug 194293: Changing the filtering condition in simple mode should initiate a filtering */
								editor.setFocus(true);
							} else if (editor.element.focus) {
								editor.element.trigger("focus");
							}
							var editorDisplayValue = editor.displayValue ?
								editor.displayValue() :
								editorValue;
							evtArgs = {
								owner: editor,
								text: editorDisplayValue
							};
							this._filter(event, evtArgs);
						}
					}
					if (requiresEntry) {
						this._setEditorOption(editor, "readOnly", false);
						if (nav === undefined && filterCondition !== undefined) {
							focT = $.ig.util.isTouchDevice() ? this.options.filterDropDownAnimationDuration : -1;
							if (editor.setFocus) {
								editor.setFocus(focT);
							} else if (editor.element.focus) {
								if (focT > 0) {
									setTimeout(function () {
										editor.element.trigger("focus");
									}, focT);
								} else {
									editor.element.trigger("focus");
								}
							}
						}
					}
				}
				this._toggleDropDown({ currentTarget: editor.element }, true);
				$target.parent().data("focussed", false);
			}
		},
		requiresFilteringExpression: function (filterCondition) {
			/* Check whether filterCondition requires or not filtering expression - e.g. if filterCondition is "lastMonth", "thisMonth", "null", "notNull", "true", "false", etc. then filtering expression is NOT required
			paramType="string" filtering condition - e.g. "true", "false",  "yesterday", "empty", "null", etc.
			returnType="bool" if false then filterCondition does not require filtering expression.
			*/
			var custConds = this._dsTransformedCustomConditions;
			if (this.grid.dataSource._isFilteringExprNotReq(filterCondition)) {
				return false;
			}
			if (custConds && custConds[ filterCondition ]) {
				return custConds[ filterCondition ].requireExpr;
			}
			if (filterCondition === undefined || filterCondition === null) {
				return false;
			}
			return true;
		},
		_editorValueForCondition: function (filterCondition, editorProvider) {
		    var date = new Date(), custConds = this._dsTransformedCustomConditions, colKey;
			if (filterCondition === "true") {
				editorProvider.setValue(this._getLocaleValue("trueLabel"));
			} else if (filterCondition === "false") {
				editorProvider.setValue(this._getLocaleValue("falseLabel"));
			} else if (filterCondition === "today") {
			    colKey = editorProvider.getEditor().element.data("colKey");
				if (this.grid.columnByKey(colKey).dateDisplayType === "utc") {
				    editorProvider.setValue(new Date(
						Date.UTC(date.getFullYear(),
								date.getMonth(),
								date.getDate(),
								0, 0, 0, 0)));
				} else {
				    editorProvider.setValue(date);
				}
			} else if (filterCondition === "yesterday") {
			    colKey = editorProvider.getEditor().element.data("colKey");
				if (this.grid.columnByKey(colKey).dateDisplayType === "utc") {
				    editorProvider.setValue(new Date(
										Date.UTC(date.getFullYear(),
												date.getMonth(),
												date.getDate() - 1,
												0, 0, 0, 0)));
				} else {
					editorProvider.setValue(new Date(date.getFullYear(),
										date.getMonth(),
										date.getDate() - 1,
										0, 0, 0, 0));
				}
			/*
			} else if (filterCondition === "empty") {
				editorProvider.setValue('empty');
			} else if (filterCondition === "notEmpty") {
				editorProvider.setValue('notEmpty');
			} else if (filterCondition === "null") {
				editorProvider.setValue('null');
			} else if (filterCondition === "notNull") {
				editorProvider.setValue('notNull');
			*/
				/*	M.W.H. Fix for bug 203332: When you select the custom condition its text is not displayed in the editor. */
			} else if (custConds && custConds[ filterCondition ]) {
				editorProvider.setValue(custConds[ filterCondition ].expressionText);
			} else {
				editorProvider.setValue(null);
			}
		},
		_assignTemplates: function () {
			var self = this, opts = self.options, gId = this.grid.id();
			this._fTmplWrappers = {};
			this._fTmplWrappers[ gId + "_filterDialogFilterTemplate" ] = function (d) {
				return $.ig.tmpl(opts.filterDialogFilterTemplate, d);
			};
			this._fTmplWrappers[ gId + "_filterDialogAddConditionTemplate" ] = function (d) {
				return $.ig.tmpl(opts.filterDialogAddConditionTemplate, d);
			};
			this._fTmplWrappers[ gId + "_filterDialogAddConditionDropDownTemplate" ] = function (d) {
				return $.ig.tmpl(opts.filterDialogAddConditionDropDownTemplate, d);
			};
			this._fTmplWrappers[ gId + "_filterDialogFilterConditionTemplate" ] = function (d) {
				return $.ig.tmpl(opts.filterDialogFilterConditionTemplate, d);
			};
		if (String(this.grid.options.templatingEngine).toLowerCase() === "jsrender") {
				this._jsr = true;
				$.templates(gId + "_filterDialogFilterTemplate",
							opts.filterDialogFilterTemplate);
				$.templates(gId + "_filterDialogAddConditionTemplate",
							opts.filterDialogAddConditionTemplate);
				$.templates(gId + "_filterDialogAddConditionDropDownTemplate",
							opts.filterDialogAddConditionDropDownTemplate);
				$.templates(gId + "_filterDialogFilterConditionTemplate",
							opts.filterDialogFilterConditionTemplate);
				this._fTmplWrappers = $.render;
			}
		},
		_hoverDropDownItem: function (event) {
			if ($(event.currentTarget).find("input").length === 0) {
				$(event.currentTarget).addClass(this.css.filterDropDownListItemHover);
			}
		},
		_unhoverDropDownItem: function (event) {
			$(event.currentTarget).removeClass(this.css.filterDropDownListItemHover);
		},
		_virtualHorizontalScroll: function (event, args) {
			var start = args.startColIndex, i, headers = this.grid.headersTable().find("th"), columnKey;
			if (this._currentTarget) {
				this._toggleDropDown({ currentTarget: this._currentTarget }, true);
			}

			if (this.options.mode === "advanced" &&
				this.options.advancedModeEditorsVisible !== true) {
				for (i = 0; i < this.grid._virtualColumnCount; i++) {
					columnKey = this.grid.options.columns[ i + start ].key;
					$(headers[ i ]).data("colName", columnKey);
					if (this._fcData[ columnKey ] === true) {
						/* if filter button is shown in feature chooser do not update in indicator container */
						continue;
					}
					/* update button ID */
					$(headers[ i ])
						.find("a")
						.attr("data-col-key", columnKey)
						.attr("id", this.grid.element[ 0 ].id + "_dd_" + columnKey + "_button");
				}
				this._updateTooltips(this._currentAdvancedExpressions || []);
			} else {
				throw new Error(this._getLocaleValue("virtualizationSimpleFilteringNotAllowed"));
			}
		},
		_headerInit: function (owner, args) {
			var filterrow;
			/* clear all cells from the filter row that are marked with data-skip=true */
			/* L.A. 03 January 2012 - Fixing bug #130031 Filtering/Group By integration issue - when advancedModeEditorsVisible = TRUE */
			/* and the column is grouped, the filtering editors shift with 1 column to the left */
			if ((this.options.mode !== "simple" &&
					this.options.advancedModeEditorsVisible !== true) ||
				this.grid.element.attr("id") !== args.owner.element.attr("id")) {
				return;
			}
			/* M.H. 21 May 2014 Fix for bug #171794: Column Filtering is moving one column right with Row Selectors, Selection  and Column Fixing features enabled */
			/*M.K. 04 Feb 2015 Fix for bug 186482: When a parent column is grouped the filtering input gets smaller */
			filterrow = this.grid.headersTable().children("thead").find("[data-role=filterrow]");
			filterrow.find("[data-skip=true]").remove();
			this.grid._headerInit(filterrow, null, true);
		},
		_injectGrid: function (gridInstance) {
			var topmostGrid = null;
			this.grid = gridInstance;
			if (this.options.type === null) {
				/* infer type */
				this.options.type = this.grid._inferOpType();
			}
			/* M.H. 21 Mar 2014 Fix for bug #167839: Remote filtering, sorting or group by are not persisted when applied to the child and root layout */
			if (this.options.persist && this.options.type === "remote") {
				topmostGrid = this.element.closest(".ui-iggrid-root").data("igGrid");
				if (topmostGrid && topmostGrid.element.attr("id") !== this.grid.element[ 0 ].id &&
					topmostGrid.options.initialDataBindDepth === -1) {
					this.options.persist = false;
				}
			}
			/* M.H. 19 Jul 2013 Fix for bug #147233: cannot set default filtering expressions in ig.DataSource (they aren't taken into account , similar to sorting default expressions) */
			if (this.options.type) {
				this.grid.dataSource.settings.filtering.type = this.options.type;
			} else {
				this.grid.dataSource.settings.filtering.type = "remote";
			}
			/* attach headerRendered handler */
			if (this.options.filterExprUrlKey) {
				this.grid.dataSource.settings.filtering.filterExprUrlKey = this.options.filterExprUrlKey;
			}
			this.grid.dataSource.settings.filtering.caseSensitive = this.options.caseSensitive;

			if (this._headerCellRenderedHandler !== null && this._headerCellRenderedHandler !== undefined) {
				this.grid.element.off("iggridheadercellrendered", this._headerCellRenderedHandler);
			}
			this._headerCellRenderedHandler = $.proxy(this._headerCellRendered, this);
			this.grid.element.on("iggridheadercellrendered", this._headerCellRenderedHandler);

			if (this._headerRenderedHandler !== null && this._headerRenderedHandler !== undefined) {
				this.grid.element.off("iggridheaderrendered", this._headerRenderedHandler);
			}
			this._headerRenderedHandler = $.proxy(this._headerRendered, this);
			this.grid.element.on("iggridheaderrendered", this._headerRenderedHandler);

			if (this._columnResizedHandler !== null && this._columnResizedHandler !== undefined) {
				this.grid.element.off("iggridresizingcolumnresized", this._columnResizedHandler);
			}
			this._columnResizedHandler = $.proxy(this._columnResized, this);
			this.grid.element.on("iggridresizingcolumnresized", this._columnResizedHandler);

			if (this._columnsAlteredHandler !== null && this._columnsAlteredHandler !== undefined) {
				this.grid.element.off("iggrid_columnsmoved", this._columnsAlteredHandler);
			}
			this._columnsAlteredHandler = $.proxy(this._columnsAltered, this);
			this.grid.element.on("iggrid_columnsmoved", this._columnsAlteredHandler);

			/*if (!isRebind) { */
			this._transformCustomConditionsForDataSource();
			this._initDefaultSettings();
			/*} */
			/* register for uiDirty */
			/* M.H. 29 Oct 2012 Fix for bug #120642 */
			if (this._onUIDirtyHandler !== null && this._onUIDirtyHandler !== undefined) {
				this.grid.element.off("iggriduidirty", this._onUIDirtyHandler);
			}
			this._onUIDirtyHandler = $.proxy(this._onUIDirty, this);
			this.grid.element.on("iggriduidirty", this._onUIDirtyHandler);
			/* manage horizontal virtual scrolling -> columns need to be updated accordingly and */
			if (this._virtualHorizontalScrollHandler !== null &&
				this._virtualHorizontalScrollHandler !== undefined) {
				this.grid.element.off("iggridvirtualhorizontalscroll", this._virtualHorizontalScrollHandler);
			}
			this._virtualHorizontalScrollHandler = $.proxy(this._virtualHorizontalScroll, this);
			this.grid.element.on("iggridvirtualhorizontalscroll", this._virtualHorizontalScrollHandler);
			if (((this.grid.options.virtualization === true && this.grid.options.width !== null) ||
						this.grid.options.columnVirtualization === true) &&
				this.options.mode === null) {
				this.options.mode = "advanced";
			} else if ((this.grid.options.virtualization === false ||
							(this.grid.options.virtualization === true &&
							!this.grid._isColumnVirtualizationEnabled())) &&
						(this.options.mode === null || this.options.mode === "simple")) {
				this.options.mode = "simple";
			} else if (this.options.mode === "simple" &&
						(this.grid.options.virtualization === true ||
						this.grid.options.columnVirtualization === true)) {
				throw new Error(this._getLocaleValue("virtualizationSimpleFilteringNotAllowed"));
			}
			/* MultiRowLayout is supported ONLY when mode is advanced */
			if (this.grid._rlp && (this.options.mode === "simple" || !this.options.mode)) {
				throw new Error(this._getLocaleValue("multiRowLayoutSimpleFilteringNotAllowed"));
			}
			if (this._headerInitHandler !== null && this._headerInitHandler !== undefined) {
				this.grid.element.off("iggridheaderextracellsmodified", this._headerInitHandler);
			}
			this._headerInitHandler = $.proxy(this._headerInit, this);
			this.grid.element.on("iggridheaderextracellsmodified", this._headerInitHandler);
			if (this._dataBoundHandler !== null && this._dataBoundHandler !== undefined) {
				this.grid.element.off("iggriddatabound", this._dataBoundHandler);
			}
			this._dataBoundHandler = $.proxy(this._dataBound, this);
			this.grid.element.on("iggriddatabound", this._dataBoundHandler);
			if (this.grid.element.igGridFeatureChooser !== undefined) {
				this.grid.element.igGridFeatureChooser();
			} else {
				throw new Error(this._getLocaleValue("featureChooserNotReferenced"));
			}
			this._assignTemplates();
			/* if persistance is enabled we need to set filtering expressions, default filtering expressions to datasource
				we can do using injectGrid because in grid framework DataBind the steps for setup datasource are:
				1. setupDataSource is called and DS filtering expressions are cleared
				2. UI Dirty is called
				3. Inject Grid is called - in this case filtering expressions are reset and it is set DS defaultEpxressions because if they are set then data source filter is called and filtering is applied
			*/
			if (this.options.persist) {
				this._preserveFiltering();
			}
		}
	});
	$.extend($.ui.igGridFiltering, { version: "<build_number>" });

	return $;// REMOVE_FROM_COMBINED_FILES
}));// REMOVE_FROM_COMBINED_FILES
