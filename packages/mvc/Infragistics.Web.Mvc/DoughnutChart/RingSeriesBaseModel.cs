using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using System.Web.Mvc;
using System.Web.Script.Serialization;
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	///<summary>
	///class describing ring series base object.
	///</summary>
#if MOBILE
    public partial class RingSeriesBaseModel : MobileModelBase
#else
    public partial class RingSeriesBaseModel : ModelBase
#endif
	{
        
        #region Members
        private object _dataSource;
        #endregion
       
        /// <summary>
        /// Gets or sets the name.
        /// </summary>
        /// <value>The name to set.</value>
        public object Name
        {
            get
            {
                return GetValue<string>("name");
            }
            set
            {
                SetValue("name", value);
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
        /// the DataView property contains the filtered and transformed data records after data binding and all feature transformations
        /// have been applied
        /// </summary>
        public LargeJsonResult DataView { get; set; }

        /// <summary>
        /// when local schema transforming is turned off, all of the data provided is sent to the client. 
        /// When it is turned on, only the fields provided in MemberPath options are sent to the client.
        /// </summary>
        public bool? LocalSchemaTransform { get; set; }

        /// <summary>
        /// 
        /// </summary>
        internal void DataBind()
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
                    this._dataSource = this.DataView.Data;
                }
                else
                {
                    this._dataSource = this.DataSource;
                }
            }

        }

        private void SerializeDataSources()
        {
            if (this._dataSource == null && this.DataSource != null)
                this.DataBind();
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

        private List<string> GetDataMemberPaths()
        {
            List<string> paths = new List<string>();
            paths.Add(this.ValueMemberPath);
            paths.Add(this.LabelMemberPath);
            return paths;
        }

        /// <summary>
        /// Gets sets colors which are used to paint slices. Item in array should represent a valid html-color. For example, "red", "#f0f022", etc.
        /// </summary>
        public string[] Brushes
        {
            get { return this.ToArrayFromStr(this.GetJSLiteral("brushes")); }
            set { this.SetJSLiteral("brushes", this.ToStrFromArray(value)); }
        }

        /// <summary>
        /// Gets sets colors which are used to paint outlines of slices. Item in array should represent a valid html-color. For example, "red", "#f0f022", etc.
        /// </summary>
        public string[] Outlines
        {
            get { return this.ToArrayFromStr(this.GetJSLiteral("outlines")); }
            set { this.SetJSLiteral("outlines", this.ToStrFromArray(value)); }
        }


        /// <summary>
        /// Gets or sets style which is applied to selected slices.<br></br>
        /// Note: the Thickness member of ShapeStyleModel is not supported. Please use OutlineThickness.
        /// </summary>
        public ShapeStyleModel SelectedStyle
        {
            get
            {
                return GetValueModel<ShapeStyleModel>("selectedStyle");
            }
            set
            {
                SetModel("selectedStyle", value);
            }
        }

        /// <summary>
        /// The series legend
        /// </summary>
        public LegendModel Legend
        {
            get { return GetValueModel<LegendModel>("legend"); }
            set { SetModel("legend", value); }
        }

        #region ToStrFromArray, ToArrayFromStr
        private string ToStrFromArray(string[] val)
        {
            int i = -1, len = val == null ? 0 : val.Length;
            string v = len < 1 ? null : "[";
            while (++i < len)
            {
                if (i > 0)
                    v += ",";
                v += "\"" + val[i] + "\"";
            }
            if (len > 0)
                v += "]";
            return v;
        }
        private string[] ToArrayFromStr(string v)
        {
            if (!string.IsNullOrEmpty(v))
                v = v.Replace("null", "").Replace("[", "").Replace("]", "").Replace("\"", "");
            return string.IsNullOrEmpty(v) ? null : v.Split(',');
        }
        #endregion

		/// <summary>
		/// Format label
		/// </summary>
        public string FormatLabel
        {
            get
            {
                return GetJSLiteral("formatLabel");
            }
            set
            {
                SetJSLiteral("formatLabel", value);
            }
        }
        ///<summary>
        ///Gets or sets whether all surface interactions with the plot area should be disabled.
        ///</summary>
        public bool? IsSurfaceInteractionDisabled
        {
            get
            {
                return GetBool("isSurfaceInteractionDisabled");
            }
            set
            {
                SetBool("isSurfaceInteractionDisabled", value);
            }
        }
	}
}
