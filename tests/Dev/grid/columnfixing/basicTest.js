/*global jQuery, Class, window, ActiveXObject, DOMParser, XPathResult, XMLSerializer, define */
// create database 
var namedData = [], dataSkippedColumn = [];
var dsCounter, HEIGHT_DIFF = 2; // const which shows accessible difference between heights(usually of rows, cells)
for (dsCounter = 0; dsCounter < 20; dsCounter++) {

	dataSkippedColumn.push(dsCounter + 1);
	namedData.push(
		{
			"ProductID": dsCounter,
			"UnitsInStock": dsCounter,
			"ProductDescription": "beer" + dsCounter + ((dsCounter % 2 === 0) ? "<br /> a" : ""),
			"ProductDescription2": "test" + dsCounter + ((dsCounter % 3 === 0) ? "<br /> b" : ""),
			"UnitPrice": "$ " + dsCounter,
			"Seller": "Krisi" + dsCounter,
			"Office": "IG Bulgaria " + dsCounter,
			"Country": "BG" + dsCounter,
			"City": "Sofia" + dsCounter,
			"Address": "kv. Vitosha" + dsCounter,
			"Manager": "Didka" + dsCounter,
			"Floor": dsCounter,
			"Salary": dsCounter,
			"Gender": "Male" + dsCounter,
			"Language": "Bulgarian " + dsCounter,
			"EmployeeManager": "Ivan" + dsCounter,
			"Department": "Engeneering " + dsCounter,
			"Team": "ASP.NET/jQuery QE" + dsCounter,
			"FeatureCrew": "jQ Grid" + dsCounter,
			"Position": "QE" + dsCounter,
			"PositionLevel": "Intern" + dsCounter,
			"BirthDate": new Date(1110677202000 + dsCounter),
			"IsActive": (dsCounter % 2 === 0)
		}
	);
}

var gridColumns = [
	{ headerText: "ProductID", key: "ProductID", dataType: "number", width: "120px" },
	{ headerText: "Units in Stock", key: "UnitsInStock", dataType: "number", width: "120px" },
	{ headerText: "Product Description", key: "ProductDescription", dataType: "string", width: "150px" },
	{ headerText: "Product Description2", key: "ProductDescription2", dataType: "string", width: "150px" },
	{ headerText: "Unit Price", key: "UnitPrice", dataType: "string", width: "250px" },
	{ headerText: "Seller", key: "Seller", dataType: "string", width: "150px" },
	{ headerText: "Country", key: "Country", dataType: "string", width: "150px" },
	{ headerText: "Position", key: "Position", dataType: "string", width: "150px" }
];
var columnsMCH = [
	{ headerText: "ProductID", key: "ProductID", dataType: "number", width: "120px" },
	{
		headerText: "Root", key: "Root",
		group: [
			{ headerText: "Units in Stock", key: "UnitsInStock", dataType: "number", width: "120px" },
			{ headerText: "Product Description", key: "ProductDescription", dataType: "string", width: "150px" },
			{ headerText: "Product Description2", key: "ProductDescription2", dataType: "string", width: "150px" }
		]
	},
	{ headerText: "Unit Price", key: "UnitPrice", dataType: "string", width: "250px" },
	{ headerText: "Seller", key: "Seller", dataType: "string", width: "150px" },
	{ headerText: "Country", key: "Country", dataType: "string", width: "150px" },
	{ headerText: "Position", key: "Position", dataType: "string", width: "150px" }
];


var _fixedColumns = [], _unfixedColumns = [];

