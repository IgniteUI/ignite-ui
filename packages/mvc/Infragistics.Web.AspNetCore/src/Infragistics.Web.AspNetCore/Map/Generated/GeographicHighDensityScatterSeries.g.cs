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
	///wrapper around GeographicHighDensityScatterSeriesModel class
	///</summary>
	public partial class GeographicHighDensityScatterSeries<T>
		: GeographicMapSeriesHost<T, GeographicHighDensityScatterSeriesModel, GeographicHighDensityScatterSeries<T>>
		where T : class
	{
		///<summary>
		///The name of the property of ItemsSource items which contains the latitude coordinate of the symbol.
		///</summary>
		public GeographicHighDensityScatterSeries<T> LatitudeMemberPath(string latitudeMemberPath)
		{
			this.Model.LatitudeMemberPath = latitudeMemberPath;
			return (GeographicHighDensityScatterSeries<T>)this;
		}
		///<summary>
		///The name of the property of ItemsSource items which contains the longitude coordinate of the symbol.
		///</summary>
		public GeographicHighDensityScatterSeries<T> LongitudeMemberPath(string longitudeMemberPath)
		{
			this.Model.LongitudeMemberPath = longitudeMemberPath;
			return (GeographicHighDensityScatterSeries<T>)this;
		}
		///<summary>
		///Sets the whether to use use brute force mode.
		///</summary>
		public GeographicHighDensityScatterSeries<T> UseBruteForce(bool useBruteForce)
		{
			this.Model.UseBruteForce = useBruteForce;
			return (GeographicHighDensityScatterSeries<T>)this;
		}
		///<summary>
		///Sets the whether to progressively load the data into the chart.
		///</summary>
		public GeographicHighDensityScatterSeries<T> ProgressiveLoad(bool progressiveLoad)
		{
			this.Model.ProgressiveLoad = progressiveLoad;
			return (GeographicHighDensityScatterSeries<T>)this;
		}
		///<summary>
		///Sets the whether the chart reacts to mouse move events.
		///</summary>
		public GeographicHighDensityScatterSeries<T> MouseOverEnabled(bool mouseOverEnabled)
		{
			this.Model.MouseOverEnabled = mouseOverEnabled;
			return (GeographicHighDensityScatterSeries<T>)this;
		}
		///<summary>
		///Sets the density value that maps to the minimum heat color.
		///</summary>
		public GeographicHighDensityScatterSeries<T> HeatMinimum(Double heatMinimum)
		{
			this.Model.HeatMinimum = heatMinimum;
			return (GeographicHighDensityScatterSeries<T>)this;
		}
		///<summary>
		///Sets the value that maps to the maximum heat color.
		///</summary>
		public GeographicHighDensityScatterSeries<T> HeatMaximum(Double heatMaximum)
		{
			this.Model.HeatMaximum = heatMaximum;
			return (GeographicHighDensityScatterSeries<T>)this;
		}
		///<summary>
		///Sets the the pixel extent of the square data points that are rendered.
		///</summary>
		public GeographicHighDensityScatterSeries<T> PointExtent(Int32 pointExtent)
		{
			this.Model.PointExtent = pointExtent;
			return (GeographicHighDensityScatterSeries<T>)this;
		}
	}
}
