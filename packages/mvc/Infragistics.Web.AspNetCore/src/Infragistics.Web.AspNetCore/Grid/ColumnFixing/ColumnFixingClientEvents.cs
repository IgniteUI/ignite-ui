namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Names of client events exposed by Grid Column Fixing (igGridColumnFixing widget)
    /// </summary>
    public static class ColumnFixingClientEvents
    {
        /// <summary>
        /// Event which is fired when column fixing operation is initiated.
        /// Use args.columnKey to get the column key of the column to be fixed.
        /// Use args.columnIndex to get the column index of the column to be fixed.
        /// Use args.owner to get a reference to the widget.
        /// </summary>
        public const string ColumnFixing = "columnFixing";
        /// <summary>
        /// Event which is fired when column fixing operation is finished.
        /// Use args.columnKey to get the column key of the fixed column.
        /// Use args.columnIndex to get the column index of the fixed column.
        /// Use args.owner to get a reference to the widget.
        /// </summary>
        public const string ColumnFixed = "columnFixed";
        /// <summary>
        /// Event which is fired when column unfixing operation is initiated.
        /// Use args.columnKey to get the column key of the column to be unfixed.
        /// Use args.columnIndex to get the column index of the column to be unfixed.
        /// Use args.owner to get a reference to the widget.
        /// </summary>
        public const string ColumnUnfixing = "columnUnfixing";
        /// <summary>
        /// Event which is fired when column unfixing operation is done.
        /// Use args.columnKey to get the column key of the unfixed column.
        /// Use args.columnIndex to get the column index of the unfixed column.
        /// Use args.owner to get a reference to the widget.
        /// </summary>
        public const string ColumnUnfixed = "columnUnfixed";
        /// <summary>
        /// Event which is fired when column fixing operation is initiated but sum of the width of the fixed columns container and width of the column to be fixed exceeds the grid width.
        /// Use args.columnKey to get the column key of the column to be fixed.
        /// Use args.columnIndex to get the column index of the column to be fixed.
        /// Use args.owner to get a reference to the widget.
        /// </summary>
        public const string ColumnFixingRefused = "columnFixingRefused";
    }
}