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
	///wrapper around ShapeSeriesBaseModel class
	///</summary>
	public abstract partial class ShapeSeriesBase<T, M, A>
		: Series<T, M, A>
		where T : class
		where M : ShapeSeriesBaseModel, new()
		where A : ShapeSeriesBase<T, M, A>
	{
		///<summary>
		///The name of the property on ItemsSource items which, for each shape, contains a list of points to be converted to a polygon.
		///</summary>
		///<remarks>
		///To be consistent with the Shapefile technical description, it is expected that each list of points is defined as an IEnumerable of IEnumerable of Point, or in other words, a list of lists of points.
		///</remarks>
		public A ShapeMemberPath(string shapeMemberPath)
		{
			this.Model.ShapeMemberPath = shapeMemberPath;
			return (A)this;
		}
		///<summary>
		///Sets the effective x-axis for the current ScatterBase object.
		///</summary>
		public A XAxis(string xAxis)
		{
			this.Model.XAxis = xAxis;
			return (A)this;
		}
		///<summary>
		///Sets the effective y-axis for the current ScatterBase object.
		///</summary>
		public A YAxis(string yAxis)
		{
			this.Model.YAxis = yAxis;
			return (A)this;
		}
		///<summary>
		///The name of the property on ItemsSource items which contains a numeric value to convert to a Brush using the FillScale.
		///</summary>
		public A FillMemberPath(string fillMemberPath)
		{
			this.Model.FillMemberPath = fillMemberPath;
			return (A)this;
		}
		///<summary>
		///The resolution at which to filter out shapes in the series.  For example, if the ShapeFilterResolution is set to 3, then elements with a bounding rectangle smaller than 3 X 3 pixels will be filtered out.
		///</summary>
		///<remarks>
		///In the case of PolylineSeries, the resolution is compared to either dimension, rather than both.  In other words, a polyline will not be filtered if its height or its width exceeds the value of this property.  Whereas with a ShapeSeries, both the height and the width must exceed the value of this property.
		///</remarks>
		public A ShapeFilterResolution(Double shapeFilterResolution)
		{
			this.Model.ShapeFilterResolution = shapeFilterResolution;
			return (A)this;
		}
	}
}
