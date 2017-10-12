namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Names of client events exposed by Grid AppendRowsOnDemand (igGridAppendRowsOnDemand widget)
    /// </summary>
    public static class GridAppendRowsOnDemandClientEvents
    {
        /// <summary> 
        /// Event fired before the rows are requested from the remote endpoint.
        /// Return false in order to cancel requesting of rows.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridAppendRowsOnDemand.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.chunkIndex to get next chunk index.
        /// Use ui.chunkSize to get next chunk size.
        /// </summary>
        public const string RowsRequesting = "rowsRequesting";
        /// <summary>
        /// Event fired after the requested rows are returned from the remote endpoint, but before grid data rebinds. 
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridAppendRowsOnDemand.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.chunkIndex to get current chunk index.
        /// Use ui.chunkSize to get chunk size.
        /// Use ui.rows to get requested rows.
        /// </summary>
        public const string RowsRequested = "rowsRequested";
    }
}