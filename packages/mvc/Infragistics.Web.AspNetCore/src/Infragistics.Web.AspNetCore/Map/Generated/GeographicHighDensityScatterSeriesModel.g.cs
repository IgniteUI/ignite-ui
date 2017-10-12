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
	///class describing geographic high density scatter series object.
	///</summary>
	public partial class GeographicHighDensityScatterSeriesModel
		: GeographicMapSeriesHostModel
	{
#region Public Properties
		///<summary>
		///The name of the property of ItemsSource items which contains the latitude coordinate of the symbol.
		///</summary>
		public string LatitudeMemberPath
		{
			get
			{
				return GetString("latitudeMemberPath");
			}
			set
			{
				SetString("latitudeMemberPath", value);
			}
		}

		///<summary>
		///The name of the property of ItemsSource items which contains the longitude coordinate of the symbol.
		///</summary>
		public string LongitudeMemberPath
		{
			get
			{
				return GetString("longitudeMemberPath");
			}
			set
			{
				SetString("longitudeMemberPath", value);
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
