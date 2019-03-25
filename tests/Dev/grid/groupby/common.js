function generateData(dsCount, key, dir) {
	var i, namedData = [], sortF;
	for (i = 0; i < dsCount; i++) {
		namedData.push({
			ProductID: i,
			UnitsInStock: 'Units In Stock ' + i,
			ProductDescription: 'Description ' + i,
			UnitPrice: i + 100000,
			DateAdded: new Date(),
			IsEven: i % 2 === 0
		});
	}
	if (key) {
		sortF = function (key, dir) {
			return function (obj1, obj2) {
				var v1 = obj1[key],
					v2 = obj2[key],
					rev = dir === "asc" ? 1 : -1;
				if (v1 < v2) {
					return -1 * rev;
				}
				if (v1 > v2) {
					return 1 * rev;
				}
				return 0;
			};
		};
		namedData = namedData.sort(sortF(key, dir));
	}
	return namedData;
}
function createHierarchicalGrid(opts, gridId) {
	 var o, defOpts = {
	 	//dataSourceUrl:'/samplesbrowser/grid/GridGetData?controller=Hierarchical&sampleid=f6a1b307-3a8c-4c33-8f99-2d8764231cca',
		animationDuration: 0,
					dataSource: dataSource,
					dataSourceType: 'json',
					autoGenerateColumns: false,
					autoGenerateLayouts: false,
					responseDataKey: 'Records',
					generateCompactJSONResponse: false,
					features: [
					/*{
					recordCountKey:'TotalRecordsCount',
					pageIndexUrlKey:'page',
					pageSizeUrlKey:'pageSize',
					name:'Paging',
					totalRecordsCount:19185
					}*/
					
					{
						name: 'GroupBy',
						inherit: true,
						modalDialogAnimationDuration: 0
					},
					{
						name: 'Hiding'
					},
					{
						name: 'Sorting',
						inherit: true
					},
					{
						name: 'Filtering'
					},
					{
						name: 'Summaries',
						inherit: true
					}
				],
				initialDataBindDepth: -1,
				primaryKey: 'CustomerID',
				width: '750px',
				localSchemaTransform: true,
				columns: [
				{
				key: 'CustomerID',
				headerText: 'CustomerID',
				width: null,
				dataType: 'number'
				},
				{
				key: 'TerritoryID',
				headerText: 'TerritoryID',
				width: null,
				dataType: 'number'
				},
				{
					key: 'AccountNumber',
					headerText: 'AccountNumber',
					width: null,
					dataType: 'string'
				},
					{
					key: 'ModifiedDate',
					headerText: 'ModifiedDate',
							width: null,
						dataType: 'date'
						},
					{
							key: 'GeneratedSales',
					headerText: 'GeneratedSales',
							width: null,
							dataType: 'number'
					}
				],
				columnLayouts: [
					{
					autoGenerateColumns: false,
					autoGenerateLayouts: false,
					responseDataKey: 'Records',
					generateCompactJSONResponse: false,
					columns: [
						{
							key: 'CustomerID',
							headerText: 'CustomerID',
							width: null,
							dataType: 'number'
						},
						{
							key: 'AddressID',
							headerText: 'AddressID',
							width: null,
							dataType: 'number'
						},
						{
							key: 'AddressTypeID',
							headerText: 'AddressTypeID',
							width: null,
							dataType: 'number'
						},
						{
							key: 'ModifiedDate',
							headerText: 'ModifiedDate',
							width: null,
							dataType: 'date'
						}
						],
					columnLayouts: [
						{
							autoGenerateColumns: false,
							autoGenerateLayouts: false,
							responseDataKey: 'Records',
							generateCompactJSONResponse: false,
							columns: [
								{
								key: 'CustomerID',
								headerText: 'CustomerID',
								width: null,
								dataType: 'number'
								},
								{
								key: 'ContactID',
								headerText: 'ContactID',
								width: null,
								dataType: 'number'
								},
								{
								key: 'ContactTypeID',
								headerText: 'ContactTypeID',
								width: null,
								dataType: 'number'
								},
								{
								key: 'rowguid',
								headerText: 'rowguid',
								width: null,
								dataType: 'string'
								},
								{
								key: 'ModifiedDate',
								headerText: 'ModifiedDate',
								width: null,
								dataType: 'date'
								}
							],
							columnLayouts: [
								{
								autoGenerateColumns: false,
								autoGenerateLayouts: false,
								responseDataKey: 'Records',
								generateCompactJSONResponse: false,
								columns: [
									{
										key: 'ContactID',
										headerText: 'ContactID',
										width: null,
										dataType: 'number'
									},
									{
										key: 'CreditCardID',
										headerText: 'CreditCardID',
										width: null,
										dataType: 'number'
									},
									{
										key: 'ModifiedDate',
										headerText: 'ModifiedDate',
										width: null,
										dataType: 'date'
									}
									],
								key: 'ContactCreditCards',
								primaryKey: 'CreditCardID',
								foreignKey: 'ContactID',
								localSchemaTransform: true
								}
							],
							key: 'StoreContacts',
							primaryKey: 'ContactID',
							foreignKey: 'CustomerID',
							caption: 'child grid for STORE CONTACTS',
							localSchemaTransform: true
						}
						],
					key: 'CustomerAddresses',
					primaryKey: 'AddressID',
					foreignKey: 'CustomerID',
					caption: 'CHILD GRID for Customer addresses',
					localSchemaTransform: true
					},
					{
					autoGenerateColumns: false,
					autoGenerateLayouts: false,
					responseDataKey: 'Records',
					generateCompactJSONResponse: false,
					columns: [
						{
							key: 'SalesPersonID',
							headerText: 'SalesPersonID',
							width: null,
							dataType: 'number'
						},
						{
							key: 'TerritoryID',
							headerText: 'TerritoryID',
							width: null,
							dataType: 'number'
						},
						{
							key: 'SalesQuota',
							headerText: 'SalesQuota',
							width: null,
							dataType: 'number'
						},
						{
							key: 'Bonus',
							headerText: 'Bonus',
							width: null,
							dataType: 'number'
						},
						{
							key: 'CommissionPct',
							headerText: 'CommissionPct',
							width: null,
							dataType: 'number'
						},
						{
							key: 'SalesYTD',
							headerText: 'SalesYTD',
							width: null,
							dataType: 'number'
						},
						{
							key: 'SalesLastYear',
							headerText: 'SalesLastYear',
							width: null,
							dataType: 'number'
						},
						{
							key: 'rowguid',
							headerText: 'rowguid',
							width: null,
							dataType: 'string'
						},
						{
							key: 'ModifiedDate',
							headerText: 'ModifiedDate',
							width: null,
							dataType: 'date'
						}
						],
					columnLayouts: [
						{
							autoGenerateColumns: false,
							autoGenerateLayouts: false,
							responseDataKey: 'Records',
							generateCompactJSONResponse: false,
							columns: [
								{
								key: 'SalesPersonID2',
								headerText: 'SalesPersonID2',
								width: null,
								dataType: 'number'
								},
								{
								key: 'QuotaDate',
								headerText: 'QuotaDate',
								width: null,
								dataType: 'date'
								},
								{
								key: 'SalesQuota',
								headerText: 'SalesQuota',
								width: null,
								dataType: 'number'
								},
								{
								key: 'rowguid',
								headerText: 'rowguid',
								width: null,
								dataType: 'string'
								},
								{
								key: 'ModifiedDate',
								headerText: 'ModifiedDate',
								width: null,
								dataType: 'date'
								}
							],
							key: 'SalesPersonQuotaHistories',
							primaryKey: 'QuotaDate',
							foreignKey: 'SalesPersonID2',
							localSchemaTransform: true
						}
						],
					key: 'SalesPersons',
					primaryKey: 'SalesPersonID',
					foreignKey: 'TerritoryID',
					caption: 'CHILD GRID for Sales person associated by territory',
					localSchemaTransform: true
					}
				]
		};
	opts = opts || {};
	o = $.extend(true, {}, defOpts, opts);
	createGrid(o, gridId, -1, true);
} 
function createGrid(opts, gridId, dsCount, isHierarchical) {
	dsCount = dsCount === undefined ? 10000 : dsCount;
	var $grid, defOpts, namedData = [], i,
		namedData = generateData(dsCount);
	gridId = gridId || 'grid';
	// generate DataSource
	$('#' + gridId).remove();
	$grid = $('<table id="' + gridId + '"></table>').appendTo($('#testbed'));

	defOpts = {
		dataSource: namedData,
		primaryKey: "ProductID",
		//rowVirtualization: true,
		//virtualizationMode: "continuous",
		width: "800px",
		height: "600px",
		autoGenerateColumns: false,
		columns: [
			{ headerText: "ID", key: "ProductID", dataType: "number" },
			{ headerText: "Units in Stock", key: "UnitsInStock", dataType: "string" },
			{ headerText: "Product Description", key: "ProductDescription", dataType: "string" },
			{ headerText: "Unit Price", key: "UnitPrice", dataType: "number", format: "#.##" },
			{ headerText: "Date Added", key: "DateAdded", dataType: "date" },
			{ headerText: "In Stock", key: "InStock", dataType: "bool" }
		],
		features: [
			{
				name: "GroupBy"
			},
			{
				name: "Filtering"
			}
		]
	};
	opts = opts || {};
	opts = $.extend(defOpts, opts);
	if (isHierarchical) {
		$grid.igHierarchicalGrid(opts);
	} else {
		$grid.igGrid(opts);
	}
}
function getGroupRow(gridId, rowId) {
	return $("#" + gridId)
		.find("tr[data-id='" + rowId + "']");
}
function toggleGroupRow($tr) {
	$tr.find("[gbexpandcell]").mouseup();
}
function toggleGroupRowById(gridId, rowId) {
	var $tr = getGroupRow(gridId, rowId);
	toggleGroupRow($tr);
	return $tr;
}
function testGroupedRow($tr, exp) {
	var $td, state = exp ? "expanded" : "collapsed",
		cssClass = exp ? "ui-icon-minus" : "ui-icon-plus";
	equal($tr.attr("data-state"), state, "Test expansion state of the grouped row");
	$td = $tr.find(".ui-iggrid-expandbutton");
	ok($td.hasClass(cssClass), "Test whether span holding expansion icon has properly set css class");
}
function getRows(rowIndex, groupBy, gridId) {
	gridId = gridId || "grid";
	var $grid = $("#" + gridId), $trs;
	$trs = $grid.find(">tbody>tr" + 
		(groupBy ? "[data-grouprow]" : ""));
	if (rowIndex !== null && rowIndex !== undefined) {
		return $trs.eq(rowIndex);
	}
	return $trs;
}

