using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// class defining grid load on demand options
    /// </summary>
    public class GridAppendRowsOnDemand : GridInheritableFeature
    {
        #region GridAppendRowsOnDemand
        #region Constants
        /// <summary>
        /// default chunk size
        /// </summary>
        public const int DEFAULT_CHUNK_SIZE = 25;
        /// <summary>
        /// property name in the response which holds the total number of chunks in the data source on the backend 
        /// </summary>
        public const string RECORD_COUNT_KEY = "TotalRecordsCount";
        /// <summary>
        /// key used to encode the current chunk index in the GET request 
        /// </summary>
        public const string CHUNK_INDEX_KEY = "page";
        /// <summary>
        /// key used to encode the current chunk size in the GET request
        /// </summary>
        public const string CHUNK_SIZE_KEY = "pageSize";
        #endregion Constants

        #region Constructor
        /// <summary>
        /// initialization with default values for GridAppendRowsOnDemand
        /// </summary>
        public GridAppendRowsOnDemand()
        {
            this.RecordCountKey = GridAppendRowsOnDemand.RECORD_COUNT_KEY;
            this.ChunkIndexUrlKey = GridAppendRowsOnDemand.CHUNK_INDEX_KEY;
            this.ChunkSizeUrlKey = GridAppendRowsOnDemand.CHUNK_SIZE_KEY;
            SetString("name", "AppendRowsOnDemand");
        }
        #endregion // Constructor

        #region Name
        /// <summary>
        /// Feature name
        /// </summary>
        public override string Name
        {
            get
            {
                return GetString("name");
            }
        }
        #endregion

        #region Public Properties
        /// <summary>
        /// a list of configurable and localized locale options. 
        /// </summary>
        public Infragistics.Web.Mvc.Grid.AppendRowsOnDemand.AppendRowsOnDemandLocale Locale
        {
            get { return GetValue<Infragistics.Web.Mvc.Grid.AppendRowsOnDemand.AppendRowsOnDemandLocale>("locale"); }
            set { SetValue<Infragistics.Web.Mvc.Grid.AppendRowsOnDemand.AppendRowsOnDemandLocale>("locale", value); }
        }
        /// <summary>
        /// operation type - Local or Remote
        /// </summary>
        public OpType? Type
        {
            get { return GetString("type") == null ? null : (OpType?)Enum.Parse(typeof(OpType), GetString("type"), true); }
            set { SetString("type", value == null ? null : value.ToString().ToLower()); }
        }

        /// <summary>
        /// Chunk size
        /// </summary>
        public int? ChunkSize
        {
            get { return GetInt("chunkSize"); }
            set { SetInt("chunkSize", value); }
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
        /// url key for chunk size
        /// </summary>
        public string ChunkSizeUrlKey
        {
            get { return GetString("chunkSizeUrlKey"); }
            set { SetString("chunkSizeUrlKey", value); }
        }

        /// <summary>
        /// url key for chunk index
        /// </summary>
        public string ChunkIndexUrlKey
        {
            get { return GetString("chunkIndexUrlKey"); }
            set { SetString("chunkIndexUrlKey", value); }
        }

        /// <summary>
        /// 
        /// </summary>
        public int? DefaultChunkIndex
        {
            get { return GetInt("defaultChunkIndex"); }
            set { SetInt("defaultChunkIndex", value); }
        }

        /// <summary>
        /// 
        /// </summary>
        public int? CurrentChunkIndex
        {
            get { return GetInt("currentChunkIndex"); }
            set { SetInt("currentChunkIndex", value); }
        }

        /// <summary>
        /// 
        /// </summary>
        public LoadTrigger? LoadTrigger
        {
            get { return GetString("loadTrigger") == null ? null : (LoadTrigger?)Enum.Parse(typeof(LoadTrigger), GetString("loadTrigger"), true); }
            set { SetString("loadTrigger", value == null ? null : value.ToString().ToLower()); }
        }

        /// <summary>
        /// Caption text for the button which will load more data
        /// </summary>
        public string LoadMoreDataButtonText
        {
            get { return GetString("loadMoreDataButtonText"); }
            set { SetString("loadMoreDataButtonText", value); }
        }

        /// <summary>
        /// total number of records in the data source 
        /// </summary>
        public int? TotalRecordsCount
        {
            get { return GetInt("totalRecordsCount"); }
            set { SetInt("totalRecordsCount", value); }
        }

        #endregion // Public Properties

        #region TransformDataSource
        /// <summary>
        /// applies Skip, Take and Count on the IQueryable
        /// </summary>
        /// <param name="queryString"></param>
        /// <param name="grid"></param>
        /// <param name="queryable"></param>
        public override void TransformDataSource(System.Collections.Specialized.NameValueCollection queryString, IGridModel grid, out IQueryable queryable)
        {
            int chunkIndex = 0;
            int ChunkSize = (this.ChunkSize == null) ? GridAppendRowsOnDemand.DEFAULT_CHUNK_SIZE : (int)this.ChunkSize;
            string layout = queryString["layout"];
            bool isRemotelyCall = false;
            // M.H. 2 Nov 2012 Fix for bug #125889
            if (queryString[this.ChunkIndexUrlKey] != null && queryString[this.ChunkSizeUrlKey] != null && !((layout == null && grid is IGridColumnLayoutModel)
                || (layout != null && grid is IGridColumnLayoutModel && layout != ((IGridColumnLayoutModel)grid).Key)))
            {
                isRemotelyCall = true;
                chunkIndex = int.Parse(queryString[this.ChunkIndexUrlKey]);
                ChunkSize = int.Parse(queryString[this.ChunkSizeUrlKey]);
            }

            if (this.Type == OpType.Local || (this.Type == null && !isRemotelyCall && string.IsNullOrEmpty(grid.DataSourceUrl)))
            {
                queryable = ((IQueryable)grid.DataSource);
                return;
            }

            // get the total records count
            this.TotalRecordsCount = ((IQueryable)grid.DataSource).Count();
            queryable = ((IQueryable)grid.DataSource).Skip((chunkIndex * ChunkSize)).Take(ChunkSize);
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

        #endregion GridAppendRowsOnDemand
    }
}