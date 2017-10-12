using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    public partial class PieChartModel
    {

        #region Members
        private object _dataSource;
        #endregion

#if !MOBILE
        /// <summary>
        /// Gets or sets the ID of the igDataChart container.
        /// </summary>
        /// <value>The ID.</value>
        public string ID
        {
            get;
            set;
        }
#endif

        /// <summary>
        /// Gets or sets the width of the igDataChart container.
        /// </summary>
        /// <value>The width.</value>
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
        /// Gets or sets the height of the igDataChart container.
        /// </summary>
        /// <value>The height.</value>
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
        /// <value>The data source object.</value>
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
        /// <value>The data source URL.</value>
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
        /// <value>The Type of the data source.</value>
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
        /// the chart legend
        /// </summary>
        public LegendModel Legend
        {
            get { return GetModel<LegendModel>("legend"); }
            set { SetModel("legend", value); }
        }
        int[] _explodedSlices;
        /// <summary>
        /// Gets or sets the exploded slices.
        /// </summary>
        public int[] ExplodedSlices
        {
            get { return this._explodedSlices; }
            set
            {
                this._explodedSlices = value;
                string str = "";
                int i = -1, len = (value == null) ? 0 : value.Length;
                while (++i < len)
                {
                    if (i > 0)
                        str += ",";
                    str += value[i];
                }
                this.SetJSLiteral("explodedSlices", (str.Length == 0) ? "null" : "[" + str + "]");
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
        /// Sets custom attributes of the div on which the map widget will be created.
        /// </summary>
        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; set; }

#if MOBILE
		/// <summary>
		/// Gets or sets the theme to use for the pie chart
		/// </summary>
		public string Theme
		{
			get { return GetString("theme"); }
			set { SetString("theme", value); }
		}
#endif

        /// <summary>
        /// the DataView property contains the filtered and transformed data records after data binding and all feature transformations
        /// have been applied
        /// </summary>
        [HtmlAttributeNotBound]
        public LargeJsonResult DataView { get; set; }

        /// <summary>
        /// when local schema transforming is turned off, all of the data provided is sent to the client. 
        /// When it is turned on, only the fields provided in MemberPath options are sent to the client.
        /// </summary>
        public bool? LocalSchemaTransform { get; set; }

        /// <summary>
        /// 
        /// </summary>
        public void DataBind()
        {
            if (this.DataSource != null)
            {
                if (this.LocalSchemaTransform == true)
                {
                    if (this.DataView == null)
                    {
                        //remove unused fields
                        this.DataView = TransformData(GetDataMemberPaths(), (IQueryable)this.DataSource);
                    }
                    this._dataSource = this.DataView.Value;
                }
                else
                {
                    this._dataSource = this.DataSource;
                }
            }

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

        private List<string> GetDataMemberPaths()
        {
            List<string> paths = new List<string>();
            paths.Add(this.ValueMemberPath);
            paths.Add(this.LabelMemberPath);
            return paths;
        }

    }
}