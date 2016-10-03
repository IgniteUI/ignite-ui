var flatDS,
	hierarchicalDS,
	treeGridFlatDSOpts,
	treeGridHierarchicalDSOpts;

// data source
flatDS = [
	{ "employeeID": 0, "PID": -1, "firstName": "Andrew", "lastName": "Fuller", "reportsTo": "-" },
	{ "employeeID": 1, "PID": -1, "firstName": "Jonathan", "lastName": "Smith", "reportsTo": "-" },
	{ "employeeID": 2, "PID": -1, "firstName": "Nancy", "lastName": "Davolio", "reportsTo": "-" },
	{ "employeeID": 3, "PID": -1, "firstName": "Steven", "lastName": "Buchanan", "reportsTo": "-" },
	// child of ID 0
	{ "employeeID": 4, "PID": 0, "firstName": "Janet", "lastName": "Leverling", "reportsTo": "0" },
	{ "employeeID": 5, "PID": 0, "firstName": "Laura", "lastName": "Callahan", "reportsTo": "0" },
	{ "employeeID": 6, "PID": 0, "firstName": "Margaret", "lastName": "Peacock", "reportsTo": "0" },
	{ "employeeID": 7, "PID": 0, "firstName": "Michael", "lastName": "Suyama", "reportsTo": "0" },
	// child of ID 4
	{ "employeeID": 8, "PID": 4, "firstName": "Anne", "lastName": "Dodsworth", "reportsTo": "4" },
	{ "employeeID": 9, "PID": 4, "firstName": "Danielle", "lastName": "Davis", "reportsTo": "4" },
	{ "employeeID": 10, "PID": 4, "firstName": "Robert", "lastName": "King", "reportsTo": "4" },
	// child of ID 2
	{ "employeeID": 11, "PID": 2, "firstName": "Peter", "lastName": "Lewis", "reportsTo": "2" },
	{ "employeeID": 12, "PID": 2, "firstName": "Ryder", "lastName": "Zenaida", "reportsTo": "2" },
	{ "employeeID": 13, "PID": 2, "firstName": "Wang", "lastName": "Mercedes", "reportsTo": "2" },
	// child of ID 3
	{ "employeeID": 14, "PID": 3, "firstName": "Theodore", "lastName": "Zia", "reportsTo": "3" },
	{ "employeeID": 15, "PID": 3, "firstName": "Lacota", "lastName": "Mufutau", "reportsTo": "3" },
	// child of ID 16
	{ "employeeID": 16, "PID": 15, "firstName": "Jin", "lastName": "Elliott", "reportsTo": "16" },
	{ "employeeID": 17, "PID": 15, "firstName": "Armand", "lastName": "Ross", "reportsTo": "16" },
	{ "employeeID": 18, "PID": 15, "firstName": "Dane", "lastName": "Rodriquez", "reportsTo": "16" },
	// child of ID 19
	{ "employeeID": 19, "PID": 18, "firstName": "Declan", "lastName": "Lester", "reportsTo": "19" },
	{ "employeeID": 20, "PID": 18, "firstName": "Bernard", "lastName": "Jarvis", "reportsTo": "19" },
	// child of ID 20
	{ "employeeID": 21, "PID": 20, "firstName": "Jeremy", "lastName": "Donaldson", "reportsTo": "20" }
];

