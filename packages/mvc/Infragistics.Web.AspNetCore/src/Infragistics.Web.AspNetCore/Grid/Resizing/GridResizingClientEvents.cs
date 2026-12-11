namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Names of client events exposed by Grid Resizing (igGridResizing widget)
    /// </summary>
    public static class GridResizingClientEvents
    {
        /// <summary>
        /// Event fired before a resizing operation is executed.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridResizing widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.columnIndex to get the resized column index.
		/// Use ui.columnKey to get the resized column key.
		/// Use ui.desiredWidth to get the desired width(before min/max coercion) for the resized column.
		/// </summary>
		public const string ColumnResizing = "columnResizing";
		/// <summary> 
        /// Event fired after the resizing has been executed and results are rendered. 
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridResizing widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.columnIndex to get the resized column index.
		/// Use ui.columnKey to get the resized column key.
		/// Use ui.originalWidth to get the original column width.
		/// Use ui.newWidth to get the final column width after resizing.
		/// </summary>
        public const string ColumnResized = "columnResized";
    }
}