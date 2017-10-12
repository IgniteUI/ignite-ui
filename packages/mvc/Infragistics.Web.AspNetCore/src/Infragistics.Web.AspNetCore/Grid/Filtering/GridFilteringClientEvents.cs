namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Names of client events exposed by Grid Filtering (igGridFiltering widget)
    /// </summary>
    public static class GridFilteringClientEvents
    {
        /// <summary>
        /// Event fired before a filtering operation is executed (remote request or local). 
        /// Return false in order to cancel filtering operation.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.columnIndex to get column index.
        /// Use ui.columnKey to get column key.
        /// </summary>
        public const string DataFiltering = "dataFiltering";
        /// <summary>
        /// Event fired after the filtering has been executed and results are rendered.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.columnIndex to get column index.
        /// Use ui.columnKey to get column key.
        /// </summary>
        public const string DataFiltered = "dataFiltered";
        /// <summary>
        /// Event fired before the filter dropdown is opened for a specific column. 
        /// Return false in order to cancel dropdown opening.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dropDown to get reference to dropdown DOM element.
        /// </summary>
        public const string DropDownOpening = "dropDownOpening";
        /// <summary>
        /// Event fired after the filter dropdown is opened for a specific column. 
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dropDown to get reference to dropdown DOM element.
        /// </summary>
        public const string DropDownOpened = "dropDownOpened";
        /// <summary>
        /// Event fired before the filter dropdown starts closing. 
        /// Return false in order to cancel dropdown closing.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dropDown to get reference to dropdown DOM element.
        /// </summary>
        public const string DropDownClosing = "dropDownClosing";
        /// <summary>
        /// Event fired after a filter column dropdown is completely closed. 
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dropDown to get reference to dropdown DOM element.
        /// </summary>
        public const string DropDownClosed = "dropDownClosed";
        /// <summary>
        /// Event fired before the advanced filtering dialog is opened.
        /// Return false in order to cancel filter dialog opening.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dialog to get reference to filtering dialog DOM element.
        /// </summary>
        public const string FilterDialogOpening = "filterDialogOpening";
        /// <summary>
        /// Event fired after the advanced filter dialog is already opened.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dialog to get reference to filtering dialog DOM element.
        /// </summary>
        public const string FilterDialogOpened = "filterDialogOpened";
        /// <summary>
        /// Event fired every time the advanced filter dialog changes its position.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dialog to get reference to filtering dialog DOM element.
        /// </summary>
        public const string FilterDialogMoving = "filterDialogMoving";
        /// <summary>
        /// Event fired before a filter row is added to the advanced filter dialog.
        /// Return false in order to cancel filter adding to the advanced filtering dialog.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.filtersTableBody to get reference to filters table body DOM element.
        /// </summary>
        public const string FilterDialogFilterAdding = "filterDialogFilterAdding";
        /// <summary>
        /// Event fired after a filter row is added to the advanced filter dialog.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.filter to get reference to filters table row DOM element.	
        /// </summary>
        public const string FilterDialogFilterAdded = "filterDialogFilterAdded";
        /// <summary>
        /// Event fired before the advanced filter dialog is closed. 
        /// Return false in order to cancel filtering dialog closing.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// </summary>
        public const string FilterDialogClosing = "filterDialogClosing";
        /// <summary>
        /// Event fired after the advanced filter dialog has been closed.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// </summary>
        public const string FilterDialogClosed = "filterDialogClosed";
        /// <summary>
        /// Event fired before the contents of the advanced filter dialog are rendered. 
        /// Return false in order to cancel filtering dialog rendering.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dialogElement to get reference to filtering dialog DOM element.	
        /// </summary>
        public const string FilterDialogContentsRendering = "filterDialogContentsRendering";
        /// <summary>
        /// Event fired after the contents of the advanced filter dialog are rendered.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dialogElement to get reference to filtering dialog DOM element.
        /// </summary>
        public const string FilterDialogContentsRendered = "filterDialogContentsRendered";
        /// <summary>
        /// Event fired when the OK button in the advanced filter dialog is pressed. 
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dialog to get reference to filtering dialog DOM element.
        /// </summary>
        public const string FilterDialogFiltering = "filterDialogFiltering";
    }
}