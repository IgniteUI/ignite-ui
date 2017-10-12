namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Names of client events exposed by PivotGrid (igPivotGrid widget)
    /// </summary>
    public static class PivotGridClientEvents
    {
        /// <summary>
        /// Event which is raised after the data source has initialized.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to get a reference to the pivot grid.<br></br>
        /// Use ui.dataSource to get a reference to the data source.<br></br>
        /// Use ui.error to see if an error has occured during initialization.<br></br>
        /// Use ui.metadataTreeRoot to get a reference to the root of the data source metatadata root item.
        /// </summary>
        public const string DataSourceInitialized = "dataSourceInitialized";

        /// <summary>
        /// Event which is raised after the data source has updated.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to get a reference to the pivot grid.<br></br>
        /// Use ui.dataSource to get a reference to the data source.<br></br>
        /// Use ui.error to see if an error has occured during update.<br></br>
        /// Use ui.result to get the result of the update operation.
        /// </summary>
        public const string DataSourceUpdated = "dataSourceUpdated";

        /// <summary>
        /// Event which is raised after the headers have been rendered.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to get a reference to the pivot grid.<br></br>
        /// Use ui.grid to get a reference to the igGrid widget, which holds the headers.<br></br>
        /// Use ui.table to get a reference to the headers table DOM element.
        /// </summary>
        public const string PivotGridHeadersRendered = "pivotGridHeadersRendered";

        /// <summary>
        /// Event which is raised after the whole grid widget has been rendered (including headers, footers, etc.).<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to get a reference to the pivot grid.<br></br>
        /// Use ui.grid to get a reference to the igGrid widget, which holds the headers.
        /// </summary>
        public const string PivotGridRendered = "pivotGridRendered";

        /// <summary>
        /// Event which is raised before the expand of the tuple member.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to get a reference to the pivot grid.<br></br>
        /// Use ui.dataSource to get a reference to the data source.<br></br>
        /// Use ui.axisName to get the name of axis, which holds the member and the tuple.<br></br>
        /// Use ui.memberIndex to get the index of the member in the axis.<br></br>
        /// Use ui.tupleIndex to get the index of the tuple in the member.
        /// </summary>
        public const string TupleMemberExpanding = "tupleMemberExpanding";

        /// <summary>
        /// Event which is raised after the expand of the tuple member.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to get a reference to the pivot grid.<br></br>
        /// Use ui.dataSource to get a reference to the data source.<br></br>
        /// Use ui.axisName to get the name of axis, which holds the member and the tuple.<br></br>
        /// Use ui.memberIndex to get the index of the member in the axis.<br></br>
        /// Use ui.tupleIndex to get the index of the tuple in the member.
        /// </summary>
        public const string TupleMemberExpanded = "tupleMemberExpanded";

        /// <summary>
        /// Event which is raised before the collapse of the tuple member.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to get a reference to the pivot grid.<br></br>
        /// Use ui.dataSource to get a reference to the data source.<br></br>
        /// Use ui.axisName to get the name of axis, which holds the member and the tuple.<br></br>
        /// Use ui.memberIndex to get the index of the member in the axis.<br></br>
        /// Use ui.tupleIndex to get the index of the tuple in the member.
        /// </summary>
        public const string TupleMemberCollapsing = "tupleMemberCollapsing";

        /// <summary>
        /// Event which is raised after the collapse of the tuple member.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to get a reference to the pivot grid.<br></br>
        /// Use ui.dataSource to get a reference to the data source.<br></br>
        /// Use ui.axisName to get the name of axis, which holds the member and the tuple.<br></br>
        /// Use ui.memberIndex to get the index of the member in the axis.<br></br>
        /// Use ui.tupleIndex to get the index of the tuple in the member.
        /// </summary>
        public const string TupleMemberCollapsed = "tupleMemberCollapsed";

        /// <summary>
        /// Event which is raised before the sorting of the columns.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to get a reference to the pivot grid.<br></br>
        /// Use ui.sortDirections to get an array of the tuple indices and sort directions that will be used.
        /// </summary>
        public const string Sorting = "sorting";

        /// <summary>
        /// Event which is raised after the sorting of the columns.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to get a reference to the pivot grid.<br></br>
        /// Use ui.sortDirections to get an array of the tuple indices and sort directions that were passed to the table view.<br></br>
        /// Use ui.appliedSortDirections to get an array of the tuple indices and sort directions that were actually applied to the table view.
        /// </summary>
        public const string Sorted = "sorted";

        /// <summary>
        /// Event which is raised before the sorting of the headers.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to get a reference to the pivot grid.<br></br>
        /// Use ui.owner to get a reference to the pivot grid.<br></br>
        /// Use ui.levelSortDirections to get an array of the level names and sort directions that will be used.
        /// </summary>
        public const string HeadersSorting = "headersSorting";

        /// <summary>
        /// Event which is raised after the sorting of the headers.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to get a reference to the pivot grid.<br></br>
        /// Use ui.levelSortDirections to get an array of the level names and sort directions that were used.<br></br>
        /// Use ui.appliedLevelSortDirections to get an array of the level names and sort directions that were actually applied to the table view.
        /// </summary>
        public const string HeadersSorted = "headersSorted";

        /// <summary>
        /// Event which is raised on drag start.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.metadata	to get a reference to the data.<br></br>
        /// Use ui.helper to get a reference to the helper.<br></br>
        /// Use ui.offset to get a reference to the offset.<br></br>
        /// Use ui.originalPosition to get a reference to the original position of the draggable element.<br></br>
        /// Use ui.position to get a reference to the current position of the draggable element.
        /// </summary>
        public const string DragStart = "dragStart";

        /// <summary>
        /// Event which is raised on drag.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.metadata	to get a reference to the data.<br></br>
        /// Use ui.helper to get a reference to the helper.<br></br>
        /// Use ui.offset to get a reference to the offset.<br></br>
        /// Use ui.originalPosition to get a reference to the original position of the draggable element.<br></br>
        /// Use ui.position to get a reference to the current position of the draggable element.
        /// </summary>
        public const string Drag = "drag";

        /// <summary>
        /// Event which is raised on drag stop.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.helper to get a reference to the helper.<br></br>
        /// Use ui.offset to get a reference to the offset.<br></br>
        /// Use ui.originalPosition to get a reference to the original position of the draggable element.<br></br>
        /// Use ui.position to get a reference to the current position of the draggable element.
        /// </summary>
        public const string DragStop = "dragStop";

        /// <summary>
        /// Event which is raised before a metadata item drop.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.targetElement for a reference to the drop target.<br></br>
        /// Use ui.draggedElement for a reference to the metadata item element.<br></br>
        /// Use ui.metadata	to get a reference to the data.<br></br>
        /// Use ui.metadataIndex to get the index at which the metadata will be inserted.<br></br>
        /// Use ui.helper to get a reference to the helper.<br></br>
        /// Use ui.offset to get a reference to the offset.<br></br>
        /// Use ui.position to get a reference to the current position of the draggable element.
        /// </summary>
        public const string MetadataDropping = "metadataDropping";

        /// <summary>
        /// Event which is raised after a metadata item drop.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.targetElement for a reference to the drop target.<br></br>
        /// Use ui.draggedElement for a reference to the metadata item element.<br></br>
        /// Use ui.metadata	to get a reference to the data.<br></br>
        /// Use ui.metadataIndex to get the index at which the metadata will be inserted.<br></br>
        /// Use ui.helper to get a reference to the helper.<br></br>
        /// Use ui.offset to get a reference to the offset.<br></br>
        /// Use ui.position to get a reference to the current position of the draggable element.
        /// </summary>
        public const string MetadataDropped = "metadataDropped";

        /// <summary>
        /// Event which is raised before a metadata item is removed when the user clicks the close icon.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.targetElement for a reference to the dragged element.<br></br>
        /// Use ui.metadata	to get a reference to the data.
        /// </summary>
        public const string MetadataRemoving = "metadataRemoving";

        /// <summary>
        /// Event which is raised after a metadata item is removed when the user clicks the close icon.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.metadata	to get a reference to the data.
        /// </summary>
        public const string MetadataRemoved = "metadataRemoved";

        /// <summary>
        /// Event which is raised before the filter members drop down opens.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.hierarchy for a reference to the hierarchy.
        /// </summary>
        public const string FilterDropDownOpening = "filterDropDownOpening";

        /// <summary>
        /// Event which is raised after the filter members drop down opens.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.hierarchy for a reference to the hierarchy.<br></br>
        /// Use ui.dropDownElement for a reference to the drop down.
        /// </summary>
        public const string FilterDropDownOpened = "filterDropDownOpened";

        /// <summary>
        /// Event which is raised after the filter members are loaded.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.rootFilterMembers for a collection with the root filter members.
        /// </summary>
        public const string FilterMembersLoaded = "filterMembersLoaded";

        /// <summary>
        /// Event which is raised after the OK button in the filter members drop down is clicked.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.hierarchy for a reference to the hierarchy.<br></br>
        /// Use ui.filterMembers for a collection with the selected filter members. If all filter members are selected the collection will be empty.<br></br>
        /// Use ui.dropDownElement for a reference to the drop down.
        /// </summary>
        public const string FilterDropDownOk = "filterDropDownOk";

        /// <summary>
        /// Event which is raised before the filter members drop down closes.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.hierarchy for a reference to the hierarchy.<br></br>
        /// Use ui.dropDownElement for a reference to the drop down.
        /// </summary>
        public const string filterDropDownClosing = "filterDropDownClosing";

        /// <summary>
        /// Event which is raised after the filter members drop down closes.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.hierarchy for a reference to the hierarchy.
        /// </summary>
        public const string FilterDropDownClosed = "filterDropDownClosed";
    }
}