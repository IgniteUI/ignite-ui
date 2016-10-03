/*!@license
* Infragistics.Web.ClientUI Data Binding Plugin <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
* 
* igOlapXmlaDataSource is an OLAP data source that connects to Xmla Analysis Services over HTTP.
*
* http://www.infragistics.com/
*
* Depends on:
*	jquery-1.9.1.js
*	infragistics.util.js
*
*/
/*global define, jQuery, Class, window, ActiveXObject, DOMParser, XPathResult, define */ /*jshint unused:false*/
(function (factory) {
	if (typeof define === "function" && define.amd) {

		// AMD. Register as an anonymous module.
		define( [
			"jquery",
			"./infragistics.util"
		], factory );
	} else {

		// Browser globals
		factory(jQuery);
	}
}
(function ($) {

    $.ig = $.ig || {};
    $.ig.OlapXmlaDataSource = $.ig.OlapXmlaDataSource || Class.extend({
        /* A javascript object containing the data souce configuration options as properties */
        options: {
            /* type="string" optional="false" The URL of the XMLA server.
            */
            serverUrl: null,
            /* type="string" The catalog name.
            */
            catalog: null,
            /* type="string" The name of the cube in the data source.
            */
            cube: null,
            /* type="string" The name of the measure group in the data source.
            */
            measureGroup: null,
            /* type="string" A list of measure names separated by comma (,). These will be the measures of the data source.
            */
            measures: null,
            /* type="string" A list of hierarchy names separated by comma (,). These will be hierarchies in the filters of the data source.
            */
            filters: null,
            /* type="string" A list of hierarchy names separated by comma (,). These will be the hierarchies in the rows of the data source.
            */
            rows: null,
            /* type="string" A list of hierarchy names separated by comma (,). These will be the hierarchies in the columns of the data source.
            */
            columns: null,
            /* type="object" An object containing information about how the request to the XMLA server should be processed.
            */
            requestOptions: {
                /* type="boolean" The value is applied to XmlHttpRequest.withCredentials if supported by the user agent.
                Setting this property to true will allow IE8/IE9 to make authenticated cross-origin requests to tusted domains through XmlHttpRequest instead of XDomainRequest
                and will prompt the user for credentials.
                */
                withCredentials: false,
                /* type="function" A callback to be invoked right before the request is send to the server. Extends beforeSend callback of jQuery.ajax's options object.
                */
                beforeSend: null
            },
            /* type="boolean" Enables/disables caching of the XMLA result object.
            */
            enableResultCache: true,
            /* type="object" Additional properties sent with every discover request.
            The object is treated as a key/value store where each property name is used as the key and the property value as the value.
            */
            discoverProperties: null,
            /* type="object" Additional properties sent with every execute request.
            The object is treated as a key/value store where each property name is used as the key and the property value as the value.
            */
            executeProperties: null,
            /* type="object" optional="true" a javascript object containing information about how the request to the xmla server should be processed 
            */
            mdxSettings: {
                /* type="bool" optional="true" a value indicating whether a NON EMPTY clause is present on ROWS axis. Default value is true 
                */
                nonEmptyOnRows: true,
                /* type="bool" optional="true" a value indicating whether a NON EMPTY clause is present on COLUMNS axis. Default value is true 
                */
                nonEmptyOnColumns: true,
                /* type="bool" optional="true" a value indicating whether a members' set expressions on ROWS axis should be wrapped with AddCalculatedMembers MDX method. Default value is true 
                */
                addCalculatedMembersOnRows: true,
                /* type="bool" optional="true" a value indicating whether a members' set expressions on COLUMNS axis should be wrapped with AddCalculatedMembers MDX method. Default value is true 
                */
                addCalculatedMembersOnColumns: true,
                /* type="array" optional="true" a string array with the names of intrinsic non-context sensitive member properties applied on ROWS axis. By defult CHILDREN_CARDINALITY and PARENT_UNIQUE_NAME properties are always added to DIMENSION PROPERTIES 
                */
                dimensionPropertiesOnRows: [],
                /* type="array" optional="true" a string array with the names of intrinsic non-context sensitive member properties applied on COLUMNS axis. By defult CHILDREN_CARDINALITY and PARENT_UNIQUE_NAME properties are always added to DIMENSION PROPERTIES
                */
                dimensionPropertiesOnColumns: []
            }
        },
        initialize: function () {
            /* Initializes the data source and returns a promise that will be resolved once the data source is initialized. 
            The promise's result will be the metadata tree for the catalog/cube/measureGroup specified in the settings or null if the settings do not provide a valid cube initialization data. 
            The data source is not functional until it has been initialized and all other methods other than initialize() will throw an error if isInitialized() returns false.
            returnType="promise" a promise object with result of type $.ig.OlapMetadataTreeItem that will be resolved once the data source is initialized.
            */
        },
        isInitialized: function () {
            /* Retrieves the initialization state of the data source. 
            returnType="bool" true if the data source has been initialized, otherwise - false.
            */
            return this.dataSource().isInitialized();
        },
        isModified: function () {
            /* Indicates whether the data source is modified. 
            returnType="bool" true if the data source has been modified since last time update() methos is called, otherwise false.
            */
            return this.dataSource().isInitialized();
        },
        isUpdating: function () {
            /* Indicates whether the update() method execution is in progress. 
            returnType="bool" true if the update() method execution is in progress, otherwise false.
            */
            return this.dataSource().isInitialized();
        },
        catalogs: function () {
            /* Retrieves the currently loaded catalogs in the data source.
            returnType="array" an array of $.ig.Catalog objects.
            */
        },
        catalog: function () {
            /* Retrieves the current catalog in the data source.
            returnType="object" an object of type $.ig.Catalog which is the currect catalog.
            */
        },
        setCatalog: function (catalogName) {
            /* Sets the current catalog for the data source and updates the cubes() and catalog() properties.
            paramType="string" optional="false" the name of the catalog.
            returnType="promise" a promise object with result of array with objects of type $.ig.Cube.
            */
        },
        cubes: function () {
            /* Retrieves the currently loaded cubes in the data source.
            returnType="array" a array of $.ig.Cube objects.
            */
        },
        cube: function () {
            /* Retrieves the current cube in the data source.
            returnType="object" an object of type $.ig.Cube which is the currect cube.
            */
        },
        setCube: function (cubeName) {
            /* Sets the current cube for the data source and updates the cube(), measureGroup() and metadataTree() properties.
            paramType="string" optional="false" the name of the cube.
            returnType="promise" a promise object with result of type $.ig.OlapMetadataTreeItem.
            */
        },
        measureGroups: function () {
            /* Retrieves the currently loaded measure groups in the data source.
            returnType="array" an array of $.ig.MeasureGroup objects.
            */
        },
        measureGroup: function () {
            /* Retrieves the current measureGroup in the data source.
            returnType="object" an object of type $.ig.MeasureGroup which is the currect measure group.
            */
        },
        setMeasureGroup: function (measureGroupName) {
            /* Sets the current measure group for the data source and updates the measureGroup() and metadataTree() properties.
            Even though the catalogs/cubes/measureGroups items are cascading(e.g. in order to load the cubes a catalog has to be set) in order to construct the metadata tree a measure group is not required as it just filters the resulting metadata. 
            Once setCube(cubeName) is called the metadata tree would be loaded and the measureGroup() property would be filled with the default '(All)' measure group which indicates that no measure group is selected.
            paramType="string" optional="false" the name of the measure group.
            returnType="promise" a promise object with result of type $.ig.OlapMetadataTreeItem.
            */
        },
        metadataTree: function () {
            /* Returns the fully loaded metadata tree.
            returnType="object" an object of type $.ig.OlapMetadataTreeItem which is the root node of the metadata tree.
            */
        },
        addRowItem: function (rowItem) {
            /* Adds a hierarchy to the rows of the pivot grid.
            paramType="object" optional="false" An object of type $.ig.Hierarchy which is the hierarchy to add in the pivot grid rows.
            */
        },
        removeRowItem: function (rowItem) {
            /* Removes a hierarchy or the measure list from the rows of the pivot grid.
            paramType="object" optional="false" an object of type $.ig.Hierarchy or $.ig.MeasureList which is the hierarchy to remove or the measure list if there are more than one measures added and the measure list location is set to "rows".
            */
        },
        addColumnItem: function (columnItem) {
            /* Adds a hierarchy to the columns of the pivot grid.
            paramType="object" optional="false" an object of type $.ig.Hierarchy which is the hierarchy to add in the pivot grid columns.
            */
        },
        removeColumnItem: function (columnItem) {
            /* Removes a hierarchy or the measure list from the columns of the pivot grid.
            paramType="object" optional="false" an object of type $.ig.Hierarchy or $.ig.MeasureList which is the hierarchy to remove or the measure list if there are more than one measures added and the measure list location is set to "columns".
            */
        },
        addFilterItem: function (filterItem) {
            /* Adds a hierarchy to the filter axis of the pivot grid.
            paramType="object" optional="false" an object of type $.ig.Hierarchy which is the hierarchy to add.
            */
        },
        removeFilterItem: function (filterItem) {
            /* Removes a hierarchy from the filter axis of the pivot grid.
            paramType="object" optional="false" an object of type $.ig.Hierarchy which is the hierarchy to remove.
            */
        },
        addMeasureItem: function (measureItem) {
            /* Adds a measure to the measures of the pivot grid.
            paramType="object" optional="false" an object of type $.ig.Measure which is the measure to add.
            */
        },
        removeMeasureItem: function (measureItem) {
            /* Removes a measure from the measures of the pivot grid.
            paramType="object" optional="false" An object of type $.ig.Measure which is the measure to remove.
            */
        },
        setMeasureListIndex: function (index) {
            /* Sets the index at which the measure list will be positioned in the rows/columns it resides.
            paramType="number" optional="false" the index where measure list to appear.
            */
        },
        setMeasureListLocation: function (location) {
            /* Sets the location of the measure list.
            paramType="rows|columns" optional="false" accepted values are 'rows' and 'columns'.
            */
        },
        expandTupleMember: function (axisName, tupleIndex, memberIndex) {
            /* Sets a tuple member to be expanded next time the update() method is called.
            Calling this method on an already expanded member does nothing.
            paramType="string" optional="false" the name of the axis for the tuple.
            paramType="number" optional="false" the index of the tuple in the axis.
            paramType="number" optional="false" the index of the member in the tuple.
            */
        },
        collapseTupleMember: function (axisName, tupleIndex, memberIndex) {
            /* Sets a tuple member to be collapsed next time the update() method is called.
            Calling this method on an already collapsed member does nothing.
            paramType="string" optional="false" the name of the axis for the tuple.
            paramType="number" optional="false" the index of the tuple in the axis.
            paramType="number" optional="false" the index of the member in the tuple.
            */
        },
        rowAxis: function () {
            /* Returns the items in the row axis.
            returnType="array" an array of objects of type $.ig.Hierarchy or $.ig.MeasureList.
            */
        },
        columnAxis: function () {
            /* Returns the items in the column axis.
            returnType="array" an array of objects of type $.ig.Hierarchy or $.ig.MeasureList.
            */
        },
        filters: function () {
            /* Returns the items in the filter axis.
            returnType="array" an array of objects of type $.ig.Hierarchy.
            */
        },
        measures: function () {
            /* Returns the items in the measures axis.
            returnType="array" an array of objects of type $.ig.Measure.
            */
        },
        result: function () {
            /* Returns the result from the last update or null if the last update was unsuccessful.
            returnType="object" an object of type $.ig.OlapResult which represents the result returned by XMLA service.
            */
        },

        clearPendingChanges: function () {
            /* Clears all pending changes since last time the update() method is called.
            */
        },
        update: function () {
            /* Performs an update with the list of pending changes and updates the data source result.
            returnType="promise" a promise object that will be resolved with the result when fetched from the server.
            */
        },
        getCoreElement: function (predicate, elementType) {
            /* Gets the first element of the specified elementType which matches the specified predicate or null if there is no such element found.
            paramType="function" optional="false" a predicate callback invoked against each core element of the specified type. It has to return true when the element has matched the serach criteria, otherwise - false.
            paramType="object" optional="false" an object specified by $.ig.ICoreOlapElement.prototype.$type property. Valid types which prototype can be examined are: $.ig.Dimension, $.ig.Hierarchy, $.ig.Level, $.ig.Measure and $.ig.MeasureList.
            returnType="object" a $.ig.ICoreOlapElement of specified type or null.
            */
        },
        getCoreElements: function (predicate, elementType) {
            /* Gets an array with elements of the specified elementType which match the specified predicate or empty array if there is no such element found.
            paramType="function" optional="false" a predicate callback invoked against each core element of the specified type. It has to return true when the element has matched the serach criteria, otherwise - false.
            paramType="object" optional="false" an object specified by $.ig.ICoreOlapElement.prototype.$type property. Valid types which prototype can be examined are: $.ig.Dimension, $.ig.Hierarchy, $.ig.Level, $.ig.Measure and $.ig.MeasureList.
            returnType="object" an array of $.ig.ICoreOlapElement objects of specified type or empty array.
            */
        },
        getDimension: function (dimensionUniqueName) {
            /* Returns $.ig.Dimension object for the specified unique name.
            paramType="string" optional="false" the unique name of the searched dimension object.
            returnType="object" a $.ig.Dimension object or null.
            */
        },
        getHierarchy: function (hierarchyUniqueName) {
            /* Returns $.ig.Hierarchy object for the specified unique name.
            paramType="string" optional="false" the unique name of the searched hierarchy object.
            returnType="object" a $.ig.Hierarchy object or null.
            */
        },
        getLevel: function (levelUniqueName) {
            /* Returns $.ig.Level object for the specified unique name.
            paramType="string" optional="false" the unique name of the searched level object.
            returnType="object" a $.ig.Level object or null.
            */
        },
        getMeasure: function (measureUniqueName) {
            /* Returns $.ig.Measure object for the specified unique name.
            paramType="string" optional="false" the unique name of the searched measure object.
            returnType="object" a $.ig.Measure object or null.
            */
        },
        getMeasureList: function () {
            /* Returns $.ig.MeasureList object available when operates with more than one $.ig.Measure object.
            returnType="object" a $.ig.MeasureList object or null.
            */
        },
        getFilterMemberNames: function (hierarchyUniqueName) {
            /* Returns an array of strings with the unique names of selected for given hierarchy filter members.
            paramType="string" optional="false" the unique name of the hierarchy whose active filter members are returned.
            returnType="array" an array of string objects.
            */
        },
        addFilterMember: function (hierarchyUniqueName, memberUniqueName) {
            /* Adds a member to list of filter members that will be present in result. 
            If a member of given hierarchy is added to this filter list then only those members which are present in this filter list will be present for that hierarchy in the result.
            paramType="string" optional="false" the unique name of the hierarchy this member belongs to.
            paramType="string" optional="false" the unique name of the member to be added.            
            */
        },
        removeFilterMember: function (hierarchyUniqueName, memberUniqueName) {
            /* Removes a member from the list of filter members that will be present in result.
            paramType="string" optional="false" the unique name of the hierarchy this member belongs to.
            paramType="string" optional="false" the unique name of the member to be removed.            
            */
        },
        removeAllFilterMembers: function (hierarchyUniqueName) {
            /* Removes all members from the list of filter members and the filter for the specified hierarchy is cleared.
            paramType="string" optional="false" the unique name of the hierarchy which filter members to be cleared.
            */
        },
        getMembersOfLevel: function (levelUniqueName) {
            /* Returns Promise which on completion provides an array of $.ig.OlapResultAxisMember objects of selected for given level filter member.
            paramType="string" optional="false" the unique name of the member whose active filter members are returned.
            */
        },
        getMembersOfHierarchy: function (hierarchyUniqueName) {
            /* Returns Promise which on completion provides an array of $.ig.OlapResultAxisMember objects of selected for given hierarchy filter member.
            paramType="string" optional="false" the unique name of the member whose active filter members are returned.
            */
        },
        getMembersOfMember: function (memberUniqueName) {
            /* Returns Promise which on completion provides an array of $.ig.OlapResultAxisMember objects that are children of the current member.
            paramType="string" optional="false" the unique name of the member whose active filter members are returned.
            */
        }
    });

    /* An olap data source that interoperates with array of java script objects. 
    Behind the scenes $.ig.FlatdataSource creates and operates with $.ig.DataSource object. */
    $.ig.OlapFlatDataSource = $.ig.OlapFlatDataSource || Class.extend({
        /* A javascript object containing the data souce configuration options as properties */
        options: {
            /* type="object" optional="true" Specifies any valid data source accepted by $.ig.DataSource, or an instance of an $.ig.DataSource itself.
            */
            dataSource: null,

            /* type="string" optional="true" Specifies a remote URL accepted by $.ig.DataSource in order to request data from it.
            */
            dataSourceUrl: null,

            /* type="string" optional="true" Explicitly set data source type (such as "json"). Please refer to the documentation of $.ig.DataSource and its type property.
            */
            dataSourceType: null,

            /* type="string" optional="true" Specifies the name of the property in which data records are held if the response is wrapped.
            */
            responseDataKey: null,

            /* type="string" optional="true" Explicitly set data source type (such as "json"). Please refer to the documentation of $.ig.DataSource and its type property.
            */
            responseDataType: null,
            /* type="string" A list of measure names separated by comma (,). These will be the measures of the data source.
            */
            measures: null,
            /* type="string" A list of hierarchy names separated by comma (,). These will be hierarchies in the filters of the data source.
            */
            filters: null,
            /* type="string" A list of hierarchy names separated by comma (,). These will be the hierarchies in the rows of the data source.
            */
            rows: null,
            /* type="string" A list of hierarchy names separated by comma (,). These will be the hierarchies in the columns of the data source.
            */
            columns: null,
            /* type="object" optional="false" An object containing processing instructions for the $.ig.DataSource data.
            */
            metadata: {
                /* type="object" optional="false" Metadata used for the creation of the cube.
                */
                cube: {
                    /* type="string" optional="false" A unique name for the cube.
                    */
                    name: null,
                    /* type="string" A caption for the cube.
                    */
                    caption: null,
                    /* type="object" An object providing information about the measures' root node.
                    */
                    measuresDimension: {
                        /* type="string" A unique name for the measures dimension.
                            The default value is "Measures". This name is used to create the names of dimensions using the following pattern:
                            [<measuresDimensionMetadata.name>].[<measureMetadata.name>]
                        */
                        name: null,
                        /* type="string" A caption for the measures dimension.
                            The default value is "Measures".
                        */
                        caption: null,
                        /* type="array" An array of measure metadata objects.
                        */
                        measures: [{
                            /* type="string" optional="false" A unique name for the measure.
                            */
                            name: null,
                            /* type="string" A caption for the measure.
                            */
                            caption: null,
                            /* type="function" optional="false" An aggregator function called when each cell is evaluated.
                                Returns a value for the cell. If the returned value is null, no cell will be created in for the data source result.
                            */
                            aggregator: null,
                            /* type="string" The path used when displaying the measure in the user interface. Nested folders are indicated by a backslash (\).
                            */
                            displayFolder: null
                        }]
                    },
                    /* type="array" An array of dimension metadata objects.
                    */
                    dimensions: [{
                        /* type="string" optional="false" A unique name for the dimension.
                        */
                        name: null,
                        /* type="string" A caption for the dimension.
                        */
                        caption: null,
                        /* type="array" An array of hierarchy metadata objects.
                        */
                        hierarchies: [{
                            /* type="string" optional="false" A name for the hierarchy.
                                The unique name of the hierarchy is formed using the following pattern:
                                [<parentDimension.name>].[<hierarchyMetadata.name>]
                            */
                            name: null,
                            /* type="string" A caption for the hierarchy.
                            */
                            caption: null,
                            /* type="string" The path to be used when displaying the hierarchy in the user interface. 
                                Nested folders are indicated by a backslash (\). 
                                The folder hierarchy will appear under parent dimension node.
                            */
                            displayFolder: null,
                            /* type="array" An array of level metadata objects.
                            */
                            levels: [{
                                /* type="string" optional="false" A name for the level.
                                    The unique name of the level is formed using the following pattern:
                                    {<hierarchy.uniqueName>}.[<levelMetadata.name>]
                                */
                                name: null,
                                /* type="string" A caption for the level.
                                */
                                caption: null,
                                /* type="function" A function called for each item of the data source array when level members are created.
                                    Based on the item parameter the function should return a value that will form the $.ig.Member’s name and caption.
                                */
                                memberProvider: null
                            }]
                        }]
                    }]
                }
            }
        },
        initialize: function () {
            /* Initializes the data source and returns a promise that will be resolved once the data source is initialized. 
            The promise's result will be the metadata tree for the catalog/cube/measureGroup specified in the settings or null if the settings do not provide a valid cube initialization data. 
            The data source is not functional until it has been initialized and all other methods other than initialize() will throw an error if isInitialized() returns false.
            returnType="promise" a promise object with result of type $.ig.OlapMetadataTreeItem that will be resolved once the data source is initialized.
            */
        },
        isInitialized: function () {
            /* Retrieves the initialization state of the data source. 
            returnType="bool" true if the data source has been initialized, otherwise false.
            */
            return this.dataSource().isInitialized();
        },
        isModified: function () {
            /* Indicates whether the data source is modified. 
            returnType="bool" true if the data source has been modified since last time update() methos is called, otherwise false.
            */
            return this.dataSource().isInitialized();
        },
        isUpdating: function () {
            /* Indicates whether the update() method execution is in progress. 
            returnType="bool" true if the update() method execution is in progress, otherwise false.
            */
            return this.dataSource().isInitialized();
        },
        cubes: function () {
            /* Retrieves the currently loaded cubes in the data source.
            returnType="array" a array of $.ig.Cube objects.
            */
        },
        cube: function () {
            /* Retrieves the current cube in the data source.
            returnType="object" an object of type $.ig.Cube which is the currect cube.
            */
        },
        setCube: function (cubeName) {
            /* Sets the current cube for the data source and updates the cube(), measureGroup() and metadataTree() properties.
            paramType="string" optional="false" the name of the cube.
            returnType="promise" a promise object with result of type $.ig.OlapMetadataTreeItem.
            */
        },
        metadataTree: function () {
            /* Returns the fully loaded metadata tree.
            returnType="object" an object of type $.ig.OlapMetadataTreeItem which is the root node of the metadata tree.
            */
        },
        addRowItem: function (rowItem) {
            /* Adds a hierarchy to the rows of the pivot grid.
            paramType="object" optional="false" An object of type $.ig.Hierarchy which is the hierarchy to add in the pivot grid rows.
            */
        },
        removeRowItem: function (rowItem) {
            /* Removes a hierarchy or the measure list from the rows of the pivot grid.
            paramType="object" optional="false" an object of type $.ig.Hierarchy or $.ig.MeasureList which is the hierarchy to remove or the measure list if there are more than one measures added and the measure list location is set to "rows".
            */
        },
        addColumnItem: function (columnItem) {
            /* Adds a hierarchy to the columns of the pivot grid.
            paramType="object" optional="false" an object of type $.ig.Hierarchy which is the hierarchy to add in the pivot grid columns.
            */
        },
        removeColumnItem: function (columnItem) {
            /* Removes a hierarchy or the measure list from the columns of the pivot grid.
            paramType="object" optional="false" an object of type $.ig.Hierarchy or $.ig.MeasureList which is the hierarchy to remove or the measure list if there are more than one measures added and the measure list location is set to "columns".
            */
        },
        addFilterItem: function (filterItem) {
            /* Adds a hierarchy to the filter axis of the pivot grid.
            paramType="object" optional="false" an object of type $.ig.Hierarchy which is the hierarchy to add.
            */
        },
        removeFilterItem: function (filterItem) {
            /* Removes a hierarchy from the filter axis of the pivot grid.
            paramType="object" optional="false" an object of type $.ig.Hierarchy which is the hierarchy to remove.
            */
        },
        addMeasureItem: function (measureItem) {
            /* Adds a measure to the measures of the pivot grid.
            paramType="object" optional="false" an object of type $.ig.Measure which is the measure to add.
            */
        },
        removeMeasureItem: function (measureItem) {
            /* Removes a measure from the measures of the pivot grid.
            paramType="object" optional="false" An object of type $.ig.Measure which is the measure to remove.
            */
        },
        setMeasureListIndex: function (index) {
            /* Sets the index at which the measure list will be positioned in the rows/columns it resides.
            paramType="number" optional="false" the index where measure list to appear.
            */
        },
        setMeasureListLocation: function (location) {
            /* Sets the location of the measure list.
            paramType="rows|columns" optional="false" accepted values are 'rows' and 'columns'.
            */
        },
        expandTupleMember: function (axisName, tupleIndex, memberIndex) {
            /* Sets a tuple member to be expanded next time the update() method is called.
            Calling this method on an already expanded member does nothing.
            paramType="string" optional="false" the name of the axis for the tuple.
            paramType="number" optional="false" the index of the tuple in the axis.
            paramType="number" optional="false" the index of the member in the tuple.
            */
        },
        collapseTupleMember: function (axisName, tupleIndex, memberIndex) {
            /* Sets a tuple member to be collapsed next time the update() method is called.
            Calling this method on an already collapsed member does nothing.
            paramType="string" optional="false" the name of the axis for the tuple.
            paramType="number" optional="false" the index of the tuple in the axis.
            paramType="number" optional="false" the index of the member in the tuple.
            */
        },
        rowAxis: function () {
            /* Returns the items in the row axis.
            returnType="array" an array of objects of type $.ig.Hierarchy or $.ig.MeasureList.
            */
        },
        columnAxis: function () {
            /* Returns the items in the column axis.
            returnType="array" an array of objects of type $.ig.Hierarchy or $.ig.MeasureList.
            */
        },
        filters: function () {
            /* Returns the items in the filter axis.
            returnType="array" an array of objects of type $.ig.Hierarchy.
            */
        },
        measures: function () {
            /* Returns the items in the measures axis.
            returnType="array" an array of objects of type $.ig.Measure.
            */
        },
        result: function () {
            /* Returns the result from the last update or null if the last update was unsuccessful.
            returnType="object" an object of type $.ig.OlapResult which represents the result returned by XMLA service.
            */
        },

        clearPendingChanges: function () {
            /* Clears all pending changes since last time the update() method is called.
            */
        },
        update: function () {
            /* Performs an update with the list of pending changes and updates the data source result.
            returnType="promise" a promise object that will be resolved with the result when fetched from the server.
            */
        },
        getCoreElement: function (predicate, elementType) {
            /* Gets the first element of the specified elementType which matches the specified predicate or null if there is no such element found.
            paramType="function" optional="false" a predicate callback invoked against each core element of the specified type. It has to return true when the element has matched the serach criteria, otherwise - false.
            paramType="object" optional="false" an object specified by $.ig.ICoreOlapElement.prototype.$type property. Valid types which prototype can be examined are: $.ig.Dimension, $.ig.Hierarchy, $.ig.Level, $.ig.Measure and $.ig.MeasureList.
            returnType="object" a $.ig.ICoreOlapElement of specified type or null.
            */
        },
        getCoreElements: function (predicate, elementType) {
            /* Gets an array with elements of the specified elementType which match the specified predicate or empty array if there is no such element found.
            paramType="function" optional="false" a predicate callback invoked against each core element of the specified type. It has to return true when the element has matched the serach criteria, otherwise - false.
            paramType="object" optional="false" an object specified by $.ig.ICoreOlapElement.prototype.$type property. Valid types which prototype can be examined are: $.ig.Dimension, $.ig.Hierarchy, $.ig.Level, $.ig.Measure and $.ig.MeasureList.
            returnType="object" an array of $.ig.ICoreOlapElement objects of specified type or empty array.
            */
        },
        getDimension: function (dimensionUniqueName) {
            /* Returns $.ig.Dimension object for the specified unique name.
            paramType="string" optional="false" the unique name of the searched dimension object.
            returnType="object" a $.ig.Dimension object or null.
            */
        },
        getHierarchy: function (hierarchyUniqueName) {
            /* Returns $.ig.Hierarchy object for the specified unique name.
            paramType="string" optional="false" the unique name of the searched hierarchy object.
            returnType="object" a $.ig.Hierarchy object or null.
            */
        },
        getLevel: function (levelUniqueName) {
            /* Returns $.ig.Level object for the specified unique name.
            paramType="string" optional="false" the unique name of the searched level object.
            returnType="object" a $.ig.Level object or null.
            */
        },
        getMeasure: function (measureUniqueName) {
            /* Returns $.ig.Measure object for the specified unique name.
            paramType="string" optional="false" the unique name of the searched measure object.
            returnType="object" a $.ig.Measure object or null.
            */
        },
        getMeasureList: function () {
            /* Returns $.ig.MeasureList object available when operates with more than one $.ig.Measure object.
            returnType="object" a $.ig.MeasureList object or null.
            */
        },
        getFilterMemberNames: function (hierarchyUniqueName) {
            /* Returns an array of strings with the unique names of selected for given hierarchy filter members.
            paramType="string" optional="false" the unique name of the hierarchy whose active filter members are returned.
            returnType="array" an array of string objects.
            */
        },
        addFilterMember: function (hierarchyUniqueName, memberUniqueName) {
            /* Adds a member to list of filter members that will be present in result. 
            If a member of given hierarchy is added to this filter list then only those members which are present in this filter list will be present for that hierarchy in the result.
            paramType="string" optional="false" the unique name of the hierarchy this member belongs to.
            paramType="string" optional="false" the unique name of the member to be added.            
            */
        },
        removeFilterMember: function (hierarchyUniqueName, memberUniqueName) {
            /* Removes a member from the list of filter members that will be present in result.
            paramType="string" optional="false" the unique name of the hierarchy this member belongs to.
            paramType="string" optional="false" the unique name of the member to be removed.            
            */
        },
        removeAllFilterMembers: function (hierarchyUniqueName) {
            /* Removes all members from the list of filter members and the filter for the specified hierarchy is cleared.
            paramType="string" optional="false" the unique name of the hierarchy which filter members to be cleared.
            */
        },
        getMembersOfLevel: function (levelUniqueName) {
            /* Returns Promise which on completion provides an array of $.ig.OlapResultAxisMember objects of selected for given level filter member.
            paramType="string" optional="false" the unique name of the level whose active filter members are returned.
            */
        },
        getMembersOfHierarchy: function (hierarchyUniqueName) {
            /* Returns Promise which on completion provides an array of $.ig.OlapResultAxisMember objects of selected for given hierarchy filter member.
            paramType="string" optional="false" the unique name of the hierarchy whose active filter members are returned.
            */
        },
        getMembersOfMember: function (memberUniqueName) {
            /* Returns Promise which on completion provides an array of $.ig.OlapResultAxisMember objects that are children of the current member.
            paramType="string" optional="false" the unique name of the member whose active filter members are returned.
            */
        }
    });

    /* Represents a node item in the metadata tree.
    It is different from the actual item that the node displays as the OLAP metadata is not hierarchicaly stored. Some nodes do not have an OLAP metadata item and are just for presentation purposes.
    */
    $.ig.OlapMetadataTreeItem = $.ig.OlapMetadataTreeItem || Class.extend({
        item: function () {
            /* Returns the OLAP metadata item that this tree item represents which is an object of type $.ig.Cube, $.ig.Dimension, $.ig.Hierarchy, $.ig.Measure, $.ig.Level.
            returnType="object" an object of type $.ig.Cube, $.ig.Dimension, $.ig.Hierarchy, $.ig.Measure, $.ig.Level.
            */
        },
        type: function () {
            /* Returns the metadata tree item type which is a value from the $.ig.MetadataTreeItemType enumeration.
            returnType="number" A value from the $.ig.MetadataTreeItemType enumeration.

            $.ig.MetadataTreeItemType.prototype.cube = 0;
            Item type for the cube tree items. Contain an item() of type $.ig.Cube.

            $.ig.MetadataTreeItemType.prototype.dimension = 1;
            Item type for the dimension tree items. Contain an item() of type $.ig.Dimension.

            $.ig.MetadataTreeItemType.prototype.group = 2;
            Item type for the group tree items. Does not have item().

            $.ig.MetadataTreeItemType.prototype.userDefinedHierarchy = 3;
            Item type for the userDefinedHierarchy tree items. Contain an item() of type $.ig.Hierarchy.

            $.ig.MetadataTreeItemType.prototype.systemEnabledHierarchy = 4;
            Item type for the systemEnabledHierarchy tree items. Contain an item() of type $.ig.Hierarchy.

            $.ig.MetadataTreeItemType.prototype.parentChildHierarchy = 5;
            Item type for the parentChildHierarchy tree items. Contain an item() of type $.ig.Hierarchy.

            $.ig.MetadataTreeItemType.prototype.measure = 6;
            Item type for the measure tree items. Contain an item() of type $.ig.Measure.

            $.ig.MetadataTreeItemType.prototype.level1 = 7;
            Item type for the level1 tree items. Contain an item() of type $.ig.Level.

            $.ig.MetadataTreeItemType.prototype.level2 = 8;
            Item type for the level2 tree items. Contain an item() of type $.ig.Level.

            $.ig.MetadataTreeItemType.prototype.level3 = 9;
            Item type for the level3 tree items. Contain an item() of type $.ig.Level.

            $.ig.MetadataTreeItemType.prototype.level4 = 10;
            Item type for the level4 tree items. Contain an item() of type $.ig.Level.

            $.ig.MetadataTreeItemType.prototype.level5 = 11;
            Item type for the level5 tree items. Contain an item() of type $.ig.Level.
            */
        },
        caption: function () {
            /* Returns the caption text that should be displayed for this tree item.
            returnType="string" The caption text.
            */
        },
        children: function () {
            /* Returns the children ot this tree item.
            returnType="object" an array of items of type $.ig.OlapMetadataTreeItem.
            */
        }
    });

    /* A view that provides a methods to transform the source $.ig.OlapResult object into another $.ig.OlapResult object.
    */
    $.ig.OlapResultView = $.ig.OlapResultView || Class.extend({
        options: {
            /* type="object" optional="false" an object of type $.ig.OlapResult which represents the full cached result.
            */
            result: null,
            /* type="object" optional="false" an object of type $.ig.OlapResult which represents the visible part of the result.
            */
            visibleResult: null,
            /* type="bool" optional="false" a value indicating whether the result has one or more hierarchies in the columns.
            */
            hasColumns: null,
            /* type="bool" optional="false" a value indicating whether the result has one or more hierarchies in the rows.
            */
            hasRows: null
        },
        collapseTupleMember: function (axisName, tupleIndex, memberIndex) {
            /* Creates a new $.ig.OlapResultView object with result object having the same structure as the original one and new visibleResult where the tuples which appear as children under specified tuple and member index are no longer present.
            returnType="object" an object of type $.ig.OlapResultView.
            */
        },
        expandTupleMember: function (axisName, tupleIndex, memberIndex) {
            /* Creates a $.ig.OlapResultView view object with result object having the same structure as the original one and new visibleResult where the tuples which appear as children under specified tuple and member index are accessible as part of the visibleResult.
            returnType="object" an object of type $.ig.OlapResultView or null when for the specified tuple and member index there is no cache created yet.
            */
        },
        extend: function (partialResult, axisName) {
            /* Creates a new $.ig.OlapResultView object as the axis specified by axisName of the original result object is extended with the tuples of the same axis found into supplied partialResult object.
            returnType="object" an object of type $.ig.OlapResultView.
            */
        }
    });

    /* A view that transforms the $.ig.OlapResult into a table.
    The view transforms the result during its creation and will not update if the result change. Everytime a new result is retrieved a new view should be created for it.
    */
    $.ig.OlapTableView = $.ig.OlapTableView || Class.extend({
        options: {
            /* type="object" optional="false" an object of type $.ig.OlapResult.
            */
            result: null,
            /* type="bool" optional="false" a value indicating whether the result has one or more hierarchies in the columns.
            */
            hasColumns: null,
            /* type="bool" optional="false" a value indicating whether the result has one or more hierarchies in the rows.
            */
            hasRows: null,
            /* type="object" optional="false" an object containing the table view configuration options as properties.
            */
            viewSettings: {
                /* type="bool" optional="false" a value indicating whether parent for columns is in front of its children.
                If set to true the query set sorts members in a level in their natural order. Their natural order is the default ordering of the members along the hierarchy when no other sort conditions are specified. 
                Child members immediately follow their parent members.
                If set to false the query set sorts the members in a level using a post-natural order. In other words, child members precede their parents.
                */
                isParentInFrontForColumns: false,
                /* type="bool" optional="false" a value indicating whether parent for rows is in front of its children.
                If set to true the query set sorts members in a level in their natural order. Their natural order is the default ordering of the members along the hierarchy when no other sort conditions are specified. 
                Child members immediately follow their parent members.
                If set to false the query set sorts the members in a level using a post-natural order. In other words, child members precede their parents.
                */
                isParentInFrontForRows: true,
                /* type="bool" optional="false" value indicating wheter the column headers should be arranged for compact header layout - each hieararchy is in a single row.
                */
                compactColumnHeaders: false,
                /* type="bool" optional="false" value indicating wheter the row headers should be arranged for compact header layout - each hieararchy is in a single row.
                */
                compactRowHeaders: true
            }
        },
        initialize: function () {
            /* Initializes the table view object as its rowHeaders, columnHeaders and resultCells are created for the result object the table view is related to. 
            Applies the items from the columnSortDirections and levelDortDirections to produce the sorted result.
            */
        },
        viewSettings: function () {
            /* Returns the configuration object this table view is created with.
            returnType="object" an object containing the table view configuration options as properties as decribed in table view constructor. 
            */
        },
        columnSortDirections: function (columnSortDirections) {
            /* Gets or sets the column sort direction items, which will be applied when the $.ig.OlapTableView is initialized.
            paramType="array" optional="true" an array of objects, which have the following properties:
            - tupleIndex (number): specifies the index of the tuple, which corresponds to a column in the column axis.
            - sortDirection (string: ascending|descending): indicates the sort direction for the column. The allowed values are 'ascending' (default) and 'descending'.
            - comparer (function): an optional function, which will be used to compare the cells from the column. The function should return a number:
            1. If Cell1 <  Cell2, return a value lower than 0.
            2. If Cell1 == Cell2, return 0.
            3. If Cell1 > Cell2, return a value greater than 0.

            returnType="array" an array of objects, which hold information for the column sort directions that will be applied when the $.ig.OlapTableView is initialized.
            */
        },
        appliedColumnSortDirections: function () {
            /* Returns the column sort direction items, which were applied during the $.ig.OlapTableView initialization.
            returnType="array" an array of column sort direction items, which are applied to the sorted $.ig.OlapTableView result.
            */
        },
        levelSortDirections: function (levelSortDirections) {
            /* Gets or sets the level sort direction items, which will be applied when the $.ig.OlapTableView is 
            paramType="array" optional="true" an array of objects, which have the following properties:
            - levelUniqueName (string): the name of the level to be sorted.
            - sortDirection (string: ascending|descending): indicates the sort direction for the level. The allowed values are 'ascending' (default) and 'descending'.
            - sortBehavior (string:alphabetical|system): indicates the type of sorting to be applied. The allowed values are 'alphabetical' (default) and 'system'.
            returnType="array" an array of objects, which hold information for the level sort directions that will be applied when the $.ig.OlapTableView is initialized.
            */
        },
        appliedLevelSortDirections: function () {
            /* Returns the level sort direction items, which were applied during the $.ig.OlapTableView initialization.
            returnType="array" an array of level sort direction items, which are applied to the sorted $.ig.OlapTableView result.
            */
        },
        appliedSortDirectionsMap: function () {
            /* Returns a javascript object, which maps the applied level sort directions to the axis name, hierarchy index in the axis and the level depth. 
            It is used internally to determine, which $.ig.OlapTableViewHeaderCell needs to display a sorting indicator in the user interface. 
            returnType="object" an object, which maps the applied sort.
            */
        },
        rowHeaders: function () {
            /* Returns the table row headers.
            returnType="array" an array of objects of type $.ig.OlapTableViewHeaderCell.
            */
        },
        columnHeaders: function () {
            /* Returns the table column headers.
            returnType="array" an array of objects of type $.ig.OlapTableViewHeaderCell.
            */
        },
        resultCells: function () {
            /* Returns the table result cells ordered as if the grid is iterated row by row.
            returnType="array" an array of objects of type $.ig.OlapTableViewResultCell. 
            */
        },
        result: function () {
            /* Returns the sorted $.ig.OlapResult object.
            returnType="object" an objects of type $.ig.OlapResult.
            */
        }
    });

    /* Provides an information about displayed header cell content and how it relates to $.ig.AxisMember object.
    */
    $.ig.OlapTableViewHeaderCell = $.ig.OlapTableViewHeaderCell || Class.extend({
        caption: function () {
            /* Returns the caption for the header cell.
            returnType="string" the caption for the header cell.
            */
        },
        isExpanded: function () {
            /* Returns the expaned state for the header cell.
            returnType="bool" true if the header cell is expanded, false otherwise.
            */
        },
        isExpanable: function () {
            /* Indicates whether the header cell can be expanded.
            returnType="bool" true if the header cell can be expanded, false otherwise.
            */
        },
        rowIndex: function () {
            /* Returns the row index for the header cell.
            returnType="number" the row index for the header cell.
            */
        },
        rowSpan: function () {
            /* Returns the row span for the header cell.
            returnType="number" the row span for the header cell.
            */
        },
        columnIndex: function () {
            /* Returns the column index for the header cell.
            returnType="number" the column index for the header cell.
            */
        },
        columnSpan: function () {
            /* Returns the column span for the header cell.
            returnType="number" the column span for the header cell.
            */
        },
        axisName: function () {
            /* Returns the name of the axis this header cell is related to.
            returnType="string" the name of the axis this header cell is related to.
            */
        },
        tupleIndex: function () {
            /* Returns the index of tuple in the axis this header cell is related to.
            returnType="number" the index of tuple in the axis.
            */
        },
        memberIndex: function () {
            /* Returns the index of the axis member in the tuple this header cell is related to.
            returnType="number" the index of the axis member in the tuple.
            */
        }
    });

    /* Provides an information about the content of the data cell and how it relates to $.ig.Cell object.
    */
    $.ig.OlapTableViewResultCell = $.ig.OlapTableViewResultCell || Class.extend({
        value: function () {
            /* Returns the value provided by $.ig.Cell object.
            returnType="object" the value of the data cell.
            */
        },
        formattedValue: function () {
            /* Returns the formmated value to be displayed by the data cell.
            returnType="string" the formmated value to be displayed by the data cell.
            */
        },
        cellOrdinal: function () {
            /* Returns the ordinal of this cell used to determine its position into the data cells' grid.
            returnType="number" the cell ordinal.
            */
        },
        resultCellIndex: function () {
            /* Returns the index of $.ig.Cell object in $.ig.OlapResult object.
            returnType="number" the index of $.ig.Cell object this result cell is related to.
            */
        }
    });

    /* Represents the catalog metadata.
    */
    $.ig.Catalog = $.ig.Catalog || Class.extend({
        name: function (value) {
            /* Returns the name of the catalog.
            returnType="string" the name of the catalog.
            */
        },
        uniqueName: function (value) {
            /* Returns the unique name of the catalog.
            returnType="string" the unique name of the catalog.
            */
        },
        caption: function (value) {
            /* Returns the caption of the catalog used when displaying the name of the catalog to the user.
            returnType="string" the caption of the catalog.
            */
        },
        description: function (value) {
            /* Returns the description of the catalog which is a human-readable description of the catalog
            returnType="string" the description of the catalog.
            */
        }
    });

    /* Represents the cube metadata.
    */
    $.ig.Cube = $.ig.Cube || Class.extend({
        name: function (value) {
            /* Returns the name of the cube.
            returnType="string" the name of the cube.
            */
        },
        uniqueName: function (value) {
            /* Returns the unique name of the cube.
            returnType="string" the unique name of the cube.
            */
        },
        caption: function (value) {
            /* Returns the caption of the cube used when displaying the name of the cube to the user.
            returnType="string" the caption of the cube.
            */
        },
        description: function (value) {
            /* Returns a user-friendly description of the cube.
            returnType="string" the description of the cube.
            */
        },
        cubeType: function (value) {
            /* Returns the type of the cube which is a value from the $.ig.CubeType enumeration.
            returnType="number" a value from the $.ig.CubeType enumeration.

            $.ig.CubeType.prototype.cube = 0;
            $.ig.CubeType.prototype.dimension = 1;
            $.ig.CubeType.prototype.unknown = 2;
            */
        },
        lastProcessed: function (value) {
            /* Returns the date and time on which the cube was last processed.
            returnType="object" a JavaScript Date object.
            */
        },
        lastUpdated: function (value) {
            /* Returns the date and time on which the cube was last updated.
            returnType="object" a JavaScript Date object.
            */
        }
    });

    /* Represents a dimension within a cube.
    */
    $.ig.Dimension = $.ig.Dimension || Class.extend({
        name: function (value) {
            /* Returns the name of the dimension.
            returnType="string" the name of the dimension.
            */
        },
        uniqueName: function (value) {
            /* Returns the unique name of the dimension.
            returnType="string" the unique name of the dimension.
            */
        },
        caption: function (value) {
            /* Returns the caption of the dimension used when displaying the name of the dimension to the user.
            returnType="string" the caption of the dimension.
            */
        },
        description: function (value) {
            /* Returns a user-friendly description of the dimension.
            returnType="string" the description of the dimension.
            */
        },
        dimensionType: function (value) {
            /* Returns the type of the dimension which is a value from the $.ig.DimensionType enumeration.
            returnType="number" a value from the $.ig.DimensionType enumeration.

            $.ig.DimensionType.prototype.unknown = 0;
            $.ig.DimensionType.prototype.time = 1;
            $.ig.DimensionType.prototype.measure = 2;
            $.ig.DimensionType.prototype.other = 3;
            $.ig.DimensionType.prototype.quantitative = 5;
            $.ig.DimensionType.prototype.accounts = 6;
            $.ig.DimensionType.prototype.customers = 7;
            $.ig.DimensionType.prototype.products = 8;
            $.ig.DimensionType.prototype.scenario = 9;
            $.ig.DimensionType.prototype.utility = 10;
            $.ig.DimensionType.prototype.currency = 11;
            $.ig.DimensionType.prototype.rates = 12;
            $.ig.DimensionType.prototype.channel = 13;
            $.ig.DimensionType.prototype.promotion = 14;
            $.ig.DimensionType.prototype.organization = 15;
            $.ig.DimensionType.prototype.billOfMaterials = 16;
            $.ig.DimensionType.prototype.geography = 17;
            */
        }
    });

    /* Represents a hierarchy within a cube.
    */
    $.ig.Hierarchy = $.ig.Hierarchy || Class.extend({
        name: function (value) {
            /* Returns the name of the hierarchy.
            returnType="string" the name of the hierarchy.
            */
        },
        uniqueName: function (value) {
            /* Returns the unique name of the hierarchy.
            returnType="string" the unique name of the hierarchy.
            */
        },
        caption: function (value) {
            /* Returns the caption of the hierarchy used when displaying the name of the hierarchy to the user.
            returnType="string" the caption of the hierarchy.
            */
        },
        description: function (value) {
            /* Returns a user-friendly description of the hierarchy.
            returnType="string" the description of the hierarchy.
            */
        },
        defaultMember: function (value) {
            /* Returns the unique name of the default member for the hierarchy.
            returnType="string" the unique name of the default member for the hierarchy.
            */
        },
        allMember: function (value) {
            /* Returns the unique name of the 'All' member for the hierarchy.
            returnType="string" the unique name of the 'All' member for the hierarchy.
            */
        },
        dimensionUniqueName: function (value) {
            /* Returns the unique name of the dimension that contains the hierarchy.
            returnType="string" the unique name of the dimension that contains the hierarchy.
            */
        },
        hierarchyOrigin: function (value) {
            /* Returns the source of the hierarchy which is a value from the $.ig.HierarchyOrigin enumeration.
            returnType="number" a value from the $.ig.HierarchyOrigin enumeration.

            $.ig.HierarchyOrigin.prototype.userDefined = 1;
            Identifies user defined hierarchies.

            $.ig.HierarchyOrigin.prototype.systemEnabled = 2;
            Identifies attribute hierarchies.

            $.ig.HierarchyOrigin.prototype.systemInternal = 4;
            Identifies attributes with no attribute .
            */
        },
        hierarchyDisplayFolder: function (value) {
            /* Returns the hierarchy display folder path to be used when displaying the hierarchy in the user interface. 
            Folder names will be separated by a semicolon (;). Nested folders are indicated by a backslash (\).
            returnType="string" the hierarchy display folder path.
            */
        }
    });

    /* Represents a measure within a cube.
    */
    $.ig.Measure = $.ig.Measure || Class.extend({
        name: function (value) {
            /* Returns the name of the measure.
            returnType="string" the name of the measure.
            */
        },
        uniqueName: function (value) {
            /* Returns the unique name of the measure.
            returnType="string" the unique name of the measure.
            */
        },
        caption: function (value) {
            /* Returns the caption of the measure used when displaying the name of the measure to the user.
            returnType="string" the caption of the measure.
            */
        },
        description: function (value) {
            /* Returns a user-friendly description of the measure.
            returnType="string" the description of the measure.
            */
        },
        measureGroupName: function (value) {
            /* Returns the name of the measure group this measure belongs to.
            returnType="string" the name of the measure group.
            */
        },
        aggregatorType: function (value) {
            /* Returns the aggregator type that identifies how a measure was derived. It is a value from the $.ig.AggregatorType enumeration.
            returnType="number" a value from the $.ig.AggregatorType enumeration.

            $.ig.AggregatorType.prototype.unknown = 0;
            The aggregated function is undefined.

            $.ig.AggregatorType.prototype.sum = 1;
            The aggregated function adds all values.
            
            $.ig.AggregatorType.prototype.count = 2;
            The aggregated function will count the number of the values.

            $.ig.AggregatorType.prototype.min = 3;
            The aggregated function will returns the smallest value.

            $.ig.AggregatorType.prototype.max = 4;
            The aggregated function will returns the largest value.

            $.ig.AggregatorType.prototype.average = 5;
            The aggregated function will returns the average of cells value.

            $.ig.AggregatorType.prototype.variance = 6;
            The aggregated function will estimates variance based on the sample.

            $.ig.AggregatorType.prototype.std = 7;
            The aggregated function will estimates the standart deviation based on sample.

            $.ig.AggregatorType.prototype.distinctCount = 8;
            The aggregated function will returns the number of distinct, nonempty tuples in a set.

            $.ig.AggregatorType.prototype.none = 9;
            No aggregation performed.

            $.ig.AggregatorType.prototype.averageOfChildren = 10;
            The aggregated function will returns the average of the measure's children.

            $.ig.AggregatorType.prototype.firstNonEmpty = 13;
            The aggregated function will returns the measure's first nonempty member.

            $.ig.AggregatorType.prototype.lastNonEmpty = 14;
            The aggregated function will returns the measure's last nonempty member.

            $.ig.AggregatorType.prototype.byAccount = 15;
            Aggregated by the aggregation function associated with the specified account type of an attribute in an account dimension.

            $.ig.AggregatorType.prototype.calculated = 127;
            The aggregated function will returns the result derived from a formula.
            */
        },
        defaultFormatString: function (value) {
            /* Returns the default format string for the measure.
            returnType="string" the default format string for the measure.
            */
        },
        measureDisplayFolder: function (value) {
            /* Returns the measure display folder path to be used when displaying the measure in the user interface. 
            Folder names will be separated by a semicolon (;). Nested folders are indicated by a backslash (\).
            returnType="string" the measure display folder path.
            */
        }
    });

    /* Represents a level within a cube.
    */
    $.ig.Level = $.ig.Level || Class.extend({
        name: function (value) {
            /* Returns the name of the level.
            returnType="string" the name of the level.
            */
        },
        uniqueName: function (value) {
            /* Returns the unique name of the level.
            returnType="string" the unique name of the level.
            */
        },
        caption: function (value) {
            /* Returns the caption of the level used when displaying the name of the level to the user.
            returnType="string" the caption of the level.
            */
        },
        description: function (value) {
            /* Returns a user-friendly description of the level.
            returnType="string" the description of the level.
            */
        },
        depth: function (value) {
            /* Returns the distance of the level from the root of the level. Root level is zero (0)
            returnType="number" the distance of the level from the root of the level. Root level is zero (0)
            */
        },
        hierarchyUniqueName: function (value) {
            /* Returns the unique name of the hierarchy that contains the level.
            returnType="string" the unique name of the hierarchy that contains the level.
            */
        },
        dimensionUniqueName: function (value) {
            /* Returns the unique name of the dimension that contains the level.
            returnType="string" the unique name of the dimension that contains the level.
            */
        },
        membersCount: function (value) {
            /* Returns the count of all members in the level.
            returnType="number" the count of all members in the level.
            */
        },
        levelOrigin: function (value) {
            /* Returns a value that defines how the level was sourced.
            returnType="number"
            */
        },
        levelOrderingProperty: function (value) {
            /* Returns the ID of the attribute that the level is sorted on.
            returnType="number" the ID of the attribute that the level is sorted on.
            */
        }
    });

    /* Represents a measure group within a cube.
    */
    $.ig.MeasureGroup = $.ig.MeasureGroup || Class.extend({
        name: function (value) {
            /* Returns the name of the measure group.
            returnType="string" the name of the measure group.
            */
        },
        caption: function (value) {
            /* Returns the caption of the measure group used when displaying the name of the measure group to the user.
            returnType="string" the caption of the measure group.
            */
        },
        description: function (value) {
            /* Returns a user-friendly description of the measure group.
            returnType="string" the description of the measure group.
            */
        },
        catalogName: function (value) {
            /* Returns the name of the catalog to which this measure group belongs.
            returnType="string" the name of the catalog to which this measure group belongs
            */
        },
        cubeName: function (value) {
            /* Returns the name of the cube to which this measure group belongs
            returnType="string" the name of the cube to which this measure group belongs
            */
        }
    });

    /* Represents an object that groups all $.ig.Measure objects found in data source measures collection.
    */
    $.ig.MeasureList = $.ig.MeasureList || Class.extend({
        caption: function (value) {
            /* Returns the caption of the measure list used when displaying the name of the measure list to the user.
            returnType="string" the caption of the measure list.
            */
        },
        measures: function (value) {
            /* Returns an array of $.ig.Measure objects this measure list is grouping.
            returnType="array" an array of $.ig.Measure objects.
            */
        }
    });

    /* Represents the result evaluated for the current state of the data source.
    */
    $.ig.OlapResult = $.ig.OlapResult || Class.extend({
        isEmpty: function (value) {
            /* Returns a value indicating whether the result object contains any data.
            returnType="bool" a value indicating whether the result object contains any data.
            */
        },
        axes: function (value) {
            /* Returns an array of $.ig.OlapResultAxis objects this result is built on.
            returnType="array" an array of $.ig.OlapResultAxis objects.
            */
        },
        cells: function (value) {
            /* Returns an array of $.ig.OlapResultCell objects which hold the result data.
            returnType="array" an array of $.ig.OlapResultCell objects.
            */
        }
    });

    /* Represents an axis within $.ig.OlapResult.
    */
    $.ig.OlapResultAxis = $.ig.OlapResultAxis || Class.extend({
        options: {
            /* type="array" optional="false" array of $.ig.OlapResultTuple objects which form the axis.
            */
            tuples: null,
            /* type="number" optional="false" the count of the $.ig.OlapResultAxisMember objects of each tuple.
            */
            tupleSize: null
        },
        tuples: function () {
            /* Returns an array of $.ig.OlapResultTuple objects which form the axis.
            returnType="array" an array of $.ig.OlapResultTuple objects.
            */
        },
        tupleSize: function () {
            /* Returns the count of the $.ig.OlapResultAxisMember objects of each tuple.
            returnType="number" the count of the $.ig.OlapResultAxisMember objects of each tuple.
            */
        }
    });

    /* Represents a tuple object within $.ig.OlapResultAxis.
    */
    $.ig.OlapResultTuple = $.ig.OlapResultTuple || Class.extend({
        options: {
            /* type="array" optional="false" array of $.ig.OlapResultAxisMember objects which form the tuple object.
            */
            members: null
        },
        members: function () {
            /* Returns an array of $.ig.OlapResultTuple objects which form the axis.
            returnType="array" an array of $.ig.OlapResultTuple objects.
            */
        }
    });

    /* Represents a member object within $.ig.OlapResultTuple.
    */
    $.ig.OlapResultAxisMember = $.ig.OlapResultAxisMember || Class.extend({
        uniqueName: function (value) {
            /* Returns the unique name of the axis member.
            returnType="string" the unique name of the axis member.
            */
        },
        caption: function (value) {
            /* Returns the caption of the axis member used when displaying the name of the axis member to the user.
            returnType="string" the caption of the axis member.
            */
        },
        levelUniqueName: function (value) {
            /* Returns the unique name of the level this member belongs to.
            returnType="string" the unique name of the level this member belongs to.
            */
        },
        hierarchyUniqueName: function (value) {
            /* Returns the unique name of the hierarchy that contains the level.
            returnType="string" the unique name of the hierarchy that contains the level.
            */
        },
        levelNumber: function (value) {
            /* Returns the distance of member parent level from the root of the level. Root level is zero (0)
            returnType="number" the distance of member parent level from the root of the level. Root level is zero (0)
            */
        },
        displayInfo: function (value) {
            /* A bitmap of the information projected by childCount, drilledDown and parentSameAsPrev properties.
            returnType="number" a bitmap of the information projected by childCount, drilledDown and parentSameAsPrev properties
            */
        },
        childCount: function (value) {
            /* Returns the count of children members this member has.
            returnType="number" the count of children members this member has.
            */
        },
        drilledDown: function (value) {
            /* Returns a value that indicates whether at least one child of this member appears on the axis, immediately following all occurrences of that member. This can be used by applications to display a "+" or a "-" next to the member. 
            returnType="bool" a value that indicates whether at least one child of this member appears on the axis, immediately following all occurrences of that member.
            */
        },
        parentSameAsPrev: function (value) {
            /* Returns a value that indicates whether the parent of this member is the same as the parent of the member preceding all occurrences of the current member.
            returnType="bool" a value that indicates whether the parent of this member is the same as the parent of the member preceding all occurrences of the current member.
            */
        },
        properties: function (value) {
            /* Returns a key value map of the members' properties. By default only 'PARENT_UNIQUE_NAME' and 'CHILDREN_CARDINALITY' properties are available.
            returnType="object" a key value map of the cell's properties.
            */
        }
    });

    /* Represents a data cell object within $.ig.OlapResult.
    */
    $.ig.OlapResultCell = $.ig.OlapResultCell || Class.extend({
        cellOrdinal: function (value) {
            /* Returns the position of the cell when cells are iterated row by row.
            returnType="number" the position of the cell when cells are iterated row by row.
            */
        },
        properties: function (value) {
            /* Returns a key value map of the cell's properties. Currently only 'Value' and 'FmtValue' properties are available.
            returnType="object" a key value map of the cell's properties.
            */
        }
    });
}));// REMOVE_FROM_COMBINED_FILES