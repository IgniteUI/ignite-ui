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
	///wrapper around FinancialIndicatorModel class
	///</summary>
	public abstract partial class FinancialIndicator<T, M, A>
		: FinancialSeries<T, M, A>
		where T : class
		where M : FinancialIndicatorModel, new()
		where A : FinancialIndicator<T, M, A>
	{
		///<summary>
		///Sets the display for the current FinancialIndicator object.
		///<para />
		///This is a dependency property.
		///</summary>
		public A DisplayType(IndicatorDisplayType displayType)
		{
			this.Model.DisplayType = displayType;
			return (A)this;
		}
		///<summary>
		///Sets the number of values to hide at the beginning of the indicator.
		///</summary>
		public A IgnoreFirst(Int32 ignoreFirst)
		{
			this.Model.IgnoreFirst = ignoreFirst;
			return (A)this;
		}
		///<summary>
		///Sets the trend type for the current indicator series.
		///<para>This is a dependency property.</para>
		///</summary>
		public A TrendLineType(TrendLineType trendLineType)
		{
			this.Model.TrendLineType = trendLineType;
			return (A)this;
		}
		///<summary>
		///Sets the brush to use to draw the trend line.
		///</summary>
		public A TrendLineBrush(string trendLineBrush)
		{
			this.Model.TrendLineBrush = trendLineBrush;
			return (A)this;
		}
		///<summary>
		///Sets the brush to use to draw the trend line.
		///</summary>
		public A TrendLineBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.TrendLineBrush = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the thickness of the current indicator object's trend line.
		///</summary>
		public A TrendLineThickness(Double trendLineThickness)
		{
			this.Model.TrendLineThickness = trendLineThickness;
			return (A)this;
		}
		///<summary>
		///Sets the trend line period for the current series.
		///</summary>
		///<remarks>
		///The typical, and initial, value for trend line period is 7.
		///</remarks>
		public A TrendLinePeriod(Int32 trendLinePeriod)
		{
			this.Model.TrendLinePeriod = trendLinePeriod;
			return (A)this;
		}
		///<summary>
		///Sets the trend line z index for the current series.
		///<remarks>
		///The trend line renders over the series and markers by default, lower this value to shift it to the background.
		///</remarks>
		///</summary>
		public A TrendLineZIndex(Int32 trendLineZIndex)
		{
			this.Model.TrendLineZIndex = trendLineZIndex;
			return (A)this;
		}
	}
}
