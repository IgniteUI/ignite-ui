#region usings
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Collections;
using System.Linq;
using System.Text.RegularExpressions;
using System.Text;
using System.Reflection;

using System.Globalization;
using System.IO;
using Microsoft.CSharp;
using System.CodeDom;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion usings

namespace Infragistics.Web.Mvc
{
    #region TreeGridPaging
    /// <summary>
    /// Describes the tree grid sorting feature 
    /// </summary>
    public class TreeGridPaging : GridPaging
    {

        #region Constants		
        /// <summary>
        /// default property name in GET request used to populate contextRowMode property
        /// </summary>
        public const string CONTEXT_ROW_MODE_KEY = "paging.contextRowMode";
        /// <summary>
        /// default property name in GET request used to populate Mode property
        /// </summary>
        public const string MODE_KEY = "paging.mode";
        #endregion//Constants
        #region Private members
        /// <summary>
        /// List of ancestors for the first record of the page
        /// </summary>
        List<object> _ancestors = null;
        /// <summary>
        /// The child data key used in function getting ancestors
        /// </summary>
        string _childDataKey = null;
        #endregion//Private members

        #region Constructor
        /// <summary>
        /// creates a new tree grid paging setting with default values
        /// </summary>
        public TreeGridPaging() : base()
        {
            this.Mode = TreeGridPagingMode.RootLevelOnly;
            this.ContextRowMode = TreeGridPagingContextRowMode.None;
        }
        #endregion

        #region Public Properties
        /// <summary>
        /// When Mode is RootLevelOnly: Only pages records at the root of the tree grid are displayed. When mode is AllLevelsincludes all visible records in paging.
        /// </summary>
        public TreeGridPagingMode? Mode
        {
            get
            {
                string mode = this.GetString("mode");
                if (string.IsNullOrEmpty(mode))
                {
                    return null;
                }
                return (TreeGridPagingMode?)Enum.Parse(typeof(TreeGridPagingMode), mode, true);
            }
            set
            {
                string val = value.ToString();
                this.SetString("mode", value == null ? null : Char.ToLower(val[0]) + val.Substring(1));
            }
        }
        /// <summary>
        /// Gets or sets the context row mode.When data flows to the next page there are a couple of different modes that can help communicate the context of a leaf level row.
        /// </summary>
        /// <value>
        /// The context row mode.
        /// </value>
        public TreeGridPagingContextRowMode? ContextRowMode
        {
            get { return (TreeGridPagingContextRowMode?)Enum.Parse(typeof(TreeGridPagingContextRowMode), this.GetString("contextRowMode"), true); }
            set
            {
                string val = value.ToString();
                this.SetString("contextRowMode", value == null ? null : Char.ToLower(val[0]) + val.Substring(1));
            }
        }
        /// <summary>
        /// Sets/gets the text message shown while loading content of the context row(while processing breadcrumb/immediate parent row). It is set via $.html(). If set to null loading message is not shown.
        /// </summary>
        /// <value>
        /// The context row loading text.
        /// </value>
        public string ContextRowLoadingText
        {
            get { return GetString("contextRowLoadingText"); }
            set { SetString("contextRowLoadingText", value); }
        }
        /// <summary>
        /// Sets/gets the content of the context row when the first record in the page is root(hasn't ancestors) record. It is set via $.html()
        /// </summary>
        /// <value>
        /// The context row root text.
        /// </value>
        public string ContextRowRootText
        {
            get { return GetString("contextRowRootText"); }
            set { SetString("contextRowRootText", value); }
        }
        /// <summary>
        /// Sets/gets the column key of ancestor to be shown in the breadcrumb trail. It is used only when contextRowMode is breadcrumb
        /// </summary>
        /// <value>
        /// The breadcrumb key.
        /// </value>
        public string BreadcrumbKey
        {
            get { return GetString("breadcrumbKey"); }
            set { SetString("breadcrumbKey", value); }
        }
        /// <summary>
        /// Sets/gets (it is set via  $.html()) delimiter between ancestors in the breadcrumb trail. It is used only when contextRowMode is breadcrumb
        /// </summary>
        /// <value>
        /// The breadcrumb delimiter.
        /// </value>
        public string BreadcrumbDelimiter
        {
            get { return GetString("breadcrumbDelimiter"); }
            set { SetString("breadcrumbDelimiter", value); }
        }
        /// <summary>
        /// Reference to the function, called before rendering context row content(rendering loading message/bread crumb/parent row). The function takes 3 arguments- dataRow, array of parent rows and context mode - "loading"|"breadcrumb"|"parent". When the function returns true rendering of the context row should be handled by the developer(it is like canceling of rendering context row content).
        /// </summary>
        /// <value>
        /// The render context row function.
        /// </value>
        public string RenderContextRowFunc
        {
            get { return GetString("renderContextRowFunc"); }
            set { SetString("renderContextRowFunc", value); }
        }
        #endregion //Public Properties

