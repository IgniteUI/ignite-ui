ko.bindingHandlers['igGrid'] = {
    'init': function (element, valueAccessor, allBindingsAccessor, viewModel, bindingContext) {
        // get the value accessor
        //var d = ko.mapping.toJS(valueAccessor()), grid = $(element);
        var grid = $(element), gridObj = grid.data('igGrid');
        /*
        var od = valueAccessor()(), grid = $(element), d = [];
        for (var i = 0; i < od.length; i++) {
        d.push({});
        for (var x in od[i]) {
        if (od[i].hasOwnProperty(x)) {
        d[i][x] = (od[i][x])(); // unmapping
        }
        }
        }
        */
        var binding = ko.utils.unwrapObservable(valueAccessor());
        // instantiate the iggrid
        //TODO: parse & add all other options
        var options = {};
        options.dataSource = new $.ig.KnockoutDataSource({ dataSource: binding.dataSource });
        // add the other options which are defined 
        for (var key in binding) {
            if (binding.hasOwnProperty(key) && key !== "dataSource") {
                options[key] = binding[key];
            }
        }
        //var opts = grid.data("igGrid").options;
        // this must be done after every rowsrendered event such that it works for virtualization and page changes as well
        var handler = function (event, args) {
            var opts = args.owner.options;
            // attach the bindings
            grid.attr("data-bound", true);
            args.tbody.children("tr").map(function (i) {
                // for each column apply the text: column name binding
                $(this).children().map(function (j) {
                    //$(this).attr("data-bind", "igCell: {value: " + opts.columns[j].key + "}");
                    //$(this).attr("data-bound", "true");
                    // we don't want this to happen after the initial rendering, for the whole grid ! - i.e. we just want to apply the bindings without rendering
                    // check if we are dealing with observables, and only apply the bindings for them
                    //dataVal = valueAccessor()()[i][opts.columns[j].key];
                    //if (ko.isObservable(dataVal)) {
                    if (!opts.rowVirtualization && !opts.virtualization) {
                        args.owner._startRowIndex = 0;
                    }
                    ko.applyBindingsToNode(this, { igCell: { value: opts.columns[j].key} }, binding.dataSource()[i + args.owner._startRowIndex][opts.columns[j].key]);
                    //}
                });
            });
            grid.removeAttr("data-bound");
        };

        grid.bind("iggridrowsrendered", handler).bind("iggridvirtualrecordsrender", handler);

        grid.igGrid(
			options
        /* example configuration */
        /*
        {
        autoCommit: false, // autocommit is behaving strangely (meaning it's really slow... find out why) 
        features: [
        {
        name: 'Updating', 
        editMode: 'cell', 
        enableDeleteRow: false
        }
			
        ],
        }
        */
		);
        var val;
        //grid.find("tbody").attr("data-bind", "foreach: data");
        return { 'controlsDescendantBindings': true };
        //return ko.bindingHandlers.igCell.init(element, newAccessor, allBindingsAccessor, viewModel, bindingContext);
    },
    'update': function (element, valueAccessor, allBindingsAccessor, viewModel, bindingContext) {
        // we need to apply the bindings to the respective node. when this is called, it means some observable got updated
        var grid = $(element).data("igGrid"); // newds = ko.mapping.toJS(valueAccessor());

        var newds = valueAccessor().dataSource();
        // perform diff on the data source ? one possible way. 
        // rebind grid
        var oldds = grid.dataSource.data();
        var cols = grid.options.columns;
        /*
        var start = new Date().getTime();
        // TODO: assuming both are of equal length, no records have been removed or added, for the latter to work
        // we need to subscribe to the observableArray (if it works at all)
        for (var i = 0; i < newds.length; i++) {
        for (var j = 0; j < cols.length; j++) {
        if (newds[i][cols[j].key]() !== oldds[i][cols[j].key]) {
        // update cell with the new val 
        var newFormattedVal = grid._renderCell(newds[i][cols[j].key](), cols[j]);
        // updatecell
        $(grid.cellAt(j, i)).text(newFormattedVal);
        }
        }
        }
        */
    }
};

ko.bindingHandlers['igHierarchicalGrid'] = {
    'init': function (element, valueAccessor, allBindingsAccessor, viewModel, bindingContext) {
        var grid = $(element);
        var binding = ko.utils.unwrapObservable(valueAccessor());
        var options = {};
        options.dataSource = new $.ig.KnockoutDataSource({ dataSource: binding.dataSource });
        for (var key in binding) {
            if (binding.hasOwnProperty(key) && key !== "dataSource") {
                options[key] = binding[key];
            }
        }
        grid.igHierarchicalGrid(options);
        var opts = grid.data("igGrid").options;
        // attach the bindings
        grid.attr("data-bound", true);
        var val;
        grid.children("tbody").children("tr").map(function (i) {
            // for each column apply the text: column name binding
            $(this).children().map(function (j) {
                ko.applyBindingsToNode(this, { igCell: { value: opts.columns[j].key} }, binding.dataSource()[i][opts.columns[j].key]);
            });
        });
        grid.removeAttr("data-bound");
        return { 'controlsDescendantBindings': true };
    },
    'update': function (element, valueAccessor, allBindingsAccessor, viewModel, bindingContext) {

    }
};

ko.bindingHandlers['igCell'] = {
    'init': function (element, valueAccessor, allBindingsAccessor, viewModel, bindingContext) {
        //return { 'controlsDescendantBindings': true };
    },
    'update': function (element, valueAccessor, allBindingsAccessor, viewModel) {
        // valueAccessor().value is the column key
        //var start = new Date().getTime();
        var cell = $(element), grid = cell.closest(".ui-iggrid-table");
        if (grid.attr("data-bound") !== "true") {
            var newFormattedVal = grid.data("igGrid")._renderCell(viewModel, valueAccessor().value);
            // updatecell
            cell.text(newFormattedVal);
            /*
            // we must also ensure we update the grid's dataSource as well
            // get the closest row
            var tr = cell.closest('tr');
            var rec, keyVal;
            var col = grid.data("igGrid").columnByKey(valueAccessor().value);
            if (tr.attr('data-id') !== null && tr.attr('data-id') !== undefined) {
            // we have a primary key defined
            if (col.dataType === "number") {
            keyVal = parseInt(tr.attr('data-id'), 10);
            } else {
            keyVal = tr.attr('data-id'); // we are dealing with string primary keys 
            }
            rec = grid.data("igGrid").dataSource.findRecordByKey(keyVal);
            rec[valueAccessor().value] = viewModel;
            } else {
            throw new Error("Updating the data source requires a primary key to be defined");
            }
            */
            // the tricky part here - someone updated the KO data source externally, we need to record a transaction in the data source
            // i.e. we need a way to ensure we recognize internal KO updates vs. external ones ? 
        }
    }
}