function sortGroupedColumn(colKey, gridId) {
	gridId = gridId || "grid";
	var $ga = $("#" + gridId + "_groupbyarea"),
		$li = $ga.find("li[data-key='" + colKey + "']");
	
	$li.mouseup();
}

function openGroupByDialog(gridId) {
	gridId = gridId || "grid";
	$("#" + gridId + "_link_selectcolumns").click();
}
	/* filtering */
	function clearFilter(gridId) {
		gridId = gridId || "grid";
		var f = $("#" +gridId).data("igGridFiltering");
		f.filter([]);
	}
	function filter(colKey, cond, expr, gridId) {
		gridId = gridId || "grid";
		var f = $("#" +gridId).data("igGridFiltering");
		f.filter([{
				fieldName: colKey,
			cond: cond,
			expr: expr
		}]);
	}
	/* //filtering */
	/* sorting */
	function sortColumn(colKey, gridId) {
		gridId = gridId || "grid";
		var $th = $("#" + gridId + "_" +colKey);
		$th.click();
}
	/* //sorting */
	/* paging */
	function changePageSize(gridId, pageSize) {
		var p = $("#" +gridId).data("igGridPaging");
		p.pageSize(pageSize);
		}
		function goToPage(gridId, pageIndex) {
			var p = $("#" +gridId).data("igGridPaging");
			p.pageIndex(pageIndex);
			}
			function getPagerLabel(gridId) {
				gridId = gridId || "grid";
				return $("#" + gridId + "_pager_label");
}
	/* //paging */

	/* Hierarchical grid */
	function toggleHGridRow(gridId, rowId) {
		gridId = gridId || "grid";
		$("#" +gridId)
			.find(">tbody>tr[data-id='" + rowId + "']")
			.find(".ui-iggrid-expandbutton")
			.mousedown();
}
	/* //Hierarchical grid */

	function simulateEvent(target, name, options) {
		var event = jQuery.Event(name);
		event.target = target;
		$.extend(event, options);
		$(target).trigger(event);
		return event;
	}

	function getElementDimensions($element) {
		var offset = $element.igOffset(),
			top = offset.top,
			bottom = top + $element[0].offsetHeight,
			left = offset.left,
			right = left + $element[0].offsetWidth;

		return { top: top, bottom: bottom, left: left, right: right };
	}

	/* selection */
	function isSelectedElement($el) {
		var sel = true;
		if ($el.is("td")) {
			return $el.hasClass("ui-iggrid-selectedcell");
		}
		$el.find(">td, >th").each(function (ind, cell) {
			sel = $(cell).hasClass("ui-iggrid-selectedcell");
		});
		return sel && $el.attr("aria-selected") === "true";
	}
	function clickElement(element, ctrl, shift) {
		var mouseDown = jQuery.Event("mousedown"), mouseUp = jQuery.Event("mouseup");
		if (!(element instanceof jQuery)) {
			element = $(element);
		}
		mouseDown.which = mouseUp.which = 1;
		mouseDown.originalEvent = {};
		mouseUp.originalEvent = {};
		mouseUp.originalEvent.preventDefault = function () { };
		mouseDown.originalEvent.preventDefault = function () { };
		mouseDown.originalEvent.stopPropagation = function () { };
		mouseUp.originalEvent.stopPropagation = function () { };
		mouseDown.originalEvent.originalTarget = mouseUp.originalEvent.originalTarget = element;
		mouseUp.ctrlKey = mouseDown.ctrlKey = ctrl === true;
		mouseUp.shiftKey = mouseDown.shiftKey = shift === true;
		element.trigger(mouseDown);
		element.focus();
		element.trigger(mouseUp);
	}
	/* //selection */
	/* row selectors */
	function getRowSelectorIndex($tr) {
		return parseInt($tr.find(">th.ui-iggrid-rowselector-class")
						.find(">.ui-iggrid-rowselector-row-number")
						.text(), 10);
	}
	/* //row selectors */