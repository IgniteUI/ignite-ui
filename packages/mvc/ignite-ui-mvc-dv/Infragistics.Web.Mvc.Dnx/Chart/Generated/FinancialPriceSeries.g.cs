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
	///wrapper around FinancialPriceSeriesModel class
	///</summary>
	public partial class FinancialPriceSeries<T>
		: FinancialSeries<T, FinancialPriceSeriesModel, FinancialPriceSeries<T>>
		where T : class
	{
		///<summary>
		///Sets the trend type for the current financial series.
		///<para>This is a dependency property.</para>
		///</summary>
		public FinancialPriceSeries<T> TrendLineType(TrendLineType trendLineType)
		{
			this.Model.TrendLineType = trendLineType;
			return (FinancialPriceSeries<T>)this;
		}
		///<summary>
		///Sets the brush to use to draw the trend line.
		///</summary>
		public FinancialPriceSeries<T> TrendLineBrush(string trendLineBrush)
		{
			this.Model.TrendLineBrush = trendLineBrush;
			return (FinancialPriceSeries<T>)this;
		}
		///<summary>
		///Sets the brush to use to draw the trend line.
		///</summary>
		public FinancialPriceSeries<T> TrendLineBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.TrendLineBrush = brush.Model.ToJson();
			return (FinancialPriceSeries<T>)this;
		}
		///<summary>
		///Sets the thickness of the current FinancialPriceSeries object's trend line.
		///</summary>
		public FinancialPriceSeries<T> TrendLineThickness(Double trendLineThickness)
		{
			this.Model.TrendLineThickness = trendLineThickness;
			return (FinancialPriceSeries<T>)this;
		}
		///<summary>
		///Sets the trend line period for the current series.
		///</summary>
		///<remarks>
		///The typical, and initial, value for trend line period is 7.
		///</remarks>
		public FinancialPriceSeries<T> TrendLinePeriod(Int32 trendLinePeriod)
		{
			this.Model.TrendLinePeriod = trendLinePeriod;
			return (FinancialPriceSeries<T>)this;
		}
		///<summary>
		///Sets the trend line Z index for the current series.
		///<remarks>
		///The trend line renders over the series and markers by default, lower this value to shift it to the background.
		///</remarks>
		///</summary>
		public FinancialPriceSeries<T> TrendLineZIndex(Int32 trendLineZIndex)
		{
			this.Model.TrendLineZIndex = trendLineZIndex;
			return (FinancialPriceSeries<T>)this;
		}
		///<summary>
		///Sets the display type for the current FinancialPriceSeries object.
		///</summary>
		public FinancialPriceSeries<T> DisplayType(PriceDisplayType displayType)
		{
			this.Model.DisplayType = displayType;
			return (FinancialPriceSeries<T>)this;
		}
		///<summary>
		///Brush to use for outlining negative elements in the series.
		///</summary>
		public FinancialPriceSeries<T> NegativeOutline(string negativeOutline)
		{
			this.Model.NegativeOutline = negativeOutline;
			return (FinancialPriceSeries<T>)this;
		}
		///<summary>
		///Brush to use for outlining negative elements in the series.
		///</summary>
		public FinancialPriceSeries<T> NegativeOutline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.NegativeOutline = brush.Model.ToJson();
			return (FinancialPriceSeries<T>)this;
		}
	}
}
