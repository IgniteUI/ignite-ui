#region usings
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;
using System.Web;
using System.Text;
#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region GridPaging
    /// <summary>
    /// defines options for the GridPaging feature
    /// </summary>
    public class GridPaging : GridInheritableFeature
    {
        #region Constants
        /// <summary>
        /// default page size
        /// </summary>
        public const int DEFAULT_PAGE_SIZE = 25;
        /// <summary>
        /// default number of visible pages
        /// </summary>
        public const int DEFAULT_VISIBLE_PAGES = 5;
        /// <summary>
        /// default number of pages, above which the rendering will switch from page links to a dropdown from which the end user can choose a page index
        /// </summary>
        public const int DEFAULT_PAGE_COUNT_LIMIT = 10;
        /// <summary>
        /// property name in the response which holds the total number of pages in the data source on the backend 
        /// </summary>
        public const string RECORD_COUNT_KEY = "TotalRecordsCount";
        /// <summary>
        /// key used to encode the current page index in the GET request 
        /// </summary>
        public const string PAGE_INDEX_KEY = "page";
        /// <summary>
        /// key used to encode the current page size in the GET request
        /// </summary>
        public const string PAGE_SIZE_KEY = "pageSize";
        #endregion // Constants

        #region Constructor
        /// <summary>
        /// initializes the grid paging feature with default values 
        /// </summary>
        public GridPaging()
        {
            //this.PageSize = GridPaging.DEFAULT_PAGE_SIZE;
            //this.PageIndex = 0;
           // this.Type = 0;
          //  this.Type = OpType.Remote;
           // this.ShowPageSizeDropDown = true;
           // this.ShowPagerRecordsLabel = true;
           // this.VisiblePages = GridPaging.DEFAULT_VISIBLE_PAGES;
           // this.PageCountLimit = GridPaging.DEFAULT_PAGE_COUNT_LIMIT;
           // this.ShowFirstLastPages = true;
           // this.ShowPrevNextPages = true;

            this.RecordCountKey = GridPaging.RECORD_COUNT_KEY;
            this.PageIndexUrlKey = GridPaging.PAGE_INDEX_KEY;
            this.PageSizeUrlKey = GridPaging.PAGE_SIZE_KEY;

            SetString("name", "Paging");
        }
        #endregion // GridPaging

        #region Public Properties
        /// <summary>
        /// Page Size
        /// </summary>
        public int? PageSize 
        {
            get { return GetInt("pageSize"); }
            set { SetInt("pageSize", value); }
        }

        /// <summary>
        /// Record Count Key (JSON prop)
        /// </summary>
        internal string RecordCountKey 
        {
            get { return GetString("recordCountKey"); }
            set { SetString("recordCountKey", value); }
        }

        /// <summary>
        /// url key for page size
        /// </summary>
        internal string PageSizeUrlKey 
        {
            get { return GetString("pageSizeUrlKey"); }
            set { SetString("pageSizeUrlKey", value); }
        }

        /// <summary>
        /// url key for page index 
        /// </summary>
        internal string PageIndexUrlKey 
        {
            get { return GetString("pageIndexUrlKey"); }
            set { SetString("pageIndexUrlKey", value); }
        }

        /// <summary>
        /// Current Page Index
        /// </summary>
        public int? CurrentPageIndex 
        {
            get { return GetInt("currentPageIndex"); }
            set { SetInt("currentPageIndex", value); }
        }

        /// <summary>
        /// paging type - local or remote
        /// </summary>
        public OpType? Type 
        {
            get { return GetString("type") == null ? null : (OpType?) Enum.Parse(typeof(OpType), GetString("type"), true); }
            set { SetString("type", value == null ? null : value.ToString().ToLower()); }
        }

        /// <summary>
        /// enables / disables the pagesize dropdown from where the end user can change the number of records per page 
        /// </summary>
        public bool? ShowPageSizeDropDown 
        {
            get { return GetBool("showPageSizeDropDown"); }
            set { SetBool("showPageSizeDropDown", value); }
        }

        /// <summary>
        /// label in front of the page size dropdown
        /// </summary>
        public string PageSizeDropDownLabel 
        {
            get { return GetString("pageSizeDropDownLabel"); }
            set { SetString("pageSizeDropDownLabel", value); }
        }

        /// <summary>
        /// trailing label for the page size dropdown 
        /// </summary>
        public string PageSizeDropDownTrailingLabel 
        {
            get { return GetString("pageSizeDropDownTrailingLabel"); }
            set { SetString("pageSizeDropDownTrailingLabel", value); }
        }

        /// <summary>
        /// location of the page size dropdown. Accepted values are "above" and "inpager"
        /// </summary>
        public string PageSizeDropDownLocation 
        {
            get { return GetString("pageSizeDropDownLocation"); }
            set { SetString("pageSizeDropDownLocation", value); }
        }

        /// <summary>
        /// enables / disables a summary records label that will be shown on the left side of the paging area
        /// </summary>
        public bool? ShowPagerRecordsLabel 
        {
            get { return GetBool("showPagerRecordsLabel"); }
            set { SetBool("showPagerRecordsLabel", value); }
        }

        /// <summary>
        /// custom template for the pager records label
        /// </summary>
        public string PagerRecordsLabelTemplate 
        {
            get { return GetString("pagerRecordsLabelTemplate"); }
            set { SetString("pagerRecordsLabelTemplate", value); }
        }

        /// <summary>
        /// text for teh previous page label 
        /// </summary>
        public string PrevPageLabelText 
        {
            get { return GetString("prevPageLabelText"); }
            set { SetString("prevPageLabelText", value); }
        }

        /// <summary>
        /// text for the next page label
        /// </summary>
        public string NextPageLabelText 
        {
            get { return GetString("nextPageLabelText"); }
            set { SetString("nextPageLabelText", value); }
        }

        /// <summary>
        /// text for the first page label
        /// </summary>
        public string FirstPageLabelText 
        {
            get { return GetString("firstPageLabelText"); }
            set { SetString("firstPageLabelText", value); }
        }

        /// <summary>
        /// text for the last page label 
        /// </summary>
        public string LastPageLabelText 
        {
            get { return GetString("lastPageLabelText"); }
            set { SetString("lastPageLabelText", value); }
        }
        /// <summary>
        /// enables / disables rendering of teh first and last page buttons (Default is true)
        /// </summary>
        public bool? ShowFirstLastPages 
        {
            get { return GetBool("showFirstLastPages"); }
            set { SetBool("showFirstLastPages", value); }
        }
        /// <summary>
        /// enables / disables rendering of the previois and next page buttons 
        /// </summary>
        public bool? ShowPrevNextPages 
        {
            get { return GetBool("showPrevNextPages"); }
            set { SetBool("showPrevNextPages", value); }
        }
        /// <summary>
        /// leading label in front of the dropdown from where the page index can be changed
        /// </summary>
        public string CurrentPageDropDownLeadingLabel 
        {
            get { return GetString("currentPageDropDownLeadingLabel"); }
            set { SetString("currentPageDropDownLeadingLabel", value); }
        }
        /// <summary>
        /// trailing label from where the page index can be changed. Usage: "of ${count}"
        /// </summary>
        public string CurrentPageDropDownTrailingLabel 
        {
            get { return GetString("currentPageDropDownTrailingLabel"); }
            set { SetString("currentPageDropDownTrailingLabel", value); }
        }   
        /// <summary>
        /// tooltip for the page index dropdown 
        /// </summary>
        public string CurrentPageDropDownTooltip 
        {
            get { return GetString("currentPageDropDownTooltip"); }
            set { SetString("currentPageDropDownTooltip", value); }
        }
        /// <summary>
        /// tooltip for the page size dropdown 
        /// </summary>
        public string PageSizeDropDownTooltip 
        {
            get { return GetString("pageSizeDropDownTooltip"); }
            set { SetString("pageSizeDropDownTooltip", value); }
        }
        /// <summary>
        /// tooltip for the pager records label 
        /// </summary>
        public string PagerRecordsLabelTooltip 
        {
            get { return GetString("pagerRecordsLabelTooltip"); }
            set { SetString("pagerRecordsLabelTooltip", value); }
        }
        /// <summary>
        /// tooltip for the previous page button 
        /// </summary>
        public string PrevPageTooltip 
        {
            get { return GetString("prevPageTooltip"); }
            set { SetString("prevPageTooltip", value); }
        }
        /// <summary>
        /// tooltip for the next page button 
        /// </summary>
        public string NextPageTooltip 
        {
            get { return GetString("nextPageTooltip"); }
            set { SetString("nextPageTooltip", value); }
        }
        /// <summary>
        /// tooltip for the first page button 
        /// </summary>
        public string FirstPageTooltip 
        {
            get { return GetString("firstPageTooltip"); }
            set { SetString("firstPageTooltip", value); }
        }
        /// <summary>
        /// tooltip for the last page button 
        /// </summary>
        public string LastPageTooltip 
        {
            get { return GetString("lastPageTooltip"); }
            set { SetString("lastPageTooltip", value); }
        }
        /// <summary>
        /// tooltip format for the page list item. Follows jQuery templating conventions. Usage: "page ${index}"
        /// </summary>
        public string PageTooltipFormat 
        {
            get { return GetString("pageTooltipFormat"); }
            set { SetString("pageTooltipFormat", value); }
        }
        /// <summary>
        /// a list of page sizes that will fill the page size dropdown 
        /// </summary>
        public List<int> PageSizeList 
        {
            get { return GetIEnumerable<List<int>>("pageSizeList"); }
            set { SetIEnumerable("pageSizeList", value); }
        }
        /// <summary>
        /// if this number of pages exceeds the given value, a dropdown will be rendered instead of a list of page links 
        /// </summary>
        public int? PageCountLimit 
        {
            get { return GetInt("pageCountLimit"); }
            set { SetInt("pageCountLimit", value); }
        }
        /// <summary>
        /// number of page links that will be visible at once, if this number is exceeded, the mode is changed to QuickPages
        /// </summary>
        public int? VisiblePageCount
        {
            get { return GetInt("visiblePageCount"); }
            set { SetInt("visiblePageCount", value); }
        }

        /// <summary>
        /// total number of records in the data source 
        /// </summary>
		internal int? TotalRecordsCount
		{
			get { return GetInt("totalRecordsCount"); }
			set { SetInt("totalRecordsCount", value); }
		}
        /// <summary>
        /// dropdown width for page size and page index dropdowns
        /// </summary>
        public string DefaultDropDownWidth
        {
            get { return GetString("defaultDropDownWidth"); }
            set { SetString("defaultDropDownWidth", value); }
        }
		/// <summary>
		/// Enables / disables paging persistence between states
		/// </summary>
		public bool? Persist
		{
			get { return GetBool("persist"); }
			set { SetBool("persist", value); }
		}
        #endregion

        /*
        #region Render Options
        /// <summary>
        /// appends paging options to the initialization code for igGrid (in JSON format)
        /// </summary>
        /// <param name="builder"></param>
        public override void RenderOptions(StringBuilder builder)
        {
            builder.Append("pageSize: " + this.PageSize + ",");
            if (!string.IsNullOrEmpty(this.RecordCountKey))
            {
                builder.Append("recordCountKey: '" + this.RecordCountKey + "',");
            }
            if (!string.IsNullOrEmpty(this.PageSizeUrlKey))
            {
                builder.Append("pageSizeUrlKey: '" + this.PageSizeUrlKey + "',");
            }
            if (!string.IsNullOrEmpty(this.PageIndexUrlKey))
            {
                builder.Append("pageIndexUrlKey: '" + this.PageIndexUrlKey + "',");
            }
            builder.Append("pageIndex: " + this.PageIndex + ",");
            builder.Append("type: " + (this.Type == OpType.Local ? "'local'" : "'remote'") + ",");
            builder.Append("showPageSizeDropDown: " + this.ShowPageSizeDropDown.ToString().ToLower() + ",");
            if (!string.IsNullOrEmpty(this.PageSizeDropDownLabel))
            {
                builder.Append("pageSizeDropDownLabel: '" + this.PageSizeDropDownLabel + "',");
            }
            if (!string.IsNullOrEmpty(this.PageSizeDropDownTrailingLabel))
            {
                builder.Append("pageSizeDropDownTrailingLabel: '" + this.PageSizeDropDownTrailingLabel + "',");
            }
            if (!string.IsNullOrEmpty(this.PageSizeDropDownLocation))
            {
                builder.Append("pageSizeDropDownLocation: '" + this.PageSizeDropDownLocation + "',");
            }
            builder.Append("showPagerRecordsLabel: '" + this.ShowPagerRecordsLabel.ToString().ToLower() + "',");

            if (!string.IsNullOrEmpty(this.PagerRecordsLabelTemplate))
            {
                builder.Append("pagerRecordsLabelTemplate: '" + this.PagerRecordsLabelTemplate + "',");
            }

            if (!string.IsNullOrEmpty(this.PrevPageLabelText))
            {
                builder.Append("prevPageLabelText: '" + this.PrevPageLabelText + "',");
            }

            if (!string.IsNullOrEmpty(this.NextPageLabelText))
            {
                builder.Append("nextPageLabelText: '" + this.NextPageLabelText + "',");
            }

            if (!string.IsNullOrEmpty(this.FirstPageLabelText))
            {
                builder.Append("firstPageLabelText: '" + this.FirstPageLabelText + "',");
            }

            if (!string.IsNullOrEmpty(this.LastPageLabelText))
            {
                builder.Append("lastPageLabelText: '" + this.LastPageLabelText + "',");
            }
            builder.Append("showFirstLastPages: " + this.ShowFirstLastPages.ToString().ToLower() + ",");
            builder.Append("showPrevNextPages: " + this.ShowPrevNextPages.ToString().ToLower() + ",");

            if (!string.IsNullOrEmpty(this.PageDropDownLeadingLabel))
            {
                builder.Append("pageDropDownLeadingLabel: '" + this.PageDropDownLeadingLabel + "',");
            }

            if (!string.IsNullOrEmpty(this.PageDropDownTrailingLabel))
            {
                builder.Append("pageDropDownTrailingLabel: '" + this.PageDropDownTrailingLabel + "',");
            }

            if (!string.IsNullOrEmpty(this.PageDropDownTooltip))
            {
                builder.Append("pageDropDownTooltip: '" + this.PageDropDownTooltip + "',");
            }

            if (!string.IsNullOrEmpty(this.PageSizeDropDownTooltip))
            {
                builder.Append("pageSizeDropDownTooltip: '" + this.PageSizeDropDownTooltip + "',");
            }

            if (!string.IsNullOrEmpty(this.PagerRecordsLabelTooltip))
            {
                builder.Append("pagerRecordsLabelTooltip: '" + this.PagerRecordsLabelTooltip + "',");
            }

            if (!string.IsNullOrEmpty(this.PrevPageTooltip))
            {
                builder.Append("prevPageTooltip: '" + this.PrevPageTooltip + "',");
            }

            if (!string.IsNullOrEmpty(this.NextPageTooltip))
            {
                builder.Append("nextPageTooltip: '" + this.NextPageTooltip + "',");
            }

            if (!string.IsNullOrEmpty(this.FirstPageTooltip))
            {
                builder.Append("firstPageTooltip: '" + this.FirstPageTooltip + "',");
            }

            if (!string.IsNullOrEmpty(this.LastPageTooltip))
            {
                builder.Append("lastPageTooltip: '" + this.LastPageTooltip + "',");
            }


            if (!string.IsNullOrEmpty(this.PageTooltipFormat))
            {
                builder.Append("pageTooltipFormat: '" + this.PageTooltipFormat + "',");
            }

            builder.Append("pageCountLimit: '" + this.PageCountLimit + "',");
            builder.Append("visiblePageCount: '" + this.VisiblePages + "'");
        }
        #endregion //RenderOptions
         * 
         */

        #region TransformDataSource
        /// <summary>
        /// applies Skip, Take and Count on the IQueryable
        /// </summary>
        /// <param name="queryString"></param>
        /// <param name="grid"></param>
        /// <param name="queryable"></param>
        public override void TransformDataSource(NameValueCollection queryString, IGridModel grid, out IQueryable queryable)
        {
			int pageIndex = 0;
			int pageSize = (this.PageSize == null) ? GridPaging.DEFAULT_PAGE_SIZE : (int)this.PageSize;
			string layout = queryString["layout"];
			bool isRemotelyCall = false;
			// M.H. 2 Nov 2012 Fix for bug #125889
			if (queryString[this.PageIndexUrlKey] != null && queryString[this.PageSizeUrlKey] != null && !((layout == null && grid is IGridColumnLayoutModel)
				|| (layout != null && grid is IGridColumnLayoutModel && layout != ((IGridColumnLayoutModel)grid).Key)))
			{
				isRemotelyCall = true;
				pageIndex = int.Parse(queryString[this.PageIndexUrlKey]);
				pageSize = int.Parse(queryString[this.PageSizeUrlKey]);
			}

            // do not page on the server-side backend, if paging is local 
            //A.T. 28 March 2011 - fix for bug #49543
			// L.A. 25 September 2012 - fixing bug #122545
			// No records are shown on pages other than the first when the paging type is not defined explicitly and there is defined page size
			// M.H. 2 Nov 2012 Fix for bug #125889 - how to detect remote paging -  using datasourceurl
			if (this.Type == OpType.Local || (this.Type == null && !isRemotelyCall && string.IsNullOrEmpty(grid.DataSourceUrl)))
            {
                queryable = ((IQueryable)grid.DataSource);
                return;
            }

            // get the total records count
            this.TotalRecordsCount = ((IQueryable)grid.DataSource).Count();
            //  throw new NotImplementedException();
			queryable = DataUtils.GetDataPerPage(((IQueryable)grid.DataSource), pageIndex, pageSize);
        }
        #endregion // TransformDataSource

        #region HandleResponse
        /// <summary>
        /// sets the total records count in the response
        /// </summary>
        /// <param name="result"></param>
        public override void HandleResponse(LargeJsonResult result)
        {
            WrappedGridResponse response = result.Data as WrappedGridResponse;
            response.TotalRecordsCount = this.TotalRecordsCount == null ? 0 : (int)this.TotalRecordsCount;
        }

        /// <summary>
        /// override
        /// </summary>
        /// <param name="response"></param>
        public override void HandleResponse(WrappedGridResponse response)
        {
            response.TotalRecordsCount = this.TotalRecordsCount == null ? 0 : (int)this.TotalRecordsCount;
        }
        #endregion //HandleResponse
    }
    #endregion //GridPaging
}