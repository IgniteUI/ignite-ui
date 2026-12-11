using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using System.Web.Mvc;
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	/// <summary>
	/// Model containing the options for the igCategoryChart widget
	/// </summary>
	public partial class CategoryChartModel : XYChartModel
	{
		#region Contructors
		/// <summary>
		/// Initializes a new instance of the igCategoryChart Model class.
		/// </summary>
		public CategoryChartModel()
		{
		}
		#endregion

		#region Properties
		/// <summary>
		/// Sets or gets a function which takes an object that produces a formatted label for displaying in the chart.<br></br>
		/// Function should return string and it takes 1 parameter: original value of label.<br></br>
		/// Example:<br></br>
		/// "function(val) { return typeof val === 'number' &amp;&amp; val &lt; 0 ? '(' + (-val) + ')' : val; }"
		/// </summary>
		public string FormatLabel
		{
			get { return this.GetJSLiteral("formatLabel"); }
			set { this.SetJSLiteral("formatLabel", value); }
		}

        /// <summary>
        /// Gets or sets a set of property paths that should be included for consideration by the category chart, 
        /// leaving the remaineder excluded. If null, all properties will be considered.
        /// </summary>
        public string[] IncludedProperties
        {
            get { return this.GetValue<string[]>("includedProperties"); }
            set { this.SetValue<string[]>("includedProperties", value); }
        }

        /// <summary>
        /// Gets or sets a set of property paths that should be excluded from consideration by the category chart.
        /// </summary>
        public string[] ExcludedProperties
        {
            get { return this.GetValue<string[]>("excludedProperties"); }
            set { this.SetValue<string[]>("excludedProperties", value); }
        }

        /// <summary>
        /// the chart legend
        /// </summary>
        public LegendModel Legend
        {
            get { return GetValueModel<LegendModel>("legend"); }
            set { SetModel("legend", value); }
        }
        
        public string XAxisFormatLabel
        {
            get { return this.GetJSLiteral("xAxisFormatLabel"); }
            set { this.SetJSLiteral("xAxisFormatLabel", value); }
        }
        public string YAxisFormatLabel
        {
            get { return this.GetJSLiteral("yAxisFormatLabel"); }
            set { this.SetJSLiteral("yAxisFormatLabel", value); }
        }
        public List<string> Brushes
        {
            get { return GetIEnumerable<List<string>>("brushes"); }
            set { SetIEnumerable<List<string>>("brushes", value); }
        }
        public List<string> Outlines
        {
            get { return GetIEnumerable<List<string>>("outlines"); }
            set { SetIEnumerable<List<string>>("outlines", value); }
        }
        public List<string> MarkerBrushes
        {
            get { return GetIEnumerable<List<string>>("markerBrushes"); }
            set { SetIEnumerable<List<string>>("markerBrushes", value); }
        }
        public List<string> MarkerOutlines
        {
            get { return GetIEnumerable<List<string>>("markerOutlines"); }
            set { SetIEnumerable<List<string>>("markerOutlines", value); }
        }
        public List<MarkerType> MarkerTypes
        {
            get { return new List<MarkerType>(from markerTypeString in GetIEnumerable<List<string>>("markerTypes") select (MarkerType)Enum.Parse(typeof(MarkerType), markerTypeString, true)); }
            set { SetIEnumerable<List<string>>("markerTypes", new List<string>(from markerType in value select Camelize(markerType.ToString()))); }
        }
        public List<string> NegativeBrushes
        {
            get { return GetIEnumerable<List<string>>("negativeBrushes"); }
            set { SetIEnumerable<List<string>>("negativeBrushes", value); }
        }
        public List<string> NegativeOutlines
        {
            get { return GetIEnumerable<List<string>>("negativeOutlines"); }
            set { SetIEnumerable<List<string>>("negativeOutlines", value); }
        }

        public string TooltipTemplate
        {
            get { return GetJSLiteral("tooltipTemplate"); }
            set { SetJSLiteral("tooltipTemplate", value); }
        }
        public List<string> TrendLineBrushes
        {
            get { return GetIEnumerable<List<string>>("trendLineBrushes"); }
            set { SetIEnumerable<List<string>>("trendLineBrushes", value); }
        }

        public CanvasRectModel WindowRect
        {
            get
            {
                return GetValue<CanvasRectModel>("windowRect");
            }
            set
            {
                SetValue<CanvasRectModel>("windowRect", value);
            }
        }
        public double? XAxisExtent
        {
            get { return this.GetDouble("xAxisExtent"); }
            set { this.SetDouble("xAxisExtent", value); }
        }
        public double? YAxisExtent
        {
            get { return this.GetDouble("yAxisExtent"); }
            set { this.SetDouble("yAxisExtent", value); }
        }
        public string XAxisLabel
        {
            get { return this.GetString("xAxisLabel"); }
            set { this.SetString("xAxisLabel", value); }
        }
        public string YAxisLabel
        {
            get { return this.GetString("yAxisLabel"); }
            set { this.SetString("yAxisLabel", value); }
        }
        #endregion

    }
    public partial class XYChartModel : DomainChartModel { }
    public partial class DomainChartModel : ChartModelBase { }
}