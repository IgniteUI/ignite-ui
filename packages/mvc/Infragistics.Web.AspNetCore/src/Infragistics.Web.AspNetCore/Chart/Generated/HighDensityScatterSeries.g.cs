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
	///wrapper around HighDensityScatterSeriesModel class
	///</summary>
	public partial class HighDensityScatterSeries<T>
		: Series<T, HighDensityScatterSeriesModel, HighDensityScatterSeries<T>>
		where T : class
	{
		///<summary>
		///Sets the effective x-axis for the current object.
		///</summary>
		public HighDensityScatterSeries<T> XAxis(string xAxis)
		{
			this.Model.XAxis = xAxis;
			return (HighDensityScatterSeries<T>)this;
		}
		///<summary>
		///Sets the effective y-axis for the current object.
		///</summary>
		public HighDensityScatterSeries<T> YAxis(string yAxis)
		{
			this.Model.YAxis = yAxis;
			return (HighDensityScatterSeries<T>)this;
		}
		///<summary>
		///Sets the x value mapping property for the current series object.
		///</summary>
		public HighDensityScatterSeries<T> XMemberPath(string xMemberPath)
		{
			this.Model.XMemberPath = xMemberPath;
			return (HighDensityScatterSeries<T>)this;
		}
		///<summary>
		///Sets the y value mapping property for the current series object.
		///</summary>
		public HighDensityScatterSeries<T> YMemberPath(string yMemberPath)
		{
			this.Model.YMemberPath = yMemberPath;
			return (HighDensityScatterSeries<T>)this;
		}
		///<summary>
		///Sets the whether to use use brute force mode.
		///</summary>
		public HighDensityScatterSeries<T> UseBruteForce(bool useBruteForce)
		{
			this.Model.UseBruteForce = useBruteForce;
			return (HighDensityScatterSeries<T>)this;
		}
		///<summary>
		///Sets the whether to progressively load the data into the chart.
		///</summary>
		public HighDensityScatterSeries<T> ProgressiveLoad(bool progressiveLoad)
		{
			this.Model.ProgressiveLoad = progressiveLoad;
			return (HighDensityScatterSeries<T>)this;
		}
		///<summary>
		///Sets the whether the chart reacts to mouse move events.
		///</summary>
		public HighDensityScatterSeries<T> MouseOverEnabled(bool mouseOverEnabled)
		{
			this.Model.MouseOverEnabled = mouseOverEnabled;
			return (HighDensityScatterSeries<T>)this;
		}
		///<summary>
		///Sets the density value that maps to the minimum heat color.
		///</summary>
		public HighDensityScatterSeries<T> HeatMinimum(Double heatMinimum)
		{
			this.Model.HeatMinimum = heatMinimum;
			return (HighDensityScatterSeries<T>)this;
		}
		///<summary>
		///Sets the value that maps to the maximum heat color.
		///</summary>
		public HighDensityScatterSeries<T> HeatMaximum(Double heatMaximum)
		{
			this.Model.HeatMaximum = heatMaximum;
			return (HighDensityScatterSeries<T>)this;
		}
		///<summary>
		///Sets the the pixel extent of the square data points that are rendered.
		///</summary>
		public HighDensityScatterSeries<T> PointExtent(Int32 pointExtent)
		{
			this.Model.PointExtent = pointExtent;
			return (HighDensityScatterSeries<T>)this;
		}
	}
}
