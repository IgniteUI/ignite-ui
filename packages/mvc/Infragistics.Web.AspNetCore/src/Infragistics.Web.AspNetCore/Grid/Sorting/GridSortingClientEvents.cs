namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Names of client events exposed by Grid Sorting (igGridSorting widget)
    /// </summary>
    public static class GridSortingClientEvents
    {
        /// <summary>
        /// Event fired before sorting is invoked for a certain column.
		/// Return false in order to cancel column sorting.
		/// Function takes arguments evt and ui.
		/// Use ui.owner to get reference to igGridSorting.
		/// Use ui.owner.grid to get reference to igGrid.
		/// Use ui.columnKey to get column key.
		/// Use ui.direction to get sorting direction.
		/// </summary>
		public const string ColumnSorting = "columnSorting";
		/// <summary>
        /// Event fired after the column has already been sorted and data - re-rendered.
		/// Function takes arguments evt and ui.
		/// Use ui.owner to get reference to igGridSorting.
		/// Use ui.owner.grid to get reference to igGrid.
		/// Use ui.columnKey to get column key.
		/// Use ui.direction to get sorting direction.
		/// </summary>
		public const string ColumnSorted = "columnSorted";
		/// <summary>
        /// Event fired before the modal dialog is opened.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridSorting widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.columnChooserElement to get a reference to the modal dialog element. This is a jQuery object.
		/// </summary>
		public const string ModalDialogOpening = "modalDialogOpening";
		/// <summary>
        /// Event fired after the modal dialog is already opened.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridSorting widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
		/// </summary>
		public const string ModalDialogOpened = "modalDialogOpened";
		/// <summary>
        /// Event fired every time the modal dialog changes its position.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridSorting widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
		/// Use ui.originalPosition to get the original position of the modal dialog div as { top, left } object, relative to the page.
		/// Use ui.position to get the current position of the modal dialog div as { top, left } object, relative to the page.
		/// </summary>
		public const string ModalDialogMoving = "modalDialogMoving";
		/// <summary>
        /// Event fired before the modal dialog is closed.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridSorting widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
		/// </summary>
		public const string ModalDialogClosing = "modalDialogClosing";
		/// <summary>
        /// Event fired after the modal dialog has been closed.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridSorting widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
		/// </summary>
		public const string ModalDialogClosed = "modalDialogClosed";
		/// <summary>
        /// Event fired before the contents of the modal dialog are rendered.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridSorting widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
		/// </summary>
		public const string ModalDialogContentsRendering = "modalDialogContentsRendering";
		/// <summary>
        /// Event fired after the contents of the modal dialog are rendered.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridSorting widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
		/// </summary>
		public const string ModalDialogContentsRendered = "modalDialogContentsRendered";
		/// <summary>
        /// Event fired when sorting of column is changed in modal dialog. Column should be sorted.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridSorting widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
		/// Use ui.columnKey to get the column key.
		/// Use ui.isAsc to get whether column should be ascending or not. If true it should be ascending.
		/// </summary>
		public const string ModalDialogSortingChanged = "modalDialogSortingChanged";
		/// <summary>
        /// Event fired when button to unsort column is clicked in modal dialog.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridSorting widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
		/// Use ui.columnKey to get the column key.
		/// </summary>
		public const string ModalDialogButtonUnsortClick = "modalDialogButtonUnsortClick";
		/// <summary>
        /// Event fired when column(which is not sorted) is clicked to be sorted in modal dialog.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridSorting widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
		/// Use ui.columnKey to get the column key.
		/// </summary>
		public const string ModalDialogSortClick = "modalDialogSortClick";
		/// <summary>
        /// Event fired when button Apply in modal dialog is clicked.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridSorting widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
		/// Use ui.columnsToSort to get array of columns which should be sorted - array of objects of sort order - Asc/Desc and columnIdentifier.
		/// </summary>
		public const string ModalDialogButtonApplyClick = "modalDialogButtonApplyClick";
		/// <summary>
        /// Event fired when the button to reset sorting is clicked. 
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridSorting widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
		/// </summary>
        public const string ModalDialogButtonResetClick = "modalDialogButtonResetClick";
    }
}