(function ($) {
	_unfixedColumns = $.extend(true, [], gridColumns);

	$.ig = $.ig || { _isNamespace: true };
	$.ig.testingCF = $.ig.testingCF || {};
	$.ig.testingCF.test = function (gridId, testDescription, callback) {
		$.ig.testingCF.resetColumnsCollections();
		var cols = [gridColumns[0].key, gridColumns[1].key];
		$.ig.testingCF.fixColumns(gridId, cols);
		setTimeout(function () {
			$.ig.testingCF.testFixedColumns(gridId, testDescription);
			$.ig.testingCF.unfixColumns(gridId, cols);
			setTimeout(function () {
				$.ig.testingCF.testFixedColumns(gridId, testDescription);
				if (callback) {
					callback();
				}
			}, 400);
		}, 400);
	};
	$.ig.testingCF.isVirtualGrid = function (gridId) {
		var gridInstance = $('#' + gridId).data('igGrid'), o = gridInstance.options;
		return o.virtualization || o.rowVirtualization;
	};
	$.ig.testingCF.defaultGridOptions = {
		rowVrtualization: false,
		autoGenerateColumns: false,
		columns: $.extend(true, [], gridColumns),
		dataSource: $.extend(true, [], namedData),
		width: '800px',
		height: '300px',
		features: [
			{
				name: 'ColumnFixing'
			}
		]
	};
	$.ig.testingCF.createGrid = function ($e, opts) {
		opts = opts || $.extend({}, $.ig.testingCF.defaultGridOptions);
		if ($e.data('igGrid')) {
			$e.igGrid("destroy");
		}
		$e.igGrid(opts);
	};
	$.ig.testingCF.showFromColumnChooser = function (gridId, colKey) {
		var columnText = colKey;
		for (i = 0; i < gridColumns.length; i++) {
			if (gridColumns[i].key === colKey) {
				columnText = gridColumns[i].headerText;
				break;
			}
		}
		$('[data-hiding-inddropdown="' + gridId + '"] ul li:contains("' + columnText + '")').trigger('mousedown');
	}
	$.ig.testingCF.fixColumns = function (gridId, cols) {
		$.ig.testingCF._tryToFixUnfix(gridId, cols, true);
	};
	$.ig.testingCF.unfixColumns = function (gridId, cols) {
		$.ig.testingCF._tryToFixUnfix(gridId, cols, false);
	};
	$.ig.testingCF._tryToFixUnfix = function (gridId, cols, isToFix) {
		var typeColumns = $.type(cols), i, len;
		if (typeColumns === 'array') {
			len = cols.length;
			for (i = 0; i < len; i++) {
				$.ig.testingCF._tryToFixUnfixColumnWithKey(gridId, cols[i], isToFix);
			}
		} else if (typeColumns === 'string') {
			$.ig.testingCF._tryToFixUnfixColumnWithKey(gridId, cols, isToFix);
		}
	};
	$.ig.testingCF.getFeatureChooserIcon = function (gridId, columnKey) {
		var _gridId = $.ig.testingCF.getGridId(gridId);
		return $('#' + _gridId + '_featureChooser_headerButton_' + columnKey);
	};
	$.ig.testingCF.getGridId = function (gridId) {
		var $grid = $('#' + gridId),
			gridInstance = $grid.data('igGrid');
		return gridInstance.element[0].id;
	};
	$.ig.testingCF.showColumn = function (gridId, columnKey) {
		$.ig.testingCF._showHideColumnWithKey(gridId, columnKey, false);
	};
	$.ig.testingCF.hideColumn = function (gridId, columnKey) {
		$.ig.testingCF._showHideColumnWithKey(gridId, columnKey, true);
	};
	$.ig.testingCF._showHideColumnWithKey = function (gridId, columnKey, isToHide) {
		// for now we support hiding only through the feature chooser.
		var col,
			_gridId = $.ig.testingCF.getGridId(gridId),
			$fc = $.ig.testingCF.getFeatureChooserIcon(gridId, columnKey),
			$link;
		if (isToHide) {
			if ($fc.length > 0) {
				// show
				$fc.trigger('mousedown');
				$link = $('#' + _gridId + '_featurechooser_dd_li_' + columnKey + '_Hiding');
				if ($link.length === 0) {
					return;
				}
				$link.trigger('mousedown');
				// hide
				setTimeout(function () {
					if ($link.is(':visible')) {
						$fc.trigger('mousedown');
					}
				}, 100);
			}
		} else {
			col = $.ig.testingCF.getColumnByKey(gridId, columnKey);
			if (col) {
				$('[data-hiding-inddropdown=' + gridId + '] li:contains("' + col.headerText + '")')
					.trigger('mousedown');
			}
		}
	};
	$.ig.testingCF._tryToFixUnfixColumnWithKey = function (gridId, columnKey, isToFix) {
		var attrIsFixed,
			_gridId = $.ig.testingCF.getGridId(gridId),
			$th = $('#' + _gridId + '_' + columnKey),
			$fc = $.ig.testingCF.getFeatureChooserIcon(gridId, columnKey),
			$link;
		if ($fc.length > 0) {
			// show
			$fc.trigger('mousedown');
			$link = $('#' + _gridId + '_featurechooser_dd_li_' + columnKey + '_ColumnFixing');
			if ($link.length === 0) {
				return;
			}
			attrIsFixed = $link.attr('data-fc-selected') === 'true';
			if ((isToFix && !attrIsFixed) || (!isToFix && attrIsFixed)) {
				$link.trigger('mousedown');
			}
			// hide
			setTimeout(function () {
				if ($link.is(':visible')) {
					$fc.trigger('mousedown');
				}
			}, 100);
			//$(document.body).trigger('focus');
		} else {
			$link = $th.find('div.ui-iggrid-fixcolumn-headerbuttoncontainer a');
			if ($link.length === 0) {
				return;
			}
			attrIsFixed = $link.attr('data-fixed') === 'true';
			if ((isToFix && !attrIsFixed) || (!isToFix && attrIsFixed)) {
				$link.click();
			}
		}
		$.ig.testingCF.changeFixedColumnsCollection(columnKey, isToFix);
	};
	$.ig.testingCF.changeFixedColumnsCollection = function (columnKey, isToFix) {
		var i, col;
		if (isToFix) {
			for (i = 0; i < _unfixedColumns.length; i++) {
				if (_unfixedColumns[i].key === columnKey) {
					col = _unfixedColumns.splice(i, 1);
					col[0].fixed = true;
					_fixedColumns.push(col[0]);
					break;
				}
			}
		} else {
			for (i = 0; i < _fixedColumns.length; i++) {
				if (_fixedColumns[i].key === columnKey) {
					col = _fixedColumns.splice(i, 1);
					col[0].fixed = false;
					_unfixedColumns.unshift(col[0]);
					break;
				}
			}
		}
	};
	// re-init fixed/unfixed columns collections
	$.ig.testingCF.resetColumnsCollections = function () {
		_fixedColumns = [];
		_unfixedColumns = $.extend(true, [], gridColumns);
	}
	$.ig.testingCF.stripBRSpaces = function (str) {
		str = str === null || str === undefined ? "": str;
		return str.toString().replace(/(<br(\s)*(\/)*>)|(\s)*/ig, "");
	}
	$.ig.testingCF.scrollContainerTo = function (gridId, scrollTop) {
		var _gridId = $.ig.testingCF.getGridId(gridId),
			$scrollContainer = $('#' + _gridId + '_scroll');
		$scrollContainer.scrollTop(scrollTop);
	}
	// basic test functions
	$.ig.testingCF.testRowsHeightsAndOffsets = function (gridId, testIdentifier) {
		// test whether heights and offsetTop are equal between fixed and corresponding unfixed row(traverse all rows in data container)
		var rowIndHeightCheck = -1, // index of fixed row with height not equal to unfixed row
			rowIndOffsetCheck = -1, // index of fixed row with offsetTop not equal to unfixed row
			$tbodyUnfixed = $.ig.testingCF.getElement(gridId, false, 'tbody'),
			$tbodyFixed = $.ig.testingCF.getElement(gridId, false, 'tbody'),
			fixedRows = $tbodyFixed.find('>tr'),
			unfixedRows = $tbodyUnfixed.find('>tr');
		$.each(fixedRows, function (index, row) {
			if (!$.ig.testingCF.testDiff($(this).height(), $(unfixedRows[index]).height(), 1)) {
				rowIndHeightCheck = index;
				return false;
			}
			if (!$.ig.testingCF.testDiff($(this).offset().top, $(unfixedRows[index]).offset().top, HEIGHT_DIFF)) {
				rowIndOffsetCheck = index;
				return false; 
			}
		});
		equal(rowIndHeightCheck, -1, 'Different heights between fixed and unfixed row with index: ' + rowIndHeightCheck);
		equal(rowIndOffsetCheck, -1, 'Different offsetTop between fixed and unfixed row with index: ' + rowIndHeightCheck);
	}
	$.ig.testingCF.testFixedColumns = function (gridId, testDescription, fixedColumns, fixedDataSkippedColumns, columns) {
		var gridInstance = $("#" + gridId).data("igGrid"), isMCH,
			_gridId = $.ig.testingCF.getGridId(gridId),
			col, cols = $.extend(true, [], gridColumns), fixedCols = [], dLen = namedData.length,
			unfixedCols, i, j, key, mergedColumns, errDesc,
			hasDataSkippedColumn = false, key, isHidden, fCols, ufCols;
		fixedDataSkippedColumns = fixedDataSkippedColumns || 0;
		hasDataSkippedColumn = fixedDataSkippedColumns > 0;
		testDescription = testDescription || '';
		if (columns) {
			mergedColumns = columns;
			_fixedColumns = [];
			_unfixedColumns = [];
			for (i = 0; i < mergedColumns.length; i++) {
				if (!!mergedColumns[i].fixed) {
					_fixedColumns.push(mergedColumns[i]);
				} else {
					_unfixedColumns.push(mergedColumns[i]);
				}
			}
		} else {
			if (fixedColumns) {
				fixedCols = fixedColumns;
				// if fixed columns is array of keys(not of column objects)
				if (fixedCols.length > 0 && $.type(fixedCols[0]) !== 'object') {
					fCols = [];
					for (i = 0; i < fixedCols.length; i++) {
						for (j = 0; j < cols.length; j++) {
							if (fixedCols[i] === cols[j].key) {
								fCols.push($.extend(true, {}, cols[j]));
								break;
							}
						}
					}
					fixedCols = fCols;
				}
				unfixedCols = $.extend(true, [], gridColumns);
				for (i = 0; i < fixedCols.length; i++) {
					key = fixedCols[i].key;
					fixedCols[i].fixed = true;
					for (j = 0; j < unfixedCols.length; j++) {
						if (unfixedCols[j].key === key) {
							unfixedCols.splice(j, 1);
							break;
						}
					}
				}
				_fixedColumns = fixedCols;
				_unfixedColumns = unfixedCols;
			} else {
				fixedCols = _fixedColumns;
				unfixedCols = _unfixedColumns;
			}
			mergedColumns = fixedCols.concat(unfixedCols);
		}
		
		equal(!!gridInstance.hasFixedDataSkippedColumns(), hasDataSkippedColumn, "Test grid API - hasFixedDataSkippedColumns. " + testDescription);
		equal(!!gridInstance.hasFixedColumns(), !!(hasDataSkippedColumn || _fixedColumns.length), "Test grid API - hasFixedColumns. " + testDescription);
		// first check grid options COLUMNS
		cols = $.extend(true, [], gridInstance.options.columns);
		equal(cols.length, mergedColumns.length, "Test grid options columns count. " + testDescription);
		errDesc = '';
		for (i = 0; i < mergedColumns.length; i++) {
			// test fixing
			if (mergedColumns[i].key !== cols[i].key) {
				errDesc = "Test grid options - property 'key': " + mergedColumns[i].key + " !== " + cols[i].key + "!";
				break;
			}

			if (!!mergedColumns[i].fixed  !== !!cols[i].fixed) {
				errDesc = "Test grid options - property 'fixed' for columnKey: " + mergedColumns[i].key + "!";
				break;
			}
		}
		equal(errDesc, '', 'Test column options. ' + testDescription);
		// test header
		for (i = 0; i < gridInstance.options.features.length; i++) {
			if (gridInstance.options.features[i].name === 'MultiColumnHeaders') {
				isMCH = true;
				break;
			}
		}
		if (!isMCH) {
			$.ig.testingCF.testTHead(gridId, testDescription, fixedDataSkippedColumns);
		}
		// test tbody
		$.ig.testingCF.testTBody(gridId, testDescription, fixedDataSkippedColumns);
		// test tfoot
		$.ig.testingCF.testTFoot(gridId, testDescription, fixedDataSkippedColumns);
		// test hscroller
		//$.ig.testingCF.testHScroller(gridId, testDescription, fixedDataSkippedColumns);
		// test container heights
		$.ig.testingCF.testContainerHeights(gridId, testDescription, fixedDataSkippedColumns);

		$.ig.testingCF.testRowsHeightsAndOffsets(gridId, testDescription);
		$.ig.testingCF.testVScroll(gridId, testDescription);

		if (_fixedColumns.length === 0 && !fixedDataSkippedColumns) {
			equal($('#' + _gridId + '_mainFixedContainer').length, 0, 'There are no fixed columns BUT main fixed container is rendered. ' + testDescription);
		}
	};
	/* test functions */
	$.ig.testingCF.testTHead = function (gridId, testDescription, fixedDataSkippedColumns) {
		if (!testDescription) {
			testDescription = '';
		}
		var $th, i, col, colWidth, errDesc = '',
			containers = $.ig.testingCF.gridTHeads(gridId),
			$fixedHead = containers.fixed, $unfixedHead = containers.unfixed,
			$fixedColgroup = $fixedHead.closest('table').find('colgroup'),
			$unfixedColgroup = $unfixedHead.closest('table').find('colgroup'),
			fixedIndex = 0, unfixedIndex = 0,
			fixedWidth = 0, unfixedWidth = 0,
			cols = $.extend(true, [], $('#' + gridId).data('igGrid').options.columns);
		if (_fixedColumns.length === 0 && !fixedDataSkippedColumns) {
			equal($fixedHead.length, 0, "Test THEAD. THead should NOT be rendered when there are NO fixed colums. " + testDescription);
			equal($unfixedHead.find('tr:first-child th:not([data-skip])').length, $.ig.testingCF.getVisibleColumns(gridId, _unfixedColumns).length, 'Test THEAD - test th count for the first row. ' + testDescription);
		} else {
			equal($fixedHead.find('tr').length, $unfixedHead.find('tr').length, "Test THEAD - rows count. " + testDescription);
			equal($fixedHead.find('tr:first-child th:not([data-skip])').length, $.ig.testingCF.getVisibleColumns(gridId, _fixedColumns).length, 'Test THEAD - test th count for the first row(FIXED area). ' + testDescription);
			equal($unfixedHead.find('tr:first-child th:not([data-skip])').length, $.ig.testingCF.getVisibleColumns(gridId, _unfixedColumns).length, 'Test THEAD - test th count for the first row(UNFIXED area). ' + testDescription);
		}
		for (i = 0; i < cols.length; i++) {
			col = cols[i];
			if (col.hidden) {
				continue;
			}
			if (col.fixed) {
				$th = $fixedHead.find('tr:first-child th:not([data-skip]):eq(' + fixedIndex + ')');
				colWidth = parseInt($fixedColgroup.find('col:not([data-skip]):eq(' + fixedIndex + ')')[0].style.width, 10);
				fixedWidth += colWidth;
				fixedIndex++;
			} else {
				$th = $unfixedHead.find('tr:first-child th:not([data-skip]):eq(' + unfixedIndex + ')');
				colWidth = parseInt($unfixedColgroup.find('col:not([data-skip]):eq(' + unfixedIndex + ')')[0].style.width, 10);
				unfixedWidth += colWidth;
				unfixedIndex++;
			}
			if ($th.text() !== col.headerText) {
				errDesc = 'Test THEAD. TH text is not synced for column with key ' + col.key + '!';
				break;
			}
			if ($.ig.testingCF.isVirtualGrid(gridId)) {
				continue;
			}
			if (colWidth !== parseInt(col.width, 10)) {
				errDesc = 'Test THEAD. Col width is not proper for column with key ' + col.key + '!';
				break;
			}
		}
		if (fixedDataSkippedColumns) {
			$fixedColgroup.find('col[data-skip]').each(function (ind, col) {
				var $col = $(col);
				fixedWidth += parseInt($col[0].style.width, 10);
			});
		}
		equal(errDesc, '', 'Test THEAD - check th text and colgroup widths according to the grid options columns. ' + errDesc + testDescription);
		if ($.ig.testingCF.isVirtualGrid(gridId)) {
			return;
		}
		if (_fixedColumns.length > 0) {
			equal(parseInt($fixedHead.closest('table')[0].style.width, 10), fixedWidth, 'Test THEAD - test width of fixed table. ' + testDescription);
		}
		equal(parseInt($unfixedHead.closest('table')[0].style.width, 10), unfixedWidth, 'Test THEAD - test width of unfixed table. ' + testDescription);
	};
	$.ig.testingCF.testTBody = function (gridId, testDescription, fixedDataSkippedColumns) {
		if (!testDescription) {
			testDescription = '';
		}
		var $th, i, j, col, colWidth, errDesc = '', tds,
			gridInstance = $('#' + gridId).data('igGrid'),
			data = gridInstance.dataSource.dataView(),
			containers = $.ig.testingCF.gridTBodys(gridId),
			$fixedBody = containers.fixed, $unfixedBody = containers.unfixed,
			$fixedColgroup = $fixedBody.closest('table').find('colgroup'),
			$unfixedColgroup = $unfixedBody.closest('table').find('colgroup'),
			fixedIndex = fixedDataSkippedColumns, unfixedIndex = 0,
			fixedWidth = 0, unfixedWidth = 0,
			cols = $.extend(true, [], gridInstance.options.columns);

		if (_fixedColumns.length === 0 && !fixedDataSkippedColumns) {
			equal($fixedBody.length, 0, "Test TBODY. TBody should NOT be rendered when there are NO fixed colums. " + testDescription);
		} else {
			ok($fixedBody.find('tr').length, $unfixedBody.find('tr').length, "Test TBODY - rows count. " + testDescription);
			if (!$.ig.testingCF.isVirtualGrid(gridId)) {
				equal($unfixedBody.find('tr').length, data.length, "Test TBODY - unfixed rows count compared to dataView records count. " + testDescription);
			}
		}

		for (i = 0; i < cols.length; i++) {
			col = cols[i];
			if (col.hidden) {
				continue;
			}
			if (col.fixed) {
				colWidth = parseInt($fixedColgroup.find('col:nth-child(' + (fixedIndex + 1) + ')')[0].style.width, 10);
				tds = $fixedBody.find('tr:visible td:nth-child(' + (fixedIndex + 1) + ')');
				fixedWidth += colWidth;
				fixedIndex++;
			} else {
				colWidth = parseInt($unfixedColgroup.find('col:nth-child(' + (unfixedIndex + 1) + ')')[0].style.width, 10);
				tds = $unfixedBody.find('tr:visible td:nth-child(' + (unfixedIndex + 1) + ')');
				unfixedWidth += colWidth;
				unfixedIndex++;
			}
			if (tds.length !== data.length && !$.ig.testingCF.isVirtualGrid(gridId)) {
				errDesc = 'Test TBODY row cells count FAILED - TD with row index ' + j + ' and key ' + col.key + '!';
				break;
			}
			for (j = 0; j < tds.length; j++) {
				if ($.ig.testingCF.stripBRSpaces($(tds[j]).text()) !== $.ig.testingCF.stripBRSpaces(data[j][col.key])) {
					errDesc = 'Test TBODY row cells content FAILED - TD with row index ' + j + ' and key ' + col.key + '!';
					break;
				}
			}
			if (errDesc !== '') {
				break;
			}
			if ($.ig.testingCF.isVirtualGrid(gridId)) {
				continue;
			}
			if (colWidth !== parseInt(col.width, 10)) {
				errDesc = 'Test TBODY. Col width is not proper for column with key ' + col.key + '!';
				break;
			}

		}
		equal(errDesc, '', 'Test TBODY - check row cells content for each column and colgroup widths according to the grid options columns. ' + errDesc + testDescription);
		if ($.ig.testingCF.isVirtualGrid(gridId)) {
			return;
		}
		if (fixedDataSkippedColumns) {
			$fixedColgroup.find('col[data-skip]').each(function (ind, col) {
				var $col = $(col);
				fixedWidth += parseInt($col[0].style.width, 10);
			});
		}
		if (_fixedColumns.length > 0 || fixedDataSkippedColumns) {
			equal(parseInt($fixedBody.closest('table')[0].style.width, 10), fixedWidth, 'Test TBODY - test width of fixed table. ' + testDescription);
			equal($fixedColgroup.find('col').length, $.ig.testingCF.getVisibleColumns(gridId, _fixedColumns).length + fixedDataSkippedColumns, 'Test TBODY colgroup col count for FIXED TBODY table. ' + testDescription);
		}
		equal(parseInt($unfixedBody.closest('table')[0].style.width, 10), unfixedWidth, 'Test TBODY - test width of unfixed table. ' + testDescription);
		equal($unfixedColgroup.find('col').length, $.ig.testingCF.getVisibleColumns(gridId, _unfixedColumns).length, 'Test TBODY colgroup col count for UNFIXED TBODY table. ' + testDescription);
	};
	$.ig.testingCF.testTFoot = function (gridId, testDescription, fixedDataSkippedColumns) {
		if (!testDescription) {
			testDescription = '';
		}
		var $th, i, col, colWidth, errDesc = '',
			containers = $.ig.testingCF.gridTFoots(gridId),
			$fixedTFoot = containers.fixed, $unfixedTFoot = containers.unfixed,
			$fixedColgroup = $fixedTFoot.closest('table').find('colgroup'),
			$unfixedColgroup = $unfixedTFoot.closest('table').find('colgroup'),
			fixedIndex = fixedDataSkippedColumns, unfixedIndex = 0,
			fixedWidth = 0, unfixedWidth = 0,
			cols = $.extend(true, [], $('#' + gridId).data('igGrid').options.columns);

		if (_fixedColumns.length === 0 && !fixedDataSkippedColumns) {
			equal($fixedTFoot.length, 0, "Test TFOOT. TFOOT should NOT be rendered when there are NO fixed colums. " + testDescription);
		} else {
			equal($fixedTFoot.find('tr').length, $unfixedTFoot.find('tr').length, 'Test TFOOT - test rows count in fixed/unfixed area. ' + testDescription);
		}
		for (i = 0; i < cols.length; i++) {
			col = cols[i];
			if (col.hidden) {
				continue;
			}
			if (col.fixed) {
				colWidth = parseInt($fixedColgroup.find('col:nth-child(' + (fixedIndex + 1) + ')')[0].style.width, 10);
				fixedWidth += colWidth;
				fixedIndex++;
			} else {
				colWidth = parseInt($unfixedColgroup.find('col:nth-child(' + (unfixedIndex + 1) + ')')[0].style.width, 10);
				unfixedWidth += colWidth;
				unfixedIndex++;
			}
			if ($.ig.testingCF.isVirtualGrid(gridId)) {
				continue;
			}
			if (colWidth !== parseInt(col.width, 10)) {
				errDesc = 'Test TFOOT. Col width is not proper for column with key ' + col.key + '!';
				break;
			}
		}
		equal(errDesc, '', 'Test TFOOT - check th text and colgroup widths according to the grid options columns. ' + errDesc + testDescription);
		if ($.ig.testingCF.isVirtualGrid(gridId)) {
			return;
		}
		if (fixedDataSkippedColumns) {
			$fixedColgroup.find('col[data-skip]').each(function (ind, col) {
				var $col = $(col);
				fixedWidth += parseInt($col[0].style.width, 10);
			});
		}
		if (_fixedColumns.length > 0 || fixedDataSkippedColumns) {
			equal(parseInt($fixedTFoot.closest('table')[0].style.width, 10), fixedWidth, 'Test TFOOT - test width of fixed table. ' + testDescription);
			equal($fixedColgroup.find('col').length, $.ig.testingCF.getVisibleColumns(gridId, _fixedColumns).length + fixedDataSkippedColumns, 'Test TFOOT - test colgroup col count in fixed area. ' + testDescription);
		}
		equal(parseInt($unfixedTFoot.closest('table')[0].style.width, 10), unfixedWidth, 'Test TFOOT- test width of unfixed table. ' + testDescription);
		equal($unfixedColgroup.find('col').length, $.ig.testingCF.getVisibleColumns(gridId, _unfixedColumns).length, 'Test TFOOT - test colgroup col count in unfixed area. ' + testDescription);
	};

	$.ig.testingCF.testHScroller = function (gridId, testDescription) {
		return;
		var offsetLeft, gridInstance = $("#" + gridId).data("igGrid"),
			_gridId = $.ig.testingCF.getGridId(gridId),
			$hScrollerContainer = $('#' + _gridId + '_hscroller_container');
		if ($hScrollerContainer.length === 0) {
			return;
		}
		offsetLeft = $("#" + gridId).offset().left;
		if (_fixedColumns.length > 0) {
			offsetLeft += $.ig.testingCF.gridTBodys(gridId).fixed.outerWidth();
		}
		ok($.ig.testingCF.testDiff($hScrollerContainer.offset().left, offsetLeft) <= 3, 'Test Horizontal Scroll container - offset left. ' + testDescription);
	};
	$.ig.testingCF.testContainerHeights = function (gridId, testDescription) {
		var gridInstance = $("#" + gridId).data("igGrid"),
			_gridId = $.ig.testingCF.getGridId(gridId),
			containersHead = $.ig.testingCF.gridTHeads(gridId),
			containersBody = $.ig.testingCF.gridTBodys(gridId),
			containersFoot = $.ig.testingCF.gridTFoots(gridId);
		if (_fixedColumns.length > 0) {
			ok($.ig.testingCF.testDiff(containersHead.fixed.outerHeight(), containersHead.unfixed.outerHeight()) <= 1, 'Test containers heights for THEAD. ' + testDescription);
			ok($.ig.testingCF.testDiff(containersBody.fixed.outerHeight(), containersBody.unfixed.outerHeight()) <= 1, 'Test containers heights for TBODY. ' + testDescription);
			ok($.ig.testingCF.testDiff(containersFoot.fixed.outerHeight(), containersFoot.unfixed.outerHeight()) <= 1, 'Test containers heights for TFOOT. ' + testDescription);
		}
	};
	$.ig.testingCF.filterColumn = function (gridId, columnKey, filterExpression) {
		var event1, event2, $editor, $input, edtrT,
			_gridId = $.ig.testingCF.getGridId(gridId),
			$th = $('#' + _gridId + '_' + columnKey),
			thIndex = $th.index(),
			$thead = $th.closest('thead'),
			$filterTR = $thead.find('tr[data-role="filterrow"]');
		
		event1 = jQuery.Event("keydown");
		event1.which = 49;

		$editor = $filterTR.find('td:nth-child(' + (thIndex + 1) + ')')
			.find('[data-filter-editor]');
		$input = $editor.find('input:first');

		$input.trigger(event1);
		$input.focus();
		$input.val(filterExpression);
		if (!$input.is(':focus')) {
			// dirty hack - when test is run in GRUNT value is not refreshed because of is(':filter') returns false
			edtrT = $editor.data('editorType');
			$editor.data(edtrT).options.value = filterExpression;
		}


		event2 = jQuery.Event("keyup");
		event2.keyCode = 49;
		$input.trigger(event2);
	};
	$.ig.testingCF.emulateKeyDown = function (direction, ctrl, shift, element) {
		var keyDown = jQuery.Event("keydown"), keyUp = jQuery.Event("keyup");
		element = $(element);
		keyDown.ctrlKey = keyUp.ctrlKey = ctrl === true;
		keyDown.shiftKey = keyUp.shiftKey = shift === true;
		keyDown.originalEvent = {};
		keyDown.originalEvent.preventDefault = function () { };
		keyDown.originalEvent.originalTarget = keyDown.originalEvent.originalTarget = element;
		switch (direction) {
			case "up": keyDown.keyCode = keyUp.keyCode = $.ui.keyCode.UP; break;
			case "left": keyDown.keyCode = keyUp.keyCode = $.ui.keyCode.LEFT; break;
			case "right": keyDown.keyCode = keyUp.keyCode = $.ui.keyCode.RIGHT; break;
			case "down": keyDown.keyCode = keyUp.keyCode = $.ui.keyCode.DOWN; break;
		}
		element.trigger(keyDown);
		element.trigger(keyUp);
	};
	$.ig.testingCF.testVScroll = function (gridId, testDescription) {
		if (_fixedColumns.length === 0) {
			return;
		}
		var containers = $.ig.testingCF.vScrollContainers(gridId),
			$fixedContainer = containers.fixed,
			$unfixedContainer = containers.unfixed,
			$fixedTBody, $unfixedTBody, $fixedRow, $unfixedRow;
		if (!$.ig.testingCF.isVirtualGrid(gridId)) {
			equal($fixedContainer.scrollTop(), $unfixedContainer.scrollTop(), 'Test scrollTop of fixed and unfixed containers. ' + testDescription);
		}
		containers = $.ig.testingCF.gridTBodys(gridId);
		$fixedTBody = containers.fixed;
		$unfixedTBody = containers.unfixed;
		// because of IE
		ok($.ig.testingCF.testDiff($fixedTBody.offset().top, $unfixedTBody.offset().top) < 1, 'Test offset top of the fixed and unfixed TBODY. ' + testDescription);
		$fixedRow = $fixedTBody.find('tr:visible:first-child');
		$unfixedRow = $unfixedTBody.find('tr:visible:first-child');
		ok($.ig.testingCF.testDiff($fixedRow.offset().top, $unfixedRow.offset().top) < 1, 'Test offset top of the fixed and unfixed first row. ' + testDescription);
		$fixedRow = $fixedTBody.find('tr:visible:last-child');
		$unfixedRow = $unfixedTBody.find('tr:visible:last-child');
		ok($.ig.testingCF.testDiff($fixedRow.offset().top, $unfixedRow.offset().top) < 1, 'Test offset top of the fixed and unfixed last row. ' + testDescription);
	};
	$.ig.testingCF.testPager = function (gridId, selectedPage, countPages, testDescription) {
		var $pager = $.ig.testingCF.getPager(gridId),
			listItems = $pager.find('li'), errDesc = '';

		equal(listItems.length, countPages, 'Test count pages. ' + testDescription);
		listItems.each(function (ind, li) {
			var $li = $(li),
				liHasCSSSelected = $li.hasClass('ui-iggrid-pagecurrent'),
				anchorHasCSSSelected = $li.find('a').hasClass('ui-iggrid-pagelinkcurrent');
			if (ind + 1 === selectedPage) {
				if (!liHasCSSSelected) {
					errDesc = 'Selected page hasn\'t selected class for LI element. ';
					return false;
				}
				if (!anchorHasCSSSelected) {
					errDesc = 'Selected page hasn\'t selected class for anchor element. ';
					return false;
				}
			} else {
				if (liHasCSSSelected) {
					errDesc = 'NOT selected page hasn selected class for LI element. ';
					return false;
				}
				if (anchorHasCSSSelected) {
					errDesc = 'NOT selected page has selected class for anchor element. ';
					return false;
				}
			}
		});
		equal(errDesc, '', 'Test pager for properly applied css classes on selected/not selected paging. ' + testDescription);
	};
	/* //test functions */
	$.ig.testingCF.getVisibleColumns = function (gridId, cols) {
		var gCols = $.extend(true, [], $("#" + gridId).data("igGrid").options.columns), i, j, res = [];
		for (i = 0; i < gCols.length; i++) {
			for (j = 0; j < cols.length; j++) {
				if (gCols[i].key === cols[j].key) {
					if (!gCols[i].hidden) {
						res.push(cols[j]);
					}
					break;
				}
			}
		}
		return res;
	};
	$.ig.testingCF.getPagerContainer = function (gridId) {
		return $('#' + $.ig.testingCF.getGridId(gridId) + '_pager');
	};
	$.ig.testingCF.getPagerLabel = function (gridId) {
		return $('#' + $.ig.testingCF.getGridId(gridId) + '_pager_label');
	};
	$.ig.testingCF.getPager = function (gridId) {
		return $.ig.testingCF.getPagerContainer(gridId).find('ul:first');
	};
	$.ig.testingCF.getColumnByKey = function (gridId, columnKey) {
		var cols = $.extend(true, [], $("#" + gridId).data("igGrid").options.columns), i, col = null;
		for (i = 0; i < cols.length; i++) {
			if (cols[i].key === columnKey) {
				col = cols[i];
				break;
			}
		}
		return col;
	};
	$.ig.testingCF.gridContainer = function (gridId) {
		return $('#' + $.ig.testingCF.getGridId(gridId) + '_container');
	};
	$.ig.testingCF.gridTHeads = function (gridId) {
		var $container = $.ig.testingCF.gridContainer(gridId);
		return {
			fixed: $container.find('div[data-fixed-container] thead'),
			unfixed: $container.find('div:not([data-fixed-container]) thead')
		};
	};
	$.ig.testingCF.gridTBodys = function (gridId) {
		var $container = $.ig.testingCF.gridContainer(gridId);
		return {
			fixed: $container.find('div[data-fixed-container] tbody'),
			unfixed: $container.find('div:not([data-fixed-container]) tbody')
		};
	};
	$.ig.testingCF.gridTFoots = function (gridId) {
		var $container = $.ig.testingCF.gridContainer(gridId);
		return {
			fixed: $container.find('div[data-fixed-container] tfoot'),
			unfixed: $container.find('div:not([data-fixed-container]) tfoot')
		};
	};
	$.ig.testingCF.vScrollContainerTo = function (gridId, scrollTop, fixed) {
		var containers = $.ig.testingCF.vScrollContainers(gridId),
			$container = containers.unfixed;
		if (fixed) {
			$container = containers.fixed;
		}
		$container.scrollTop(scrollTop);
	};
	$.ig.testingCF.vScrollContainers = function (gridId) {
		var _gridId = $.ig.testingCF.getGridId(gridId);

		return { fixed: $('#' + _gridId + '_fixedBodyContainer'), unfixed: $('#' + _gridId + '_scroll') };
	};

	/*************** UTIL Functions **************/
	$.ig.testingCF.fixColumnFromUI = function (gridId, columnsToFix, isFixedHeader) {
		var i, col, $headerIconButton, found = false;

		for (i = 0; i < columnsToFix.length; i++) {
			$headerIconButton = $.ig.testingCF.getHeaderColumnFixingButton(gridId, columnsToFix[i]);
			found = -1;
			for (j = 0; j < _fixedColumns.length; j++) {
				if (_fixedColumns[j].key === columnsToFix[i]) {
					found = j;
					break;
				}
			}
			// should be added to fixedColumns
			if (found === -1) {
				for (j = 0; j < _unfixedColumns.length; j++) {
					if (_unfixedColumns[j].key === columnsToFix[i]) {
						found = j;
						break;
					}
				}
				if (found !== -1) {
					col = _unfixedColumns.splice(found, 1);
					_fixedColumns.push(col[0]);
				}
			} else {
				col = _fixedColumns.splice(found, 1);
				_unfixedColumns.unshift(col[0]);
			}
			if ($headerIconButton.length === 0) {
				$.ig.testingCF.selectFeatureFromFC(gridId, columnsToFix[i], "ColumnFixing");
			} else {
				$headerIconButton.click();
			}
		}
	};
	$.ig.testingCF.getElement = function (gridId, isFixed, selector) {
		// return THEAD, TBODY or TFOOT
		// selector could be "thead"|"tbody"|"tfoot"
		var $thead, id, $res,
			$outerContainer = $('#' + gridId + '_container');
		$outerContainer = (!$outerContainer.length) ? $('#' + gridId) : $outerContainer;

		$outerContainer.find(selector).each(function (ind, el) {
			var $el = $(el), $div = $el.closest('div'),
				fixedDiv = $el.attr('data-fixed-container') || $div.attr('data-fixed-container');
			// in case of virtualization AND try to get tbody
			if ($el.closest('table').attr('id').indexOf('_virtualContainer') > 0) {
				return true; // continue
			}
			if ((isFixed && fixedDiv) || (!isFixed && !fixedDiv)) {
				$res = $el;
				return false;// break
			}
		});
		return $res;
	};
	$.ig.testingCF.getHeaderColumnFixingButton = function (gridId, columnKey) {
		var $button = $('#' + gridId + '_table_header_cell_fixing_' + columnKey);
		if ($button.length === 0) {
			$button = $('#' + gridId + '_header_cell_fixing_' + columnKey);
		}

		return $button;
	};
	// used usually to fix/unfix column from the feature chooser
	$.ig.testingCF.selectFeatureFromFC = function (gridId, columnKey, featureName) {
		var $headerIconButton = $('#' + gridId + '_table_featureChooser_headerButton_' + columnKey),
			strTable = '', $fc, $columnFixingBtn;
		if ($headerIconButton.length === 0) {
			if ($headerIconButton.length === 0) {
				$headerIconButton = $('#' + gridId + '_featureChooser_headerButton_' + columnKey);
			}
		}
		$headerIconButton.trigger('mousedown');
		$fc = $('#' + gridId + strTable + '_featureChooser_dd_' + columnKey);
		if ($fc.length === 0) {
			strTable = '_table';
			$fc = $('#' + gridId + strTable + '_featureChooser_dd_' + columnKey);
		}
		$columnFixingBtn = $('#' + gridId + strTable + '_featurechooser_dd_li_' + columnKey + '_' + featureName);

		$fc.show();
		$columnFixingBtn.trigger('mousedown');
		$fc.hide();
	};
	$.ig.testingCF.changeColumnsCollection = function (columns, keyArr, isToFix, changeColCollection, fdRight) {
		/*
		Changes columns collection - if isFixed is true - then move to the first/last position column with key equal to argument key
		*/
		var i, j, found, col, fixedInd = -1, f, key;
		if ($.type(keyArr) === "string") {
			keyArr = [keyArr];
		}
		columns = changeColCollection ? columns : $.extend(true, [], columns);
		for (j = 0; j < keyArr.length; j++) {
			key = keyArr[j];
			for (i = 0; i < columns.length; i++) {
				if (columns[i].key === key) {
					col = columns.splice(i, 1);
					col = col[0];
					col.fixed = !!isToFix;
					f = !!columns[0].fixed;
					for (i = 0; i < columns.length; i++) {
						if (!!columns[i].fixed !== f) {
							fixedInd = i;
							break;
						}
					}
					fixedInd = fixedInd < 0 ? (fdRight ? columns.length : 0) // if fix for the first time - it should be fixed column at first position if fixing direction is left, or at last position if fixing direction is right
											: fixedInd;

					columns.splice(fixedInd, 0, col);
					break;
				}
			}
		}
		return columns;
	}
	$.ig.testingCF.testDiff = function (a, b, diff) {
		return Math.abs(a - b) <= diff;
	}
})(jQuery);