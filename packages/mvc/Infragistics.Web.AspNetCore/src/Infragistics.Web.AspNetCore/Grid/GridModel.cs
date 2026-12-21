#region usings
using System;
using System.Collections.Generic;
using System.Collections;
using System.Collections.Specialized;
using System.Linq;
using System.Linq.Expressions;


using System.IO;
using System.Text;
using System.Reflection;


using System.ComponentModel.DataAnnotations;
using System.Runtime.Serialization;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Http;
using Newtonsoft.Json;
using Newtonsoft.Json.Serialization;
using Microsoft.Extensions.Primitives;
using System.Collections.ObjectModel;
using Microsoft.AspNetCore.Razor.TagHelpers;

using Constants = Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Constants.GridTagHelper;
using Infragistics.Web.Mvc.Framework;
using System.Threading.Tasks;
using System.Data;

#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region GridModel
    /// <summary>
    /// model class describing all options of the grid, including data binding logic, etc. 
    /// </summary>
#if DNX4
    [Serializable]
#endif
    public class GridModel : LocalizationBaseModel, IGridModel
    {
        #region Constants
        /// <summary>
        /// after this value is exceeded, that is, after this number of rows have to be loaded at the same time, virtualization is automatically enabled
        /// </summary>
        public const int VIRTUALIZATION_THRESHOLD = 500; // if the rows to be rendered become more than 500, virtualization will be enabled
        /// <summary>
        /// average row height in pixels (default), used primarily when virtualization is enabled
        /// </summary>
        public const string AVG_ROW_HEIGHT = "25";
        /// <summary>
        /// default property name holding the data records in the response JSON
        /// </summary>
        public const string DEFAULT_RESPONSE_KEY = "Records";
        #endregion

        #region Members
        private IQueryable _originalDataSource = null;
        private bool _isMultiColumnHeader = false;
        private bool _isMultiColumnHeaderCheck = false;
        private List<GridColumn> _dataColumns = new List<GridColumn>();
        private Dictionary<string, List<object>> _unboundValues;
        private Dictionary<string, Dictionary<object, object>> _unboundValuesKeys;
        private HttpContext _context;
        #endregion

        #region Constructor
        /// <summary>
        /// constructor - initializes all values to their defaults, if the default value differs from the default for the Type 
        /// </summary>
        /// <remarks>
        /// A model that answers a grid's requests for data in a controller action (<see cref="GetData()"/>) needs the
        /// request for remote paging, sorting and filtering: create it with <see cref="GridModel(HttpContext)"/>, or pass
        /// the request to <see cref="GetData(HttpContext)"/>.
        /// </remarks>
        public GridModel()
        {
            // initialize default values (just the necessary ones)
            this.AutoGenerateColumns = true; // if no columns collection is specified, tries to auto-generate anyway 
            this.MergeUnboundColumns = false;
            // L.A. 25 June 2012 Task 115408 Because of performance reason AutoGenerateLayouts should be set to false
            this.AutoGenerateLayouts = false;
            //this.Virtualization = GridModel.VIRTUALIZATION_THRESHOLD;
            //this.RowVirtualization = false;
            //this.ColumnVirtualization = false;
            // this.ShowHeader = true;
            //this.ShowFooter = true;
            //this.FixedHeaders = true;
            //this.FixedFooters = true;
            //this.Scrollbars = true;
            //this.TabIndex = -1;
            //this.AccessibilityRendering = false;

            // this.Width = null;
            // this.Height = null;
            //this.AvgRowHeight = GridModel.AVG_ROW_HEIGHT;
            // this.DefaultColumnWidth = null;
            // this.HeaderTemplate = null;
            // this.RowTemplate = null;
            this.ResponseDataKey = GridModel.DEFAULT_RESPONSE_KEY;
            // this.Caption = null;

            // this.JQueryTemplating = true;

            // A.T. 4 April 2011 - changing default value to false so that JSON always get sent as key/value pairs - because it covers most of the use cases
            this.GenerateCompactJSONResponse = false;

            this.Columns = new List<GridColumn>();
            this.ColumnLayouts = new List<IGridModel>();
            this.ColumnKeys = new List<string>();
            this.Features = new List<GridFeature>();
            //this.UpdateUrl = null;
        }
        /// <summary>
        /// Initializes the model for a request: the model applies the request's remote paging, sorting and filtering
        /// parameters when it answers with data (<see cref="GetData()"/>).
        /// </summary>
        /// <param name="context">The request, for example the controller's HttpContext.</param>
        public GridModel(HttpContext context)
        {
            this._context = context;
            this.AutoGenerateColumns = true; // if no columns collection is specified, tries to auto-generate anyway 
            this.MergeUnboundColumns = false;
            // L.A. 25 June 2012 Task 115408 Because of performance reason AutoGenerateLayouts should be set to false
            this.AutoGenerateLayouts = false;
            // this.RowTemplate = null;
            this.ResponseDataKey = GridModel.DEFAULT_RESPONSE_KEY;
            // this.Caption = null;

            // this.JQueryTemplating = true;

            // A.T. 4 April 2011 - changing default value to false so that JSON always get sent as key/value pairs - because it covers most of the use cases
            this.GenerateCompactJSONResponse = false;

            this.Columns = new List<GridColumn>();
            this.ColumnLayouts = new List<IGridModel>();
            this.ColumnKeys = new List<string>();
            this.Features = new List<GridFeature>();
        }
        public GridModel(IHtmlHelper helper) : base(helper)
        {
            // initialize default values (just the necessary ones)
            this.AutoGenerateColumns = true; // if no columns collection is specified, tries to auto-generate anyway 
            this.MergeUnboundColumns = false;
            // L.A. 25 June 2012 Task 115408 Because of performance reason AutoGenerateLayouts should be set to false
            this.AutoGenerateLayouts = false;
            //this.Virtualization = GridModel.VIRTUALIZATION_THRESHOLD;
            //this.RowVirtualization = false;
            //this.ColumnVirtualization = false;
            // this.ShowHeader = true;
            //this.ShowFooter = true;
            //this.FixedHeaders = true;
            //this.FixedFooters = true;
            //this.Scrollbars = true;
            //this.TabIndex = -1;
            //this.AccessibilityRendering = false;

            // this.Width = null;
            // this.Height = null;
            //this.AvgRowHeight = GridModel.AVG_ROW_HEIGHT;
            // this.DefaultColumnWidth = null;
            // this.HeaderTemplate = null;
            // this.RowTemplate = null;
            this.ResponseDataKey = GridModel.DEFAULT_RESPONSE_KEY;
            // this.Caption = null;

            // this.JQueryTemplating = true;

            // A.T. 4 April 2011 - changing default value to false so that JSON always get sent as key/value pairs - because it covers most of the use cases
            this.GenerateCompactJSONResponse = false;

            this.Columns = new List<GridColumn>();
            this.ColumnLayouts = new List<IGridModel>();
            this.ColumnKeys = new List<string>();
            this.Features = new List<GridFeature>();
            //this.UpdateUrl = null;
        }
        #endregion

        #region Public properties
        /// <summary>
        /// a list of configurable and localized labels. 
        /// </summary>
        public new Infragistics.Web.Mvc.Grid.GridLocale Locale
        {
            get { return GetValue<Infragistics.Web.Mvc.Grid.GridLocale>("locale"); }
            set { SetValue<Infragistics.Web.Mvc.Grid.GridLocale>("locale", value); }
        }
        /// <summary>
        /// Sets the ID of the grid element that will contain all data rows when rendered 
        /// <see cref="IGridModel.ID"/>
        /// </summary>
        public string ID { get; set; }
        /// <summary>
        /// Gets/sets the Width of the grid 
        /// <see cref="IGridModel.Width"/>
        /// </summary>
        public string Width
        {
            get { return GetString("width"); }
            set { SetString("width", value); }
        }
        /// <summary>
        /// Gets/sets the Height of the grid 
        /// <see cref="IGridModel.Height"/>
        /// </summary>
        public string Height
        {
            get { return GetString("height"); }
            set { SetString("height", value); }
        }
        /// <summary>
        /// Sets the average row height for rows (through CSS)
        /// <see cref="IGridModel.AvgRowHeight"/>
        /// </summary>
        public string AvgRowHeight
        {
            get { return GetString("avgRowHeight"); }
            set { SetString("avgRowHeight", value); }
        }
        /// <summary>
        /// if false, Height will be directly set on the grid scrolling container, instead of the topmost DIV container
        /// <see cref="IGridModel.AvgRowHeight"/>
        /// </summary>
        public bool? AutoAdjustHeight
        {
            get { return GetBool("autoAdjustHeight"); }
            set { SetBool("autoAdjustHeight", value); }
        }
        /// <summary>
        /// Sets the defaultColumnWidth of the grid columns - px or just a number
        /// <see cref="IGridModel.DefaultColumnWidth"/>
        /// </summary>
        public string DefaultColumnWidth
        {
            get { return GetString("defaultColumnWidth"); }
            set { SetString("defaultColumnWidth", value); }
        }
        /// <summary>
        /// Sets the value of autoGenerateColumns
        /// if false a columns collection should be specified
        /// if no columns collection is specified and the property is false, will try to auto-generate anyway 
        /// <see cref="IGridModel.AutoGenerateColumns"/>
        /// </summary>
        public bool? AutoGenerateColumns
        {
            get { return GetBool("autoGenerateColumns"); }
            set { SetBool("autoGenerateColumns", value); }
        }
        /// <summary>
        /// Sets the original source Type
        /// True, when the grid is bound to datatable/dataset 
        /// False, when the grid is bound to any other source
        /// <see cref="IGridModel.AutoGenerateColumns"/>
        /// </summary>
        public bool? IsDataSetTableSource
        {
            get { return GetBool("isDataSetTableSource"); }
            set { SetBool("isDataSetTableSource", value); }
        }
        /// <summary>
        /// Enables/disables virtualization. Virtualization can greatly enhance rendering performance. If enabled, the number of actual rendered rows (DOM elements) will be constant and related to the visible viewport of the grid. As the end user scrolls, those DOM elements will be dynamically reused to render the new data.
        /// <see cref="IGridModel.Virtualization"/>
        /// </summary>
        public bool? Virtualization
        {
            get { return GetBool("virtualization"); }
            set { SetBool("virtualization", value); }
        }
        /// <summary>
        /// VirtualizationMode can be set to 'fixed' or 'continuous'
        /// <see cref="IGridModel.Virtualization"/>
        /// </summary>
        public VirtualizationMode? VirtualizationMode
        {
            get { return GetString("virtualizationMode") == null ? null : (VirtualizationMode?)Enum.Parse(typeof(VirtualizationMode), GetString("virtualizationMode"), true); }
            set { SetString("virtualizationMode", value == null ? null : value.ToString().ToLower()); }
        }
        /// <summary>
        /// vertical virtualization
        /// <see cref="IGridModel.RowVirtualization"/>
        /// </summary>
        public bool? RowVirtualization
        {
            get { return GetBool("rowVirtualization"); }
            set { SetBool("rowVirtualization", value); }
        }
        /// <summary>
        /// horizontal virtualization
        /// <see cref="IGridModel.ColumnVirtualization"/>
        /// </summary>
        public bool? ColumnVirtualization
        {
            get { return GetBool("columnVirtualization"); }
            set { SetBool("columnVirtualization", value); }
        }

        /// <summary>
        /// Settings related to content scrolling
        /// <see cref="IGridModel.ScrollSettings"/>
        /// </summary>
        [HtmlAttributeNotBound]
        public Infragistics.Web.Mvc.Grid.ScrollSettings ScrollSettings
        {
            get { return GetValue<Infragistics.Web.Mvc.Grid.ScrollSettings>("scrollSettings"); }
            set { SetValue<Infragistics.Web.Mvc.Grid.ScrollSettings>("scrollSettings", value); }
        }

        /*
        /// <summary>
        /// HTML in jQuery templating notation that will be used to render the header contents 
        /// the template doesn't include the THEAD tag, just a TR
        /// <see cref="IGridModel.HeaderTemplate"/>
        /// </summary>
        public string HeaderTemplate 
        { 
        
        }
         

        /// <summary>
        /// HTML in jQuery templating notation that will be used to render the row contents 
        /// the template doesn't include the TBODY tag, just a TR
        /// <see cref="IGridModel.RowTemplate"/>
        /// </summary>
        public string RowTemplate
        {
            get { return GetString("rowTemplate"); }
            set { SetString("rowTemplate", value); }
        }
        /// <summary>
        /// if true (default), JQuery templating will be used instead of custom rendering. 
        /// <see cref="IGridModel.JQueryTemplating"/>
        /// </summary>
        public bool? JQueryTemplating
        {
            get { return GetBool("jQueryTemplating"); }
            set { SetBool("jQueryTemplating", value); }
        }
        */
        /// <summary>
        /// the templating engine that will be used to render the grid and some specific parts of its ui
        /// </summary>
        public GridTemplatingEngine? TemplatingEngine
        {
            get
            {
                return GetString("templatingEngine") == null ?
                    null : (GridTemplatingEngine?)Enum.Parse(typeof(GridTemplatingEngine), GetString("templatingEngine"), true);
            }
            set
            {
                SetString("templatingEngine", value == null ? null : value.ToString().ToLower());
            }
        }
        /// <summary>
        /// data source - actual data (should implement IQueryable)
        /// <see cref="IGridModel.DataSource"/>
        /// </summary>
        [HtmlAttributeName(Constants.DataSourceAttributeName)]
        public object DataSource
        {
            get { return GetValue<object>("dataSource"); }
            set { SetValue<object>("dataSource", value); }
        }

        internal IQueryable OriginalDataSource
        {
            get { return this._originalDataSource; }
            set { this._originalDataSource = value as IQueryable; }
        }

        /// <summary>
        /// caches the current model Type, so that when hierarchical records are traversed recursively, 
        /// we don't call GetType() for every record's children, recursively. since GetType() is slow. 
        /// </summary>
        internal Type ModelType
        {
            get;
            set;
        }

        internal bool DidGenerateColumns
        {
            get;
            set;
        }

        /// <summary>
        /// URL that will be used to fetch data if DataSource is not defined, or for subsequent calls to paging, sorting, filtering, etc. 
        /// <see cref="IGridModel.DataSourceUrl"/>
        /// </summary>
        [HtmlAttributeName(Constants.DataSourceUrlAttributeName)]
        public string DataSourceUrl
        {
            get { return GetString("dataSourceUrl"); }
            set { SetString("dataSourceUrl", value); }
        }

        /// <summary>
        /// Type of the ClientDataSource. See the ClientDataSourceType enum
        /// <see cref="IGridModel.ClientDataSourceType"/>
        /// </summary>
        public ClientDataSourceType ClientDataSourceType
        {
            get { return GetString("clientDataSourceType") == null ? ClientDataSourceType.NotSet : (ClientDataSourceType)Enum.Parse(typeof(ClientDataSourceType), GetString("clientDataSourceType"), true); }
            set { SetString("clientDataSourceType", value.ToString().ToLower()); }
        }
        /// <summary>
        /// property in the response which holds the records array
        /// <see cref="IGridModel.ResponseDataKey"/>
        /// </summary>
        public string ResponseDataKey
        {
            get { return GetString("responseDataKey"); }
            set { SetString("responseDataKey", value); }
        }
        /// <summary>
        /// optional primary key . Mandatory if Editing is enabled 
        /// <see cref="IGridModel.PrimaryKey"/>
        /// </summary>
        public string PrimaryKey
        {
            get { return GetString("primaryKey"); }
            set { SetString("primaryKey", value); }
        }

        /// <summary>
        /// defines the property in the child layout which holds the non-unique id that links the child layout 
        /// to the parent. in cases of one to many relationships a foreign key will most probably *not* match the primary
        /// key of the child layout, so it will need to be defined. in one to one relationships the ForeignKey may be the
        /// same as the PrimaryKey
        /// </summary>
        public string ForeignKey
        {
            get { return GetString("foreignKey"); }
            set { SetString("foreignKey", value); }
        }

        /// <summary>
        /// show/hide grid header 
        /// <see cref="IGridModel.ShowHeader"/>
        /// </summary>
        public bool? ShowHeader
        {
            get { return GetBool("showHeader"); }
            set { SetBool("showHeader", value); }
        }
        /*
        /// <summary>
        /// show/hide grid footer
        /// <see cref="IGridModel.ShowFooter"/>
        /// </summary>
        public bool ShowFooter { get; set; }
        */

        /// <summary>
        /// if fixed headers is enabled, all headers and features that have their logic rendered in the header, will be rendered
        /// in a separate table above the data records table 
        /// <see cref="IGridModel.FixedHeaders"/>
        /// </summary>
        public bool? FixedHeaders
        {
            get { return GetBool("fixedHeaders"); }
            set { SetBool("fixedHeaders", value); }
        }

        /// <summary>
        /// fixed footer support 
        /// <see cref="IGridModel.FixedFooters"/>
        /// </summary>
        public bool FixedFooters { get; set; }


        /// <summary>
        /// text description above the grid header (spans all columns ) 
        /// <see cref="IGridModel.Caption"/>
        /// </summary>
        public string Caption
        {
            get { return GetString("caption"); }
            set { SetString("caption", value); }
        }

        /*
            /// <summary>
            /// if Width and Height are specified and Scrollbars is false, then the grid contents overflowing the width/height will be cut and
            /// no scrollbars will appear
            /// </summary>
            public bool Scrollbars { get; set; }
         */

        /// <summary>
        /// tab index of the grid main container element 
        /// <see cref="IGridModel.TabIndex"/>
        /// </summary>
        public int? TabIndex
        {
            get { return GetInt("tabIndex"); }
            set { SetInt("tabIndex", value); }
        }

        /// <summary>
        /// renders ARIA attributes and other accessibility attributes
        /// <see cref="IGridModel.AccessibilityRendering"/>
        /// </summary>
        public bool? AccessibilityRendering
        {
            get { return GetBool("accessibilityRendering"); }
            set { SetBool("accessibilityRendering", value); }
        }

        /// <summary>
        /// this will be always seto to False in the MVC Wrapper. This means that the $.ig.DataSource Client control will not
        /// apply any schema locally ! 
        /// <see cref="IGridModel.LocalSchemaTransform"/>
        /// </summary>
        public bool? LocalSchemaTransform
        {
            get { return GetBool("localSchemaTransform"); }
            set { SetBool("localSchemaTransform", value); }
        }

        /// <summary>
        /// <see cref="IGridModel.GenerateCompactJSONResponse"/>
        /// </summary>
        public bool? GenerateCompactJSONResponse
        {
            get { return GetBool("generateCompactJSONResponse"); }
            set { SetBool("generateCompactJSONResponse", value); }
        }

        /// <summary>
        /// <see cref="IGridModel.UpdateUrl"/>
        /// </summary>
        public string UpdateUrl
        {
            get { return GetString("updateUrl"); }
            set { SetString("updateUrl", value); }
        }
        /// <summary>
        /// <see cref="IGridModel.AdjustVirtualHeights"/>
        /// </summary>
        public bool? AdjustVirtualHeights
        {
            get { return GetBool("adjustVirtualHeights"); }
            set { SetBool("adjustVirtualHeights", value); }
        }
        /// <summary>
        /// <see cref="IGridModel.AlternateRowStyles"/>
        /// </summary>
        public bool? AlternateRowStyles
        {
            get { return GetBool("alternateRowStyles"); }
            set { SetBool("alternateRowStyles", value); }
        }
        /// <summary>
        /// <see cref="IGridModel.AvgColumnWidth"/>
        /// </summary>
        public string AvgColumnWidth
        {
            get { return GetString("avgColumnWidth"); }
            set { SetString("avgColumnWidth", value); }
        }
        /// <summary>
        /// <see cref="IGridModel.DataSourceType"/>
        /// </summary>
        [HtmlAttributeName(Constants.DataSourceTypeAttributeName)]
        public string DataSourceType
        {
            get { return GetString("dataSourceType"); }
            set { SetString("dataSourceType", value); }
        }
        /// <summary>
        /// <see cref="IGridModel.AutofitLastColumn"/>
        /// </summary>
        public bool? AutofitLastColumn
        {
            get { return GetBool("autofitLastColumn"); }
            set { SetBool("autofitLastColumn", value); }
        }

        /// <summary>
        /// <see cref="IGridModel.RestSettings"/>
        /// </summary>
        [HtmlAttributeNotBound]
        public RestSetting RestSettings
        {
            get { return GetModel<RestSetting>("restSettings"); }
            set { SetModel<RestSetting>("restSettings", value); }
        }

        /// <summary>
        /// <see cref="IGridModel.AutoCommit"/>
        /// </summary>
        public bool? AutoCommit
        {
            get { return GetBool("autoCommit"); }
            set { SetBool("autoCommit", value); }
        }

        /// <summary>
        /// <see cref="IGridModel.AggregateTransactions"/>
        /// </summary>
        public bool? AggregateTransactions
        {
            get { return GetBool("aggregateTransactions"); }
            set { SetBool("aggregateTransactions", value); }
        }

        /// <summary>
        /// <see cref="IGridModel.AutoFormat"/>
        /// </summary>
        public GridAutoFormat? AutoFormat
        {
            get { return (GridAutoFormat?)Enum.Parse(typeof(GridAutoFormat?), this.GetString("autoFormat"), true); }
            set { this.SetString("autoFormat", value == null ? null : value.ToString().ToLower()); }
        }

        /// <summary>
        /// <see cref="IGridModel.EnableHoverStyles"/>
        /// </summary>
        public bool? EnableHoverStyles
        {
            get { return GetBool("enableHoverStyles"); }
            set { SetBool("enableHoverStyles", value); }
        }

        /// <summary>
        /// <see cref="IGridModel.EnableUTCDates"/>
        /// </summary>
        public bool? EnableUTCDates
        {
            get { return GetBool("enableUTCDates"); }
            set { SetBool("enableUTCDates", value); }
        }

        /// <summary>
        /// <see cref="IGridModel.RenderCheckboxes"/>
        /// </summary>
        public bool? RenderCheckboxes
        {
            get { return GetBool("renderCheckboxes"); }
            set { SetBool("renderCheckboxes", value); }
        }

        /// <summary>
        /// defines the table name in the dataset that contains data for the current layout
        /// </summary>
        [HtmlAttributeName(Constants.DataMemberAttributeName)]
        public string DataMember
        {
            get { return GetString("DataMember"); }
            set { SetString("DataMember", value); }
        }
        /// <summary>
        /// If true then the unbound columns are merged to the datasource at runtime - indeed DataSource is expanded with the new data and this could cause performance issues when dataSource is huge
        /// if false then the unbound data is sent to the client
        /// </summary>
        public bool? MergeUnboundColumns
        {
            get { return GetBool("mergeUnboundColumns"); }
            set { SetBool("mergeUnboundColumns", value); }
        }
        /// <summary>
        /// When dataSource is string defines whether to set data source of Type JSONP
        /// </summary>
        public bool? JsonpRequest
        {
            get { return GetBool("jsonpRequest"); }
            set { SetBool("jsonpRequest", value); }
        }
        /// <summary>
        /// enables/disables check for resizing grid container
        /// </summary>
        public bool? EnableResizeContainerCheck
        {
            get { return GetBool("enableResizeContainerCheck"); }
            set { SetBool("enableResizeContainerCheck", value); }
        }
        /// <summary>
        /// Specifies the HTTP verb to be used to issue the requests to a remote data source.
        /// </summary>
        public string RequestType
        {
            get { return GetString("requestType"); }
            set { SetString("requestType", value); }
        }
        /// <summary>
        /// Content Type of the response. See http://api.jquery.com/jQuery.ajax/ => contentType
        /// </summary>
        public string ResponseContentType
        {
            get { return GetString("responseContentType"); }
            set { SetString("responseContentType", value); }
        }
        /// <summary>
        /// Configures how the feature chooser icon should display on header cells - e.g. to display as gear icon or to not show gear icon but on click/tap the header cell to show the feature chooser
        /// </summary>
        public FeatureChooserIconDisplayMode? FeatureChooserIconDisplay
        {
            get
            {
                return GetString("featureChooserIconDisplay") == null ? null : (FeatureChooserIconDisplayMode?)Enum.Parse(typeof(FeatureChooserIconDisplayMode), GetString("featureChooserIconDisplay"), true);
            }
            set
            {
                string val = null;
                if (value != null)
                {
                    val = value.ToString();
                    if (!String.IsNullOrEmpty(val))
                    {
                        val = Char.ToLower(val[0]) + val.Substring(1);
                    }
                }
                SetString("featureChooserIconDisplayMode", val);
            }
        }

        ///// <summary>
        ///// 
        ///// </summary>
        //public IHtmlHelper HtmlHelper { get; set; }

        /// <summary>
        /// <see cref="ModelBase.JsonFromModelStore(IDictionary&lt;string, object&gt;)"/>
        /// </summary>
        /// <param name="store"></param>
        /// <returns></returns>
        protected override string JsonFromModelStore(IDictionary<string, object> store)
        {
            if (store.Count == 0)
                // null representations are not placed as properties in the parent object
                return null;

            StringBuilder builder = new StringBuilder();
            // M.H. 3 Sep 2013 Fix for bug #146856: ClientEvents set through MVC are not rendered
            this.EnsureClientEvents(store, true);
            // serialize what's been set to DataSource directly. 
            this.ClientDataSourceType = ClientDataSourceType.JSON;
            JsonSerializerSettings settings = new JsonSerializerSettings();
            settings.DateTimeZoneHandling = DateTimeZoneHandling.Utc;

            if (!string.IsNullOrEmpty(this.DataSourceUrl))
            {
                if (this.DataView != null)
                {
                    builder.Append("dataSourceUrl: '" + this.DataSourceUrl + "',");
                    builder.Append("dataSource: " + JsonConvert.SerializeObject(this.DataView.Value, settings) + ",");
                }
                else
                {
                    builder.Append("dataSource: '" + this.DataSourceUrl + "',");
                }
            }
            else if (this.DataView != null)
            {
                builder.Append("dataSource: " + JsonConvert.SerializeObject(this.DataView.Value, settings) + ",");
            }

            if (this.ClientDataSourceType != ClientDataSourceType.NotSet && this.DataView != null)
            {
                builder.Append("dataSourceType: '" + this.GetDataSourceType(this.ClientDataSourceType) + "',");
            }
            builder.Append("autoGenerateColumns: false,");
            builder.Append("autoGenerateLayouts: false,");

            foreach (var kvp in store)
            {
                if (kvp.Key == "dataSourceUrl" || kvp.Key == "dataSource" ||
                    kvp.Key == "clientDataSourceType" || kvp.Key == "autoGenerateColumns" || kvp.Key == "autoGenerateLayouts")
                {
                    continue;
                }
                string val;
                if (kvp.Value == null)
                {
                    // this value has explicitly been set to null so we should preserve it
                    val = this.JsonFromString(null);
                }
                else
                {
                    val = this.JsonFromObject(kvp.Value);
                }

                // null representations are not placed as properties in the parent object
                if (val != null)
                {
                    builder.AppendFormat("{0}: {1}, ", kvp.Key, val);
                }
            }

            string res = builder.ToString().TrimEnd(',', ' ');

            if (string.IsNullOrEmpty(res))
                // null representations are not placed as properties in the parent object
                return string.Empty;
            else
                return string.Format("{{ {0} }}", res);
        }

        /// <summary>
        /// the DataView property contains the filtered and transformed data records after data binding and all feature transformations
        /// have been applied
        /// /// <see cref="IGridModel.DataView"/>
        /// </summary>
        [HtmlAttributeNotBound]
        public LargeJsonResult DataView { get; set; }

        #region Features
        /// <summary>
        /// a list of grid features
        /// </summary>
        [HtmlAttributeNotBound]
        public List<GridFeature> Features
        {
            get { return GetIEnumerable<List<GridFeature>>("features"); }
            set { SetIEnumerable("features", value); }
        }
        #endregion //Features

        #region Columns
        /// <summary>
        /// the grid columns
        /// </summary>
        [HtmlAttributeNotBound]
        public List<GridColumn> Columns
        {
            get { return GetIEnumerable<List<GridColumn>>("columns"); }
            set { SetIEnumerable("columns", value); }
        }

        /// <summary>
        /// Get grid data columns - it is useful when multicolumnheaders are enabled
        /// </summary>
        /// <param name="layout"></param>
        /// <returns></returns>
        public List<GridColumn> GetDataColumns(GridModel layout = null)
        {
            if (layout == null)
            {
                layout = this;
            }

            bool isMultiColumnHeader;
            List<GridColumn> gridColumns = layout.Columns;

            if (layout._isMultiColumnHeaderCheck == false)
            {
                if (layout.CheckIsMultiColumnHeader())
                {
                    gridColumns = layout.GetLayoutColumns(layout.Columns, out isMultiColumnHeader);
                    layout._dataColumns = gridColumns;
                    layout._isMultiColumnHeader = true;
                }
                else
                {
                    layout._isMultiColumnHeader = false;
                }
                layout._isMultiColumnHeaderCheck = true;
            }
            else if (layout._isMultiColumnHeader)
            {
                gridColumns = layout._dataColumns;
            }
            return gridColumns;
        }
        internal List<string> ColumnKeys { get; set; }
        #endregion //Columns

        /// <summary>
        /// Sets custom attributes of the div on which the Grid widget will be created.
        /// </summary>
        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; set; }

        #region ColumnLayouts
        /// <summary>
        /// 
        /// </summary>
        [HtmlAttributeNotBound]
        public List<IGridModel> ColumnLayouts
        {
            get { return GetIEnumerable<List<IGridModel>>("columnLayouts"); }
            set { SetIEnumerable("columnLayouts", value); }

        }
        #endregion

        #region ExpandCollapseAnimations
        /// <summary>
        /// expand/collapse animations
        /// </summary>
        public bool? ExpandCollapseAnimations
        {
            get
            {
                return GetBool("expandCollapseAnimations");
            }
            set
            {
                SetBool("expandCollapseAnimations", value);
            }
        }
        #endregion // ExpandCollapseAnimations

        #region AnimationDuration
        /// <summary>
        /// expand / collapse animation duration
        /// </summary>
        public int? AnimationDuration
        {
            get
            {
                return GetInt("animationDuration");
            }
            set
            {
                SetInt("animationDuration", value);
            }
        }
        #endregion // AnimationDuration

        #region ExpandTooltip
        /// <summary>
        /// expand tooltip
        /// </summary>
        public string ExpandTooltip
        {
            get
            {
                return GetString("expandTooltip");
            }
            set
            {
                SetString("expandTooltip", value);
            }
        }
        #endregion // ExpandTooltip

        #region CollapseTooltip
        /// <summary>
        /// collapse tooltip
        /// </summary>
        public string CollapseTooltip
        {
            get
            {
                return GetString("collapseTooltip");
            }
            set
            {
                SetString("collapseTooltip", value);
            }
        }
        #endregion // CollapseTooltip

        #region ExpandColWidth
        /// <summary>
        /// expand column width
        /// </summary>
        public string ExpandColWidth
        {
            get
            {
                return GetString("expandColWidth");
            }
            set
            {
                SetString("expandColWidth", value);
            }
        }
        #endregion // ExpandColWidth

        #region LoadOnDemand
        /// <summary>
        /// load on demand support
        /// </summary>
        public bool? LoadOnDemand
        {
            get
            {
                return GetInt("initialDataBindDepth") > -1 ? true : false;
            }
            set
            {
                if (value == true)
                {
                    SetInt("initialDataBindDepth", 0);
                }
                else
                {
                    SetInt("initialDataBindDepth", -1);
                }

            }
        }
        #endregion

        #region InitialExpandDepth
        /// <summary>
        ///  initial expansion of rows
        /// </summary>
        public int? InitialExpandDepth
        {
            get
            {
                return GetInt("initialExpandDepth");
            }
            set
            {
                SetInt("initialExpandDepth", value);
            }
        }
        #endregion

        #region OData
        /// <summary>
        /// <see cref="IGridModel.OData"/>
        /// </summary>
        public bool? OData
        {
            get { return GetBool("odata"); }
            set { SetBool("odata", value); }
        }
        #endregion

        #region Rest
        /// <summary>
        /// <see cref="IGridModel.Rest"/>
        /// </summary>
        public bool? Rest
        {
            get
            {
                return GetBool("rest");
            }
            set
            {
                SetBool("rest", value);
            }
        }
        #endregion

        #region AutoGenerateLayouts
        /// <summary>
        /// auto generates layouts from the Model's dataSource that's passed
        /// </summary>
        public bool? AutoGenerateLayouts
        {
            get
            {
                return GetBool("autoGenerateLayouts");
            }
            set
            {
                SetBool("autoGenerateLayouts", value);
            }
        }
        #endregion

        #endregion

        #region Unbound Columns methods
        /// <summary>
        /// Returns whether the grid has unbound columns
        /// </summary>
        /// <returns></returns>
        public bool HasUnboundColumns()
        {
            foreach (GridColumn column in this.GetDataColumns())
            {
                if (column.IsUnbound)
                    return true;
            }
            return false;
        }
        /// <summary>
        /// Get list of unbound columns
        /// </summary>
        /// <returns></returns>
        public List<UnboundColumn> GetUnboundColumns()
        {
            List<UnboundColumn> res = new List<UnboundColumn>();
            foreach (GridColumn column in this.GetDataColumns())
            {
                if (column.IsUnbound)
                {
                    res.Add((UnboundColumn)column);
                }
            }
            return res;
        }
        /// <summary>
        /// This method set unbound values for the specified column key. It should be called after unbound columns with the specified key is set. 
        /// It should be set mapping between key of the dictionary and primary key
        /// </summary>
        /// <param name="key"></param>
        /// <param name="values"></param>
        public void SetUnboundValues(string key, Dictionary<object, object> values)
        {
            bool found = false;

            foreach (GridColumn column in this.GetDataColumns())
            {
                if (column.IsUnbound && column.Key == key)
                {
                    found = true;
                    break;
                }
            }

            if (found == false)
            {
                throw new Exception("Unbound column with key " + key + " is not found!");
            }

            if (this._unboundValuesKeys == null)
            {
                this._unboundValuesKeys = new Dictionary<string, Dictionary<object, object>>();
            }

            if (this._unboundValuesKeys.ContainsKey(key))
            {
                this._unboundValuesKeys[key] = values;
            }
            else
            {
                this._unboundValuesKeys.Add(key, values);
            }
        }

        /// <summary>
        /// This method set unbound values for the specified column key. It should be called after unbound columns are set in columns list object
        /// Values of unbound columns are shown as ordered in the list
        /// </summary>
        /// <param name="key"></param>
        /// <param name="values"></param>
        public void SetUnboundValues(string key, List<object> values)
        {
            bool found = false;

            foreach (GridColumn column in this.GetDataColumns())
            {
                if (column.IsUnbound && column.Key == key)
                {
                    found = true;
                    break;
                }
            }

            if (found == false)
            {
                throw new Exception("Unbound column with key " + key + " is not found!");
            }

            if (this._unboundValues == null)
            {
                this._unboundValues = new Dictionary<string, List<object>>();
            }

            if (this._unboundValues.ContainsKey(key))
            {
                this._unboundValues[key] = values;
            }
            else
            {
                this._unboundValues.Add(key, values);
            }
        }
        /// <summary>
        /// If the developer sets unboundValues using list of values then 
        /// it is traversed all unbound values and we create map between primary key and unbound values as set them in Dictionary if _unboundValuesKeys
        /// </summary>
        /// <param name="baseLayout"></param>
        /// <param name="queryable"></param>
        private void GetUnboundColumnKeys(GridModel baseLayout, IQueryable queryable)
        {
            if (string.IsNullOrEmpty(baseLayout.PrimaryKey) ||
                baseLayout._unboundValues == null || baseLayout._unboundValues.Count == 0)
            {
                return;
            }

            int i = 0, uListCount;
            string ucKey;
            List<object> uList;
            Dictionary<object, object> dict;
            bool? _list = null;
            Type t = null;
            // M.H. 18 Sep 2012 Fix for bug #121672
            foreach (KeyValuePair<string, List<object>> kvp in baseLayout._unboundValues)
            {
                i = 0;
                ucKey = kvp.Key;
                if (baseLayout._unboundValuesKeys != null && baseLayout._unboundValuesKeys.ContainsKey(ucKey))
                {
                    continue;
                }

                uList = kvp.Value;
                uListCount = uList.Count;
                dict = new Dictionary<object, object>();

                foreach (object record in queryable)
                {
                    if (uListCount <= i)
                    {
                        break;
                    }

                    if (_list == null)
                    {
                        if (record is Dictionary<string, object>)
                        {
                            _list = false;
                        }
                        else
                        {
                            _list = true;
                        }
                    }
                    if (t == null && _list.Value)
                    {
                        t = record.GetType();
                    }

                    if (_list.Value)
                    {
                        PropertyInfo pi = t.GetProperty(baseLayout.PrimaryKey);
                        dict.Add(pi.GetValue(record, new object[] { }), uList[i]);
                    }
                    else
                    {
                        dict.Add(((Dictionary<string, object>)record)[baseLayout.PrimaryKey], uList[i]);
                    }

                    i++;
                }
                baseLayout.SetUnboundValues(ucKey, dict);
            }
        }
        private object GetPKValueByRecord(object record, string primaryKey, bool? isList, Type listType)
        {
            // M.H. 18 Sep 2012 Fix for bug #121675
            if (isList.Value)
            {
                PropertyInfo pi = listType.GetProperty(primaryKey);
                return pi.GetValue(record, new object[] { });
            }
            else
            {
                return ((Dictionary<string, object>)record)[primaryKey];
            }
        }
        private void InsertUnboundValueDataRecord(Dictionary<string, object> d, GridModel baseLayout,
                                                    List<GridColumn> columns,
                                                    object record,
                                                    Type listType,
                                                    bool? isList,
                                                    string unboundColumnKey,
                                                    bool hasUnboundValuesKeys,
                                                    bool hasUnboundValues,
                                                    bool hasPrimaryKey,
                                                    int counterRow = 0)
        {
            Dictionary<object, object> dictUnboundValues;
            List<object> listUnboundValues;
            object pkValue;

            if (hasUnboundValuesKeys && baseLayout._unboundValuesKeys.TryGetValue(unboundColumnKey, out dictUnboundValues))
            {
                if (!d.TryGetValue(baseLayout.PrimaryKey, out pkValue))
                {
                    // get primary key value
                    pkValue = this.GetPKValueByRecord(record, baseLayout.PrimaryKey, isList, listType);
                }
                object unboundValue = null;
                if (pkValue != null && dictUnboundValues.TryGetValue(pkValue, out unboundValue))
                {
                    d.Add(unboundColumnKey, unboundValue);
                }
                else
                {
                    d.Add(unboundColumnKey, null);
                }

            }
            else if (!hasPrimaryKey && hasUnboundValues && baseLayout._unboundValues.TryGetValue(unboundColumnKey, out listUnboundValues))
            {
                if (counterRow < listUnboundValues.Count)
                {
                    d.Add(unboundColumnKey, listUnboundValues[counterRow]);
                }
                else
                {
                    d.Add(unboundColumnKey, null);
                }
            }
            else
            {
                d.Add(unboundColumnKey, null);
            }
        }
        /// <summary>
        /// Expand queryable as traverse it and adds unbound columns - it is possible as using map between primary key and unbound value
        /// If there isn't such values than the data for unbound columns is populated with default null values
        /// </summary>
        /// <param name="queryable"></param>
        /// <param name="response"></param>
        /// <param name="baseLayout"></param>
        /// <returns></returns>
        private WrappedGridResponse MergeUnboundValues(IQueryable queryable, WrappedGridResponse response, GridModel baseLayout)
        {
            Type t = baseLayout.ModelType;

            if (baseLayout.HasUnboundColumns())
            {
                int counterRow = 0;
                List<Dictionary<string, object>> newRecords = new List<Dictionary<string, object>>();
                bool hasPrimaryKey = !string.IsNullOrEmpty(baseLayout.PrimaryKey);
                bool hasUnboundValuesKeys = (hasPrimaryKey &&
                                                baseLayout._unboundValuesKeys != null &&
                                                baseLayout._unboundValuesKeys.Count > 0);
                bool hasUnboundValues = (baseLayout._unboundValues != null && baseLayout._unboundValues.Count > 0);

                bool? _list = null;

                foreach (object record in queryable)
                {
                    if (_list == null)
                    {
                        if (record is Dictionary<string, object>)
                        {
                            _list = false;
                        }
                        else
                        {
                            _list = true;
                        }
                    }
                    if (t == null && _list.Value)
                    {
                        t = record.GetType();
                        this.ModelType = t;
                    }
                    Dictionary<string, object> d = new Dictionary<string, object>();

                    List<GridColumn> columns = this.GetDataColumns(baseLayout);
                    // for each column on the root level, add the property value which corresponds to it 
                    foreach (GridColumn c in columns)
                    {
                        if (c.Key == null)
                        {
                            continue;
                        }
                        if (!c.IsUnbound)
                        {
                            if (_list.Value)
                            {
                                PropertyInfo pi = t.GetProperty(c.Key);
                                d[c.Key] = pi.GetValue(record, new object[] { });
                            }
                            else
                            {
                                d[c.Key] = ((Dictionary<string, object>)record)[c.Key];
                            }
                        }
                        else
                        {
                            this.InsertUnboundValueDataRecord(d, baseLayout, columns, record, t, _list, c.Key, hasUnboundValuesKeys, hasUnboundValues, hasPrimaryKey, counterRow);
                        }
                    }
                    counterRow++;
                    ((List<object>)response.Records).Add(d);
                }
            }
            return response;
        }

        /// <summary>
        /// Expand queryable as traverse it and adds unbound columns - it is possible as using map between primary key and unbound value
        /// If there isn't such values than the data for unbound columns is populated with default null values
        /// </summary>
        /// <param name="baseLayout"></param>
        /// <param name="queryable"></param>
        /// <returns></returns>
        private IQueryable ExpandDSUnboundColumns(GridModel baseLayout, IQueryable queryable)
        {
            int i, listCount;
            List<Dictionary<string, object>> newRecords = new List<Dictionary<string, object>>();

            if (baseLayout.HasUnboundColumns())
            {
                if (!string.IsNullOrEmpty(baseLayout.PrimaryKey))
                {
                    if (baseLayout._unboundValuesKeys != null && baseLayout._unboundValuesKeys.Count > 0)
                    {
                        newRecords = new List<Dictionary<string, object>>();
                        foreach (object record in queryable)
                        {
                            PropertyInfo[] properties = record.GetType().GetProperties();
                            Dictionary<string, object> resultObject = new Dictionary<string, object>();
                            object primaryKeyValue = null;
                            foreach (PropertyInfo prop in properties)
                            {
                                object value = prop.GetValue(record, null);
                                if (baseLayout.PrimaryKey == prop.Name)
                                {
                                    primaryKeyValue = value;
                                }
                                resultObject.Add(prop.Name, value);
                            }
                            if (primaryKeyValue != null)
                            {
                                object value;
                                foreach (KeyValuePair<string, Dictionary<object, object>> kvp in baseLayout._unboundValuesKeys)
                                {
                                    if (kvp.Value.TryGetValue(primaryKeyValue, out value))
                                    {
                                        resultObject.Add(kvp.Key, value);
                                    }
                                    else
                                    {
                                        resultObject.Add(kvp.Key, null);
                                    }
                                }
                            }
                            newRecords.Add(resultObject);
                        }
                        queryable = newRecords.AsQueryable();

                    }
                }
                // M.H. 30 Aug 2012 Fix for bug #120134
                else if (baseLayout._unboundValues != null && baseLayout._unboundValues.Count > 0)
                {
                    listCount = baseLayout._unboundValues.Count;
                    i = 0;
                    foreach (object record in queryable)
                    {
                        PropertyInfo[] properties = record.GetType().GetProperties();
                        Dictionary<string, object> resultObject = new Dictionary<string, object>();
                        foreach (PropertyInfo prop in properties)
                        {
                            object value = prop.GetValue(record, null);
                            resultObject.Add(prop.Name, value);
                        }
                        foreach (KeyValuePair<string, List<object>> kvp in baseLayout._unboundValues)
                        {
                            List<object> list = kvp.Value;
                            if (i < list.Count)
                            {
                                resultObject.Add(kvp.Key, list[i]);
                            }
                            else
                            {
                                resultObject.Add(kvp.Key, null);
                            }
                        }
                        i++;
                        newRecords.Add(resultObject);
                    }
                    queryable = newRecords.AsQueryable();
                }
                // M.H. 3 Sep 2012 Fix for bug #120312
                // check if there are unbound columns which have not values - if so traverse the whole datasource and add default values
                List<UnboundColumn> unboundColumns = baseLayout.GetUnboundColumns();
                List<UnboundColumn> listUC = new List<UnboundColumn>();
                foreach (UnboundColumn column in unboundColumns)
                {
                    if ((baseLayout._unboundValues != null && baseLayout._unboundValues.ContainsKey(column.Key)) ||
                        (baseLayout._unboundValuesKeys != null && baseLayout._unboundValuesKeys.ContainsKey(column.Key)))
                    {
                        continue;
                    }
                    listUC.Add(column);
                }

                if (listUC.Count > 0)
                {
                    newRecords = new List<Dictionary<string, object>>();
                    Dictionary<string, object> resultObject = new Dictionary<string, object>();
                    foreach (object record in queryable)
                    {
                        if (record is Dictionary<string, object>)
                        {
                            resultObject = (Dictionary<string, object>)record;
                        }
                        else
                        {
                            PropertyInfo[] properties = record.GetType().GetProperties();
                            resultObject = new Dictionary<string, object>();
                            foreach (PropertyInfo prop in properties)
                            {
                                object value = prop.GetValue(record, null);
                                resultObject.Add(prop.Name, value);
                            }
                        }

                        foreach (UnboundColumn column in listUC)
                        {
                            resultObject.Add(column.Key, null);
                        }
                        newRecords.Add(resultObject);
                    }
                    queryable = newRecords.AsQueryable();
                }
            }
            return queryable;
        }
        #endregion

        #region DataBind
        private void FillColumnKeys(List<string> keys, List<GridColumn> columns)
        {
            foreach (GridColumn col in columns)
            {
                if (!keys.Contains(col.Key))
                    keys.Add(col.Key);
            }
        }
        internal virtual void PreprocessDataSource(string searchKey = null, object searchVal = null)
        {
            // M.H. 7 Jul 2014 Fix for bug #173101: Hierarchical Grid automatic Load on Demand doesn't work for [DataSets with] string primary keys
            if (searchVal == null)
            {
                searchVal = 0;
            }
            if (this.DataSource != null && (typeof(System.Data.DataTable).IsAssignableFrom(this.DataSource.GetType())
                || typeof(System.Data.DataSet).IsAssignableFrom(this.DataSource.GetType())))
            {
                this.IsDataSetTableSource = true;
                List<object> newDataSource = new List<object>();

                //M.K. No DataTable in dnx core 5...

                if (this.DataSource != null && typeof(System.Data.DataTable).IsAssignableFrom(this.DataSource.GetType()))
                {
                    DataTable dataSourceTable = (this.DataSource as System.Data.DataTable);
                    SetPrimaryKeyFromTable(this, dataSourceTable);
                    if (this.AutoGenerateColumns == true)
                    {
                        foreach (DataColumn col in dataSourceTable.Columns)
                        {
                            FillColumnKeys(this.ColumnKeys, this.Columns);
                            if (!this.ColumnKeys.Contains(col.ColumnName))
                            {
                                this.Columns.Add(new GridColumn(col.ColumnName, col.ColumnName, DataUtils.GetColumnType(col.DataType), null));
                                this.ColumnKeys.Add(col.ColumnName);
                            }
                        }
                    }
                    List<DataRowView> dataRowViewFiltered = GetDataRowViewFiltered(dataSourceTable.DefaultView, searchKey, searchVal);
                    List<GridColumn> columns = this.GetDataColumns();
                    foreach (DataRowView dataRowView in dataRowViewFiltered)
                    {
                        Dictionary<string, object> dict = new Dictionary<string, object>();
                        for (int i = 0; i < columns.Count; ++i)
                        {
                            int tableColIndex = dataRowView.Row.Table.Columns.IndexOf(columns[i].Key);
                            // M.H. 30 Aug 2012 Fix for bug #119961
                            if (columns[i].IsUnbound)
                            {
                                if (this.MergeUnboundColumns == true)
                                {
                                    dict.Add(columns[i].Key, null);
                                }
                            }
                            else
                            {
                                dict.Add(columns[i].Key, dataRowView.Row.ItemArray[tableColIndex]);
                            }
                        }
                        newDataSource.Add(dict);
                    }
                }
                else if (this.DataSource != null && typeof(System.Data.DataSet).IsAssignableFrom(this.DataSource.GetType()))
                {
                    DataSet ds = (this.DataSource as System.Data.DataSet);
                    if (this.AutoGenerateLayouts == true && ds.Tables.Count > 0)
                    {
                        SetPrimaryKeyFromTable(this, ds.Tables[0]);
                        ConvertDataViewRecursive(this, ds.Tables[0].DefaultView, newDataSource, searchKey, searchVal);
                    }
                    else if (this.AutoGenerateLayouts == false && ds.Tables.Contains(this.DataMember))
                    {
                        ConvertDataViewRecursive(this, ds.Tables[this.DataMember].DefaultView, newDataSource, searchKey, searchVal);
                    }
                }
                this.OriginalDataSource = newDataSource.AsQueryable();
                this.DataSource = newDataSource.AsQueryable();
            }
            else
            {
                this.OriginalDataSource = this.DataSource as IQueryable;

            }
        }

        private void SetPrimaryKeyFromTable(GridModel model, DataTable dataTable)
        {
            if (dataTable.PrimaryKey.Length > 0)
            {
                model.PrimaryKey = dataTable.PrimaryKey[0].ColumnName;
            }
        }



        private List<DataRowView> GetDataRowViewFiltered(DataView dataView, string searchKey, object searchVal)
        {
            List<DataRowView> dataRowViewFiltered = new List<DataRowView>();
            if (!string.IsNullOrEmpty(searchKey))
            {
                dataView.Sort = searchKey;
                dataRowViewFiltered = dataView.FindRows(searchVal).OfType<DataRowView>().ToList();
            }
            else
            {
                foreach (DataRowView dataRowView in dataView)
                {
                    dataRowViewFiltered.Add(dataRowView);
                }
            }
            return dataRowViewFiltered;
        }

        private void ConvertDataViewRecursive(GridModel model, DataView dataView, List<object> newDataSource, string searchKey, object searchVal)
        {
            DataTable table = dataView.Table;
            GridColumnLayoutModel layout = new GridColumnLayoutModel();
            List<DataRowView> dataRowViewFiltered = GetDataRowViewFiltered(dataView, searchKey, searchVal);

            foreach (DataRowView dataRowView in dataRowViewFiltered)
            {
                Dictionary<string, object> dict = new Dictionary<string, object>();
                string modelKey = "";
                if (model is GridColumnLayoutModel)
                {
                    modelKey = (model as GridColumnLayoutModel).Key;
                }

                for (int i = 0; i < table.Columns.Count; ++i)
                {
                    string col = table.Columns[i].ColumnName;
                    int tableColIndex = table.Columns.IndexOf(col);
                    dict.Add(col, dataRowView.Row.ItemArray[tableColIndex]);
                    FillColumnKeys(model.ColumnKeys, model.Columns);
                    if (model.AutoGenerateColumns == true && (!model.ColumnKeys.Contains(col) && (modelKey == "" || (modelKey != "" && modelKey == table.TableName))))
                    {
                        model.ColumnKeys.Add(col);
                        model.Columns.Add(new GridColumn(col, col, DataUtils.GetColumnType(table.Columns[i].DataType), null));
                    }
                }

                foreach (DataRelation dr in table.ChildRelations)
                {
                    DataView childView = dataRowView.CreateChildView(dr);
                    List<object> childList = new List<object>();
                    if (model.AutoGenerateLayouts == false)
                    {
                        layout = FindLayoutByDataMember(model, childView.Table.TableName);
                        if (layout == null)
                        {
                            break;
                        }
                    }
                    layout = HasLayoutWithKey(model, childView.Table.TableName);
                    if (layout == null)
                    {
                        layout = new GridColumnLayoutModel();
                        layout.Key = childView.Table.TableName;
                        layout.AutoGenerateLayouts = true;
                        layout.AutoGenerateColumns = true;
                        SetPrimaryKeyFromTable(layout, childView.Table);
                        model.ColumnLayouts.Add(layout);
                    }
                    dict.Add(childView.Table.TableName, childList);
                    ConvertDataViewRecursive(layout, childView, childList, searchKey, searchVal);
                }
                newDataSource.Add(dict);
            }
        }

        private GridColumnLayoutModel HasLayoutWithKey(GridModel model, string targetKey)
        {
            foreach (GridColumnLayoutModel searchFor in model.ColumnLayouts)
            {
                if (searchFor.Key == targetKey)
                {
                    return searchFor;
                }
            }
            return null;
        }
        private GridColumnLayoutModel FindLayoutByDataMember(GridModel model, string dataMember)
        {
            foreach (GridColumnLayoutModel target in model.ColumnLayouts)
            {
                if (target.DataMember == dataMember)
                {
                    return target;
                }
            }
            return null;
        }
        /// <summary>
        /// performs data binding and calls TransformDataSource on all features
        /// after that, sets the resulting IQueryable to the DataView property
        /// </summary>
        /// <remarks>
        /// For a POST request the paging, sorting and filtering parameters come from the request's body, which ASP.NET Core
        /// reads asynchronously: this method blocks until they are read. <see cref="DataBindAsync()"/> does not.
        /// </remarks>
        public void DataBind()
        {
            this.PreprocessDataSource();
            // Wait for the request's parameters: the records were rendered before they were applied (IgniteUI/igniteui-jquery#66). ASP.NET Core has
            // no synchronization context, so blocking here does not deadlock.
            this.DataBindInternal().GetAwaiter().GetResult();
            this.DataBindRecords();
        }
        /// <summary>
        /// performs data binding and calls TransformDataSource on all features, after that sets the resulting IQueryable to
        /// the DataView property; reads the request's paging, sorting and filtering parameters without blocking
        /// </summary>
        /// <returns>The task that completes when the data is bound.</returns>
        public async Task DataBindAsync()
        {
            this.PreprocessDataSource();
            await this.DataBindInternal();
            this.DataBindRecords();
        }
        private void DataBindRecords()
        {
            // check if there are child layouts defined and according to the value of DataBindDepth, process the 
            // data binding of the children
            /*
            if (this.InitialDataBindDepth == null)
            {
                this.BindChildren(this.ColumnLayouts, 0);
            }
            else
            {
                this.BindChildren(this.ColumnLayouts, (int)this.InitialDataBindDepth);
            }
             */
            // M.H. 14 Sep 2012 Fix for bug #121288
            if (this.ColumnLayouts.Count > 0 || this.HasUnboundColumns())
            {
                this.AnalyzeUnboundableColumnInColumnDefinition(this);
            }

            if (this.DataSource == null)
            {
                // M.H. 4 Sep 2012 Fix for bug #120134
                return; // nothing to bind to
            }
            IQueryable queryable = this.DataSource as IQueryable;

            // first check if we want to AutoGenerateLayouts (false by default)
            if (this.ColumnLayouts.Count == 0 && this.AutoGenerateLayouts == true && this.IsDataSetTableSource != true)
            {
                this.GenerateLayouts();
            }
            else
            {
                this.InheritFeatures();
            }
            if (this.ColumnLayouts.Count > 0)
            {
                // for each layout, check if AutoGenerateColumns is true, and generate columns for it recursively
                this.GenerateLayoutColumnsRecursive(this);
                List<object> records = new List<object>();
                this.RenderHierarchicalQueryable(queryable);
            }
            else
            {
                this.RenderFlatQueryable(queryable);
            }
        }
        /// <summary>
        /// data binding for hierarchies. Example:
        /// </summary>
        /// <param name="path"></param>
        /// <param name="layout"></param>
        public void DataBind(string path, string layout)
        {
            this.PrepareDataBind(path, layout);
            this.DataBind();
        }
        /// <summary>
        /// data binding for hierarchies, as <see cref="DataBind(string, string)"/>; reads the request's paging, sorting and
        /// filtering parameters without blocking
        /// </summary>
        /// <param name="path">The path of the parent record.</param>
        /// <param name="layout">The key of the child layout.</param>
        /// <returns>The task that completes when the data is bound.</returns>
        public async Task DataBindAsync(string path, string layout)
        {
            this.PrepareDataBind(path, layout);
            await this.DataBindAsync();
        }
        private void PrepareDataBind(string path, string layout)
        {
            // find the layout to which we are binding
            GridColumnLayoutModel layoutModel = null;
            List<IGridModel> rootLayouts = this.ColumnLayouts;
            List<GridColumn> gridColumns;
            bool layoutIsRoot = false;
            object pkval = null;
            int pkValInt = 0;
            bool isDataSetDataTable = false;
            isDataSetDataTable = (this.DataSource != null
                && (typeof(System.Data.DataTable).IsAssignableFrom(this.DataSource.GetType())
                || typeof(System.Data.DataSet).IsAssignableFrom(this.DataSource.GetType())));
            if (this is GridColumnLayoutModel && ((GridColumnLayoutModel)this).Key == layout)
            {
                layoutModel = this as GridColumnLayoutModel;
                layoutIsRoot = true;
            }
            else
            {
                // 1. convert the primary keys based on the column data Types
                layoutModel = this.FindLayout(layout, rootLayouts);
            }

            if (path != null)
            {
                // parse path
                // TODO: extract the separator as a property in the hierarchical grid model (Layout)
                string[] pathKeys = path.Split('/');
                // the last key denotes the layout name
                //string layout = pathKeys[pathKeys.Length - 1].Substring(1, pathKeys[pathKeys.Length - 1].Length - 2);

                Dictionary<string, object> primaryKeys = new Dictionary<string, object>();
                // object[] primaryKeyValues = new object[primaryKeys.Length];

                for (int i = 0; i < pathKeys.Length; i++)
                {
                    //TODO: extract this as a property
                    string[] tmp = pathKeys[i].Split(':');
                    primaryKeys[tmp[0]] = tmp[1];
                }

                if (layoutModel == null)
                {
                    throw new Exception("ColumnLayout: " + layout + " not found!");
                }

                string[] keys;
                GridColumn[] primaryKeyColumns;
                object[] pkvals;

                // construct the foreign key
                string primaryKey = layoutModel.ForeignKey != null ? layoutModel.ForeignKey : layoutModel.PrimaryKey;
                object primaryKeyVal = null;
                GridColumn primaryKeyColumn = null;
                if (layoutIsRoot)
                {
                    pkval = primaryKeys[layoutModel.ForeignKey];
                }
                else
                {
                    pkval = this.MatchRelation(primaryKey, primaryKeys, this, layout);
                }

                // get the Type of the primary key
                // first check if it is defined in the columns collection
                gridColumns = this.GetDataColumns(layoutModel);

                foreach (GridColumn c in gridColumns)
                {
                    if (c.Key == primaryKey)
                    {
                        if (c.DataType == "number")
                        {
                            // match the parent key with the current primary key (primary=>foreign key relation)

                            primaryKeyVal = Int32.Parse(pkval as string);
                        }
                        else
                        {
                            primaryKeyVal = pkval;
                        }
                        primaryKeyColumn = c;
                        break;
                    }
                }
                // if it is not present in the columns, infer it from the data source object

                // extract those classes separately so that the GridModel doesn't depend on the GridFiltering
                // 2. filter the data source based on primary keys
                // M.H. 7 Jul 2014 Fix for bug #173101: Hierarchical Grid automatic Load on Demand doesn't work for [DataSets with] string primary keys
                // primaryKeyVal is used for searching layout with the specified key - if its Type is INT and its value Type in dataView is string but has the same value - e.g. primaryKeyVal = 6 and in DataView its value is "6" - then findRows will find it(vice versa is working as well)
                if (Int32.TryParse(pkval as string, out pkValInt))
                {
                    primaryKeyVal = pkValInt;
                }
                PreprocessDataSource(primaryKey, primaryKeyVal);
                IQueryable queryable = this.DataSource as IQueryable;

                if (primaryKey.IndexOf(",") != -1)
                {
                    keys = primaryKey.Split(',');
                    pkvals = ((string)pkval).Split(',');
                    primaryKeyColumns = new GridColumn[keys.Length];

                    for (int i = 0; i < keys.Length; i++)
                    {
                        //pkvals[i] = this.MatchRelation(keys[i], primaryKeys, this, layout);
                        foreach (GridColumn c in layoutModel.Columns)
                        {
                            if (c.Key == keys[i])
                            {
                                primaryKeyColumns[i] = c;
                                break;
                            }
                        }
                    }
                }
                else
                {
                    keys = new string[1];
                    keys[0] = primaryKey;

                    primaryKeyColumns = new GridColumn[1];
                    primaryKeyColumns[0] = primaryKeyColumn;

                    pkvals = new object[1];
                    pkvals[0] = pkval;
                }

                if (!isDataSetDataTable)
                {
                    List<FilterExpression> expressions = new List<FilterExpression>();

                    for (int i = 0; i < keys.Length; i++)
                    {
                        FilterExpression f = new FilterExpression();
                        f.Column = primaryKeyColumns[i];
                        f.Key = keys[i];
                        f.Logic = "AND";
                        f.Condition = "equals";
                        f.Expr = pkvals[i] as string;
                        expressions.Add(f);
                    }
                    GridFiltering filtering = new GridFiltering();

                    queryable = queryable.Where(FilteringExtensions.BuildPredicate(expressions, null), new object[0]);
                }
                this.DataSource = queryable;
            }
            // else
            // {
            //     this.DataSource = this.DataSource as IQueryable;
            // }
            // need to set this.Columns and this.Features, as well as all current (this) model options from the base layout down
            // Memberwise clone ?

            this.InheritFeatures();

            this.Columns = layoutModel.Columns;
            this.Features = layoutModel.Features;
            this.ColumnLayouts = layoutModel.ColumnLayouts;
            /* L.A. 13 June 2012 - Fixing bug #111753 When the hierarchical grid is using load on demand and a column 
             * layout has a Date column, a JS error is thrown and that layout isn't rendered
             * ProcessMetadata method expects to have the layout primary key 
            */
            this.PrimaryKey = layoutModel.PrimaryKey;
            // M.H. 26 Sep 2012 Fix for bug #122953
            this._isMultiColumnHeaderCheck = false;
            this._dataColumns = this.GetDataColumns(layoutModel);
            this._unboundValues = layoutModel._unboundValues;
            this._unboundValuesKeys = layoutModel._unboundValuesKeys;
            this.MergeUnboundColumns = layoutModel.MergeUnboundColumns;
            // 3. finally DataBind (the caller)
        }

        internal object MatchRelation(string primaryKey, Dictionary<string, object> primaryKeys, IGridModel layout, string layoutKey)
        {
            // find the key of the layout, which has a child layout with key of "primaryKey"
            string parent_fk = null;
            object parent_fkval = null;

            foreach (GridColumnLayoutModel model in layout.ColumnLayouts)
            {
                if (((model.ForeignKey != null && model.ForeignKey == primaryKey) || model.PrimaryKey == primaryKey)
                    && layoutKey == model.Key)
                {
                    parent_fk = layout.PrimaryKey;
                    //if (parent_fk == null)
                    //{
                    //    parent_fk = layout.PrimaryKey;
                    //}
                    parent_fkval = primaryKeys[parent_fk];
                    break;
                }
                else if (model.ColumnLayouts.Count > 0)
                {
                    parent_fkval = MatchRelation(primaryKey, primaryKeys, model, layoutKey);
                    if (parent_fkval != null)
                    {
                        break;
                    }
                }
            }
            return parent_fkval;
        }

        internal GridColumnLayoutModel FindLayout(string layout, List<IGridModel> rootLayouts)
        {
            GridColumnLayoutModel currentLayout = null;

            foreach (GridColumnLayoutModel lm in rootLayouts)
            {
                if (lm.Key == layout)
                {
                    return lm;
                }
                else if (lm.ColumnLayouts.Count > 0)
                {
                    currentLayout = FindLayout(layout, lm.ColumnLayouts);
                    if (currentLayout != null && currentLayout.Key == layout)
                    {
                        break;
                    }
                }
            }
            return currentLayout;
        }
        /// <summary>
        /// Processes the data to JSON result.
        /// </summary>
        /// <param name="queryable">The queryable.</param>
        /// <returns></returns>
        protected virtual LargeJsonResult ProcessDataToJsonResult(IQueryable queryable)
        {
            if (this.GenerateCompactJSONResponse == true)
            {
                return DataUtils.ArraysToJSON(this.ToArrays(queryable));
            }
            return DataUtils.QueryableToJSON(queryable);
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="queryable"></param>
        private void RenderFlatQueryable(IQueryable queryable)
        {
            WrappedGridResponse response;
            bool hasUnboundColumns = this.HasUnboundColumns();
            // M.H. 18 Sep 2012 Fix for bug #121661
            if (this.MergeUnboundColumns == false || !hasUnboundColumns)
            {
                this.DataView = this.ProcessDataToJsonResult(queryable);
                response = new WrappedGridResponse(this.DataView.Value, this);
                if (hasUnboundColumns)
                {
                    this.SetUnboundValuesInGridResponse(response, this);
                }
            }
            else
            {
                List<object> records = new List<object>();
                LargeJsonResult result = new LargeJsonResult(records);
                this.DataView = result;
                response = new WrappedGridResponse(records, this);
                //set unbound values when this.MergeUnboundColumns == false
                this.MergeUnboundValues(queryable, response, this);
            }

            this.DataView.Value = response;
            this.PreProcessResponse(this.DataView);

            foreach (GridFeature feature in this.Features)
            {
                feature.HandleResponse(this.DataView);
            }
            ((WrappedGridResponse)this.DataView.Value).ProcessMetadata();
        }

        /// <summary>
        /// Process data response - called before HandleResponse is called for each feature
        /// </summary>
        /// <param name="result"></param>
        internal virtual void PreProcessResponse(LargeJsonResult result)
        {
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="queryable"></param>
        private void RenderHierarchicalQueryable(IQueryable queryable)
        {
            List<object> records = new List<object>();
            LargeJsonResult result = new LargeJsonResult(records);
            result.Value = records;
            this.DataView = result;
            //  this.DataView.Data = new WrappedGridResponse(this.DataView.Data);
            WrappedGridResponse response = new WrappedGridResponse(records, this);
            this.DataView.Value = response;

            foreach (GridFeature feature in this.Features)
            {
                feature.HandleResponse(response);
            }
            this.RenderHierarchicalQueryableRecursive(queryable, response, this);
        }

        /// <summary>
        /// Get list ONLY of data columns(even if the input variable columns contains multicolumn headers)
        /// </summary>
        /// <param name="columns"></param>
        /// <param name="isMultiColumnHeader"></param>
        /// <returns></returns>
        private List<GridColumn> GetLayoutColumns(List<GridColumn> columns, out bool isMultiColumnHeader)
        {
            isMultiColumnHeader = false;
            List<GridColumn> resColumns = new List<GridColumn>();

            foreach (GridColumn c in columns)
            {
                if (c.Group.Count == 0)
                {
                    resColumns.Add(c);
                }
                else
                {
                    foreach (GridColumn c1 in this.GetLayoutColumns(c.Group, out isMultiColumnHeader))
                    {
                        resColumns.Add(c1);
                    }
                    isMultiColumnHeader = true;
                }
            }
            return resColumns;
        }

        private bool CheckIsMultiColumnHeader()
        {
            List<GridColumn> columns = this.Columns;

            foreach (GridColumn c in columns)
            {
                if (c.Group.Count > 0)
                {
                    return true;
                }
            }
            return false;
        }
        private void SetUnboundValuesInGridResponse(WrappedGridResponse response, GridModel baseLayout)
        {
            bool hasPrimaryKey = (!string.IsNullOrEmpty(baseLayout.PrimaryKey));

            // M.H. 31 Aug 2012 Fix for bug #120214
            if (baseLayout._unboundValuesKeys != null && baseLayout._unboundValuesKeys.Count > 0 && hasPrimaryKey)
            {
                object res = baseLayout._unboundValuesKeys
                    .ToDictionary(kvp => kvp.Key, kvp => kvp.Value.ToDictionary(kvp1 => kvp1.Key.ToString(), kvp1 => kvp1.Value));
                //.ToDictionary(kvp => kvp.Key, kvp => kvp.Value.ToDictionary<string, object>(kvp1 => kvp1.Key == null ? "" : kvp1.Key.ToString(), kvp1 => kvp1.Value));

                response.AddMetadata("unboundValues", res);
            }
            // M.H. 7 Sep 2012 Fix for bug #120611
            // M.H. 30 Aug 2012 Fix for bug #120134
            if (baseLayout._unboundValues != null && baseLayout._unboundValues.Count > 0 && !hasPrimaryKey)
            {
                response.AddMetadata("unboundValues", baseLayout._unboundValues);
            }
        }
        /// <summary>
        /// Traverse all columns and check whether to set them as Unbound in column definition of the grid
        /// When mergetUnboundColumns is true then in column definition of the grid they should be declared as unbound: false. 
        /// </summary>
        /// <param name="layout"></param>
        private void AnalyzeUnboundableColumnInColumnDefinition(GridModel layout)
        {
            // M.H. 5 Sep 2012 Fix for bug #120316
            bool isUnbound = (layout.MergeUnboundColumns == false);
            foreach (GridColumn column in layout.GetDataColumns())
            {
                if (column.IsUnbound)
                {
                    ((UnboundColumn)column).SetUnboundColumn(isUnbound);
                }
            }
            if (layout.ColumnLayouts != null && layout.ColumnLayouts.Count > 0)
            {
                foreach (GridModel l in layout.ColumnLayouts)
                {
                    this.AnalyzeUnboundableColumnInColumnDefinition(l);
                }
            }
        }
        private void RenderHierarchicalQueryableRecursive(IQueryable queryable, WrappedGridResponse response, GridModel baseLayout)
        {
            Type t = baseLayout.ModelType;
            bool? _list = null;
            int counterRow = 0;
            bool hasUnboundColumns = baseLayout.HasUnboundColumns(), hasPrimaryKey = false, hasUnboundValuesKeys = false, hasUnboundValues = false;

            if (hasUnboundColumns)
            {
                //set unbound values when this.MergeUnboundColumns == false
                this.GetUnboundColumnKeys(baseLayout, queryable);
                if (baseLayout.MergeUnboundColumns == false)
                {
                    this.SetUnboundValuesInGridResponse(response, baseLayout);
                }
                else
                {
                    hasPrimaryKey = !string.IsNullOrEmpty(baseLayout.PrimaryKey);
                    hasUnboundValuesKeys = (hasPrimaryKey &&
                                                    baseLayout._unboundValuesKeys != null &&
                                                    baseLayout._unboundValuesKeys.Count > 0);
                    hasUnboundValues = (baseLayout._unboundValues != null && baseLayout._unboundValues.Count > 0);
                }
            }

            foreach (object record in queryable)
            {
                if (_list == null)
                {
                    if (record is Dictionary<string, object>)
                    {
                        _list = false;
                    }
                    else
                    {
                        _list = true;
                    }
                }
                if (t == null && _list.Value)
                {
                    t = record.GetType();
                    this.ModelType = t;
                }
                Dictionary<string, object> d = new Dictionary<string, object>();

                List<GridColumn> columns = this.GetDataColumns(baseLayout);
                // for each column on the root level, add the property value which corresponds to it 
                foreach (GridColumn c in columns)
                {
                    if (c.IsUnbound)
                    {
                        if (baseLayout.MergeUnboundColumns == true)
                        {
                            this.InsertUnboundValueDataRecord(d, baseLayout, columns, record, t, _list, c.Key, hasUnboundValuesKeys, hasUnboundValues, hasPrimaryKey, counterRow);
                        }
                        continue;
                    }

                    if (c.Key == null)
                    {
                        continue;
                    }
                    if (_list.Value)
                    {
                        PropertyInfo pi = t.GetProperty(c.Key);
                        d[c.Key] = pi.GetValue(record, new object[] { });
                    }
                    else
                    {
                        d[c.Key] = ((Dictionary<string, object>)record)[c.Key];
                    }
                }
                // if there is load on demand enabled, do not process children ! 
                if (baseLayout.LoadOnDemand != null && !baseLayout.LoadOnDemand.Value)
                {
                    foreach (GridColumnLayoutModel cl in baseLayout.ColumnLayouts)
                    {
                        List<object> children = new List<object>();
                        object qobj = null;
                        IQueryable q;
                        if (_list.Value)
                        {
                            // process child IEnumerable / IQueryable
                            PropertyInfo childProp = t.GetProperty(cl.Key);
                            qobj = childProp.GetValue(record, new object[] { });
                        }
                        else
                        {
                            qobj = ((Dictionary<string, object>)record)[cl.Key];
                        }

                        if (qobj == null)
                        {
                            d[cl.Key] = new WrappedGridResponse(children, cl);
                            continue;
                        }
                        if (qobj is IEnumerable)
                        {
                            q = ((IEnumerable)qobj).AsQueryable();
                        }
                        else if (qobj is IQueryable)
                        {
                            q = (IQueryable)qobj;
                        }
                        else
                        {
                            throw new Exception("The supplied DataSource for layout: " + cl.Key + " must be of Type IEnumerable or IQueryable");
                        }
                        HttpContext context = this.HtmlHelper != null ? this.HtmlHelper.ViewContext.HttpContext : this._context;

                        IQueryCollection queryString = context != null ? context.Request.Query : new QueryCollection();
                        // apply IQueryable transformations (features)
                        // now process the child layout
                        WrappedGridResponse childResponse = new WrappedGridResponse(children, cl);
                        foreach (GridFeature feature in cl.Features)
                        {
                            cl.DataSource = q;
                            feature.TransformDataSource(queryString, cl, out q);
                            feature.HandleResponse(childResponse);
                        }
                        d[cl.Key] = childResponse;
                        this.RenderHierarchicalQueryableRecursive(q, childResponse, cl);
                    }
                }
                else
                {
                    foreach (GridColumnLayoutModel cl in baseLayout.ColumnLayouts)
                    {
                        List<object> children = new List<object>();
                        WrappedGridResponse childResponse = new WrappedGridResponse(children, cl);
                        d[cl.Key] = childResponse;
                        // ((List<object>)response.Records).Add(d);
                    }
                }
                ((List<object>)response.Records).Add(d);
                counterRow++;
            }
            response.ProcessMetadata();
        }

        #region Feature inheritance when AutoGenerateLayouts = false
        private void InheritFeatures()
        {
            foreach (GridFeature f in this.Features)
            {
                if (f is GridInheritableFeature && ((GridInheritableFeature)f).Inherit == true)
                {
                    foreach (IGridModel model in this.ColumnLayouts)
                    {
                        this.InheritFeaturesRecursive(f as GridInheritableFeature, model);
                    }
                }
            }
        }

        private void InheritFeaturesRecursive(GridInheritableFeature f, IGridModel model)
        {
            bool exists = false;
            foreach (GridFeature feature in model.Features)
            {
                if (feature.Name == f.Name)
                {
                    exists = true;
                    break;
                }
            }
            if (exists)
            {
                return;
            }
            model.Features.Add(f);
            foreach (IGridModel childModel in model.ColumnLayouts)
            {
                this.InheritFeaturesRecursive(f, childModel);
            }
        }
        #endregion

        private Func<object, object> getPropertyValue = null;
        private Dictionary<string, Func<object, object>> getPropertyValueDictionary = new Dictionary<string, Func<object, object>>();
        private string currentKey = null;

        private UnaryExpression GetConversion(Type Type, Expression expression)
        {
            if (Type.GetTypeInfo().IsValueType && !(Type.GetTypeInfo().IsGenericType && (Type.GetGenericTypeDefinition() == typeof(Nullable<>))))
            {
                return Expression.Convert(expression, Type);
            }
            else
            {
                return Expression.TypeAs(expression, Type);
            }
        }

        /// <summary>
        /// get value using cached compiled linq expressions
        /// </summary>
        /// <param name="record"></param>
        /// <param name="Type"></param>
        /// <param name="piout"></param>
        /// <param name="propertyName"></param>
        /// <returns></returns>
        protected object GetValueFast(object record, Type Type, PropertyInfo piout, string propertyName)
        {
            // object o = null;
            //getPropertyValue = null;
            string key = Type.FullName + (propertyName == null ? piout.Name : propertyName);
            if (currentKey != key)
            {
                currentKey = key;
                if (!getPropertyValueDictionary.TryGetValue(currentKey, out getPropertyValue))
                {
                    PropertyInfo pi = null;
                    if (piout == null)
                    {
                        pi = Type.GetProperty(propertyName);
                    }
                    else
                    {
                        pi = piout;
                    }
                    // use compiled expressions instead of traditional reflection
                    ParameterExpression param = Expression.Parameter(typeof(object), "obj");
                    UnaryExpression conversion = this.GetConversion(Type, param);
                    UnaryExpression prop = Expression.TypeAs(Expression.Property(conversion, pi), typeof(object));
                    getPropertyValue = (Func<object, object>)Expression.Lambda(prop, param).Compile();

                    getPropertyValueDictionary.Add(currentKey, getPropertyValue);
                }
            }
            // if (getPropertyValue != null)
            //{
            return getPropertyValue(record);
            //}
            //return o;
        }
        /// <summary>
        /// internal data bind logic, which does everything but renders the response 
        /// </summary>
        internal async Task DataBindInternal()
        {
            if (this.DataSource == null)
            {
                foreach (GridColumn c in this.Columns)
                {
                    if ((c.DataType == "date" || c.DataType == "time") && this.LocalSchemaTransform == null)
                    {
                        this.LocalSchemaTransform = true;
                    }
                }
                return;
            }

            // 1. see what's in the DataSource
            IQueryable queryable = this.DataSource as IQueryable;

            // 0. Apply Paging, Sorting and Filtering (the grid doesn't do that actually, the logic is delegated to the feature)
            // IQueryCollection queryString = HttpContext.Current.Request.QueryString;
            HttpContext context = this.HtmlHelper != null ? this.HtmlHelper.ViewContext.HttpContext : this._context;
            IQueryCollection queryString = await DataUtils.GetQueryString(context);

            this.GetDataColumns();

            //  if (this.Columns.Count == 0 && this.AutoGenerateColumns == true)
            if (this.AutoGenerateColumns == true && this.IsDataSetTableSource != true)
            {
                this.GenerateColumns();
            }
            else
            {
                // A.T. iterate the cols, check if there is a Date column, and if so, and if LocalSchemaTransform is not explicitly defined
                // then set it to true, so that the Date values are rendered correctly
                foreach (GridColumn c in this.Columns)
                {
                    if ((c.DataType == "date" || c.DataType == "time") && this.LocalSchemaTransform == null)
                    {
                        this.LocalSchemaTransform = true;
                    }
                }
            }

            //M.K. Fix for bug 202975: Header text is undefined when it's not set from the Grid MVC Wrapper
            foreach (GridColumn c in this.Columns)
            {
                if (c.HeaderText == null)
                {
                    c.HeaderText = c.Key;
                }
            }
            // we need to determine if there are columns bound to nullable fields (this is used for filtering)
            this.CheckNullables();
            this.GetUnboundColumnKeys(this, queryable);

            this.UpdateColumnTypes(queryString);

            this.TransformDatasource(queryString, queryable);
        }
        /// <summary>
        /// Transforms the datasource by features.
        /// </summary>
        /// <param name="queryString">The query string.</param>
        /// <param name="queryable">The queryable.</param>
        internal virtual void TransformDatasource(IQueryCollection queryString, IQueryable queryable)
        {
            // IMPORTANT: The order of features is exactly as they are defined in the grid definition !
            // so if filtering is added first, the grid will be filtered
            // if paging is added first, it will be first paged, and then filtered. 
            foreach (GridFeature feature in this.Features)
            {
                feature.TransformDataSource(queryString, this, out queryable);
                this.DataSource = queryable;
            }
        }
        /*
        internal void BindChildren(List<IGridModel> layouts, int currentLevel)
        {
            if (currentLevel > this.InitialDataBindDepth && this.InitialDataBindDepth != -1)
            {
                return;
            }

            if (layouts == null || layouts.Count == 0)
            {
                return;
            }
            currentLevel++;

            foreach (GridColumnLayoutModel cl in layouts)
            {
                // after that we need to set the data source and call DataBindInternal on the child model
                // this is necessary so that paging, sorting, filtering all work
                cl.DataBindInternal();
                // now process the children
                this.BindChildren(cl.ColumnLayouts, currentLevel);
            }
        }
         */
        #endregion //DataBind

        #region Generate Columns
        /// <summary>
        /// AutoGenerateColumns
        /// </summary>
        private void GenerateColumns()
        {
            if (this.DataSource == null)
            {
                return;
            }
            if (!(this.DataSource is IQueryable))
            {
                throw new Exception(SR.GetString("Grid_MustImplementIQueryable"));
            }

            // M.P. 21 April 2015: Removing the next code. Fix for bug 192944: Unnecessary "select top(1)" query made by Grid MVC Wrapper when binding to data
            //IEnumerator enumerator = ((IQueryable)this.DataSource).Take(1).GetEnumerator();
            //enumerator.MoveNext();
            //object record = enumerator.Current;
            //if (record == null)
            //{
            //    return;
            //}

            // add cols
            PropertyInfo[] properties = ((IQueryable)this.DataSource).ElementType.GetProperties();
            foreach (PropertyInfo prop in properties)
            {
                //A.T. 8 Sept. 2011 don't generate columns for non-public properties or properties marked with [Display(AutoGenerateField = false)]
                if (!this.ShouldAutoGenerate(prop))
                {
                    continue;
                }
                Type[] types = prop.PropertyType.GetInterfaces();
                if ((types.Contains(typeof(IEnumerable))) &&
                    types.Contains((typeof(IEnumerable<>))
                    //  prop.PropertyType.GetInterface(typeof(IQueryable).Name) != null  ||
                    // prop.PropertyType.GetInterface(typeof(IQueryable<>).Name) != null 
                    ) && prop.PropertyType != typeof(string))
                {
                    continue; // don't generate columns for collections
                }

                GridColumn c = new GridColumn();
                c.Key = prop.Name;
                c.HeaderText = prop.Name;
                c.Width = null;
                c.DataType = DataUtils.GetColumnType(prop.PropertyType);

                if ((c.DataType == "date" || c.DataType == "time") && this.LocalSchemaTransform == null)
                {
                    this.LocalSchemaTransform = true;
                }
                // check if we don't already have such a column
                if (!this.GetDataColumns().Contains(c))
                {
                    this.Columns.Add(c);
                    // M.H. 12 Oct 2012 Fix for bug #124242
                    this._dataColumns.Add(c);
                    this.ColumnKeys.Add(prop.Name);
                }
            }
            this.DidGenerateColumns = true;
        }
        #endregion //GenerateColumns

        #region UpdateColumnTypes

        private void UpdateColumnTypes(IQueryCollection queryString)
        {
            var gridDataColumns = this.GetDataColumns();
            if (gridDataColumns == null || gridDataColumns.Count == 0)
            {
                return;
            }

            foreach (string key in queryString.Keys)
            {
                if (!string.IsNullOrEmpty(key) &&
                    (key.StartsWith(GridSorting.DEFAULT_SORT_KEY) || key.StartsWith(GridFiltering.DEFAULT_FILTER_KEY) || key.StartsWith(GridSummaries.DEFAULT_SUMMARIES_KEY)) &&
                    key.IndexOf("(") > -1)
                {
                    string columnDescription = key.Substring(key.IndexOf("(")).Replace("(", "").Replace(")", "");
                    int colonIndex = columnDescription.IndexOf(":", StringComparison.Ordinal);
                    if (colonIndex > -1)
                    {
                        string columnKey = columnDescription.Substring(0, colonIndex);
                        string columnType = columnDescription.Substring(colonIndex + 1);

                        GridColumn column = gridDataColumns.FirstOrDefault(c => c.Key == columnKey);
                        if (column != null && column.DataType != columnType)
                        {
                            column.DataType = columnType;
                        }
                    }
                }
            }
        }
        #endregion

        #region ShouldAutoGenerate
        private bool ShouldAutoGenerate(PropertyInfo prop)
        {
            if (!(prop.CanRead && prop.GetGetMethod() != null && prop.GetGetMethod().IsPublic))
            {
                return false;
            }
#if !CLR2
            var attrs = prop.GetCustomAttributes(true);
            foreach (object attr in attrs)
            {
                DisplayAttribute dattr = attr as DisplayAttribute;
                if (dattr != null && dattr.GetAutoGenerateField() == false)
                {
                    return false;
                }
            }
#endif
            return true;
        }
        #endregion // ShouldAutoGenerate

        #region CheckNullables
        /// <summary>
        /// 
        /// </summary>
        private void CheckNullables()
        {
            if (this.DataSource == null)
            {
                return;
            }
            if (!(this.DataSource is IQueryable))
            {
                throw new Exception(SR.GetString("Grid_MustImplementIQueryable"));
            }

            // M.P. 21 April 2015: Removing the next code. Fix for bug 192944: Unnecessary "select top(1)" query made by Grid MVC Wrapper when binding to data
            //IEnumerator enumerator = ((IQueryable)this.DataSource).Take(1).GetEnumerator();
            //enumerator.MoveNext();
            //object record = enumerator.Current;
            //if (record == null)
            //{
            //    return;
            //}

            // add cols
            PropertyInfo[] properties = ((IQueryable)this.DataSource).ElementType.GetProperties();
            foreach (PropertyInfo prop in properties)
            {
                string key = prop.Name;
                Type t = prop.PropertyType;

                foreach (GridColumn c in this.Columns)
                {
                    if (key == c.Key)
                    {
                        if (t.GetTypeInfo().IsGenericType && t.GetGenericTypeDefinition().Equals(typeof(Nullable<>)))
                        {
                            c.Nullable = true;
                        }
                        break;
                    }
                }
            }
        }
        #endregion // CheckNullables

        #region Generate Layouts
        /// <summary>
        /// 
        /// </summary>
        private void GenerateLayouts()
        {
            if (this.DataSource == null)
            {
                return;
            }
            if (!(this.DataSource is IQueryable))
            {
                throw new Exception(SR.GetString("Grid_MustImplementIQueryable"));
            }

            this.GenerateLayoutsRecursive(this.DataSource, this);

        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="ds"></param>
        /// <param name="parent"></param>
        private void GenerateLayoutsRecursive(object ds, GridModel parent)
        {
            //IEnumerator enumerator = ((IQueryable)ds).Take(1).GetEnumerator();
            //enumerator.MoveNext();
            //object record = enumerator.Current;
            Type currentType = parent.ModelType;
            bool shouldProceed = false;
            if (ds == null)
            {
                return;
            }
            foreach (object record in (ds as IQueryable))
            {
                if (record == null)
                {
                    continue;
                }

                if (currentType == null)
                {
                    //currentType = record.GetType();
                    parent.ModelType = record.GetType();
                    currentType = parent.ModelType;
                }

                PropertyInfo[] properties = currentType.GetProperties();
                foreach (PropertyInfo prop in properties)
                {
                    //A.T. 8 Sept. 2011 don't generate columns for non-public properties or properties marked with [Display(AutoGenerateField = false)]
                    if (!this.ShouldAutoGenerate(prop))
                    {
                        continue;
                    }

                    string key = prop.Name;
                    Type t = prop.PropertyType;
                    Type[] types = t.GetInterfaces();
                    // if a property Type implements IEnumerable (IQueryable inherits from IEnumerable), then add a layout for it
                    if (types.Contains(typeof(IEnumerable)) && t.FullName != typeof(string).FullName)
                    {
                        shouldProceed = true;
                        GridColumnLayoutModel model = new GridColumnLayoutModel(this.HtmlHelper);
                        model.Key = prop.Name;
                        // if the layout is already defined, don't add it
                        bool add = true;
                        foreach (GridColumnLayoutModel aLayout in parent.ColumnLayouts)
                        {
                            if (aLayout.Key == model.Key)
                            {
                                add = false;
                                model = aLayout;
                                break;
                            }
                        }
                        if (add)
                        {
                            parent.ColumnLayouts.Add(model);
                            // check if the request has any features related to the current layout
                            HttpContext context = this.HtmlHelper != null ? this.HtmlHelper.ViewContext.HttpContext : this._context;
                            IQueryCollection req = context.Request.Query;
                            //HttpContext.Request.QueryString;
                            if (req["layout"].ToString() != null && req["layout"].ToString() == model.Key)
                            {
                                model.Features = GridDataSourceActionAttribute.InferFeatures(req);
                            }
                            // check for inheritance
                            foreach (GridFeature f in parent.Features)
                            {
                                if (f is GridInheritableFeature)
                                {
                                    GridInheritableFeature inheritableFeature = f as GridInheritableFeature;
                                    if (inheritableFeature.Inherit == true)
                                    {
                                        // check if the child layout doesn't already have this feature
                                        bool hasFeature = false;
                                        foreach (GridFeature childFeature in model.Features)
                                        {
                                            if (childFeature.Name == inheritableFeature.Name)
                                            {
                                                hasFeature = true;
                                                break;
                                            }
                                        }
                                        if (!hasFeature)
                                        {
                                            model.Features.Add(inheritableFeature);
                                        }
                                    }
                                }
                            }
                        }
                        var d = prop.GetValue(record, new object[] { });
                        //object d = this.GetValueFast(record, recType, prop, null);
                        if (!(d is IQueryable) && (d is IEnumerable))
                        {
                            d = ((IEnumerable)d).AsQueryable();
                        }
                        this.GenerateLayoutsRecursive(d, model);
                    }
                }
                if (!shouldProceed)
                {
                    break;
                }
            }
        }
        #endregion

        #region GenerateLayoutColumns
        private void GenerateLayoutColumnsRecursive(GridModel parent)
        {
            // assume layouts are already provided / auto generated
            foreach (GridColumnLayoutModel columnLayout in parent.ColumnLayouts)
            {
                // set the data source for the column layout (temporary)
                // data source is parent.DataSource, find the property that matches columnLayout.key and set its value to columnLayout.DataSource
                IQueryable q = parent.DataSource as IQueryable;
                if (q == null)
                {
                    return;
                }
                // do not proceed if AutoGenerateColumns is explicitly switched off.
                if (columnLayout.AutoGenerateColumns == false)
                {
                    continue;
                }
                bool found = false;
                //  int i = 0;
                // int count = q.Count();
                // we need to continue until we find a child which contains record, otherwise we can't generate columns for it
                // well, if there are no children with records, when we can't do anything about it
                //Type currentType = null;

                // while (!found && i < count)
                foreach (object record in q)
                {
                    SortExpression expr = new SortExpression();
                    expr.Mode = SortMode.Ascending;
                    if (parent.PrimaryKey != null)
                    {
                        expr.Key = parent.Columns[0].Key;
                    }
                    else if (parent.Columns.Count > 0)
                    {
                        expr.Key = parent.Columns[0].Key;
                    }
                    else if (parent.Columns.Count == 0)
                    {
                        throw new Exception(SR.GetString("Grid_NoColumnsInParent"));
                    }
                    List<SortExpression> exprs = new List<SortExpression>();
                    exprs.Add(expr);
                    //  IEnumerator enumerator = q.OrderBy(exprs).Skip(i).Take(1).GetEnumerator();
                    // enumerator.MoveNext();
                    // object record = enumerator.Current;

                    if (record == null)
                    {
                        return;
                    }
                    //cache Type
                    Type recType = parent.ModelType;
                    if (recType == null)
                    {
                        recType = record.GetType();
                        parent.ModelType = recType;
                    }

                    PropertyInfo[] properties = recType.GetProperties();

                    foreach (PropertyInfo prop in properties)
                    {
                        string key = prop.Name;
                        if (key == columnLayout.Key)
                        {
                            // we will break if all layouts down the hierarchy have their columns generated 
                            bool allChildrenGenerated = true;
                            this.AllChildrenGenerated(columnLayout, ref allChildrenGenerated);

                            if (allChildrenGenerated)
                            {
                                found = true;
                            }
                            else
                            {
                                object ds = prop.GetValue(record, new object[] { });
                                if (!(ds is IQueryable) && (ds is IEnumerable))
                                {
                                    columnLayout.DataSource = ((IEnumerable)ds).AsQueryable();
                                }
                                else
                                {
                                    columnLayout.DataSource = ds;
                                }
                                // A.T. we need at least 1 record, in order to generate columns for it ! 
                                // therefore it's not enough to take just the first child list, since it may not contain any children at all 
                                // if (columnLayout.DataSource != null && columnLayout.DataSource is IQueryable && ((IQueryable)columnLayout.DataSource).Count() > 0)
                                // {
                                //  found = true;
                                // }
                                if (!columnLayout.DidGenerateColumns)
                                {
                                    columnLayout.GenerateColumns();
                                }
                                this.GenerateLayoutColumnsRecursive(columnLayout);
                            }
                            break;
                        }
                    }
                    if (found)
                    {
                        break;
                    }
                    //i++;
                }
            }
        }
        #endregion

        #region AllChildrenGenerated
        private void AllChildrenGenerated(GridModel model, ref bool allChildrenGenerated)
        {
            if (model.DidGenerateColumns == false && model.AutoGenerateColumns == true)
            {
                allChildrenGenerated = false;
                return;
            }
            else
            {
                //allChildrenGenerated = true;
                foreach (GridColumnLayoutModel layout in model.ColumnLayouts)
                {
                    this.AllChildrenGenerated(layout, ref allChildrenGenerated);
                }
            }
        }
        #endregion // AllChildrenGenerated

        #region GetDataSourceType
        private string GetDataSourceType(ClientDataSourceType Type)
        {
            switch (Type)
            {
                case ClientDataSourceType.Array:
                    return "array";
                case ClientDataSourceType.Function:
                    return "function";
                case ClientDataSourceType.HtmlTableDOM:
                    return "htmlTableDom";
                case ClientDataSourceType.HtmlTableId:
                    return "htmlTableId";
                case ClientDataSourceType.HtmlTableString:
                    return "htmlTableString";
                case ClientDataSourceType.JSON:
                    return "json";
                case ClientDataSourceType.NotSet:
                    return "unknown";
                case ClientDataSourceType.XML:
                    return "xml";
                default:
                    return "unknown";
            }
        }
        #endregion

        #region GetData
        /// <summary>
        /// first performs data binding and generates the JsonResult object
        /// </summary>
        /// <remarks>
        /// The model applies the request's remote paging, sorting and filtering parameters. In ASP.NET Core it knows the
        /// request only when it was created with <see cref="GridModel(HttpContext)"/> or for a view: in a controller
        /// action, create the model with the request or call <see cref="GetData(HttpContext)"/>.
        /// </remarks>
        /// <returns></returns>
        /// <exception cref="InvalidOperationException">The model has a remote feature but no request.</exception>
        public LargeJsonResult GetData()
        {
            this.EnsureRequestForRemoteFeatures();
            this.DataBind();
            return this.DataView;
        }
        /// <summary>
        /// Performs data binding for the request and generates the JsonResult object: the request's remote paging,
        /// sorting and filtering parameters are applied.
        /// </summary>
        /// <param name="context">The request, for example the controller's HttpContext.</param>
        /// <returns></returns>
        public LargeJsonResult GetData(HttpContext context)
        {
            this._context = context;
            this.DataBind();
            return this.DataView;
        }

        /// <summary>
        /// get data for a specific path in the hierarchy
        /// </summary>
        /// <remarks>
        /// As with <see cref="GetData()"/>, in a controller action create the model with the request or call
        /// <see cref="GetData(HttpContext, string, string)"/>.
        /// </remarks>
        /// <returns></returns>
        /// <exception cref="InvalidOperationException">The model has a remote feature but no request.</exception>
        public LargeJsonResult GetData(string path, string layout)
        {
            this.EnsureRequestForRemoteFeatures();
            this.DataBind(path, layout);
            return this.DataView;
        }

        /// <summary>
        /// Gets data for a specific path in the hierarchy, for the request: the request's remote paging, sorting and
        /// filtering parameters are applied.
        /// </summary>
        /// <param name="context">The request, for example the controller's HttpContext.</param>
        /// <param name="path">The path of the parent record.</param>
        /// <param name="layout">The key of the child layout.</param>
        /// <returns></returns>
        public LargeJsonResult GetData(HttpContext context, string path, string layout)
        {
            this._context = context;
            this.DataBind(path, layout);
            return this.DataView;
        }

        /// <summary>
        /// As <see cref="GetData()"/>, without blocking while the request's paging, sorting and filtering parameters are read
        /// (from the body of a POST request).
        /// </summary>
        /// <returns>The data.</returns>
        /// <exception cref="InvalidOperationException">The model has a remote feature but no request.</exception>
        public async Task<LargeJsonResult> GetDataAsync()
        {
            this.EnsureRequestForRemoteFeatures();
            await this.DataBindAsync();
            return this.DataView;
        }

        /// <summary>
        /// As <see cref="GetData(HttpContext)"/>, without blocking while the request's paging, sorting and filtering
        /// parameters are read (from the body of a POST request).
        /// </summary>
        /// <param name="context">The request, for example the controller's HttpContext.</param>
        /// <returns>The data.</returns>
        public async Task<LargeJsonResult> GetDataAsync(HttpContext context)
        {
            this._context = context;
            await this.DataBindAsync();
            return this.DataView;
        }

        /// <summary>
        /// As <see cref="GetData(string, string)"/>, without blocking while the request's paging, sorting and filtering
        /// parameters are read (from the body of a POST request).
        /// </summary>
        /// <param name="path">The path of the parent record.</param>
        /// <param name="layout">The key of the child layout.</param>
        /// <returns>The data.</returns>
        /// <exception cref="InvalidOperationException">The model has a remote feature but no request.</exception>
        public async Task<LargeJsonResult> GetDataAsync(string path, string layout)
        {
            this.EnsureRequestForRemoteFeatures();
            await this.DataBindAsync(path, layout);
            return this.DataView;
        }

        /// <summary>
        /// As <see cref="GetData(HttpContext, string, string)"/>, without blocking while the request's paging, sorting and
        /// filtering parameters are read (from the body of a POST request).
        /// </summary>
        /// <param name="context">The request, for example the controller's HttpContext.</param>
        /// <param name="path">The path of the parent record.</param>
        /// <param name="layout">The key of the child layout.</param>
        /// <returns>The data.</returns>
        public async Task<LargeJsonResult> GetDataAsync(HttpContext context, string path, string layout)
        {
            this._context = context;
            await this.DataBindAsync(path, layout);
            return this.DataView;
        }

        /// <summary>
        /// Fails when the model would silently answer without its remote paging, sorting or filtering: it has a remote
        /// feature but no request to read their parameters from (in ASP.NET MVC the model read HttpContext.Current).
        /// </summary>
        internal void EnsureRequestForRemoteFeatures()
        {
            if (this.HtmlHelper == null && this._context == null && GridModel.HasRemoteFeature(this))
            {
                throw new InvalidOperationException("The grid model has remote features (paging, sorting, filtering, group by or summaries) "
                    + "but no request to read their parameters from. Create the model with new " + this.GetType().Name
                    + "(HttpContext) in the controller action, or call GetData(HttpContext) or GetData(HttpContext, path, layout).");
            }
        }

        private static bool HasRemoteFeature(IGridModel model)
        {
            return GridModel.HasRemoteFeature(model, model.DataSourceUrl);
        }

        /// <param name="grid">The model or one of its column layouts.</param>
        /// <param name="modelDataSourceUrl">
        /// The model's data source URL. A layout without one of its own gets its rows through the model's:
        /// GetData(path, layout) applies the layout's features with the model.
        /// </param>
        private static bool HasRemoteFeature(IGridModel grid, string modelDataSourceUrl)
        {
            string dataSourceUrl = string.IsNullOrEmpty(grid.DataSourceUrl) ? modelDataSourceUrl : grid.DataSourceUrl;
            if (grid.Features != null)
            {
                foreach (GridFeature feature in grid.Features)
                {
                    if (GridModel.IsRemote(feature, dataSourceUrl))
                    {
                        return true;
                    }
                }
            }
            if (grid.ColumnLayouts != null)
            {
                foreach (IGridModel layout in grid.ColumnLayouts)
                {
                    if (GridModel.HasRemoteFeature(layout, modelDataSourceUrl))
                    {
                        return true;
                    }
                }
            }
            return false;
        }

        /// <summary>
        /// Whether the feature transforms the data by the request's parameters, by the rule of its TransformDataSource for
        /// its Type.
        /// </summary>
        /// <param name="feature">A feature of the model or of a column layout.</param>
        /// <param name="dataSourceUrl">The data source URL of the grid whose rows the feature transforms.</param>
        private static bool IsRemote(GridFeature feature, string dataSourceUrl)
        {
            // Group by groups the rows unless its Type is Local.
            if (feature is GridGroupBy)
            {
                return ((GridGroupBy)feature).Type != OpType.Local;
            }
            OpType? type;
            if (feature is GridPaging)
                type = ((GridPaging)feature).Type;
            else if (feature is GridAppendRowsOnDemand)
                type = ((GridAppendRowsOnDemand)feature).Type;
            else if (feature is GridSorting)
                type = ((GridSorting)feature).Type;
            else if (feature is GridFiltering)
                type = ((GridFiltering)feature).Type;
            else if (feature is GridSummaries)
                type = ((GridSummaries)feature).Type;
            else
                return false; // The other features leave the data as it is.
            // Paging and append rows on demand page when their Type is unset and the grid has a data source URL.
            // Sorting, filtering and summaries apply the request's expressions whatever their Type, and igGrid sends
            // them in the same cases: when the feature is remote, which an unset Type is for a remote data source.
            return type == OpType.Remote || (type == null && !string.IsNullOrEmpty(dataSourceUrl));
        }
        #endregion //GetData

        #region PersistChanges
        /// <summary>
        /// loads a list of transactions from the POST data, in case saveChanges() is invoked in the client side and UpdateUrl is set
        /// to a valid controller action (GridUpdating)
        /// </summary>
        /// <typeparam name="T"></typeparam>
        /// <param name="postdata"></param>
        /// <returns></returns>
        public List<Transaction<T>> LoadTransactions<T>(string postdata) where T : class
        {
            JsonSerializer serializer = new JsonSerializer();
            UTF8Encoding encoding = new UTF8Encoding();
            JsonContract contr = serializer.ContractResolver.ResolveContract(typeof(List<Transaction<T>>));
            JsonReader reader = new JsonTextReader(new StringReader(postdata));
            List<Transaction<T>> transactions = (List<Transaction<T>>)serializer.Deserialize(reader, typeof(List<Transaction<T>>));
            return transactions;
        }

        // A.E. 17 July 2013 Fix for bug #145580
        // Cell transaction containing date value cannot be parsed to DateTime object

        /// <summary>
        /// Gets the JSON string and returns it as a valid System.DateTime.
        /// </summary>
        /// <param name="value">The JSON string value encoded in Microsoft format, example: "\/Date(1198908717056)\/".</param>
        /// <returns>DateTime</returns>
        /// <exception cref="System.Runtime.Serialization.SerializationException">Thrown when input string is not correct JSON date.</exception>
        public static DateTime JsonStringToDateTime(string value)
        {

            // DataContractJsonSerializer serializer = new DataContractJsonSerializer(typeof(ConvertDateTime));
            // ConvertDateTime dt = (ConvertDateTime)serializer.ReadObject(new MemoryStream(encoding.GetBytes()));
            JsonSerializer serializer = new JsonSerializer();
            UTF8Encoding encoding = new UTF8Encoding();
            JsonContract contr = serializer.ContractResolver.ResolveContract(typeof(ConvertDateTime));
            JsonReader reader = new JsonTextReader(new StringReader("{ \"value\": \"" + value + "\"}"));
            ConvertDateTime dt = (ConvertDateTime)contr.Converter.ReadJson(reader, typeof(ConvertDateTime), null, serializer);

            return dt.value;
        }

        /// <summary>
        /// Class used for JSON to DateTime convertion
        /// </summary>
        [DataContract]
        private class ConvertDateTime
        {
#pragma warning disable 0649
            /// <summary>
            /// Public member - value of the convert datetime object
            /// </summary>
            [DataMember]
            public DateTime value;
#pragma warning restore 0649
        }

        #endregion // PersistChanges

        #region ToArrays
        /// <summary>
        /// converts an IQueryable to a list of object arrays, taking into account the defined columns
        /// </summary>
        /// <param name="queryable"></param>
        /// <returns></returns>
        internal virtual List<object[]> ToArrays(IQueryable queryable)
        {
            List<object[]> result = new List<object[]>();

            this.ColumnKeys = new List<string>();
            foreach (GridColumn c in this.Columns)
            {
                this.ColumnKeys.Add(c.Key);
            }
            Type recType = null;
            foreach (object record in queryable)
            {
                object[] r = new object[this.Columns.Count];
                if (recType == null)
                {
                    recType = record.GetType();
                }

                System.Reflection.PropertyInfo[] properties = recType.GetProperties();
                int i = 0;
                foreach (PropertyInfo prop in properties)
                {
                    if (this.ColumnKeys.Contains(prop.Name))
                    {
                        r[i++] = prop.GetValue(record, null);
                        //r[i++] = this.GetValueFast(record, recType, prop, null);
                    }
                }
                result.Add(r);
            }
            return result;
        }
        #endregion //ToArrays

        #region ToJSONSerialization
        /// <summary>
        /// Serializes an arbitrary object in json using the typed serialization methods.
        /// </summary>
        /// <remarks>
        /// Returns null for unrecognized object types.
        /// </remarks>
        /// <param name="o">The object which is to be serialized.</param>
        /// <returns>The result of the serialization.</returns>
        protected override string JsonFromObject(object o)
        {
            if (o is DateTimeOffset)
            {
                return "'" + ((DateTimeOffset)o).UtcDateTime.ToString("o") + "'";
            }
            return base.JsonFromObject(o);
        }

        /// <summary>
        /// Serializes a DateTime object into UTC ISO 8601 string.
        /// </summary>
        /// <param name="date">The DateTime which is to be serialized.</param>
        /// <returns>The result of the serialization.</returns>
        protected override string JsonFromDateTime(DateTime date)
        {
            return "'" + date.ToUniversalTime().ToString("o") + "'";
        }
        #endregion

        #region CreateDataTable
        /// <summary>
        /// 
        /// </summary>
        /// <param name="queryable"></param>
        /// <returns></returns>
        private DataTable ToDataTable(IQueryable queryable)
        {
            this.ColumnKeys = new List<string>();
            foreach (GridColumn c in this.Columns)
            {
                this.ColumnKeys.Add(c.Key);
            }

            DataTable dt = new DataTable();
            bool columnsInitialized = false;
            // generate schema
            // 1. generate DataTable columns
            foreach (GridColumn col in this.Columns)
            {
                DataColumn dc = new DataColumn(col.Key);
                dt.Columns.Add(dc);
            }
            // 2. fill in the records
            Type recType = null;
            foreach (object record in queryable)
            {
                if (recType == null)
                {
                    recType = record.GetType();
                }
                // Support for DataRow
                // Support for DBDataRecord
                // support for generic object
                PropertyInfo[] properties = recType.GetProperties();
                if (!columnsInitialized)
                {
                    foreach (PropertyInfo prop in properties)
                    {
                        if (this.ColumnKeys.Contains(prop.Name))
                        {
                            // set Type
                            dt.Columns[prop.Name].DataType = prop.PropertyType;
                        }
                    }
                    columnsInitialized = true;
                }
                DataRow row = dt.NewRow();
                foreach (PropertyInfo prop in properties)
                {
                    if (this.ColumnKeys.Contains(prop.Name))
                    {
                        row[prop.Name] = prop.GetValue(record, null);
                        // row[prop.Name] = this.GetValueFast(record, recType, prop, null);
                    }

                }
                dt.Rows.Add(row);
            }
            return dt;
        }

        #endregion //CreateDataTable
    }
    #endregion //GridModel
}