namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Names of client events exposed by Grid Paging (igGridPaging widget)
    /// </summary>
    public static class GridPagingClientEvents
    {
        /// <summary> 
        /// Event fired before the page index is changed.
		/// Return false in order to cancel page index changing.
		/// Function takes arguments evt and ui.
		/// Use ui.owner to get reference to igGridPaging.
		/// Use ui.owner.grid to get reference to igGrid.
		/// Use ui.currentPageIndex to get current page index.
		/// Use ui.newPageIndex to get new page index.
		/// </summary>
		public const string PageIndexChanging = "pageIndexChanging";
		/// <summary> 
        /// Event fired after the page index is changed, but before grid data rebinds. 
		/// Function takes arguments evt and ui.
		/// Use ui.owner to get reference to igGridPaging.
		/// Use ui.owner.grid to get reference to igGrid.
		/// Use ui.pageIndex to get current page index.
		/// </summary>
		public const string PageIndexChanged = "pageIndexChanged";
		/// <summary> 
        /// Event fired when the page size is about to be changed from the page size dropdown.
		/// Return false in order to cancel page size changing.			
		/// Function takes arguments evt and ui.
		/// Use ui.owner to get reference to igGridPaging.
		/// Use ui.owner.grid to get reference to igGrid.
		/// Use ui.currentPageSize to get current page size.
		/// Use ui.newPageSize to get new page size.
		/// </summary>
		public const string PageSizeChanging = "pageSizeChanging";
		/// <summary> 
        /// Event fired after the page size is changed from the page size dropdown. 
		/// Function takes arguments evt and ui.
		/// Use ui.owner to get reference to igGridPaging.
		/// Use ui.owner.grid to get reference to igGrid.
		/// Use ui.pageSize to get current page size.
		/// </summary>
		public const string PageSizeChanged = "pageSizeChanged";
		/// <summary> 
        /// Event fired before the pager footer is rendered (the whole area below the grid records). 
		/// Return false in order to cancel pager footer rendering.			
		/// Function takes arguments evt and ui.
		/// Use ui.owner to get reference to igGridPaging.
		/// Use ui.owner.grid to get reference to igGrid.
		/// Use ui.dataSource to get reference to grid's data source.
		/// </summary>
		public const string PagerRendering = "pagerRendering";
		/// <summary> 
        /// Event fired after the pager footer is rendered. 
		/// Function takes arguments evt and ui.
		/// Use ui.owner to get reference to igGridPaging.
		/// Use ui.owner.grid to get reference to igGrid.
		/// Use ui.dataSource to get reference to grid's data source.
		/// </summary>
        public const string PagerRendered = "pagerRendered";
    }
}