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
	///wrapper around AnchoredRadialSeriesModel class
	///</summary>
	public abstract partial class AnchoredRadialSeries<T, M, A>
		: RadialBase<T, M, A>
		where T : class
		where M : AnchoredRadialSeriesModel, new()
		where A : AnchoredRadialSeries<T, M, A>
	{
		///<summary>
		///Sets the item path that provides the values for the current series.
		///</summary>
		public A ValueMemberPath(string valueMemberPath)
		{
			this.Model.ValueMemberPath = valueMemberPath;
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
		///Sets the brush that specifies how to the current series
		///object's Trend line is drawn.
		///</summary>
		public A TrendLineBrush(string trendLineBrush)
		{
			this.Model.TrendLineBrush = trendLineBrush;
			return (A)this;
		}
		///<summary>
		///Sets the brush that specifies how to the current series
		///object's Trend line is drawn.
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
		///Sets the trend line period for the current series.
		///<remarks>
		///The typical, and initial, value for bollinger band periods is 20.
		///</remarks>
		///</summary>
		public A TrendLinePeriod(Int32 trendLinePeriod)
		{
			this.Model.TrendLinePeriod = trendLinePeriod;
			return (A)this;
		}
		///<summary>
		///Sets the Z index of the trendline.
		///</summary>
		public A TrendLineZIndex(Int32 trendLineZIndex)
		{
			this.Model.TrendLineZIndex = trendLineZIndex;
			return (A)this;
		}
	}
}
