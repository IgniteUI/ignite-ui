using System;
using System.Collections.Generic;
using System.Linq;


using System.Reflection;
using System.Collections;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for the igTreeGrid widget
    /// </summary>
#if DNX4
    [Serializable]
#endif
    public class TreeGridModel : GridModel, ITreeGridModel
    {
        #region Private variables
        // if DataSource is flat data - indicates whether flat data is transformed to hierarchical
        bool _flatToHierarchicalDataTransformed = false;
        // flat representational of data records
        IList _flatData = null;
        // // flat representational of visible data records
        IList _flatVisibleData = null;
        // hash table for metadata
        Dictionary<object, Dictionary<string, object>> _recordsMetadata = new Dictionary<object, Dictionary<string, object>>();
        #endregion
        #region Public variables
        /// <summary>
        /// If set to true then the passed flat(if ForeignKey is defined) data to the gridModel is transformed to hierarchical data
        /// </summary>
        public bool flatToHierarchicalData = true;
        #endregion
        #region Constants
        /// <summary>
        /// default key in the GET request to get the expansion state per record(URL for expansion state is like - listExpansionStates[primaryKeyValue]=true/false)
        /// </summary>
        public const string LIST_EXPANSION_STATES_KEY = "listExpansionStates";
        /// <summary>
        /// default expansion state for records that have children
        /// </summary>
        public const bool DEFAULT_EXPANSION_STATE = true;
        /// <summary>
        /// configure whether to generate flat data
        /// </summary>
        public const bool GENERATE_FLAT_DATA = true;
        /// <summary>
        /// default property name in GET request used to populate childDataKey property
        /// </summary>
        public const string CHILD_DATA_URL_KEY = "childDataKey";
        /// <summary>
        /// default property name in GET request used to populate propertyDataLevel property from dataSourceSettings
        /// </summary>
        public const string PROPERTY_DATA_LEVEL_KEY = "__ig_options.dataLevel";
        /// <summary>
        /// default property name in GET request used to populate propertyExpanded property from dataSourceSettings
        /// </summary>
        public const string PROPERTY_EXPANDED_KEY = "__ig_options.expanded";
        /// <summary>
        /// default property name in GET request used to populate initialExpandDepth property
        /// </summary>
        public const string PROPERTY_INITIAL_EXPAND_DEPTH_KEY = "initialExpandDepth";
        /// <summary>
        /// default property name in GET request to take children for the layout specified by the path - used when  EnableRemoteLoadOnDemand is true
        /// (Example: If the treegrid has column ID set as primary key(and its Type is integer) then if path is 1/10 - then first it should be founds record with pk value 1 from root layout - takes its children and finds amongst them record with primary key value 10. Returns its children)
        /// </summary>
        public const string PROPERTY_PATH_KEY = "path";
        /// <summary>
        /// default property name in GET request indicating remoteLoadOnDemand is enabled
        /// </summary>
        public const string PROPERTY_ENABLEREMOTELOADONDEMAND_KEY = "loadOnDemand";
        /// <summary>
        /// default property name in GET request to take foreignkey
        /// </summary>
        public const string PROPERTY_FOREIGN_KEY = "fk";
        /// <summary>
        /// default property name in GET request to take foreignkey root value
        /// </summary>
        public const string PROPERTY_FOREIGN_ROOT_VALUE_KEY = "fkRootValue";

        #endregion

        #region Constructor
        /// <summary>
        /// Initializes a new instance of the igTreeGrid Model class.
        /// </summary>
        public TreeGridModel(IHtmlHelper helper) : base(helper)
        {
            this.MatadataInformation = new Dictionary<object, Dictionary<string, object>>();
            this.ListExpansionStatesKey = TreeGridModel.LIST_EXPANSION_STATES_KEY;
        }
        public TreeGridModel()
        {
            this.MatadataInformation = new Dictionary<object, Dictionary<string, object>>();
            this.ListExpansionStatesKey = TreeGridModel.LIST_EXPANSION_STATES_KEY;
        }
        /// <summary>
        /// Initializes a new instance of the igTreeGrid Model class for a request: the model applies the request's
        /// paging, sorting and filtering parameters when it answers with data.
        /// </summary>
        /// <param name="context">The request.</param>
        public TreeGridModel(HttpContext context) : base(context)
        {
            this.MatadataInformation = new Dictionary<object, Dictionary<string, object>>();
            this.ListExpansionStatesKey = TreeGridModel.LIST_EXPANSION_STATES_KEY;
        }
        #endregion

        #region Public properties
        internal Dictionary<object, Dictionary<string, object>> MatadataInformation { get; set; }
        /// <summary>
        /// Gets the records metadata.
        /// </summary>
        /// <value>
        /// The records metadata.
        /// </value>
        public Dictionary<object, Dictionary<string, object>> RecordsMetadata
        {
            get
            {
                return this._recordsMetadata;
            }
        }
        /// <summary>
        /// Getter for flat data(it is set after processing hierarchical data - e.g. ProcessHierarchicalData is called)
        /// </summary>
        public IList FlatData
        {
            get { return this._flatData; }
        }
        /// <summary>
        /// Getter for flat visible data - shows only (visible)expanded records
        /// (it is set after processing hierarchical data - e.g. ProcessHierarchicalData is called)
        /// </summary>
        public IList FlatVisibleData
        {
            get { return this._flatVisibleData; }
        }
        /// <summary>
        /// Property name of the array of child data in a hierarchical data source.
        /// </summary>
        public string ChildDataKey
        {
            get { return GetString("childDataKey"); }
            set { SetString("childDataKey", value); }
        }
		/// <summary>
		/// Defines locale specific options of igTreeGrid
		/// </summary>
		public new Infragistics.Web.Mvc.TreeGrid.TreeGridLocale Locale
		{
			get { return GetValue<Infragistics.Web.Mvc.TreeGrid.TreeGridLocale>("locale"); }
			set { SetValue<Infragistics.Web.Mvc.TreeGrid.TreeGridLocale>("locale", value); }
		}
		/// <summary>
		/// Specifies the indentation (in pixels or percent) for a tree grid row. Nested indentation is achieved by calculating the level times the indentation value. Ex: '10px' or '5%'. Default is 30.
		/// </summary>
		public string Indentation
        {
            get { return GetString("indentation"); }
            set { SetString("indentation", value); }
        }
        /// <summary>
        /// if initial indentation level is set then it is used to be calculated width of the data skip column(usually used when remote load on demand is enabled)
        /// </summary>
        public int? InitialIndentationLevel
        {
            get { return GetInt("initialIndentationLevel"); }
            set { SetInt("initialIndentationLevel", value); }
        }
        /// <summary>
        /// Specifies if rows(that have child rows) will have an expander image that will allow end users to expand and collapse them. This option can be set only at initialization.
        /// </summary>
        public bool? ShowExpansionIndicator
        {
            get { return GetBool("showExpansionIndicator"); }
            set { SetBool("showExpansionIndicator", value); }
        }

        /// <summary>
        /// Specifies which item in the data source to treat as root row by its primaryKey value. Defaults to -1 (which includes the entire data source)
        /// </summary>
        public object ForeignKeyRootValue
        {
            get { return GetValue<object>("foreignKeyRootValue"); }
            set { SetValue<object>("foreignKeyRootValue", value); }
        }
        /// <summary>
		/// defines the property in the child layout which holds the non-unique id that links the child layout 
		/// to the parent. in cases of one to many relationships a foreign key will most probably *not* match the primary
		/// key of the child layout, so it will need to be defined. in one to one relationships the ForeignKey may be the
		/// same as the PrimaryKey.
		/// Note that when binding to flat data, the ChildDataKey option also needs to be set to an existing object that's of type ICollection (or a type that implements ICollection).
		/// </summary>
		public new string ForeignKey
        {
            get { return GetString("foreignKey"); }
            set { SetString("foreignKey", value); }
        }
        /// <summary>
        /// Specifies whether or not to render the expansion indicated in its own column. Default is true.
        /// </summary>
        public bool? RenderExpansionIndicatorColumn
        {
            get { return GetBool("renderExpansionIndicatorColumn"); }
            set { SetBool("renderExpansionIndicatorColumn", value); }
        }
        /// <summary>
        /// a reference or name of a javascript function which changes first data cell - renders indentation according to databound level
        /// </summary>
        [HtmlAttributeName("ig-render-first-data-cell-function")]
        public string RenderFirstDataCellFunction
        {
            get { return GetString("renderFirstDataCellFunction"); }
            set { SetString("renderFirstDataCellFunction", value); }
        }
        /// <summary>
        /// Reference or name of a JavaScript function responsible for rendering the expansion indicator. This function is called ONLY if renderExpansionIndicatorColumn is set to true.
        /// </summary>
        public string RenderExpansionCellFunction
        {
            get { return GetString("renderExpansionCellFunction"); }
            set { SetString("renderExpansionCellFunction", value); }
        }

        /// <summary>
        /// Specifies to the tree grid if data is loaded on demand from a remote server. Default is false.
        /// </summary>
        public bool? EnableRemoteLoadOnDemand
        {
            get { return GetBool("enableRemoteLoadOnDemand"); }
            set { SetBool("enableRemoteLoadOnDemand", value); }
        }
        /// <summary>
        /// Gets or sets the data source settings.
        /// </summary>
        /// <value>
        /// The data source settings.
        /// </value>
        [HtmlAttributeName("ig-data-source-settings")]
        public TreeGridDataSourceSettings DataSourceSettings
        {
            get { return GetModel<TreeGridDataSourceSettings>("dataSourceSettings"); }
            set { SetModel<TreeGridDataSourceSettings>("dataSourceSettings", value); }
        }
        /// <summary>
        /// Gets or sets key 
        /// </summary>
        /// <value>
        /// The list expansion states key.
        /// </value>
        public string ListExpansionStatesKey
        {
            get { return GetString("listExpansionStatesKey"); }
            set { SetString("listExpansionStatesKey", value); }
        }
        /// <summary>
        /// Gets or sets the list expansion states.
        /// </summary>
        /// <value>
        /// The list expansion states.
        /// </value>
        public Dictionary<object, bool> ListExpansionStates { get; set; }
        #endregion
        /// <summary>
        /// Gets or sets the path to the child data(used when remote load-on-demand is enabled)
        /// </summary>
        /// <value>
        /// The path.
        /// </value>
        internal string LoadOnDemandPath
        {
            get;
            set;
        }

        #region Methods
        #region Expansion states processing
        /// <summary>
        /// Set expansion state for the specified data record
        /// </summary>
        /// <param name="record"></param>
        /// <param name="state"></param>
        public void SetExpansionState(Dictionary<string, object> record, bool state)
        {
            string propExpanded = null;
            if (this.DataSourceSettings != null)
            {
                propExpanded = this.DataSourceSettings.PropertyExpanded;
            }
            if (string.IsNullOrEmpty(propExpanded))
            {
                return;
            }
            record.Add(propExpanded, state);
        }
        /// <summary>
        /// Get list of expansion states from query string. The URL format of expanded records is expansionUrlKey[primaryKeyValue]=true/false OR expansionUrlKey(primaryKeyValue)=true/false
        /// </summary>
        /// <param name="queryString"></param>
        /// <param name="expansionUrlKey"></param>
        /// <returns></returns>
        public Dictionary<object, bool> GetExpansionStatesFromQueryString(IQueryCollection queryString,
                                                                string expansionUrlKey)
        {
            Dictionary<object, bool> dict = new Dictionary<object, bool>();
            string columnKey;
            object columnKeyVal;
            Type pkType = null;
            foreach (string key in queryString.Keys)
            {
                columnKey = null;
                if (!string.IsNullOrEmpty(key))
                {
                    if (key.StartsWith(expansionUrlKey + "("))
                    {
                        columnKey = key.Substring(key.IndexOf("(")).Replace("(", "").Replace(")", "");
                    }
                    else if (key.StartsWith(expansionUrlKey + "["))
                    {
                        columnKey = key.Substring(key.IndexOf("[")).Replace("[", "").Replace("]", "");
                    }
                    if (string.IsNullOrEmpty(columnKey))
                    {
                        continue;
                    }
                    string sVal = queryString[key].ToString().ToLower();
                    bool val = true;
                    if (sVal == "false" || sVal == "" || sVal == "0")
                    {
                        val = false;
                    }
                    columnKeyVal = columnKey;
                    if (pkType == null)
                    {
                        if (this.DataSource is IQueryable)
                        {
                            pkType = DataUtils.GetColumnType((IQueryable)this.DataSource, this.PrimaryKey);
                        }
                    }
                    if (pkType != null)
                    {
                        try
                        {
                            columnKeyVal = Convert.ChangeType(columnKey, pkType);
                        }
                        catch (FormatException)
                        {
                            columnKeyVal = null;
                        }
                        if (columnKeyVal == null)
                        {
                            continue;
                        }
                    }
                    if (dict.ContainsKey(columnKeyVal))
                    {
                        continue;
                    }
                    dict.Add(columnKeyVal, val);
                }
            }
            return dict;
        }
        #endregion //Expansion states processing
        #region DataSource processing
        /// <summary>
        /// First performs data binding and after that gets the part of processed data that is specified by path
        /// </summary>
        /// <param name="path">Path should be in format {pkVal}/{pkVal}/... - e.g. if path is 1/10 - this means it should be taken child data records of the record with primary key value 10(which has parent with primary key value 1)</param>
        /// <returns></returns>
        public Microsoft.AspNetCore.Mvc.JsonResult GetData(string path)
        {
            if (string.IsNullOrEmpty(path))
            {
                return GetData();
            }
            // GetData by path is same as GetData() - the only difference is when DataBind() is done - is to get ONLY the (child)part of the data specified by path
            // Getting child data is done in ProcessDataToJsonResult(called by RenderFlatQueryable from base GridModel class)
            // We set up properties EnableRemoteLoadOnDemand to true and LoadOnDemandPath to be equal to path(before this we cached their original values in case of GetData() is used after that).
            // These 2 properties are used as flags - it is taken only those part of the DataSource specified by LoadOnDemandPath in method "ProcessDataToJsonResult"
            // NOTE: Before getting the data specified by path - the whole data source must be processed(DataBind should be performed - including transformations made by features)
            this.EnsureRequestForRemoteFeatures();
            bool? remoteLoD = this.EnableRemoteLoadOnDemand;
            string pathLoD = this.LoadOnDemandPath;

            this.EnableRemoteLoadOnDemand = true;
            this.LoadOnDemandPath = path;
            this.DataBind();
            LargeJsonResult res = this.DataView;
            // we revert the original values of the 2 properties in case of GetData() is used after that
            this.EnableRemoteLoadOnDemand = remoteLoD;
            this.LoadOnDemandPath = pathLoD;
            return res;
        }
        /// <summary>
        /// Check if the data source is flat(if ForeignKey is set) first transforms the flat to hierarhical data and after that the data source is transformed by features
        /// </summary>
        /// <param name="queryString"></param>
        /// <param name="queryable"></param>
        internal override void TransformDatasource(IQueryCollection queryString, IQueryable queryable)
        {
            // check whether datasource is flat and should be transformed to hierarchical data
            if (this.flatToHierarchicalData && !string.IsNullOrEmpty(this.ForeignKey) &&
                this.DataSource != null && this.DataSource is IQueryable)
            {
                this.DataSource = this.TransformFlatToHierarchicalData((IQueryable)this.DataSource).AsQueryable();
                this._flatToHierarchicalDataTransformed = true;
            }
            base.TransformDatasource(queryString, queryable);
        }
        /// <summary>
        /// Pre-process grid response
        /// </summary>
        /// <param name="result"></param>
        internal override void PreProcessResponse(LargeJsonResult result)
        {
            WrappedGridResponse response = result.Value as WrappedGridResponse;
            if (this._flatToHierarchicalDataTransformed)
            {
                // on client side if foreignKey is set then this means the dataSource is flat. 
                // If metadata property flatToHierarchicalData is set to true this means that the flat data is already transformed to hierarchical on the server and is sent to client as hierarchical - there is no need of additional transformation on the client side
                response.AddMetadata("flatToHierarchicalDataTransformed", true);
            }
        }

        /// <summary>
        /// Transform flat to hierarchical data(it should be set PrimaryKey, ForeignKey). Grid model should have property property name defined in "ChildDataKey".
        /// </summary>
        /// <param name="queryable">Flat data</param>
        /// <param name="parentRow">Parent data record </param>
        /// <param name="dataLevel"></param>
        /// <param name="fkCol"></param>
        /// <returns></returns>
        public IList TransformFlatToHierarchicalData(IQueryable queryable,
                                                            object parentRow = null,
                                                            int dataLevel = 0,
                                                            GridColumn fkCol = null)
        {
            string childDataKey = this.ChildDataKey,
                    fk = this.ForeignKey;
            object fkRootVal = ForeignKeyRootValue;
            PropertyInfo piChildren = null;
            if (fkCol == null)
            {
                fkCol = this.GetDataColumns().Where(c => c.Key == this.ForeignKey)
                            .SingleOrDefault();
            }
            if (fkCol == null)
            {
                return null;
            }

            // root level
            object parentVal;
            if (parentRow == null)
            {
                parentVal = this.ForeignKeyRootValue;
            }
            else
            {
                PropertyInfo piPK = parentRow.GetType().GetProperty(this.PrimaryKey);
                parentVal = piPK.GetValue(parentRow, null);
            }
            if (parentVal != null)
            {
                parentVal = parentVal.ToString();
            }
            // get records for the current layout - foreign key of the record to be equal to the parent row PK value
            // if parentRow is null - then this is root layout and then FK value should be equal to this.ForeignKeyRootValue
            FilterExpression f = new FilterExpression();
            f.Column = fkCol;
            f.Key = fkCol.Key;
            f.Logic = "AND";
            f.Condition = "equals";
            f.Expr = parentVal as string;
            GridFiltering filtering = new GridFiltering();
            IQueryable layoutRecords = queryable.Where(FilteringExtensions.BuildPredicate(new List<FilterExpression>() { f }, filtering.CaseSensitive), new object[0]);

            Type t = queryable.ElementType;
            var list = typeof(List<>);
            var listOfType = list.MakeGenericType(t);
            IList resultList = (IList)Activator.CreateInstance(listOfType);

            foreach (object record in layoutRecords)
            {
                resultList.Add(record);
                if (piChildren == null)
                {
                    piChildren = record.GetType().GetProperty(childDataKey);
                }
                ICollection children = this.TransformFlatToHierarchicalData(queryable, record, dataLevel + 1, fkCol);
                if (children != null && children.Count > 0)
                {
                    piChildren.SetValue(record, children, null);
                }
            }
            return resultList;
        }


        /// <summary>
        /// Processes the data source recursively as generating flatData and flatVisibleData, also setting metadata as dataLevel, expansion state, etc
        /// </summary>
        /// <param name="queryable">The queryable.</param>
        /// <param name="listExpansionStates">The list expansion states.</param>
        /// <returns></returns>
        public void ProcessDataSource(
                                    IQueryable queryable,
                                    Dictionary<object, bool> listExpansionStates = null)
        {
            this.ProcessDataSourceRecursively(queryable, listExpansionStates);
        }
        /// <summary>
        /// Processes the data source recursively for data layout. Generates flatData and flatVisibleData, also setting metadata as dataLevel, expansion state, etc
        /// </summary>
        /// <param name="queryable">The queryable.</param>
        /// <param name="listExpansionStates">The list expansion states.</param>
        /// <param name="parentVisible">if set to <c>true</c> [parent visible].</param>
        /// <param name="dataLevel">The data level.</param>
        /// <returns></returns>
        public IList ProcessDataSourceRecursively(
                                    IQueryable queryable,
                                    Dictionary<object, bool> listExpansionStates = null,
                                    bool parentVisible = true,
                                    int? dataLevel = null)
        {
            if (queryable == null)
            {
                return null;
            }
            #region Vars
            string propDataLevel = null,
                        propExpanded = null,
                        childDataKey = this.ChildDataKey;
            int? initExpDepth = this.InitialExpandDepth;
            bool setDataLevel;
            PropertyInfo propInfoChildren = null,
                            propInfoPK = null;
            #endregion// vars
            if (dataLevel == null)
            {
                dataLevel = 0;
            }
            if (this._recordsMetadata == null)
            {
                this._recordsMetadata = new Dictionary<object, Dictionary<string, object>>();
            }
            if (this.DataSourceSettings != null)
            {
                propDataLevel = this.DataSourceSettings.PropertyDataLevel;
                propExpanded = this.DataSourceSettings.PropertyExpanded;
            }
            if (string.IsNullOrEmpty(propExpanded))
            {
                listExpansionStates = null;
                propExpanded = null;
            }
            setDataLevel = !string.IsNullOrEmpty(propDataLevel) &&
                            (string.IsNullOrEmpty(this.ForeignKey) || this.flatToHierarchicalData);

            Type t = queryable.ElementType;
            var list = typeof(List<>);
            var listOfType = list.MakeGenericType(t);
            IList resultList = (IList)Activator.CreateInstance(listOfType);

            if (dataLevel == 0 || this._flatData == null)
            {
                this._flatData = (IList)Activator.CreateInstance(listOfType);
                this._flatVisibleData = (IList)Activator.CreateInstance(listOfType);
            }
            foreach (var record in queryable)
            {
                if (propInfoChildren == null)
                {
                    propInfoChildren = record.GetType().GetProperties()
                                                .Where(prop => prop.Name == childDataKey)
                                                .SingleOrDefault();
                }
                object childrenRecords = null;
                IQueryable children = null;
                if (propInfoChildren != null)
                {
                    childrenRecords = propInfoChildren.GetValue(record, null);
                }
                if (childrenRecords != null && childrenRecords is IEnumerable)
                {
                    children = ((IEnumerable)childrenRecords).AsQueryable();
                }
                // M.H. 17 June 2015 Fix for bug 201329: When remote paging is enabled and data is returned from action with TreeGridDataSource attribute all rows are marked as expanded.
                resultList.Add(record);

                #region Detect Expansion State
                if (propInfoPK == null && !string.IsNullOrEmpty(this.PrimaryKey))
                {
                    propInfoPK = record.GetType().GetProperties()
                                                .Where(prop => prop.Name == this.PrimaryKey)
                                                .SingleOrDefault();
                }
                bool resolvedExpansionState = false;
                object pkVal = null;
                bool exp = TreeGridModel.DEFAULT_EXPANSION_STATE;
                if (children != null &&
                    listExpansionStates != null && propInfoPK != null)
                {
                    pkVal = propInfoPK.GetValue(record, null);
                    if (listExpansionStates.ContainsKey(pkVal))
                    {
                        exp = listExpansionStates[pkVal];
                        resolvedExpansionState = true;
                    }
                }
                // if the record is not in listRowExpandedState
                if (!resolvedExpansionState &&
                    initExpDepth != null && initExpDepth != -1)
                {
                    exp = (dataLevel < initExpDepth);
                }
                #endregion
                Dictionary<string, object> metadata = this.GetMetadataForRecord(record);
                if (setDataLevel)
                {
                    this.AddMetadataForRecord(record, propDataLevel, dataLevel, metadata);
                }
                //this.AddMetadataForRecord(record, "__visible", parentVisible, metadata);

                if (TreeGridModel.GENERATE_FLAT_DATA)
                {
                    this._flatData.Add(record);
                    if (parentVisible)
                    {
                        this._flatVisibleData.Add(record);
                    }
                }
                bool hasChildren = false;
                // it is possible child data to be empty List
                if (children != null)
                {
                    // M.H. 17 June 2015 Fix for bug 201329: When remote paging is enabled and data is returned from action with TreeGridDataSource attribute all rows are marked as expanded.
                    IList listChildren = this.ProcessDataSourceRecursively(children,
                                        listExpansionStates,
                                        exp && parentVisible,
                                        dataLevel + 1);
                    int countChildren = listChildren.Count;
                    // if listChildren is IQueryable - calling Count(for iQueryable) could cause performance issues
                    if (countChildren > 0 || this.EnableRemoteLoadOnDemand == true)
                    {
                        hasChildren = true;
                        if (countChildren == 0)
                        {
                            exp = false;
                        }
                        this.AddMetadataForRecord(record, propExpanded, exp, metadata);
                    }
                }
                this.AddMetadataForRecord(record, childDataKey, hasChildren, metadata);
            }
            return resultList;
        }
        #endregion //ProcessDataSource		

        /// <summary>
        /// Gets the child data for the specified path. Used when remoteLoadOnDemand is true.
        /// (Example: If the treegrid has column ID set as primary key(and its Type is integer) then if path is 1/10 - then it founds record with pk value 1 from root layout - takes its children and finds amongst them record with primary key value 10 - returns its children)
        /// </summary>
        /// <param name="queryable">The queryable.</param>
        /// <param name="path">The path.</param>
        /// <param name="dataLevel">The data level.</param>
        /// <returns></returns>
        public IQueryable GetChildData(IQueryable queryable, string path, int dataLevel = 0)
        {
            if (queryable == null ||
                string.IsNullOrEmpty(this.ChildDataKey) ||
                string.IsNullOrEmpty(path) ||
                string.IsNullOrEmpty(this.PrimaryKey))
            {
                return queryable;
            }
            string pkVal;
            string[] pkVals = path.Split('/');
            int pkValsCount = pkVals.Count();
            if (dataLevel >= pkValsCount)
            {
                return queryable;
            }
            pkVal = pkVals[dataLevel];
            if (string.IsNullOrEmpty(pkVal))
            {
                return queryable;
            }
            queryable = queryable.Where(this.PrimaryKey + "== " + pkVals[dataLevel]);
            if (queryable.Count() == 0)
            {
                return queryable;
            }
            IQueryable children = null;
            foreach (var record in queryable)
            {
                PropertyInfo propInfoChildren = record.GetType().GetProperties()
                                                .Where(prop => prop.Name == this.ChildDataKey)
                                                .SingleOrDefault();
                object childrenRecords = null;
                if (propInfoChildren != null)
                {
                    childrenRecords = propInfoChildren.GetValue(record, null);
                }
                if (childrenRecords != null && childrenRecords is IEnumerable)
                {
                    children = ((IEnumerable)childrenRecords).AsQueryable();
                }
                break;
            }
            if (dataLevel == pkValsCount - 1)
            {
                return children;
            }
            return this.GetChildData(children, path, dataLevel + 1);
        }
        /// <summary>
        /// Gets the data level from path(used when EnableRemoteLoadOnDemand is true).
        /// </summary>
        /// <param name="path">The path.</param>
        /// <returns></returns>
        private int GetDataLevelFromPath(string path)
        {
            if (string.IsNullOrEmpty(path))
            {
                return 0;
            }
            return path.Split('/').Count();
        }
        /// <summary>
        /// Processes the data to JSON result -  - as adding metadata for each record
        /// </summary>
        /// <param name="queryable">The queryable.</param>
        /// <returns></returns>
        protected override LargeJsonResult ProcessDataToJsonResult(IQueryable queryable)
        {
            int level = 0;
            // in case of path(to child data) is specified in the URL then gets from queryable only this child data(used to be serialized to JSON)
            if (this.EnableRemoteLoadOnDemand == true && !string.IsNullOrEmpty(this.LoadOnDemandPath))
            {
                queryable = this.GetChildData(queryable, this.LoadOnDemandPath);
                // get current dataLevel that should be resolved
                // e.g. if path is 1/10/100 - this means it should be resolved records at dataLevel 4
                level = this.GetDataLevelFromPath(this.LoadOnDemandPath);
            }
            // traverse the whole data and set for each record its metadata properties(if any)
            List<object> records = this.ProcessDataToJsonResultRecursively(queryable, level);
            LargeJsonResult result = new LargeJsonResult(records);
            result.Value = records;
            return result;
        }
        private void ProcessChildData(IDictionary<string, object> dictRecord, object childData, bool exp,
                                  IDictionary<string, object> metadataRecord, int dataLevel)
        {
            if (childData == null)
            {
                return;
            }
            string childDataKey = this.ChildDataKey;
            bool initialFlatDataView = (this.DataSourceSettings != null && this.DataSourceSettings.InitialFlatDataView == true);
            // if initialFlatDataView is TRUE we should not traverse the whole data source - data(set in queryable) is already in flat data view representation
            if (!initialFlatDataView && childData is IEnumerable)
            {
                // if enableRemoteLoadOnDemand is TRUE then it should be returned ONLY data for the current layout - it should not be serialized to JSON child data.
                // NOTE: if the row is expanded(for instance: because of the initialExpandDepth, filtering is applied and child data is in result set, etc.) then it should be serialized child data as well.
                if (this.EnableRemoteLoadOnDemand == true && !exp)
                {

                    this.AddOrUpdateDictRecord(dictRecord, childDataKey, new List<object>() { });
                }
                else
                {
                    this.AddOrUpdateDictRecord(dictRecord, childDataKey, this.ProcessDataToJsonResultRecursively(((IEnumerable)childData).AsQueryable(),
                                                                            dataLevel + 1));
                }
            }
            else
            {
                if (metadataRecord == null || !metadataRecord.ContainsKey(childDataKey))
                {
                    this.AddOrUpdateDictRecord(dictRecord, childDataKey, childData);
                }
            }
        }
        private void AddOrUpdateDictRecord(IDictionary<string, object> dict, string key, object val)
        {
            if (dict.ContainsKey(key))
            {
                dict[key] = val;
            }
            else
            {
                dict.Add(key, val);
            }
        }
        /// <summary>
        /// Processes the data to json result recursively - as traversing the whole queryable. 
        /// When remoteLoadOnDemand is TRUE processes only records for the current layout - except of the cases when records are expanded(example - when filtering is applied and child records are in result set OR initialExpandDepth is set)
        /// </summary>
        /// <param name="queryable">The queryable.</param>
        /// <param name="dataLevel">The data level.</param>
        /// <returns></returns>
        private List<object> ProcessDataToJsonResultRecursively(IQueryable queryable,
                                                                                int dataLevel = 0)
        {
            if (queryable == null)
            {
                return null;
            }

            List<object> records = new List<object>();
            Dictionary<object, Dictionary<string, object>> dictMetadata = this._recordsMetadata;
            IEnumerable<PropertyInfo> properties = null;
            string propExp = this.DataSourceSettings.PropertyExpanded;
            int? initExpDepth = this.InitialExpandDepth;
            if (string.IsNullOrEmpty(propExp))
            {
                propExp = null;
            }
            foreach (var record in queryable)
            {
                Dictionary<string, object> dictRecord;
                bool isDict = false;
                if (record is Dictionary<string, object>)
                {
                    isDict = true;
                    dictRecord = (Dictionary<string, object>)record;
                }
                else
                {
                    if (properties == null)
                    {
                        properties = record.GetType().GetProperties();
                    }
                    dictRecord = new Dictionary<string, object>();

                }
                Dictionary<string, object> metadataRecord = null;
                if (dictMetadata.ContainsKey(record))
                {
                    metadataRecord = dictMetadata[record];
                }
                bool exp = false;
                if (metadataRecord != null)
                {
                    if (metadataRecord.ContainsKey(propExp))
                    {
                        exp = (bool)metadataRecord[propExp];
                    }
                }
                // if there isn't metadata for the data record THEN try to resolve expansion state from initialExpandDepth(if set)
                else if (initExpDepth != null && initExpDepth != -1)
                {
                    exp = (dataLevel < initExpDepth);
                }
                #region Process recursively child data
                if (isDict)
                {
                    if (dictRecord.ContainsKey(this.ChildDataKey))
                    {
                        this.ProcessChildData(dictRecord, dictRecord[this.ChildDataKey], exp, metadataRecord, dataLevel);
                    }
                }
                else
                {
                    foreach (PropertyInfo prop in properties)
                    {
                        if (prop.Name == this.ChildDataKey)
                        {
                            object childData = prop.GetValue(record, null);
                            this.ProcessChildData(dictRecord, childData, exp, metadataRecord, dataLevel);
                        }
                        else
                        {
                            dictRecord.Add(prop.Name, prop.GetValue(record, null));
                        }
                    }
                }
                #endregion

                if (metadataRecord != null)
                {
                    foreach (KeyValuePair<string, object> kvp in metadataRecord)
                    {
                        if (!dictRecord.ContainsKey(kvp.Key))
                        {
                            dictRecord.Add(kvp.Key, kvp.Value);
                        }
                    }
                }
                records.Add(dictRecord);
            }
            return records;
        }

        /// <summary>
        /// Adds the metadata for record.
        /// </summary>
        /// <param name="record">The record.</param>
        /// <param name="key">The key.</param>
        /// <param name="value">The value.</param>
        /// <param name="metadataRecord">The metadata record.</param>
        /// <returns></returns>
        internal Dictionary<string, object> AddMetadataForRecord(object record,
                                                                string key,
                                                                object value,
                                                                Dictionary<string, object> metadataRecord = null)
        {
            if (metadataRecord == null)
            {
                metadataRecord = this.GetMetadataForRecord(record);
            }
            if (String.IsNullOrEmpty(key))
            {
                return metadataRecord;
            }
            if (metadataRecord.ContainsKey(key))
            {
                metadataRecord[key] = value;
                return metadataRecord;
            }
            metadataRecord.Add(key, value);
            return metadataRecord;
        }
        /// <summary>
        /// Gets the metadata for record.
        /// </summary>
        /// <param name="record">The record.</param>
        /// <returns></returns>
        internal Dictionary<string, object> GetMetadataForRecord(object record)
        {
            if (this._recordsMetadata.ContainsKey(record))
            {
                return this._recordsMetadata[record];
            }

            Dictionary<string, object> metadata = new Dictionary<string, object>();
            this._recordsMetadata.Add(record, metadata);
            return metadata;
        }
        #endregion
    }

}