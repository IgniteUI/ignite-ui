namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Names of client events exposed by Grid Multi-column Headers (igGridMultiColumnHeaders widget)
    /// </summary>
    public static class GridMultiColumnHeadersClientEvents
    {
        /// <summary>
        /// Event fired before a group collapsing operation is executed.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridMultiColumnHeaders widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.column to get the column object for the current group that is collapsing.
        /// Use ui.element to get a reference to the jQuery object for the column being collapsing (th).
        /// </summary>
        public const string GroupCollapsing = "groupCollapsing";

        /// <summary>
        /// Event fired after the group collapsing has been executed and results are rendered.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridMultiColumnHeaders widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.column to get the column object for the current group that is collapsed.
        /// Use ui.element to get a reference to the jQuery object for the column being collapsed (th).
        /// </summary>
        public const string GroupCollapsed = "groupCollapsed";

        /// <summary>
        /// Event fired before a group expanding operation is executed.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridMultiColumnHeaders widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.column to get the column object for the current group that is expanding.
        /// Use ui.element to get a reference to the jQuery object for the column being expanded (th).
        /// </summary>
        public const string GroupExpanding = "groupExpanding";

        /// <summary>
        /// Event fired after the group expanding has been executed and results are rendered.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridMultiColumnHeaders widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.column to get the column object for the current group that is expanded.
        /// Use ui.element to get a reference to the jQuery object for the column being expanded (th).
        /// </summary>
        public const string GroupExpanded = "groupExpanded";
    }
}