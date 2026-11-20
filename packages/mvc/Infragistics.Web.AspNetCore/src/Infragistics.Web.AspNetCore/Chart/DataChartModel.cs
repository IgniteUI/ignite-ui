using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.RegularExpressions;
using System.Reflection;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Newtonsoft.Json;

using Constants = Infragistics.Web.Mvc.TagHelpers.DataChart.Constants.DataChartTagHelper;
using Microsoft.AspNetCore.Mvc.Rendering;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Model containing the options for the igDataChart widget
    /// </summary>
    public partial class DataChartModel
    {
        #region Members
        private object _dataSource;
        #endregion

        #region Contructors

        /// <summary>
        /// Initializes a new instance of the igDataChart Model class.
        /// </summary>
        public DataChartModel()
        {

        }

        public DataChartModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }

        #endregion

        #region Properties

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
        /// when local schema transforming is turned off, all of the data provided is sent to the client. 
        /// When it is turned on, only the fields provided in MemberPath options are sent to the client.
        /// </summary>
        public bool? LocalSchemaTransform { get; set; }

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
        /// the chart legend
        /// </summary>
        [HtmlAttributeNotBound]
        public LegendModel Legend
        {
            get { return GetValueModel<LegendModel>("legend"); }
            set { SetModel("legend", value); }
        }

        /// <summary>
        /// the chart axes
        /// </summary>
        [HtmlAttributeNotBound]
        public List<AxisModel> Axes
        {
            get { return GetIEnumerable<List<AxisModel>>("axes"); }
            set { SetIEnumerable("axes", value); }
        }

        /// <summary>
        /// the chart series
        /// </summary>
        [HtmlAttributeNotBound]
        public List<SeriesModel> Series
        {
            get { return GetIEnumerable<List<SeriesModel>>("series"); }
            set { SetIEnumerable("series", value); }
        }

        ///<summary>
        ///the chart brushes
        ///</summary>
        public List<string> Brushes
        {
            get { return GetIEnumerable<List<string>>("brushes"); }
            set { SetIEnumerable<List<string>>("brushes", value); }
        }

        ///<summary>
        ///the chart marker brushes
        ///</summary>
        public List<string> MarkerBrushes
        {
            get { return GetIEnumerable<List<string>>("markerBrushes"); }
            set { SetIEnumerable<List<string>>("markerBrushes", value); }
        }

        ///<summary>
        ///the chart outlines
        ///</summary>
        public List<string> Outlines
        {
            get { return GetIEnumerable<List<string>>("outlines"); }
            set { SetIEnumerable<List<string>>("outlines", value); }
        }

        ///<summary>
        ///the chart marker outlines
        ///</summary>
        public List<string> MarkerOutlines
        {
            get { return GetIEnumerable<List<string>>("markerOutlines"); }
            set { SetIEnumerable<List<string>>("markerOutlines", value); }
        }

        /// <summary>
        /// Gets or sets the preview rectangle
        /// </summary>
        [HtmlAttributeNotBound]
        public CanvasRectModel PreviewRect
        {
            get { return GetValue<CanvasRectModel>("previewRect"); }
            set { SetValue<CanvasRectModel>("previewRect", value); }
        }

        /// <summary>
        /// Gets or sets the cross hair point (in world coordinates)
        /// </summary>
        [HtmlAttributeNotBound]
        public PointModel CrosshairPoint
        {
            get { return GetValue<PointModel>("crosshairPoint"); }
            set { SetValue<PointModel>("crosshairPoint", value); }
        }

        /// <summary>
        /// Whether the chart should be synchronized vertically
        /// </summary>
        public bool? SynchronizeVertically
        {
            get { return GetBool("synchronizeVertically"); }
            set { SetBool("synchronizeVertically", value); }
        }

        /// <summary>
        /// Whether the chart should be synchronized horizontally
        /// </summary>
        public bool? SynchronizeHorizontally
        {
            get { return GetBool("synchronizeHorizontally"); }
            set { SetBool("synchronizeHorizontally", value); }
        }

        /// <summary>
        /// Gets or sets the channel name to use to sync this chart with other charts
        /// </summary>
        public new string SyncChannel
        {
            get { return GetString("syncChannel"); }
            set { SetString("syncChannel", value); }
        }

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

        /// <summary>
        /// the DataView property contains the filtered and transformed data records after data binding and all feature transformations
        /// have been applied
        /// </summary>
        [HtmlAttributeNotBound]
        public LargeJsonResult DataView { get; set; }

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

            if (this.Axes.Count > 0)
            {
                foreach (AxisModel axis in this.Axes)
                {
                    axis.DataBind();
                }
            }

            if (this.Series.Count > 0)
            {
                foreach (SeriesModel series in this.Series)
                {
                    series.DataBind();
                }
            }

        }

        private void SerializeDataSources()
        {
            if (this._dataSource != null)
            {
                var json = JsonConvert.SerializeObject(this._dataSource);
                json = Regex.Replace(json, @"\""\\/Date\((-?\d+)\)\\/\""", "new Date($1)");
                this.SetJSLiteral("dataSource", json);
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

        //protected override string JsonFromModelStore(IDictionary<string, object> store)
        //{
        //    foreach (KeyValuePair<string, object> kvp in store)
        //    {
        //        if (kvp.Key == "dataSource")
        //        {

        //        }
        //    }
        //    return string.Empty;
        //}

        /// <summary>
        /// first performs data binding and generates the JsonResult object 
        /// </summary>
        /// <returns></returns>
        public JsonResult GetData()
        {
            this.DataBind();
            return this.DataView;
        }

        /// <summary>
        /// Sets custom attributes of the div on which the map widget will be created.
        /// </summary>
        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; set; }

        /// <summary>
        /// Gets the series and axes data member paths.
        /// </summary>
        /// <returns>List of data memeber paths</returns>
        /// <remarks></remarks>
        private List<string> GetDataMemberPaths()
        {
            List<string> memberPaths = new List<string>();

            foreach (AxisModel a in this.Axes)
            {
                if (a.Label != null)
                {
                    memberPaths.Add(a.Label);
                }
            }

            foreach (object s in this.Series)
            {
                AddMemberPathsForSeries(s, memberPaths);

                if (s is StackedSeriesBaseModel)
                {
                    var stacked = (StackedSeriesBaseModel)s;
                    foreach (StackedFragmentSeriesModel sub in stacked.Series)
                    {
                        AddMemberPathsForSeries(sub, memberPaths);
                    }
                }
            }

            return memberPaths;
        }

        private void AddMemberPathsForSeries(object s, List<string> memberPaths)
        {
            List<PropertyInfo> props = s.GetType().GetProperties().Where(p => p.Name.Contains("MemberPath")).ToList();

            foreach (PropertyInfo p in props)
            {
                string value = null;
                object val = p.GetValue(s, null);
                if (val != null)
                {
                    value = val.ToString();
                }
                if (!string.IsNullOrEmpty(value))
                {
                    memberPaths.Add(value);
                }

            }
        }
    }
}