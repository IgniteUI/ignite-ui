using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
#if DNX
using Microsoft.AspNetCore.Mvc;
#else
using System.Web.Mvc;
#endif
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	///<summary>
	///class describing high density scatter series object.
	///</summary>
	public partial class HighDensityScatterSeriesModel
		: SeriesModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the effective x-axis for the current object.
		///</summary>
		public string XAxis
		{
			get
			{
				return GetString("xAxis");
			}
			set
			{
				SetString("xAxis", value);
			}
		}

		///<summary>
		///Gets or sets the effective y-axis for the current object.
		///</summary>
		public string YAxis
		{
			get
			{
				return GetString("yAxis");
			}
			set
			{
				SetString("yAxis", value);
			}
		}

		///<summary>
		///Gets or sets the x value mapping property for the current series object.
		///</summary>
		public string XMemberPath
		{
			get
			{
				return GetString("xMemberPath");
			}
			set
			{
				SetString("xMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets the y value mapping property for the current series object.
		///</summary>
		public string YMemberPath
		{
			get
			{
				return GetString("yMemberPath");
			}
			set
			{
				SetString("yMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets the whether to use use brute force mode.
		///</summary>
		public bool? UseBruteForce
		{
			get
			{
				return GetBool("useBruteForce");
			}
			set
			{
				SetBool("useBruteForce", value);
			}
		}

		///<summary>
		///Gets or sets the whether to progressively load the data into the chart.
		///</summary>
		public bool? ProgressiveLoad
		{
			get
			{
				return GetBool("progressiveLoad");
			}
			set
			{
				SetBool("progressiveLoad", value);
			}
		}

		///<summary>
		///Gets or sets the whether the chart reacts to mouse move events.
		///</summary>
		public bool? MouseOverEnabled
		{
			get
			{
				return GetBool("mouseOverEnabled");
			}
			set
			{
				SetBool("mouseOverEnabled", value);
			}
		}

		///<summary>
		///Gets or sets the density value that maps to the minimum heat color.
		///</summary>
		public Double? HeatMinimum
		{
			get
			{
				return GetDouble("heatMinimum");
			}
			set
			{
				SetDouble("heatMinimum", value);
			}
		}

		///<summary>
		///Gets or sets the value that maps to the maximum heat color.
		///</summary>
		public Double? HeatMaximum
		{
			get
			{
				return GetDouble("heatMaximum");
			}
			set
			{
				SetDouble("heatMaximum", value);
			}
		}

		///<summary>
		///Gets or sets the the pixel extent of the square data points that are rendered.
		///</summary>
		public Int32? PointExtent
		{
			get
			{
				return GetInt("pointExtent");
			}
			set
			{
				SetInt("pointExtent", value);
			}
		}

#endregion
	}
}