        #region Public methods
        /// <summary>
        /// Gets the ancestors for the specified record. For the grid model it should have processed data and properties flatData and FlatVisibleData should be populated
        /// </summary>
        /// <param name="record">Finds ancestors for the specifies record.</param>
        /// <param name="grid">The tree grid model(property Data Level should be populated and the data should be processed - dataLevel for each record should be set).</param>
        /// <returns></returns>
        public List<object> GetAncestors(object record, TreeGridModel grid)
        {
            // the function should be called once the data source is processed(e.g. ProcessHierarchicalData is called)
            // all data records should have properties dataLevel set and collections flatData, flatVisibleData should be populated
            // the ancestors are taken as getting the record from the collection flatVisibleData 
            // and loop back through this collection(from the index where record is taken) - each ancestor is the first records that has different dataLevel(less) than previous ancestor(as setting for the first ancestor the current record)
            // if the record has dataLevel 0 - then it is on root layout
            TreeGridDataSourceSettings dsSettings = grid.DataSourceSettings;
            string propDataLevel = string.Empty;
            TreeGridPagingContextRowMode? contextRowMode = this.ContextRowMode;
            int i;
            List<object> res = new List<object>();
            if (record == null)
            {
                return res;
            }
            res.Add(record);
            if (dsSettings != null)
            {
                propDataLevel = dsSettings.PropertyDataLevel;
            }
            // if propDataLevel is not set we can't get information about 
            if (string.IsNullOrEmpty(propDataLevel))
            {
                return res;
            }

            Dictionary<string, object> metadata = grid.GetMetadataForRecord(record);
            int? dataLevel = null;
            if (metadata.ContainsKey(propDataLevel))
            {
                dataLevel = (int)metadata[propDataLevel];
            }
            // root
            if (!dataLevel.HasValue || dataLevel == 0)
            {
                return res;
            }
            IList flatVisibleData = grid.FlatVisibleData;
            int foundIndex = flatVisibleData.IndexOf(record);
            if (foundIndex <= 0)
            {
                return res;
            }
            int? currLevel = dataLevel;
            for (i = foundIndex - 1; i >= 0; i--)
            {
                object currRec = flatVisibleData[i];
                metadata = grid.GetMetadataForRecord(currRec);
                int? dl = null;
                if (metadata.ContainsKey(propDataLevel))
                {
                    dl = (int)metadata[propDataLevel];
                }
                if (dl == null)
                {
                    continue;
                }
                if (dl < currLevel)
                {
                    res.Add(currRec);
                    currLevel = dl;
                    if (currLevel == 0)
                    {
                        break;
                    }
                }
            }
            res.Reverse();
            return res;
        }
        #endregion//Public methods

