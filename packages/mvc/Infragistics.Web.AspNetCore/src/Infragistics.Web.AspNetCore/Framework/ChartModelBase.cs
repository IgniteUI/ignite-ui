#region using
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
#endregion

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Model containing the options for the igFunnelChart widget
    /// </summary>
    public partial class ChartModelBase :
#if MOBILE
		MobileModelWidgetBase
#else
        ModelWidgetBase
#endif
    {
        #region Members
        internal object _dataSource;
        #endregion

        #region Contructors
        /// <summary>
        /// Initializes a new instance of the igFunnelChart Model class.
        /// </summary>
        public ChartModelBase()
        {
        }

        public ChartModelBase(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }
        #endregion

        #region Properties
#if !MOBILE
        /// <summary>
        /// Gets or sets the ID of the igFunnelChart container.
        /// </summary>
        public string ID
        {
            get;
            set;
        }
#endif

        /// <summary>
        /// when local schema transforming is turned off, all of the data provided is sent to the client. 
        /// When it is turned on, only the fields provided in MemberPath options are sent to the client.
        /// </summary>
        public bool? LocalSchemaTransform { get; set; }

        /// <summary>
        /// Gets or sets the width of the igFunnelChart container.
        /// </summary>
        public string Width
        {
            get
            {
                return GetString("width");
            }
            set
            {
                SetString("width", value);
            }
        }

        /// <summary>
        /// Gets or sets the height of the igFunnelChart container.
        /// </summary>
        public string Height
        {
            get
            {
                return GetString("height");
            }
            set
            {
                SetString("height", value);
            }
        }
        /// <summary>
        /// Gets or sets the data source object.
        /// </summary>
        [HtmlAttributeName("ig-data-source")]
        public object DataSource
        {
            get
            {
                return GetValue<object>("dataSource");
            }
            set
            {
                SetValue("dataSource", value);
            }
        }

        /// <summary>
        /// Gets or sets the data source URL.
        /// </summary>
        [HtmlAttributeName("ig-data-source-url")]
        public string DataSourceUrl
        {
            get
            {
                return GetString("dataSourceUrl");
            }
            set
            {
                SetString("dataSourceUrl", value);
            }
        }

        /// <summary>
        /// Gets or sets the Type of the data source.
        /// </summary>
        [HtmlAttributeName("ig-data-source-type")]
        public string DataSourceType
        {
            get
            {
                return GetString("dataSourceType");
            }
            set
            {
                SetString("dataSourceType", value);
            }
        }

        /// <summary>
        /// Gets or sets the response data key.
        /// </summary>
        public string ResponseDataKey
        {
            get
            {
                return GetString("responseDataKey");
            }
            set
            {
                SetString("responseDataKey", value);
            }
        }

        /// <summary>
        /// Gets or sets the property in the response specifying the total number of records on the server
        /// </summary>
        public string ResponseTotalRecCountKey
        {
            get
            {
                return GetString("responseTotalRecCountKey");
            }
            set
            {
                SetString("responseTotalRecCountKey", value);
            }
        }

        /// <summary>
        /// Gets sets maximum number of displayed slices in chart
        /// </summary>
        public int? MaxRecCount
        {
            get
            {
                return GetInt("maxRecCount");
            }
            set
            {
                SetInt("maxRecCount", value);
            }
        }

        /// <summary>
        /// Gets or sets the template for tooltip.
        /// Example: "Value: $(ValueMemberPathInDataSource)"
        /// </summary>
        public string TooltipTemplate
        {
            get
            {
                return GetString("tooltipTemplate");
            }
            set
            {
                SetString("tooltipTemplate", value);
            }
        }

        /// <summary>
        /// Sets custom attributes of the div on which the map widget will be created.
        /// </summary>
        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; set; }

#if MOBILE
		/// <summary>
		/// Gets or sets the theme to use for the chart
		/// </summary>
		public string Theme
		{
			get { return GetString("theme"); }
			set { SetString("theme", value); }
		}
#endif
        #endregion

        #region DataView, DataBind
        /// <summary>
        /// the DataView property contains the filtered and transformed data records after data binding and all feature transformations
        /// have been applied
        /// </summary>
        [HtmlAttributeNotBound]
        public LargeJsonResult DataView { get; set; }

        /// <summary>
        /// Initialize data source
        /// </summary>
        public void DataBind()
        {
            object ds = this.DataSource;
            if (ds != null)
            {
                this._dataSource = ds;
                if (this.LocalSchemaTransform == true)
                {
                    if (this.DataView == null)
                    {
                        //remove unused fields
                        this.DataView = TransformData(GetDataMemberPaths(), (IQueryable)ds);
                    }
                    this._dataSource = this.DataView.Value;
                }
            }
        }
        #endregion

        #region SerializeDataSources
        private void SerializeDataSources()
        {
            if (this._dataSource == null && this.DataSource != null)
                this.DataBind();
            if (this._dataSource != null)
            {
                this.SetJSLiteral("dataSource", JsonConvert.SerializeObject(this._dataSource));
            }
        }
        #endregion

        #region JsonFromModelStore
        /// <summary>
        /// <see cref="ModelBase.JsonFromModelStore(IDictionary&lt;string, object&gt;)"/>
        /// </summary>
        /// <param name="store"></param>
        /// <returns></returns>
        protected override string JsonFromModelStore(IDictionary<string, object> store)
        {
            this.SerializeDataSources();
            return base.JsonFromModelStore(store);
        }
        #endregion

        #region GetData
        /// <summary>
        /// first performs data binding and generates the JsonResult object 
        /// </summary>
        /// <returns></returns>
        public LargeJsonResult GetData()
        {
            this.DataBind();
            return this.DataView;
        }
        #endregion

        #region GetDataMemberPaths
        /// <summary>
        /// Gets data member paths passed to client
        /// </summary>
        /// <returns></returns>
        protected virtual List<string> GetDataMemberPaths()
        {
            List<string> memberPaths = new List<string>();
            return memberPaths;
        }
        #endregion
    }
}