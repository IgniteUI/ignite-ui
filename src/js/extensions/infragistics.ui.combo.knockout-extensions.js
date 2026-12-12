/*!@license
* Infragistics.Web.ClientUI igCombo KnockoutJS extension <build_number>
*
* Copyright (c) 2012-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
* Depends on:
*	jquery.js
*	ig.util.js
*	ig.dataSource.js
*/

/*global ko*/
"use strict";
(function (factory) {
	if (typeof define === "function" && define.amd) {
		define( [
            "../modules/infragistics.ui.combo",
            "knockout"
            ], factory );
	} else {
		factory(jQuery, ko);
	}
}
(function ($, ko) {
    // The namespace of the handlers the binding binds to the combo's element.
    var EVENT_NAMESPACE = ".igComboKnockout";

    function selectItems(combo, selectedItems) {
		var valueKey = combo.igCombo("option", "valueKey"),
			allowCustomValue = combo.igCombo("option", "allowCustomValue"),
			selectedValues = [],
			index, item, value;

		selectedItems = ko.utils.unwrapObservable(selectedItems);

        // R.K. 18th January, 2017: #746 Custom values are not persisted in the combo input
		if (selectedItems) {
			// A.K 15th October, 2017: #1381 Text of selected item remains after selectedItems option is cleared
			// If we have allCustomValue set to true and we've typed smth that doesn't match any record of the dataSource, we have
			// to prevent this value to be added into selectedValues collection.
			if (allowCustomValue && !selectedItems.length) {
				return;
			}
            for (index = 0; index < selectedItems.length; index++) {
                item = selectedItems[ index ];
                if (typeof item === "function") {
                    item = item();
                }
                if (typeof item === "object") {
                    value = item[ valueKey ];
                } else {
                    value = item;
                }
                selectedValues.push(value);
            }
            combo.igCombo("value", selectedValues);
        }
    }

    // Disposes the computeds in the array and empties it.
    function disposeAll(computeds) {
        while (computeds && computeds.length) {
            computeds.pop().dispose();
        }
    }

    // Binds the list item element to its observable record with the igComboItem binding handler.
    function bindListItem(element, settings, itemBindings) {
        if (!itemBindings) {
            // igComboList applied to a node by a page: Knockout keeps the binding, as it always did.
            ko.applyBindingsToNode(element, { igComboItem: settings }, settings.value);
            return;
        }

        // #2461: in a computed that the igCombo binding keeps, so that it can be disposed when the items
        // are rendered again and when the combo goes.
        itemBindings.push(ko.computed(function () {
            ko.bindingHandlers.igComboItem.update(element, function () {
                return settings;
            });
        }, null, { disposeWhenNodeIsRemoved: element }));
    }

    function applyListItemsBindings(valueAccessor) {
        var combo = valueAccessor().combo,
            $comboList = combo.igCombo("listItems"),
            options = valueAccessor().options,
            dataSource = ko.utils.unwrapObservable(valueAccessor().dataSource),
            itemBindings = valueAccessor().itemBindings,
            i;

        // #2461: the bindings of the items rendered before go; their elements are gone or show other records.
        disposeAll(itemBindings);
        if (dataSource) {
            for (i = 0; i < dataSource.length; i++) {
                if (ko.isObservable(dataSource[ i ])) {
                    bindListItem($comboList[ i ], {
                        combo: combo,
                        value: dataSource[ i ],
                        index: i,
                        options: options
                    }, itemBindings);
                }
            }
        }
    }

    ko.bindingHandlers.igCombo = {
        init: function (element, valueAccessor) {
            var combo = $(element),
                options = valueAccessor(),
                dataSource = options.dataSource,
                selectedItems = options.selectedItems,
                disposed = false,
                instance, dropDownContainer, listSettings, listAccessor, selectionBinding, listBinding,
                dataSourceSubscription, destroy, dispose;

            combo.igCombo(options);
            instance = combo.data("igCombo");
            dropDownContainer = instance._options.$dropDownCont[ 0 ];

            // Attach the different custom binding handlers.
            // #2461: each runs in a computed of this binding's own rather than as a binding of a node, so that
            // the binding can dispose them when the combo is destroyed, and Knockout's cleanup of the combo's
            // node also disposes those of the drop-down, which is not inside that node.
            selectionBinding = ko.computed(function () {
                ko.bindingHandlers.igComboSelection.update(element, function () {
                    return { selectedItems: selectedItems };
                });
            }, null, { disposeWhenNodeIsRemoved: element });

            if (ko.isObservable(dataSource)) {
                dataSourceSubscription = dataSource.subscribe(function() {
                    combo.data("dataSourceUpdating", true);
                });
            }

            listSettings = {
                combo: combo,
                options: options,
                dataSource: dataSource,
                selectedItems: selectedItems,
                itemBindings: []
            };
            listAccessor = function () {
                return listSettings;
            };
            ko.bindingHandlers.igComboList.init(dropDownContainer, listAccessor);
            listBinding = ko.computed(function () {
                ko.bindingHandlers.igComboList.update(dropDownContainer, listAccessor);
            }, null, { disposeWhenNodeIsRemoved: element });

            combo.on("igcomboselectionchanged" + EVENT_NAMESPACE, function (evt, ui) {
                var valueKey = ui.owner.options.valueKey,
					items = ui.items,
					selectedItems = valueAccessor().selectedItems,
					selectionType = valueAccessor().selectedItemType,
					selectedValues = [],
					item, itemData, firstItem, itemForSelection, index;

                if (items && selectedItems && ko.isObservable(selectedItems)) {
                    selectedItems = ko.utils.unwrapObservable(selectedItems);
                    if (!selectionType) {
                        if (selectedItems.length > 0) {

                            // Take the format of the initially selected items set in the ViewModel:
                            firstItem = selectedItems[ 0 ];
                            if (typeof firstItem === "function") {
                                firstItem = firstItem();
                            }
                            if (typeof firstItem === "object") {

                                // ViewModel code: this.selectedItems = ko.observableArray([data[1]]);
                                selectionType = "object";
                            } else {

                                // ViewModel code: this.selectedItems = ko.observableArray(["value1"]);
                                selectionType = "primitive";
                            }
                        } else {

                            // This means that in the ViewModel there isn't initially selected items:
                            // ViewModel code: this.selectedItems = ko.observableArray();
                            // In such a case we create seletedItems as array of primitives
                            selectionType = "primitive";
                        }
                    }

					items = (typeof items === "function") ? items() : items;
					for (index = 0; index < items.length; index++) {
						item = items[ index ];
						itemData = item.data;
						if (typeof itemData === "function") {
							itemData = itemData();
						}
						if (selectionType === "object") {
							itemForSelection = itemData;
						} else if (selectionType === "primitive") {
							itemForSelection = itemData[ valueKey ];
						}
						if (typeof itemForSelection === "function") {
							itemForSelection = itemForSelection();
						}
						selectedValues.push(itemForSelection);
					}
                }
                if (ko.isObservable(valueAccessor().selectedItems)) {
                    valueAccessor().selectedItems(selectedValues);
                }
            });

            // #2461: Knockout's cleanup of the node and the combo's destroy dispose everything the binding set
            // up, so that the view model keeps no reference to the removed combo and does not call it.
            dispose = function () {
                if (disposed) {
                    return;
                }
                disposed = true;
                selectionBinding.dispose();
                listBinding.dispose();
                disposeAll(listSettings.itemBindings);
                if (dataSourceSubscription) {
                    dataSourceSubscription.dispose();
                }
                combo.off(EVENT_NAMESPACE);
                ko.utils.domNodeDisposal.removeDisposeCallback(element, dispose);
            };
            ko.utils.domNodeDisposal.addDisposeCallback(element, dispose);
            destroy = instance.destroy;
            instance.destroy = function () {
                dispose();
                return destroy.apply(this, arguments);
            };
        }
    };

    ko.bindingHandlers.igComboSelection = {
        update: function (element, valueAccessor) {
            selectItems($(element), valueAccessor().selectedItems);
        }
    };

    ko.bindingHandlers.igComboList = {
        init: function (element, valueAccessor) {
            applyListItemsBindings(valueAccessor);
        },
        update: function (element, valueAccessor) {
            var combo = $(valueAccessor().combo),
				options = valueAccessor().options,
                dataSource = ko.utils.unwrapObservable(valueAccessor().dataSource),
                dropDownScroller = combo.data("igCombo")._options.$dropDownScrollCont,
                lastScrollTop = dropDownScroller ? dropDownScroller.scrollTop() : 0;

            // N.A. 12 December 2018 Bug #1840 (https://github.com/IgniteUI/ignite-ui/issues/1840)
            // We want to dataBind only when dataSource() observable is invoked.
            if (!!combo.data("dataSourceUpdating")) {
                combo.removeData("dataSourceUpdating");
                combo.one("igcomboitemsrendered" + EVENT_NAMESPACE, function () {
                    applyListItemsBindings(valueAccessor);
                    selectItems(combo, valueAccessor().selectedItems);
                });

                // N.A. 8/5/2015 Bug #203826 Set datasource, cause in this case it is analyzed and then the dataBind happens.
                // This necessary in cases, when data source was empty array initially.
                combo.igCombo("option", "dataSource", dataSource);

                // R.K. 29th November, 2017 #246482: When an item is selected from the bottom of the list,
                // the combo list "scrolls" back to top and the vertical scroll bar is positioned incorrectly.
                // This happens with virtualization enabled. We're keeping the last scrollTop position and
                // after data-bind, we reset the scrollbar to it minus 1px triggering the re-rendering of the correct list items.
                if (options.virtualization) {
                    dropDownScroller.scrollTop(lastScrollTop - 1);
                }
            }
        }
    };

    ko.bindingHandlers.igComboItem = {
        update: function (element, valueAccessor) {
            var combo = valueAccessor().combo,
                textKey = valueAccessor().options.textKey,
                valueKey = valueAccessor().options.valueKey,
                item, index, dsItem;

            if (valueKey === undefined && textKey === undefined) {
                return;
            }
            index = valueAccessor().index;
            dsItem = valueAccessor().value;
            item = $(combo.igCombo("dropDown").find("li").eq(index));
            combo.data("igCombo")._updateItem(item, dsItem);
            combo.data("igCombo")._updateInputValues();
        }
    };

    ko.bindingHandlers.igComboVisible = {
        update: function (element, valueAccessor) {
            var visible = valueAccessor(),
                combo = $(element),
                isVisible;
            if (!ko.isObservable(visible)) {
                return;
            }
            isVisible = visible();

            // #2461: a combo that was destroyed is not shown or hidden any more.
            if (!combo.data("igCombo")) {
                return;
            }
            combo.igCombo("comboWrapper").css("display", isVisible ? "inline-block" : "none");
        }
    };

    ko.bindingHandlers.igComboDisable = {
        update: function (element, valueAccessor) {
            var disabled = valueAccessor(),
                combo = $(element),
                isDisabled;
            if (!ko.isObservable(disabled)) {
                return;
            }
            isDisabled = disabled();

            // #2461: a combo that was destroyed is not disabled or enabled any more.
            if (!combo.data("igCombo")) {
                return;
            }
            combo.igCombo("option", "disabled", isDisabled);
        }
    };
}));// REMOVE_FROM_COMBINED_FILES