hierarchicalDS = [
		{
			"id": 0, "tasks": "Project Plan", "start": "6/2/2014", "finish": "8/22/2014", "duration": "60d", "progress": "32%", "products": [
				{ "id": 1, "tasks": "Planning", "start": "6/2/2014", "finish": "6/4/2014", "duration": "3d", "progress": "100%" },
				{ "id": 2, "tasks": "Write a specification", "start": "6/5/2014", "finish": "6/6/2014", "duration": "2d", "progress": "100%" },
				{ "id": 3, "tasks": "Create a demo application", "start": "6/9/2014", "finish": "6/11/2014", "duration": "3d", "progress": "100%" },
				{ "id": 4, "tasks": "Collect a feedback", "start": "6/12/2014", "finish": "6/12/2014", "duration": "1d", "progress": "100%" },
				{
					"id": 5, "tasks": "Design", "start": "6/13/2014", "finish": "6/19/2014", "duration": "5d", "progress": "60%", "products": [
						{ "id": 8, "tasks": "Conceptual Design", "start": "6/13/2014", "finish": "6/16/2014", "duration": "2d", "progress": "100%" },
						{ "id": 9, "tasks": "Preliminary Design", "start": "6/17/2014", "finish": "6/18/2014", "duration": "2d", "progress": "65%" },
						{ "id": 10, "tasks": "Final Design", "start": "6/19/2014", "finish": "6/19/2014", "duration": "1d", "progress": "15%" }
					]
				},
				{
					"id": 6, "tasks": "Development", "start": "6/20/2014", "finish": "8/20/2014", "duration": "44d", "progress": "5%", "products": [
						{ "id": 11, "tasks": "Implementation", "start": "6/20/2014", "finish": "7/17/2014", "duration": "20d", "progress": "5%" },
						{ "id": 12, "tasks": "Testing", "start": "7/18/2014", "finish": "7/31/2014", "duration": "10d", "progress": "0%" },
						{ "id": 13, "tasks": "Bug fixing", "start": "8/1/2014", "finish": "8/14/2014", "duration": "10d", "progress": "0%" },
						{ "id": 14, "tasks": "Documenting", "start": "8/15/2014", "finish": "8/20/2014", "duration": "4d", "progress": "0%" }
					]
				},
				{ "id": 7, "tasks": "Project Complete", "start": "8/21/2014", "finish": "8/22/2014", "duration": "2d", "progress": "0%" }
			]
		}
];

treeGridFlatDSOpts = {
	dataSource: flatDS, //bound to flat data source
	autoGenerateColumns: false,
	primaryKey: "employeeID",
	columns: [
		{ headerText: "Employee ID", key: "employeeID", width: "200px", dataType: "number" },
		{ headerText: "First Name", key: "firstName", width: "220px", dataType: "string" },
		{ headerText: "Last Name", key: "lastName", width: "220px", dataType: "string" },
		{ headerText: "Reports To", key: "reportsTo", width: "130px", dataType: "string" }
	],
	foreignKey: "PID",
	childDataKey: "employees",
	rendered: function(ui, evt) {
		start();
	}
};

treeGridHierarchicalDSOpts = {
	dataSource: hierarchicalDS, //bound to hierarchical data source
	autoGenerateColumns: false,
	primaryKey: "id",
	columns: [
		{ headerText: "ID", key: "id", width: "120px", dataType: "number" },
		{ headerText: "Tasks", key: "tasks", width: "250px", dataType: "string" },
		{ headerText: "Start", key: "start", width: "130px", dataType: "string" },
		{ headerText: "Finish", key: "finish", width: "130px", dataType: "string" },
		{ headerText: "Duration", key: "duration", width: "100px", dataType: "string" },
		{ headerText: "Progress", key: "progress", width: "130px", dataType: "string" }
	],
	childDataKey: "products",
	rendered: function(ui, evt) {
		start();
	}
};

function flatten(hierarchicalDS, complexProp, flatDS) {
	if (!hierarchicalDS) {
		return;
	}
	hierarchicalDS.forEach(function (element) {
		flatDS.push({});
		for (prop in element) {
			if (element.hasOwnProperty(prop) && prop != complexProp) {
				flatDS[flatDS.length - 1][prop] = element[prop];
			}
		}
		flatten(element[complexProp], complexProp, flatDS);
	});
};

/*
	opts - object
	isHierarchicalDS - bool
	deep - bool
	bigDataLimit - int
*/
function createTreeGrid(opts, isHierarchicalDS, deep, bigDataLimit, id) {
	var newOpts = {},
		ds = isHierarchicalDS ?
			$.extend(true, {}, treeGridHierarchicalDSOpts) :
			$.extend(true, {}, treeGridFlatDSOpts);
	if (bigDataLimit && !isHierarchicalDS) {
		ds.dataSource = generateBigData(bigDataLimit).slice();
	}

	if (!id) {
	    id = 'treegrid';
	}

	if ($("#"+id).data("igTreeGrid"))
	    $("#" + id).igTreeGrid("destroy");

	if (typeof deep === "undefined" || !deep) {
		$.extend(true, newOpts, ds, opts || {});
	} else {
		$.extend(newOpts, ds, opts || {});
	}

	$("#" + id).igTreeGrid(newOpts);
};

