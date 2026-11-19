#region usings
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;
using System.Text.RegularExpressions;
using System.Text;

using System.Globalization;
using System.IO;
using Microsoft.CSharp;
using System.CodeDom;
using System.Reflection;
using System.Collections;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion usings

namespace Infragistics.Web.Mvc
{
    #region TreeGridFiltering
    /// <summary>
    /// Describes the tree grid filtering feature 
    /// </summary>
    public class TreeGridFiltering : GridFiltering
    {
        #region Private variables
        int? _countMatchedFilteringRecords = 0;
        #endregion//Private variables

        #region Constants
        /// <summary>
        /// default property in the dataRecord object that indicates whether the dataRow matches the filtering conditions. 
        /// </summary>
        public const string MATCH_FILTERING = "__matchFiltering";
        /// <summary>
        /// default property name in GET request used to populate FromLevel property
        /// </summary>
        public const string FROM_LEVEL = "filtering.fromLevel";
        /// <summary>
        /// default property name in GET request used to populate ToLevel property
        /// </summary>
        public const string TO_LEVEL = "filtering.toLevel";
        /// <summary>
        /// default property name in GET request used to populate ToLevel property
        /// </summary>
        public const string DISPLAY_MODE = "filtering.displayMode";
        /// <summary>
        /// default key for count of matching filtered records - used in metadata
        /// </summary>
        public const string COUNT_FILTERING_RECORDS_KEY = "filtering.countRecords";
        /// <summary>
        /// property name in the response which holds the total number of records in the data source on the backend
        /// </summary>
        public const string RECORD_COUNT_KEY = "TotalRecordsCount";
        #endregion
        #region Constructor
        /// <summary>
        /// creates a new tree grid filtering setting with default values
        /// </summary>
        public TreeGridFiltering()
        {
            this.DisplayMode = TreeGridFilteringDisplayMode.ShowWithAncestors;
            this.MatchFiltering = MATCH_FILTERING;
            this.RecordCountKey = TreeGridPaging.RECORD_COUNT_KEY;
        }
		#endregion

		#region Public Properties
		/// <summary>
		/// Defines locale specific options of igTreeGrid
		/// </summary>
		public new Infragistics.Web.Mvc.TreeGrid.Filtering.TreeGridFilteringLocale Locale
		{
			get { return GetValue<Infragistics.Web.Mvc.TreeGrid.Filtering.TreeGridFilteringLocale>("locale"); }
			set { SetValue<Infragistics.Web.Mvc.TreeGrid.Filtering.TreeGridFilteringLocale>("locale", value); }
		}
		/// <summary>
		/// Record Count Key (JSON property)
		/// </summary>
		internal string RecordCountKey
        {
            get { return GetString("recordCountKey"); }
            set { SetString("recordCountKey", value); }
        }
        /// <summary>
        /// specifies from which data bound level to be applied filtering - 0 is the first level
        /// </summary>
        public int? FromLevel
        {
            get { return GetInt("fromLevel"); }
            set { SetInt("fromLevel", value); }
        }
        /// <summary>
        /// specifies to which data bound level to be applied filtering - if -1 filtering should be applied to the last data bound level
        /// </summary>
        public int? ToLevel
        {
            get { return GetInt("toLevel"); }
            set { SetInt("toLevel", value); }
        }
        /// <summary>
        /// if displayMode is showWithAncestorsAndDescendants - even if child records don't match filtering conditions. If displayMode is showWithAncestors show only those records that match filtering conditions and do not show child records(if any) that don't match filtering conditions
        /// </summary>
        public TreeGridFilteringDisplayMode? DisplayMode
        {
            get { return (TreeGridFilteringDisplayMode?)Enum.Parse(typeof(TreeGridFilteringDisplayMode), this.GetString("displayMode"), true); }
            set
            {
                string val = value.ToString();
                this.SetString("displayMode", value == null ? null : Char.ToLower(val[0]) + val.Substring(1));
            }
        }
        /// <summary>
        /// Name of property in dataRecord object - indicates whether dataRow matches filtering conditions.
        /// </summary>
        public string MatchFiltering
        {
            get { return GetString("matchFiltering"); }
            set { SetString("matchFiltering", value); }
        }
        #endregion //Public Properties

