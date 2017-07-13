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
	///wrapper around PolarBaseModel class
	///</summary>
	public abstract partial class PolarBase<T, M, A>
		: MarkerSeries<T, M, A>
		where T : class
		where M : PolarBaseModel, new()
		where A : PolarBase<T, M, A>
	{
		///<summary>
		///Sets the path to use to find the angle values for the series.
		///<para>This is a dependency property.</para>
		///</summary>
		public A AngleMemberPath(string angleMemberPath)
		{
			this.Model.AngleMemberPath = angleMemberPath;
			return (A)this;
		}
		///<summary>
		///Sets the path to use to get the radius values for the series.
		///<para>This is a dependency property.</para>
		///</summary>
		public A RadiusMemberPath(string radiusMemberPath)
		{
			this.Model.RadiusMemberPath = radiusMemberPath;
			return (A)this;
		}
		///<summary>
		///Gets the effective angle axis for the current series object.
		///</summary>
		public A AngleAxis(string angleAxis)
		{
			this.Model.AngleAxis = angleAxis;
			return (A)this;
		}
		///<summary>
		///Gets the effective radius axis for the current series object.
		///</summary>
		public A RadiusAxis(string radiusAxis)
		{
			this.Model.RadiusAxis = radiusAxis;
			return (A)this;
		}
		///<summary>
		///Sets whether Cartesian Interpolation should be used rather than Archimedian 
		///spiral based interpolation.
		///</summary>
		public A UseCartesianInterpolation(bool useCartesianInterpolation)
		{
			this.Model.UseCartesianInterpolation = useCartesianInterpolation;
			return (A)this;
		}
		///<summary>
		///Sets the maximum number of markers displayed by the current series.
		///<para>If more than the specified number of markers are visible, the polar series will automatically
		///choose a representative set.</para>
		///<para>This is a dependency property.</para>
		///</summary>
		public A MaximumMarkers(Int32 maximumMarkers)
		{
			this.Model.MaximumMarkers = maximumMarkers;
			return (A)this;
		}
		///<summary>
		///Sets the trend type for the current series object.
		///<para>This is a dependency property.</para>
		///</summary>
		public A TrendLineType(TrendLineType trendLineType)
		{
			this.Model.TrendLineType = trendLineType;
			return (A)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series
		///object's trend line is drawn.
		///</summary>
		public A TrendLineBrush(string trendLineBrush)
		{
			this.Model.TrendLineBrush = trendLineBrush;
			return (A)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series
		///object's trend line is drawn.
		///</summary>
		public A TrendLineBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.TrendLineBrush = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the thickness of the current series object's trend line.
		///</summary>
		public A TrendLineThickness(Double trendLineThickness)
		{
			this.Model.TrendLineThickness = trendLineThickness;
			return (A)this;
		}
		///<summary>
		///Sets the moving average period for the current series object.
		///</summary>
		public A TrendLinePeriod(Int32 trendLinePeriod)
		{
			this.Model.TrendLinePeriod = trendLinePeriod;
			return (A)this;
		}
		///<summary>
		///Sets the Trendline Z index.
		///</summary>
		public A TrendLineZIndex(Int32 trendLineZIndex)
		{
			this.Model.TrendLineZIndex = trendLineZIndex;
			return (A)this;
		}
		///<summary>
		///Sets whether to clip the series to the bounds.
		///</summary>
		///<remarks>
		///Setting this to true can effect performance.
		///</remarks>
		public A ClipSeriesToBounds(bool clipSeriesToBounds)
		{
			this.Model.ClipSeriesToBounds = clipSeriesToBounds;
			return (A)this;
		}
	}
}