function areInvisibleRowsWithId(arrayOfIds) {
	var row, result = true;
	for (var i = 0; i < arrayOfIds.length; i++) {
		row = $("#treegrid").find("tbody tr[data-id='" + arrayOfIds[i] + "']");
		if (row.is(":visible")) {
			result = false;
		}
	}
	ok(result, "Rows are not visible");
};

function areVisibleRowsWithId(arrayOfIds) {
	var row, result = true;
	for (var i = 0; i < arrayOfIds.length; i++) {
		row = $("#treegrid").find("tbody tr[data-id='" + arrayOfIds[i] + "']");
		if (!row.is(":visible")) {
			result = false;
		}
	}
	ok(result, "Rows are visible");
};

function renderExpandCellFunction(rowData) {
	//if (!rowData.hasExpandCell) {
	//    return this._renderDataSkipCell();
	//}
	var html;
	html = '<td class="MyClass" data-expand-cell="1" data-skip="true">' +
			'<span data-expandcell-indicator="1" class="ui-igtreegrid-expandcol-container" style="padding-left:0px;">' +
			'<span data-expand-button class="ui-icon ui-igtreegrid-expandbutton ui-igtreegrid-expandbuttonexpanded ui-icon-minus"></span>' +
			'</span></td>';
	return html;
};

var renderExpander = function (rowData) {
	var dataBoundDepth = rowData.dataBoundDepth;
	var margin = dataBoundDepth > 0 ? 20 * dataBoundDepth : 0;
	var span = '<span data-expandcell-indicator="1" style="padding-left:' + margin + 'px;" class="indicatorClass">';

	if (rowData.hasExpandCell) {
		if (rowData.expand) {
			span += '<span data-expand-button class="collapseButtonClass">-</span>';
		} else {
			span += '<span data-expand-button class="expandButtonClass">+</span>';
		}
	}
	span += '</span>';
	return span;
};

function renderFirstDataCellFunction(markup, rowData) {
	var newTDSmarkup = '',
		idxStart = markup.indexOf('<td'),
		TDSmarkup = markup.substring(idxStart),
		tdContentFirstInd = TDSmarkup.indexOf(">", 2),
		otherTDSmarkup = TDSmarkup.substring(tdContentFirstInd + 1);// find first td
	
	newTDSmarkup = TDSmarkup.substring(0, tdContentFirstInd) + ' class="' + this.css.expandColumn + '"';
	newTDSmarkup += ' data-expand-cell="1">';
	newTDSmarkup += renderExpander(rowData);
	newTDSmarkup += otherTDSmarkup;
	return newTDSmarkup;
};

