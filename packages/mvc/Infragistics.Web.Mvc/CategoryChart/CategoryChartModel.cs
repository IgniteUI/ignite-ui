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
	public partial class CategoryChartModel : ChartModelBase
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
        public double? YAxisMinimumValue
        {
            get { return this.GetDouble("yAxisMinimumValue"); }
            set { this.SetDouble("yAxisMinimumValue", value); }
        }
        public double? YAxisMaximumValue
        {
            get { return this.GetDouble("yAxisMaximumValue"); }
            set { this.SetDouble("yAxisMaximumValue", value); }
        }
        #endregion

    }
}