        #region TransformDataSource
        /// <summary>
        /// applies Skip, Take and Count on the IQueryable. It overrides TransformDataSource of the base GridPaging.
        /// If Type is remote and Mode AllLevels then it is applied paging based on the visible records(taking into account expanded/collapsed records).
        /// Otherwise it is used base GridPaging - TransformDataSource.
        /// </summary>
        /// <param name="queryString">The query string.</param>
        /// <param name="grid">The grid.</param>
        /// <param name="queryable">The queryable.</param>
        public override void TransformDataSource(IQueryCollection queryString, IGridModel grid, out IQueryable queryable)
        {
            string contextRowMode;
            int pageIndex = 0;
            int pageSize;
            bool isRemoteCall = (queryString[this.PageIndexUrlKey].ToString() != null &&
                                queryString[this.PageSizeUrlKey].ToString() != null) || this.Type == OpType.Remote;
            if (isRemoteCall)
            {
                this.Type = OpType.Remote;
            }
            if (queryString[MODE_KEY] == "allLevels")
            {
                this.Mode = TreeGridPagingMode.AllLevels;
            }
            // get context row mode from query string(if set)
            contextRowMode = queryString[CONTEXT_ROW_MODE_KEY];
            if (contextRowMode != null)
            {
                contextRowMode = contextRowMode.ToLower();
                foreach (TreeGridPagingContextRowMode contextRowModeVal in Enum.GetValues(typeof(TreeGridPagingContextRowMode)))
                {
                    if (contextRowMode == contextRowModeVal.ToString().ToLower())
                    {
                        this.ContextRowMode = contextRowModeVal;
                        break;
                    }
                }
            }
            // apply specific for the TreeGridPaging logic when Type is Remote and mode is AllLevels - apply paging only for visible(not-collapsed) records
            if (isRemoteCall && this.Mode == TreeGridPagingMode.AllLevels)
            {
                TreeGridModel treeGrid = (TreeGridModel)grid;
                this._childDataKey = treeGrid.ChildDataKey;
                IQueryable ds = ((IQueryable)grid.DataSource);
                Dictionary<object, bool> listExpansionStates = treeGrid.ListExpansionStates;
                // get list of expansion states from queryString(if any) - it is in format - listExpansionState[<primaryKey value>]=true/false&listExpansionState[<primaryKey value>]=true/false
                if (listExpansionStates == null || listExpansionStates.Count() == 0)
                {
                    listExpansionStates = treeGrid.GetExpansionStatesFromQueryString(queryString,
                                                                                treeGrid.ListExpansionStatesKey);
                }
                // traverse the whole hierarchical data source as setting expansion state(if has children)/data level for each row and generates flatDataView
                //treeGrid.ProcessHierarchicalData(ds, listExpansionStates);
                treeGrid.ProcessDataSource(ds, listExpansionStates);
                treeGrid.DataSourceSettings.InitialFlatDataView = true;
                // gets flat visible data(only visible records - records that are not collapsed are not included in the list)
                IQueryable flatVisibleData = treeGrid.FlatVisibleData.AsQueryable();
                // get pageSize/pageIndex from URL
                pageSize = (this.PageSize == null) ? GridPaging.DEFAULT_PAGE_SIZE : (int)this.PageSize;
                if (queryString[this.PageIndexUrlKey].Count > 0 && queryString[this.PageSizeUrlKey].Count > 0)
                {
                    pageIndex = int.Parse(queryString[this.PageIndexUrlKey]);
                    pageSize = int.Parse(queryString[this.PageSizeUrlKey]);
                }
                // get page frame from the flatVisibleData
                //queryable = DataUtils.GetDataPerPage(flatVisibleData, pageIndex, pageSize);
                queryable = flatVisibleData
                                .Skip((pageIndex * pageSize))
                                .Take(pageSize);

                this.TotalRecordsCount = flatVisibleData.Count();

                if (this.ContextRowMode != TreeGridPagingContextRowMode.None && this.ContextRowMode != null)
                {
                    object firstRec = null;
                    foreach (var rec in queryable)
                    {
                        firstRec = rec;
                        break;
                    }
                    this._ancestors = this.GetAncestors(firstRec, treeGrid);
                }
            }
            else
            {
                base.TransformDataSource(queryString, grid, out queryable);
            }
        }
        #endregion

        #region HandleResponse
        /// <summary>
        /// Add information about breadcrumb
        /// </summary>
        /// <param name="result"></param>
        public override void HandleResponse(LargeJsonResult result)
        {
            WrappedGridResponse response = result.Value as WrappedGridResponse;
            this.InferInitialFlatDataView(response);
            base.HandleResponse(response);
        }
        /// <summary>
        /// Add information about breadcrumb
        /// </summary>
        /// <param name="response"></param>
        public override void HandleResponse(WrappedGridResponse response)
        {
            this.InferInitialFlatDataView(response);
            base.HandleResponse(response);
        }
        #endregion //HandleResponse

        #region Private methods
        /// <summary>
        /// Check if Type is Remote and Mode AllLevels - then ancestors should be populated and set in metadata, also set initialFlatDataView to TRUE
        /// </summary>
        /// <param name="response">The response.</param>
        private void InferInitialFlatDataView(WrappedGridResponse response)
        {
            IEnumerable<object> ancestors = null;
            if (this.Type == OpType.Remote &&
                this.Mode == TreeGridPagingMode.AllLevels)
            {
                response.AddMetadata("initialFlatDataView", true);
                // only in case of remote paging and paging mode set to AllLevels check whether _ancestors are populated and return them in Metadata
                if (this._ancestors != null)
                {
                    if (this.ContextRowMode == TreeGridPagingContextRowMode.Parent)
                    {
                        // take the last 2(if any) ancestors
                        ancestors = this._ancestors.Skip(Math.Max(0, this._ancestors.Count() - 2));
                    }
                    else
                    {
                        ancestors = this._ancestors;
                    }
                    // remove children from ancestors - otherwise it is possible metadata to have too many records for child records
                    List<Dictionary<string, object>> listAncestors = new List<Dictionary<string, object>>();
                    IEnumerable<PropertyInfo> properties = null;
                    foreach (var record in ancestors)
                    {
                        if (properties == null)
                        {
                            properties = record.GetType().GetProperties();
                        }
                        Dictionary<string, object> dictRecord = new Dictionary<string, object>();
                        foreach (PropertyInfo prop in properties)
                        {
                            if (prop.Name != this._childDataKey)
                            {

                                dictRecord.Add(prop.Name, prop.GetValue(record, null));
                            }
                        }
                        listAncestors.Add(dictRecord);
                    }
                    response.AddMetadata("ancestors", listAncestors);
                }
            }
        }
        #endregion//Private methods
    }
    #endregion TreeGridSorting
}