        #region Transform data source
        /// <summary>
        /// Implementation for filtering on the data source level. When transformDataSource is called, the filtering feature
        /// analyzes the query string and then applies a LINQ Where clause on the IQueryable data source, also translating 
        /// filtering expression objects to a LINQ where predicate
        /// </summary>
        /// <param name="queryString"></param>
        /// <param name="grid"></param>
        /// <param name="queryable"></param>
        public override void TransformDataSource(IQueryCollection queryString, IGridModel grid, out IQueryable queryable)
        {
            TreeGridModel treegrid = ((TreeGridModel)grid);
            //queryable = ((IQueryable)grid.DataSource).Where(
            //      this.BuildLayoutPredicate(predicate1, treegrid.ChildDataKey));
            //queryable = this.FilterDataRecursively((IQueryable)grid.DataSource, treegrid, predicate, null).AsQueryable();
            if (queryString[FROM_LEVEL].ToString() != null)
            {
                this.FromLevel = Convert.ToInt32(queryString[FROM_LEVEL]);
            }

            if (queryString[TO_LEVEL].ToString() != null)
            {
                this.ToLevel = Convert.ToInt32(queryString[TO_LEVEL]);
            }

            if (queryString[MATCH_FILTERING].ToString() != null)
            {
                this.MatchFiltering = queryString[MATCH_FILTERING];
            }

            if (!string.IsNullOrWhiteSpace(queryString[DISPLAY_MODE]))
            {
                string displayMode = queryString[DISPLAY_MODE].ToString().Substring(0, 1).ToUpper() + queryString[DISPLAY_MODE].ToString().Substring(1);
                this.DisplayMode = (TreeGridFilteringDisplayMode)Enum.Parse(typeof(TreeGridFilteringDisplayMode), displayMode);
            }

            if (((IQueryable)grid.DataSource).Count() == 0)
            {
                queryable = (IQueryable)grid.DataSource;
                return;
            }
            List<FilterExpression> expressions = this.GetExpressions(queryString, grid);
            if (expressions.Count == 0)
            {
                if (this.Type == OpType.Remote)
                {
                    this.BuildInitialExpressions(expressions, grid);
                }
            }
            this._countMatchedFilteringRecords = null;
            if (expressions.Count > 0)
            {
                string predicate = FilteringExtensions.BuildPredicate(expressions, this.CaseSensitive);
                // in case of initialExpandDepth is set(greater than or equal to 0) and records that match filtering has dataLevel greater than initialExpandDepth
                // these records should be shown(their parents should be expanded)
                grid.InitialExpandDepth = null;
                if (string.IsNullOrEmpty(predicate))
                {
                    queryable = ((IQueryable)grid.DataSource);
                }
                else
                {
                    this._countMatchedFilteringRecords = 0;
                    queryable = this.FilterDataRecursively(
                                            (IQueryable)grid.DataSource,
                                            treegrid,
                                            predicate, null)
                                        .AsQueryable();
                }
            }
            else
            {
                queryable = (IQueryable)grid.DataSource;
            }
        }
        /*
		string BuildLayoutPredicate(string whereClause, string childDataKey, int targetLevel = 5, int dataLevel = 0)
		{

			if (dataLevel >= targetLevel)
			{
				return whereClause;
			}
			return whereClause + " OR " +
					"(" + childDataKey + " != null AND " + childDataKey + ".Where(" + 
							this.BuildLayoutPredicate(whereClause, childDataKey, targetLevel, dataLevel + 1) + ").Count() >= 10)";
		}
		 */
        /// <summary>
        /// Filters the data recursively as traversing the whole data source and setting metadata information for record - like which record matches to the filtering conditions
        /// </summary>
        /// <param name="queryable">The queryable.</param>
        /// <param name="model">The model.</param>
        /// <param name="whereClause">The where clause.</param>
        /// <param name="funcMatchFiltering">The function match filtering.</param>
        /// <param name="dataLevel">The data level.</param>
        /// <returns></returns>
        public IList FilterDataRecursively(IQueryable queryable,
                                                TreeGridModel model,
                                                string whereClause,
                                                Delegate funcMatchFiltering,
                                                int dataLevel = 0)
        {
            IQueryable queryableFilterData = null;
            PropertyInfo propInfo = null;
            string childDataKey = model.ChildDataKey;

            Type t = queryable.ElementType;
            var list = typeof(List<>);
            var listOfType = list.MakeGenericType(t);
            IList resultList = (IList)Activator.CreateInstance(listOfType);
            string propDataLevel = null;
            string propExpanded = null;
            //string newWhereClause = string.Format("({0}) OR ({1} != null AND {1})"
            int? fromLevel = this.FromLevel,
                    toLevel = this.ToLevel;
            if (model.DataSourceSettings != null)
            {
                propDataLevel = model.DataSourceSettings.PropertyDataLevel;
                propExpanded = model.DataSourceSettings.PropertyExpanded;
            }
            foreach (object record in queryable)
            {
                if (propInfo == null)
                {
                    propInfo = record.GetType().GetProperties()
                                                .Where(prop => prop.Name == childDataKey)
                                                .SingleOrDefault();
                }
                if (funcMatchFiltering == null)
                {
                    funcMatchFiltering = DynamicExpression.ParseLambda(record.GetType(), typeof(bool), whereClause).Compile();
                    //f = (DynamicExpression.ParseLambda<object, bool>(whereClause)).Compile();
                }
                //Get children from the object that corresponds to the ChildDataKey option
                object children = null;
                if (propInfo != null)
                {
                    children = propInfo.GetValue(record, null);
                }
                IList recordsChildren = null;
                bool matchFilteringOnChildren = false;
                bool shouldExpand = false;
                if (children != null && children is IEnumerable)
                {
                    //filter child records recursively and return the filtered result
                    recordsChildren = FilterDataRecursively(((IEnumerable)children).AsQueryable(),
                                                            model,
                                                            whereClause,
                                                            funcMatchFiltering,
                                                            dataLevel + 1);

                    //recordsChildren is set and has count >= 1 this means some of its successors match filtering
                    if (recordsChildren != null && recordsChildren.Count > 0)
                    {
                        matchFilteringOnChildren = true;
                        shouldExpand = true;
                        propInfo.SetValue(record, recordsChildren, null);
                    }
                }
                bool matchFiltering = false;
                //Check if current level should be filtered
                if ((fromLevel == null || fromLevel <= dataLevel) && (toLevel == null || toLevel == -1 || toLevel >= dataLevel))
                {
                    if (funcMatchFiltering != null)
                    {
                        matchFiltering = (bool)funcMatchFiltering.DynamicInvoke(record);
                    }
                    else
                    {
                        if (queryableFilterData == null)
                        {

                            queryableFilterData = queryable.Where(whereClause);
                        }
                        //check if current record matches filtering condition
                        foreach (var r in queryableFilterData)
                        {
                            if (r == record)
                            {
                                matchFiltering = true;
                                break;
                            }
                        }
                    }
                }
                //If the current records matches the filtering condition or some of its children match the condition
                //then we should add them to the result collection
                if (matchFiltering || matchFilteringOnChildren)
                {
                    if (!matchFilteringOnChildren && this.DisplayMode == TreeGridFilteringDisplayMode.ShowWithAncestors)
                    {
                        //M.K. If ShowWithAncestors is set then non-matching children should be excluded from the result list
                        propInfo.SetValue(record, null, null);
                    }
                    // add metadata whether the record matches filtering(and whether after filtering they have child data - in case of mode ShowWithAncestors)
                    Dictionary<string, object> metadata = model.GetMetadataForRecord(record);
                    model.AddMetadataForRecord(record, propDataLevel, dataLevel, metadata);
                    //M.K. When child row macthes filtering condition, the parents should be expanded.
                    model.AddMetadataForRecord(record, propExpanded, shouldExpand, metadata);
                    model.AddMetadataForRecord(record, this.MatchFiltering, matchFiltering, metadata);
                    if (matchFiltering)
                    {
                        this._countMatchedFilteringRecords++;
                    }
                    // M.H. 18 June 2015 Fix for bug 201448: After filtering the parent rows with ShowWithAncestors display mode their expansion indicator is not removed.
                    model.AddMetadataForRecord(record,
                                                model.ChildDataKey,
                                                (recordsChildren != null && recordsChildren.Count > 0),
                                                metadata);
                    resultList.Add(record);
                }
            }
            return resultList;
        }
        #endregion//Transform data source
        #region HandleResponse
        /// <summary>
        /// Add metadata information about filtering like count of matching records.
        /// When paging is enabled it is possible count of filtering records to be less than the total records count. Example child records match filtering condition(but parent records do not match)
        /// </summary>
        /// <param name="result"></param>
        public override void HandleResponse(LargeJsonResult result)
        {
            WrappedGridResponse response = result.Value as WrappedGridResponse;
            this.AddFilteringMetadata(response);
            base.HandleResponse(response);
        }
        /// <summary>
        /// Add metadata information about filtering like count of matching records.
        /// When paging is enabled it is possible count of filtering records to be less than the total records count. Example child records match filtering condition(but parent records do not match)
        /// </summary>
        /// <param name="response"></param>
        public override void HandleResponse(WrappedGridResponse response)
        {
            this.AddFilteringMetadata(response);
            base.HandleResponse(response);
        }
        private void AddFilteringMetadata(WrappedGridResponse response)
        {
            if (this._countMatchedFilteringRecords != null)
            {
                // it should be used when filtering and paging are enabled - to be shown how much records match filtering condition
                response.AddMetadata(TreeGridFiltering.COUNT_FILTERING_RECORDS_KEY, this._countMatchedFilteringRecords);
                response.TotalRecordsCount = this._countMatchedFilteringRecords.Value;
            }
        }
        #endregion //HandleResponse
        #endregion//TreeGridFiltering
    }
}