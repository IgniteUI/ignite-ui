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
	///wrapper around WaterfallSeriesModel class
	///</summary>
	public partial class WaterfallSeries<T>
		: HorizontalAnchoredCategorySeries<T, WaterfallSeriesModel, WaterfallSeries<T>>
		where T : class
	{
		///<summary>
		///Sets the brush to use for negative portions of the series.
		///</summary>
		public WaterfallSeries<T> NegativeBrush(string negativeBrush)
		{
			this.Model.NegativeBrush = negativeBrush;
			return (WaterfallSeries<T>)this;
		}
		///<summary>
		///Sets the brush to use for negative portions of the series.
		///</summary>
		public WaterfallSeries<T> NegativeBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.NegativeBrush = brush.Model.ToJson();
			return (WaterfallSeries<T>)this;
		}
		///<summary>
		///Sets the x-radius of the ellipse that is used to round the corners of the column.
		///</summary>
		public WaterfallSeries<T> RadiusX(Double radiusX)
		{
			this.Model.RadiusX = radiusX;
			return (WaterfallSeries<T>)this;
		}
		///<summary>
		///Sets the y-radius of the ellipse that is used to round the corners of the column.
		///</summary>
		public WaterfallSeries<T> RadiusY(Double radiusY)
		{
			this.Model.RadiusY = radiusY;
			return (WaterfallSeries<T>)this;
		}
		///<summary>
		///Brush to use for outlining negative elements in the waterfall series.
		///</summary>
		public WaterfallSeries<T> NegativeOutline(string negativeOutline)
		{
			this.Model.NegativeOutline = negativeOutline;
			return (WaterfallSeries<T>)this;
		}
		///<summary>
		///Brush to use for outlining negative elements in the waterfall series.
		///</summary>
		public WaterfallSeries<T> NegativeOutline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.NegativeOutline = brush.Model.ToJson();
			return (WaterfallSeries<T>)this;
		}
	}
}
