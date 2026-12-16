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

		// #2538: the key under which a node keeps an observable with the item, and a list of children one with
		// the array, it is bound to.
		BOUND_KEY = "igTreeKnockoutBoundTo",

		// The key under which a node keeps an observable with the array of children it follows.
		FOLLOWED_KEY = "igTreeKnockoutFollowedChildren",
		bindNodes;

	// #2538: runs callback without subscribing the computed that is evaluated (the update of a binding, or one of
	// the page that calls the tree) to the observables it reads. Before Knockout 3.3, which has no
	// ignoreDependencies, a computed of its own takes the subscriptions and is disposed.
	function ignoreDependencies(callback) {
		if (ko.ignoreDependencies) {
			ko.ignoreDependencies(callback);
		} else {
			ko.computed(callback).dispose();
		}
	}

	// #2538: whether a node is bound to the item, or a list of children to the array.
	function isBoundTo(element, value) {
		var bound = ko.utils.domData.get(element, BOUND_KEY);
		return !!bound && bound() === value;
	}

	// #2538: notes that a node is bound to the item, or a list of children to the array, from now on. Returns the
	// observable that keeps it. The binding the element had to another one reads it, and so lets go of that one.
	// ko.cleanNode would release that binding too, but with the drag and drop of the nodes. Call it before the new
	// binding is applied: in Knockout 2, a binding that is updated makes its item the data of the node again.
	function setBoundTo(element, value) {
		var bound = ko.utils.domData.get(element, BOUND_KEY);
		if (!bound) {
			bound = ko.observable(value);
			ko.utils.domData.set(element, BOUND_KEY, bound);
		} else if (bound() !== value) {
			bound(value);
		}
		return bound;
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

			// #2541: and those of the list, which the tree removes when the array has no children left.
			if (!list.parentNode) {
				ko.cleanNode(list);
			}
		}
	}

	// Shows the children of a node that has no list of them once the array gets some. The binding of the list cannot
	// do it: the tree takes the list out when the array has no children left, and adds none to a node without any.
	function followChildren(node, items, childDataProperty) {
		var followed = ko.utils.domData.get(node, FOLLOWED_KEY);
		if (followed) {
			if (followed.peek() !== items) {
				followed(items);
			}
			return;
		}
		if (!items) {
			return;
		}
		followed = ko.observable(items);
		ko.utils.domData.set(node, FOLLOWED_KEY, followed);
		ko.computed({
			read: function () {
				var children = followed();
				if (!children || !children().length || $(node).children("ul").length) {
					return;
				}
				ignoreDependencies(function () {
					var tree = $(node).closest(".ui-igtree"),
						item = tree.igTree("nodeDataFor", $(node).attr("data-path"));

					// When the items were put in another order, the tree still shows the old one and the path leads to
					// another item, whose array addNode would add the children to.
					if (item && item[ childDataProperty ] === children) {
						tree.igTree("addNode", children(), $(node));
					}
				});
			},
			disposeWhenNodeIsRemoved: node
		});
	}

	// #2538: binds the list of children of a node to the item's array of children, unless it is bound to it: then
	// only its nodes are brought up to date. A bound node can have a list that is not bound yet, as the tree adds
	// the list with the node's first child.
	function bindChildren(node, item, bindings) {
		var items = item && item[ bindings.childDataProperty ], list;

		// The tree makes a plain array for a node that had none when its first child is added; nothing to bind to.
		if (!ko.isObservable(items)) {
			items = null;
		}
		followChildren(node, items, bindings.childDataProperty);
		list = $(node).children("ul")[ 0 ];
		if (!list || !items) {
			return;
		}
		if (!isBoundTo(list, items)) {
			setBoundTo(list, items);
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
		ignoreDependencies(function () {
			nodes.each(function (index, node) {
				var item = items[ index ];
				if (!isBoundTo(node, item)) {
					setBoundTo(node, item);
					ko.applyBindingsToNode(node, { igTreeNode: { value: item, bindings: bindings } }, item);
					return;
				}
				bindChildren(node, item, bindings);
				$(node).closest(".ui-igtree").igTree("applyChangesToNode", $(node), item);
			});
		});
	};

	ko.bindingHandlers.igTree = {
		init: function (element, valueAccessor) {
			var options = $.extend(true, {}, ko.utils.unwrapObservable(valueAccessor())),
				ds = options.dataSource,
				addHandler,
				deleteHandler,
				alive = ko.observable(true),
				destroy, removeAt;
			addHandler = function (event, ui) {
				var depth = ui.element.attr("data-path").split(ui.owner.options.pathSeparator).length,
					parent;
				if (depth <= 1) {
					ds.valueHasMutated();
					bindNodes($(element).find(".ui-igtree-noderoot"), ds(), options.bindings);
					return;
				}

				// #2541: the tree adds the list of children of a node with its first child. The list that the node is
				// in binds the new one, but a root node is in no such list.
				parent = ui.element.closest(".ui-igtree-noderoot");
				if (depth === 2 && !ko.utils.domData.get(parent.children("ul")[ 0 ], BOUND_KEY)) {
					ignoreDependencies(function () {
						var index = $(element).find(".ui-igtree-noderoot").index(parent);
						bindNodes(parent, [ ds()[ index ] ], options.bindings);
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

			// #2541: when the tree removes a node (also by its value, and one that is dragged away), release the
			// bindings of the node, and with the last child those of the list, which the tree removes too.
			removeAt = $(element).data("igTree").removeAt;
			$(element).data("igTree").removeAt = function (path) {
				var node = this.nodeByPath(path), parent = this.parentNode(node),
					list = parent && parent.children("ul")[ 0 ],
					result = removeAt.apply(this, arguments);

				node.each(function () {
					ko.cleanNode(this);
				});
				if (list && !list.parentNode) {
					ko.cleanNode(list);
				}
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
				addHandler, deleteHandler, tree = $(element).closest(".ui-igtree"), bound, unbindHandlers,
				node = $(element).parent("li");
			bound = setBoundTo(element, ds);
			addHandler = function (event, ui) {
				if (ui.element.attr("data-path").split(ui.owner.options.pathSeparator).length > 1) {
					bindNodes($(element).children("li"), ds(), bindings.bindings || bindings);
				}
			};
			deleteHandler = function (event, ui) {

				// #2538: the list tells Knockout also when the child was removed from it. The other lists of the
				// array used to do it, also those the tree had replaced, whose handlers stayed bound. The node of
				// the list is taken beforehand: with the last child, the tree has taken the list out of it by now.
				var parentPath = ui.path.substring(0, ui.path.lastIndexOf(ui.owner.options.pathSeparator));
				if ($(element).children("li").length !== ds().length ||
					parentPath === node.attr("data-path")) {
					ds.valueHasMutated();
				}
			};
			$(element).closest(".ui-igtree").on("igtreenodeadded", addHandler);
			$(element).closest(".ui-igtree").on("igtreenodedeleted", deleteHandler);

			// #2538: unbind them when the list is bound to another array, and when Knockout cleans the list (the
			// tree replaced it, or the list went with the tree); the list is out of the page by then, so the tree
			// is taken beforehand.
			unbindHandlers = function () {
				tree.off("igtreenodeadded", addHandler);
				tree.off("igtreenodedeleted", deleteHandler);
			};
			bound.subscribe(unbindHandlers);
			ko.utils.domNodeDisposal.addDisposeCallback(element, unbindHandlers);
			bindNodes($(element).children("li"), ds(), bindings.bindings || bindings);
		},
		update: function (element, valueAccessor) {
			var items = valueAccessor().value;
			if (isBoundTo(element, items)) {
				renderChildren(element, items);
			}
		}
	};

	ko.bindingHandlers.igTreeNode = {
		init: function (element, valueAccessor) {
			var options = valueAccessor();
			setBoundTo(element, options.value);
			bindChildren(element, options.value, options.bindings);
		},
		update: function (element, valueAccessor) {
			var item = valueAccessor().value;
			if (isBoundTo(element, item)) {
				$(element).closest(".ui-igtree").igTree("applyChangesToNode", $(element), item);
			}
		}
	};
}));// REMOVE_FROM_COMBINED_FILES
