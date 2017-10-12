#region usings
using Newtonsoft.Json;
using System;
using System.Collections.Generic;

using System.Linq;

using System.Reflection;
using Microsoft.AspNetCore.Razor.TagHelpers;

using Constants = Infragistics.Web.Mvc.TagHelpers.DataChart.Constants.SeriesBaseTagHelper;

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
            // D.G. 25 August 2016 BugFix 224075 - [DataChart] Series type is always invalid when TagHelper is used
            // Changing all type detection in order to support inherited types such as TagHelpers
            //switch (TypeName)
            //{
            //    case "FinancialPriceSeriesModel":
            //        return "financial";
            //    case "TRIXIndicatorModel":
            //        return "trixIndicator";
            //}

            //string seriesName = (TypeName.Contains("SeriesModel")) ? TypeName.Replace("SeriesModel", "") : TypeName.Replace("Model", "");
            //return Camelize(seriesName);

            if (typeName.StartsWith("TRIXIndicator"))
            {
                return "trixIndicator";
            }

            string financialSeriesName = "financial";
            string seriesName = this.GetType().Name
                .Replace("FinancialPriceSeriesModel", financialSeriesName)
                .Replace("FinancialPriceSeriesTagHelper", financialSeriesName)
                .Replace("SeriesModel", string.Empty)
                .Replace("Model", string.Empty)
                .Replace("SeriesTagHelper", string.Empty);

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
        /// Gets or sets the series Type.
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
        [HtmlAttributeName(Constants.DataSourceAttributeName)]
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
        [HtmlAttributeName(Constants.DataSourceUrlAttributeName)]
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
        /// <value>The Type of the data source.</value>
        [HtmlAttributeName(Constants.DataSourceTypeAttributeName)]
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
        /// Gets or sets the Type of the response data.
        /// </summary>
        /// <value>The Type of the response data.</value>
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
        [HtmlAttributeNotBound]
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
        [HtmlAttributeNotBound]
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
                this._dataSource = this.DataView.Value;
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
                this.SetJSLiteral("dataSource", JsonConvert.SerializeObject(this._dataSource));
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