function verifyPaging(treegridId, pageIndex, currentPageRecords, rangeStart, recordsNumber, currentPageMatched, allMatches) {
	var container = "#" + treegridId + "_container",
		treegrid = $("#" + treegridId),
		countPages = 0,
		mode = treegrid.igTreeGridPaging("option", "mode"),
		pagerLabel = rangeStart + " - " + (rangeStart + currentPageRecords - 1) + " of " + recordsNumber + " records",
		pageContainer, cp;

	//verify page size
	if (mode === "rootLevelOnly") {
		//take into account only root records
		equal(treegrid.find("tbody tr[aria-level='0']").length, currentPageRecords, "Page size is correct");
	} else {
		equal(treegrid.find("tbody tr").length, currentPageRecords, "Page size is correct");
	}
	//MH: this is not correct - if you are at the last page it is possible currentPageRecords to be diff than pageSize
	//equal(treegrid.igTreeGridPaging("pageSize"), currentPageRecords, "Option pageSize is correct");

	//verify page index
	pageContainer = $(container + " span.ui-iggrid-pagedropdowncontainer");
	//number of pages
	countPages = Math.ceil(recordsNumber / treegrid.igTreeGridPaging("pageSize"));
	if (pageContainer.length !== 0) {
		equal(pageContainer.igNumericEditor("value"), pageIndex.toString(), "Page index is correct");

		//number of pages
		equal(countPages.toString(),
			pageContainer.igNumericEditor("option", "listItems")[pageContainer.igNumericEditor("option", "listItems").length - 1],
			"number of pages is correct");
	} else {
		pageContainer = $(container + " ul.ui-iggrid-pagelist li");
		equal(pageContainer.filter("li.ui-state-active").text(),
			pageIndex.toString(),
			"Page index is correct");
		cp = countPages || 1;
		equal(pageContainer.length, cp, "Verify count of LI in pager(page icons in pager list)");

		//number of pages
		equal(countPages.toString(),
			pageContainer.eq(-1).text(),
			"number of pages is correct");
	}
	equal (treegrid.igTreeGridPaging("pageIndex") + 1,
		pageIndex,
		"Option pageIndex is correct");

	//if has filtering
	if (treegrid.data("igTreeGrid").dataSource.settings.filtering.expressions.length) {
		equal($("#" + treegridId + "_pager_label").text(),
			currentPageMatched + " of " + allMatches + " matching records",
			"Pager label is correct");
	} else {
		//verify paging label
		equal($("#" + treegridId + "_pager_label").text(),
			pagerLabel,
			"Pager label is correct");
	}
};

function generateBigData(limit) {
	var bdata = [];
	bdata.push({ "employeeID": 1, "PID": -1, "firstName": "Andrew", "lastName": "Fuller", "reportsTo": "-" });
	for (var i = 2; i < limit; i++) {
		bdata.push({ "employeeID": i, "PID": 1, "firstName": "Andrew" + i, "lastName": "Fuller" + i, "reportsTo": "0" });
		for (var j = 0; j < limit; j++) {
			bdata.push({ "employeeID": limit * i + j, "PID": i, "firstName": "Andrew" + i, "lastName": "Fuller" + i, "reportsTo": i })
		}
	}
	return bdata;
}

function hasExpandIndicator(row) {
	var expandCell = $.ui.igTreeGrid.prototype.css.expandContainer,
		indicator = row.find("td:first span." + expandCell + " span");
	return indicator.length !== 0
		&& indicator.hasClass("ui-igtreegrid-expansion-indicator")
		&& indicator.is("[data-expand-button]");
}

function isRowExpanded(row) {
	var expandCell = $.ui.igTreeGrid.prototype.css.expandContainer,
		indicator = row.find("td:first span." + expandCell + " span"),
		expandedClass = $.ui.igTreeGrid.prototype.css.expandCellExpanded.split(" ")[1];
	return hasExpandIndicator(row)
		&& row.attr("aria-expanded") === "true"
		&& indicator.hasClass(expandedClass)
		&& indicator.hasClass("ui-icon-minus");
}

function isRowCollapsed(row) {
	var expandCell = $.ui.igTreeGrid.prototype.css.expandContainer,
		indicator = row.find("td:first span." + expandCell + " span");
	return hasExpandIndicator(row)
		&& row.attr("aria-expanded") === "false"
		&& indicator.hasClass("ui-icon-plus");
}

function getContextRow(treeGridId) {
    return $('#' + treeGridId).igTreeGrid('headersTable').find('tr[data-treegrid-contextrow = "true"]');
}

function isAriaOwnsAttrCorrect(treeGridId, dataId, childrenIdsOfRow) {
    var ariaOwnsValue = $('#' + treeGridId + ' tbody tr[data-id="' + dataId + '"]').attr('aria-owns').split(" ");
    var i;
    for (i = 0; i < childrenIdsOfRow.length; i++) {
        if (ariaOwnsValue[i] !== childrenIdsOfRow[i]) {
            return false;
        }
    }
    return true;
}

function getEditorFilterInstance($editor) {
	return	$editor.data('igEditorFilter') ||
			$editor.closest('div.ui-igedit-container').data("igEditorFilter");
}