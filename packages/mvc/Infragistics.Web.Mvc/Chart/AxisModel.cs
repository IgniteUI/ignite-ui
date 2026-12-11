#region usings
using System;
using System.Collections.Generic;
using System.Web;
using System.Linq;
using System.Web.Script.Serialization;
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
    public abstract partial class AxisModel : MobileModelBase
#else
    public abstract partial class AxisModel : ModelBase
#endif
    {
        #region Members
        private object _dataSource;
        #endregion

        #region constructors
        /// <summary>
        /// 
        /// </summary>
        public AxisModel()
        {
            Type = GetAxisTypeString(this.GetType().Name);
        }

        private string GetAxisTypeString(string p)
        {
            switch (p)
            {
                case "NumericXAxisModel":
                    return "numericX";
                case "NumericYAxisModel":
                    return "numericY";
                case "CategoryXAxisModel":
                    return "categoryX";
                case "CategoryYAxisModel":
                    return "categoryY";
                case "CategoryDateTimeXAxisModel":
                    return "categoryDateTimeX";
                case "CategoryAngleAxisModel":
                    return "categoryAngle";
                case "NumericAngleAxisModel":
                    return "numericAngle";
                case "NumericRadiusAxisModel":
                    return "numericRadius";
            }

            return "unknown";
        }


        #endregion

        #region properties
        /// <summary>
        /// name of the axis
        /// </summary>
        public string Name
        {
            get { return GetString("name"); }
            set { SetString("name", value); }
        }
        /// <summary>
        /// Gets or sets the axis type for the chart.
        /// </summary>
        protected string Type
        {
            get { return GetString("type"); }
            set { SetString("type", value); }
        }

        /// <summary>
        /// Sets or gets the label path to use for the axis.
        /// </summary>
        public string Label
        {
            get
            {
                return GetString("label");
            }
            set
            {
                SetString("label", value);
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
        /// Gets or sets the visibility of axis labels
        /// </summary>
        /// <value>The label visibility.</value>
        public Visibility? LabelVisibility
        {
            get 
            {
                return GetStringEnum<Visibility>("labelVisibility");
            }
            set 
            {
                SetStringEnum<Visibility>("labelVisibility", value);
            }
        }

        /// <summary>
        /// Gets or sets the extent of the label panel.
        /// </summary>
        public double? LabelExtent
        {
            get
            {
                return GetDouble("labelExtent");
            }
            set
            {
                SetDouble("labelExtent", value);
            }
        }

        /// <summary>
        /// Gets or sets the angle of the axis labels  
        /// </summary>
        public double? LabelAngle
        {
            get
            {
                return GetDouble("labelAngle");
            }
            set
            {
                SetDouble("labelAngle", value);
            }
        }

        /// <summary>
        /// Gets or sets the text color of the axis labels  
        /// </summary>
        public string LabelTextColor
        {
            get
            {
                return GetString("labelTextColor");
            }
            set
            {
                SetString("labelTextColor", value);
            }
        }

        /// <summary>
        /// Gets or sets the text style of the axis labels  
        /// </summary>
        public string LabelTextStyle
        {
            get
            {
                return GetString("labelTextStyle");
            }
            set
            {
                SetString("labelTextStyle", value);
            }
        }

        /// <summary>
        /// Gets or set the position of the label panel.
        /// </summary>
        public AxisLabelsLocation? LabelLocation
        {
            get
            {
                return GetStringEnum<AxisLabelsLocation>("labelLocation");
            }
            set
            {
                this.SetString("labelLocation", Camelize(value.ToString()));
            }
        }

        /// <summary>
        /// Gets or set the top margin of the labels.
        /// </summary>
        public double? TopMargin
        {
            get
            {
                return GetDouble("labelTopMargin");
            }
            set
            {
                this.SetDouble("labelTopMargin", value);
            }
        }

        /// <summary>
        /// Gets or set the right margin of the labels.
        /// </summary>
        public double? RightMargin
        {
            get
            {
                return GetDouble("labelRightMargin");
            }
            set
            {
                this.SetDouble("labelRightMargin", value);
            }
        }

        /// <summary>
        /// Gets or set the bottom margin of the labels.
        /// </summary>
        public double? BottomMargin
        {
            get
            {
                return GetDouble("labelBottomMargin");
            }
            set
            {
                this.SetDouble("labelBottomMargin", value);
            }
        }

        /// <summary>
        /// Gets or set the left margin of the labels.
        /// </summary>
        public double? LeftMargin
        {
            get
            {
                return GetDouble("labelLeftMargin");
            }
            set
            {
                this.SetDouble("labelLeftMargin", value);
            }
        }

        /// <summary>
        /// Gets or set the margin of the labels.
        /// </summary>
        public double? Margin
        {
            get
            {
                return GetDouble("labelMargin");
            }
            set
            {
                this.SetDouble("labelMargin", value);
            }
        }

        ///<summary>
        ///Gets or sets the LabelHorizontalAlignment property.
        ///</summary>
        public HorizontalAlignment? LabelHorizontalAlignment
        {
            get
            {
                return GetStringEnum<HorizontalAlignment>("labelHorizontalAlignment");
            }
            set
            {
                this.SetCamelizedStringEnum("labelHorizontalAlignment", value);
            }
        }

        ///<summary>
        ///Gets or sets the LabelVerticalAlignment property.
        ///</summary>
        public VerticalAlignment? LabelVerticalAlignment
        {
            get
            {
                return GetStringEnum<VerticalAlignment>("labelVerticalAlignment");
            }
            set
            {
                this.SetCamelizedStringEnum("labelVerticalAlignment", value);
            }
        }

        ///<summary>
        ///Gets or sets the label format for the current axis object.
        ///</summary>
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

        /// <summary>
        /// Handles the axis databinding.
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
                    IQueryable queryableDS = this.DataSource as IQueryable;
                    List<string> fields = new List<string>();
                    fields.Add(this.Label);

                    this.DataView = TransformData(fields, queryableDS);
                }
                this._dataSource = this.DataView.Data;
            }
            else
            {
                this._dataSource = this.DataSource;
            }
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

        /// <summary>
        /// Gets or sets the crossing value.
        /// </summary>
        /// <value>The crossing value.</value>
        public object CrossingValue
        {
            get
            {
                return GetValue<object>("crossingValue");
            }
            set
            {
                SetValue("crossingValue", value);
            }
        }
        public double? TitleAngle
        {
            get
            {
                return GetDouble("titleAngle");
            }
            set
            {
                SetDouble("titleAngle", value);
            }
        }
        public HorizontalAlignment? TitleHorizontalAlignment
        {
            get
            {
                return GetStringEnum<HorizontalAlignment>("titleHorizontalAlignment");
            }
            set
            {
                this.SetCamelizedStringEnum("titleHorizontalAlignment", value);
            }
        }

        public VerticalAlignment? TitleVerticalAlignment
        {
            get
            {
                return GetStringEnum<VerticalAlignment>("titleVerticalAlignment");
            }
            set
            {
                this.SetCamelizedStringEnum("titleVerticalAlignment", value);
            }
        }
        #endregion
    }

}