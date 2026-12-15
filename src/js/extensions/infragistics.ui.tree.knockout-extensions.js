/*!@license
 * Infragistics.Web.ClientUI igTree KnockoutJS extension <build_number>
 *
 * Copyright (c) 2011-<year> Infragistics Inc.
 *
 * http://www.infragistics.com/
 *
 * Depends on:
 *  jquery.js
 *	jquery.ui.core.js
 *	jquery.ui.widget.js
 *	jquery.ui.draggable.js
 *	jquery.ui.droppable.js
 *	infragistics.templating.js
 *	infragistics.dataSource.js
 *  infragistics.ui.shared.js
 *	infragistics.util.js
 *	infragistics.ui.tree-en.js
 *	infragistics.ui.tree.js
 */

/*global ko*/
"use strict";
(function (factory) {
	if (typeof define === "function" && define.amd) {
		define( [
			"../modules/infragistics.ui.tree",
			"knockout"
            ], factory );
	} else {
		factory(jQuery, ko);
	}
}(function ($, ko) {
	// #2537: the key under which a tree's element keeps the observable that says whether its binding is alive.
	var ALIVE_KEY = "igTreeKnockoutBindingAlive";

	ko.bindingHandlers.igTree = {
		init: function (element, valueAccessor) {
			var options = $.extend(true, {}, ko.utils.unwrapObservable(valueAccessor())),
				ds = options.dataSource,
				addHandler,
				deleteHandler,
				alive = ko.observable(true),
				destroy;
			addHandler = function (event, ui) {
				if (ui.element.attr("data-path").split(ui.owner.options.pathSeparator).length <= 1) {
					ds.valueHasMutated();
					$(element).find(".ui-igtree-noderoot").each(function (index, node) {
						ko.applyBindingsToNode(node, {
							igTreeNode: { value: ds()[ index ], bindings: options.bindings }
						}, ds()[ index ]);
					});
				}
			};
			deleteHandler = function () {
				ds.valueHasMutated();
			};
			options.dataSource = ko.utils.unwrapObservable(options.dataSource);
			options.nodeAdded = addHandler;
			options.nodeDeleted = deleteHandler;
			$(element).igTree(options); // Init the tree
			$(element).find(".ui-igtree-noderoot").each(function (index, node) {
				ko.applyBindingsToNode(node, {
					igTreeNode: { value: ds()[ index ], bindings: options.bindings }
				}, ds()[ index ]);
			});

			// #2537: when the tree is destroyed (also by Knockout's cleanup of the element and by jQuery's remove,
			// which destroy it), release the bindings of its nodes, which the tree removes before Knockout can
			// clean them, and end the binding's update, or they keep the view model subscribed to the removed tree.
			ko.utils.domData.set(element, ALIVE_KEY, alive);
			destroy = $(element).data("igTree").destroy;
			$(element).data("igTree").destroy = function () {
				var nodes = $(element).find(".ui-igtree-noderoot"),
					result = destroy.apply(this, arguments);

				alive(false);
				nodes.each(function () {
					ko.cleanNode(this);
				});
				return result;
			};

			//A callback to the node that releases the view model when the node is removed using ko.removeNode
			ko.utils.domNodeDisposal.addDisposeCallback(element, function () {
				if ($(element).data("igTree")) {
					$(element).igTree("destroy");
				}
			});
			/* Prevent knockout 3.5 from recursively apply bindings to children */
			return { "controlsDescendantBindings": true };
		},
		update: function (element, valueAccessor) {

			// #2537: once the tree is destroyed, the update reads nothing but this, which ends its subscriptions.
			if (!ko.utils.domData.get(element, ALIVE_KEY)()) {
				return;
			}
			var options = ko.utils.unwrapObservable(valueAccessor()),
				ds = options.dataSource,
				tree = $(element),
				replaced;
			options.dataSource = ko.utils.unwrapObservable(options.dataSource);
			if (tree.find(".ui-igtree-noderoot").length !== ds().length) {
				replaced = tree.find(".ui-igtree-noderoot");
				tree.igTree("option", "dataSource", options.dataSource);

				// #2538: the tree rendered all its nodes anew; release the bindings of the nodes it replaced.
				replaced.each(function () {
					ko.cleanNode(this);
				});
				tree.find(".ui-igtree-noderoot").each(function (index, node) {
					ko.applyBindingsToNode(node, { igTreeNode:
						{ value: ds()[ index ], bindings: options.bindings } }, ds()[ index ]);
				});
			}
		}
	};

	ko.bindingHandlers.igTreeNodeCollection = {
		init: function (element, valueAccessor) {
			var options = valueAccessor(), bindings = options.bindings, ds = options.value,
				children = $(element).children("li"), addHandler, deleteHandler,
				tree = $(element).closest(".ui-igtree");
			addHandler = function (event, ui) {
				if (ui.element.attr("data-path").split(ui.owner.options.pathSeparator).length > 1) {
					$(element).children("li").each(function (index, node) {
						ko.applyBindingsToNode(node, {
							igTreeNode: { value: ds()[ index ], bindings: bindings.bindings || bindings }
						}, ds()[ index ]);
					});
				}
			};
			deleteHandler = function (event, ui) {

				// #2538: the list tells Knockout also when the child was removed from it. The other lists of the
				// array used to do it, also those the tree had replaced, whose handlers stayed bound.
				var parentPath = ui.path.substring(0, ui.path.lastIndexOf(ui.owner.options.pathSeparator));
				if ($(element).children("li").length !== ds().length ||
					parentPath === $(element).parent("li").attr("data-path")) {
					ds.valueHasMutated();
				}
			};
			$(element).closest(".ui-igtree").on("igtreenodeadded", addHandler);
			$(element).closest(".ui-igtree").on("igtreenodedeleted", deleteHandler);

			// #2538: unbind them when Knockout cleans the list (the tree replaced it, or the list went with the
			// tree); the list is out of the page by then, so the tree is taken beforehand.
			ko.utils.domNodeDisposal.addDisposeCallback(element, function () {
				tree.off("igtreenodeadded", addHandler);
				tree.off("igtreenodedeleted", deleteHandler);
			});
			children.each(function (index, node) {
				ko.applyBindingsToNode(node, {
					igTreeNode: { value: ds()[ index ], bindings: bindings.bindings || bindings }
				}, ds()[ index ]);
			});
		},
		update: function (element, valueAccessor) {
			var options = valueAccessor(), children = $(element).children("li"), ds = options.value;
			if (children.length !== ds().length) {

				// Reset the item
				$(element).empty();
				$(element).closest(".ui-igtree").igTree("addNode", ds(), $(element).parent("li"));

				// #2538: release the bindings of the children it replaced.
				children.each(function () {
					ko.cleanNode(this);
				});
			}
		}
	};

	ko.bindingHandlers.igTreeNode = {
		init: function (element, valueAccessor) {
			var options = valueAccessor(), bindings = options.bindings, ds = options.value,
				children = $(element).children("ul");
			if (children.length > 0) {
				ko.applyBindingsToNode(children[ 0 ], { igTreeNodeCollection: { value: ds[ bindings
					.childDataProperty ], bindings: bindings } }, ds[ bindings.childDataProperty ]);
			}
		},
		update: function (element, valueAccessor) {
			$(element).closest(".ui-igtree").igTree("applyChangesToNode", $(element), valueAccessor().value);
		}
	};
}));// REMOVE_FROM_COMBINED_FILES
