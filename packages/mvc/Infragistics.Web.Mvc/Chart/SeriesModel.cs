#region usings
using System;
using System.Collections.Generic;
using System.Web;
using System.Linq;
using System.Web.Script.Serialization;
using System.Reflection;
#endregion usings

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Model containing the options for the igDataChart widget
    /// </summary>
#if MOBILE
    public partial class SeriesModel : MobileModelBase
#else
    public partial class SeriesModel : ModelBase
#endif
    {
        #region Members
        private object _dataSource;
        #endregion

        #region constructors
        /// <summary>
        /// 
        /// </summary>
        public SeriesModel()
        {
            this.Type = GetSeriesTypeString(this.GetType().Name);
        }

        private string GetSeriesTypeString(string typeName)
        {
            switch (typeName)
            {
                case "FinancialPriceSeriesModel":
                    return "financial";
                case "TRIXIndicatorModel":
                    return "trixIndicator";
            }

            string seriesName = (typeName.Contains("SeriesModel")) ? typeName.Replace("SeriesModel", "") : typeName.Replace("Model", "");
            return Camelize(seriesName);
        }
        
        #endregion

        #region properties
        /// <summary>
        /// name of the series
        /// </summary>
        public string Name
        {
            get { return GetString("name"); }
            set { SetString("name", value); }
        }
        /// <summary>
        /// Gets or sets the series type.
        /// </summary>
        internal string Type
        {
            get
            {
                return GetString("type");
            }
            set
            {
                SetString("type", value);
            }
        }

        /// <summary>
        /// Gets or sets the data source object.
        /// </summary>
        /// <value>The data source object.</value>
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
        /// <value>The data source URL.</value>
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
        /// Gets or sets the type of the data source.
        /// </summary>
        /// <value>The type of the data source.</value>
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
        /// <value>The response data key.</value>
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
        /// Gets or sets the type of the response data.
        /// </summary>
        /// <value>The type of the response data.</value>
        public string ResponseDataType
        {
            get
            {
                return GetString("responseDataType");
            }
            set
            {
                SetString("responseDataType", value);
            }
        }


        /// <summary>
        /// Gets or sets the show tooltip. 
        /// </summary>
        /// <value>The show tooltip boolean value.</value>
        public bool? ShowTooltip
        {
            get
            {
                return GetBool("showTooltip");
            }
            set
            {
                SetBool("showTooltip", value);
            }
        }

        /// <summary>
        /// Gets or sets the template to use for the tooltip, if using jQuery templating.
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
        /// Gets or sets the series title.
        /// </summary>
        /// <value>The title text of the series.</value>
        public string Title
        {
            get
            {
                return GetString("title");
            }
            set
            {
                SetString("title", value);
            }
        }

        /// <summary>
        /// the series legend
        /// </summary>
        public LegendModel Legend
        {
            get { return GetValueModel<LegendModel>("legend"); }
            set { SetModel("legend", value); }
        }

        /// <summary>
        /// when local schema transforming is turned off, all of the data provided is sent to the client. 
        /// When it is turned on, only the fields provided in MemberPath options are sent to the client.
        /// </summary>
        public bool? LocalSchemaTransform { get; set; }

        /// <summary>
        /// the DataView property contains the filtered and transformed data records after data binding and all feature transformations
        /// have been applied
        /// </summary>
        public LargeJsonResult DataView { get; set; }

        #endregion

        /// <summary>
        /// Handles the series databinding.
        /// </summary>
        internal void DataBind()
        {
            if (this.DataSource == null)
            {
                return;
            }

            if (this.LocalSchemaTransform == true)
            {
                if (this.DataView == null)
                {
                    this.DataView = TransformData(GetDataMemberPaths(), (IQueryable)this.DataSource);
                }
                this._dataSource = this.DataView.Data;
            }
            else
            {
                this._dataSource = this.DataSource;
            }
        }

        /// <summary>
        /// Gets the series data member paths.
        /// </summary>
        /// <returns>List of series data fields</returns>
        private List<string> GetDataMemberPaths()
        {
            List<string> memberPaths = new List<string>();
            List<PropertyInfo> props = this.GetType().GetProperties().Where(p => p.Name.Contains("MemberPath")).ToList();
            foreach (PropertyInfo p in props)
            {
                string value = null;
                object val = p.GetValue(this, null);
                if (val != null)
                {
                    value = val.ToString();
                }
                if (!string.IsNullOrEmpty(value))
                {
                    memberPaths.Add(value);
                }
            }
            return memberPaths;
        }

        private void SerializeDataSources()
        {
            if (this._dataSource != null)
            {
                JavaScriptSerializer serializer = new JavaScriptSerializer() { MaxJsonLength = Int32.MaxValue, RecursionLimit = 100 };
                this.SetJSLiteral("dataSource", serializer.Serialize(this._dataSource));
            }
        }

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
    }
}