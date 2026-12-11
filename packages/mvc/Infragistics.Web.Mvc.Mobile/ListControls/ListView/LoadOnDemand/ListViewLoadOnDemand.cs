#region usings
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;
using System.Web;
using System.Text;
#endregion //usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region ListViewLoadOnDemand
    /// <summary>
    /// defines options for the ListViewLoadOnDemand feature
    /// </summary>
	public class ListViewLoadOnDemand : ListViewFeature, IRecordCountProvider
    {
        #region Constants
        /// <summary>
        /// default page size
        /// </summary>
        public const int DEFAULT_PAGE_SIZE = 10;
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
        /// initializes the list view load on demand feature with default values 
        /// </summary>
		public ListViewLoadOnDemand()
        {
            //this.PageSize = ListViewLoadOnDemand.DEFAULT_PAGE_SIZE;
            //this.PageIndex = 0;
           // this.Type = 0;
          //  this.Type = OpType.Remote;

			this.RecordCountKey = ListViewLoadOnDemand.RECORD_COUNT_KEY;
			this.PageIndexUrlKey = ListViewLoadOnDemand.PAGE_INDEX_KEY;
			this.PageSizeUrlKey = ListViewLoadOnDemand.PAGE_SIZE_KEY;

            SetString("name", "LoadOnDemand");
        }
        #endregion // ListViewLoadOnDemand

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
		public string RecordCountKey 
        {
            get { return GetString("recordCountKey"); }
            set { SetString("recordCountKey", value); }
        }

        /// <summary>
        /// url key for page size
        /// </summary>
		public string PageSizeUrlKey 
        {
            get { return GetString("pageSizeUrlKey"); }
            set { SetString("pageSizeUrlKey", value); }
        }

        /// <summary>
        /// url key for page index 
        /// </summary>
        public string PageIndexUrlKey 
        {
            get { return GetString("pageIndexUrlKey"); }
            set { SetString("pageIndexUrlKey", value); }
        }

        /// <summary>
        /// load on demand type - local or remote
        /// </summary>
        public OpType? Type 
        {
            get { return GetString("type") == null ? null : (OpType?) Enum.Parse(typeof(OpType), GetString("type"), true); }
            set { SetString("type", value == null ? null : value.ToString().ToLower()); }
        }

		/// <summary>
		/// LoadOnDemand mode - button or automatic
		/// </summary>
		public LoadOnDemandMode? Mode
		{
			get { return GetString("mode") == null ? null : (LoadOnDemandMode?)Enum.Parse(typeof(LoadOnDemandMode), GetString("mode"), true); }
			set { SetString("mode", value == null ? null : value.ToString().ToLower()); }
		}

		/// <summary>
		/// Determines whether load button is hidden when all data is fetched
		/// </summary>
		public bool? AutoHideButtonAtEnd
		{
			get { return GetBool("autoHideButtonAtEnd"); }
			set { SetBool("autoHideButtonAtEnd", value); }
		}

        /// <summary>
        /// total number of records in the data source 
        /// </summary>
        public int? TotalRecordsCount 
        {
            get { return GetInt("totalRecordsCount"); }
            set { SetInt("totalRecordsCount", value); }
        }

		/// <summary>
		/// Denotes the theme to apply to the load more button.  By default, when null, it will inherit from the page.
		/// </summary>
		public string LoadButtonTheme
		{
			get { return GetString("loadButtonTheme"); }
			set { SetString("loadButtonTheme", value); }
		}
        #endregion

        #region TransformDataSource
        /// <summary>
        /// applies Skip, Take and Count on the IQueryable
        /// </summary>
        /// <param name="queryString"></param>
		/// <param name="listView"></param>
        /// <param name="queryable"></param>
        public override void TransformDataSource(NameValueCollection queryString, IListViewModel listView, out IQueryable queryable)
        {
            if (this.Type == OpType.Local)
            {
				queryable = ((IQueryable)listView.DataSource);
                return;
            }

            int pageIndex = 0;
            int pageSize = (this.PageSize == null) ? ListViewLoadOnDemand.DEFAULT_PAGE_SIZE : (int)this.PageSize;
            string layout = queryString["layout"];
			if (queryString[this.PageIndexUrlKey] != null && queryString[this.PageSizeUrlKey] != null && !((layout == null && listView is IListViewChildLayoutModel)
				|| (layout != null && listView is IListViewChildLayoutModel && layout != ((IListViewChildLayoutModel)listView).Key)))
            {

                pageIndex = int.Parse(queryString[this.PageIndexUrlKey]);
                pageSize = int.Parse(queryString[this.PageSizeUrlKey]);
            }

            // get the total records count
			this.TotalRecordsCount = ((IQueryable)listView.DataSource).Count();
            //  throw new NotImplementedException();
			queryable = ((IQueryable)listView.DataSource).Skip((pageIndex * pageSize)).Take(pageSize);

        }
        #endregion // TransformDataSource

        #region HandleResponse
        /// <summary>
        /// sets the total records count in the response
        /// </summary>
        /// <param name="result"></param>
        public override void HandleResponse(LargeJsonResult result)
        {
			WrappedListViewResponse response = result.Data as WrappedListViewResponse;
            response.TotalRecordsCount = this.TotalRecordsCount == null ? 0 : (int)this.TotalRecordsCount;
        }
		
        /// <summary>
        /// override
        /// </summary>
        /// <param name="response"></param>
        public override void HandleResponse(WrappedListViewResponse response)
        {
            response.TotalRecordsCount = this.TotalRecordsCount == null ? 0 : (int)this.TotalRecordsCount;
        }
        #endregion //HandleResponse
	}
	#endregion //ListViewLoadOnDemand
}