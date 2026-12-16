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
	var ALIVE_KEY = "igTreeKnockoutBindingAlive",

		// #2538: the key under which a node keeps the item, and a list of children the array, it is bound to.
		BOUND_KEY = "igTreeKnockoutBoundTo",
		bindNodes;

	// #2538: runs callback without subscribing the binding that is updated to the observables it reads. Versions
	// of Knockout without ignoreDependencies subscribe it, once per observable.
	function ignoreDependencies(callback) {
		if (ko.ignoreDependencies) {
			ko.ignoreDependencies(callback);
		} else {
			callback();
		}
	}

	// Renders the children of a node anew when its list shows more or fewer of them than the array has.
	function renderChildren(list, items) {
		var children = $(list).children("li");
		if (children.length !== items().length) {

			// Reset the item
			$(list).empty();
			ignoreDependencies(function () {
				$(list).closest(".ui-igtree").igTree("addNode", items(), $(list).parent("li"));
			});

			// #2538: release the bindings of the children it replaced.
			children.each(function () {
				ko.cleanNode(this);
			});
		}
	}

	// #2538: binds the list of children of a node to the item's array of children, unless it is bound to it: then
	// only its nodes are brought up to date. A bound node can have a list that is not bound yet, as the tree adds
	// the list with the node's first child.
	function bindChildren(node, item, bindings) {
		var list = $(node).children("ul")[ 0 ], items;
		if (!list) {
			return;
		}
		items = item[ bindings.childDataProperty ];
		if (ko.utils.domData.get(list, BOUND_KEY) !== items) {
			ko.applyBindingsToNode(list, {
				igTreeNodeCollection: { value: items, bindings: bindings }
			}, items);
			return;
		}
		renderChildren(list, items);
		bindNodes($(list).children("li"), items(), bindings.bindings || bindings);
	}

	// #2538: binds each node to the item at its index. A node that is bound to its item already gets no other
	// binding, which would subscribe to the item once more; the item is only applied to it again.
	bindNodes = function (nodes, items, bindings) {
		nodes.each(function (index, node) {
			var item = items[ index ];
			if (ko.utils.domData.get(node, BOUND_KEY) !== item) {
				ko.applyBindingsToNode(node, { igTreeNode: { value: item, bindings: bindings } }, item);
				return;
			}
			bindChildren(node, item, bindings);
			$(node).closest(".ui-igtree").igTree("applyChangesToNode", $(node), item);
		});
	};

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
					bindNodes($(element).find(".ui-igtree-noderoot"), ds(), options.bindings);
				}
			};
			deleteHandler = function () {
				ds.valueHasMutated();
			};
			options.dataSource = ko.utils.unwrapObservable(options.dataSource);
			options.nodeAdded = addHandler;
			options.nodeDeleted = deleteHandler;
			$(element).igTree(options); // Init the tree
			bindNodes($(element).find(".ui-igtree-noderoot"), ds(), options.bindings);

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
				ignoreDependencies(function () {
					tree.igTree("option", "dataSource", options.dataSource);
				});

				// #2538: the tree rendered all its nodes anew; release the bindings of the nodes it replaced.
				replaced.each(function () {
					ko.cleanNode(this);
				});
				bindNodes(tree.find(".ui-igtree-noderoot"), ds(), options.bindings);
			}
		}
	};

	ko.bindingHandlers.igTreeNodeCollection = {
		init: function (element, valueAccessor) {
			var options = valueAccessor(), bindings = options.bindings, ds = options.value,
				addHandler, deleteHandler, tree = $(element).closest(".ui-igtree");
			ko.utils.domData.set(element, BOUND_KEY, ds);
			addHandler = function (event, ui) {
				if (ui.element.attr("data-path").split(ui.owner.options.pathSeparator).length > 1) {
					bindNodes($(element).children("li"), ds(), bindings.bindings || bindings);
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
			bindNodes($(element).children("li"), ds(), bindings.bindings || bindings);
		},
		update: function (element, valueAccessor) {
			renderChildren(element, valueAccessor().value);
		}
	};

	ko.bindingHandlers.igTreeNode = {
		init: function (element, valueAccessor) {
			var options = valueAccessor();
			ko.utils.domData.set(element, BOUND_KEY, options.value);
			bindChildren(element, options.value, options.bindings);
		},
		update: function (element, valueAccessor) {
			$(element).closest(".ui-igtree").igTree("applyChangesToNode", $(element), valueAccessor().value);
		}
	};
}));// REMOVE_FROM_COMBINED_FILES
