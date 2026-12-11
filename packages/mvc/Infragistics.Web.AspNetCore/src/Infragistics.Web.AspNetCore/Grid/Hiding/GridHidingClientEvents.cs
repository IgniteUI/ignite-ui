namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Names of client events exposed by Grid Hiding (igGridHiding widget)
    /// </summary>
    public static class GridHidingClientEvents
    {
        /// <summary>
        /// Event fired before a hiding operation is executed.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridHiding widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.columnIndex to get the hidden column index. Has a value only if the column's key is a number.
		/// Use ui.columnKey to get the hidden column key. Has a value only if the column's key is a string.
        /// </summary>
		public const string columnHiding = "columnHiding";
		/// <summary>
		/// Event fired before a hiding operation is executed.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridHiding widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.columnKeys to get array of the hidden column keys.
        /// </summary>
		public const string multiColumnHiding = "multiColumnHiding";
		/// <summary>
		/// Event fired after the hiding has been executed and results are rendered.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridHiding widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.columnIndex to get the hidden column index. Has a value only if the column's key is a number.
		/// Use ui.columnKey to get the hidden column key. Has a value only if the column's key is a string.
        /// </summary>
		public const string columnHidden = "columnHidden";
		/// <summary>
		/// Event fired before a showing operation is executed.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridHiding widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.columnIndex to get the shown column index.
		/// Use ui.columnKey to get the shown column key.
        /// </summary>
		public const string columnShowing = "columnShowing";
		/// <summary>
		/// Event fired after the showing has been executed and results are rendered.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridHiding widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.columnIndex to get the shown column index.
		/// Use ui.columnKey to get the shown column key.
        /// </summary>
		public const string columnShown = "columnShown";
		/// <summary>
		/// Event fired before the column chooser is opened.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridHiding widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.columnChooserElement to get a reference to the Column Chooser element. This is a jQuery object.
        /// </summary>
		public const string columnChooserOpening = "columnChooserOpening";
		/// <summary>
		/// Event fired after the column chooser is already opened.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridHiding widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.columnChooserElement to get a reference to the Column Chooser element. This is a jQuery object.
        /// </summary>
		public const string columnChooserOpened = "columnChooserOpened";
		/// <summary>
		/// Event fired every time the column chooser changes its position.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridHiding widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.columnChooserElement to get a reference to the Column Chooser element. This is a jQuery object.
		/// Use ui.originalPosition to get the original position of the column chooser div as { top, left } object, relative to the page.
		/// Use ui.position to get the current position of the column chooser div as { top, left } object, relative to the page.
        /// </summary>
		public const string columnChooserMoving = "columnChooserMoving";
		/// <summary>
		/// Event fired before the column chooser is closed.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridHiding widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.columnChooserElement to get a reference to the Column Chooser element. This is a jQuery object.
        /// </summary>
		public const string columnChooserClosing = "columnChooserClosing";
		/// <summary>
		/// Event fired after the column chooser has been closed.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridHiding widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.columnChooserElement to get a reference to the Column Chooser element. This is a jQuery object.
        /// </summary>
		public const string columnChooserClosed = "columnChooserClosed";
		/// <summary>
		/// Event fired before the contents of the column chooser are rendered.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridHiding widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.columnChooserElement to get a reference to the Column Chooser element. This is a jQuery object.
        /// </summary>
		public const string columnChooserContentsRendering = "columnChooserContentsRendering";
		/// <summary>
		/// Event fired after the contents of the column chooser are rendered.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridHiding widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.columnChooserElement to get a reference to the Column Chooser element. This is a jQuery object.
        /// </summary>
		public const string columnChooserContentsRendered = "columnChooserContentsRendered";
		/// <summary>
		/// Event fired when button Apply in column chooser is clicked.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridHiding widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.columnChooserElement to get a reference to the Column Chooser element. This is a jQuery object.
		/// Use ui.columnsToShow to get array of columns identifiers which should be shown.
		/// Use ui.columnsToHide to get array of columns identifiers which should be hidden.
        /// </summary>
		public const string columnChooserButtonApplyClick = "columnChooserButtonApplyClick";
		/// <summary>
		/// Event fired when button Reset in column chooser is clicked.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridHiding widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.columnChooserElement to get a reference to the Column Chooser element. This is a jQuery object.
        /// </summary>
        public const string columnChooserButtonResetClick = "columnChooserButtonResetClick";
    }
}