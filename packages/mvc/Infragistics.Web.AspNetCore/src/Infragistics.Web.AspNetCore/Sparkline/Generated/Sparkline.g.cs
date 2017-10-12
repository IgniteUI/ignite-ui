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
	///wrapper around SparklineModel class
	///</summary>
	public partial class Sparkline<T>
		where T : class
	{
		///<summary>
		///Sets the sparkline brush.
		///</summary>
		public Sparkline<T> Brush(string brush)
		{
			this.Model.Brush = brush;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the sparkline brush.
		///</summary>
		public Sparkline<T> Brush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.Brush = brush.Model.ToJson();
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the negative brush of the sparkline.
		///</summary>
		public Sparkline<T> NegativeBrush(string negativeBrush)
		{
			this.Model.NegativeBrush = negativeBrush;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the negative brush of the sparkline.
		///</summary>
		public Sparkline<T> NegativeBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.NegativeBrush = brush.Model.ToJson();
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the marker brush of the sparkline.
		///</summary>
		public Sparkline<T> MarkerBrush(string markerBrush)
		{
			this.Model.MarkerBrush = markerBrush;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the marker brush of the sparkline.
		///</summary>
		public Sparkline<T> MarkerBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.MarkerBrush = brush.Model.ToJson();
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the negative marker brush of the sparkline.
		///</summary>
		public Sparkline<T> NegativeMarkerBrush(string negativeMarkerBrush)
		{
			this.Model.NegativeMarkerBrush = negativeMarkerBrush;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the negative marker brush of the sparkline.
		///</summary>
		public Sparkline<T> NegativeMarkerBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.NegativeMarkerBrush = brush.Model.ToJson();
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the first marker brush of the sparkline.
		///</summary>
		public Sparkline<T> FirstMarkerBrush(string firstMarkerBrush)
		{
			this.Model.FirstMarkerBrush = firstMarkerBrush;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the first marker brush of the sparkline.
		///</summary>
		public Sparkline<T> FirstMarkerBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.FirstMarkerBrush = brush.Model.ToJson();
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the last marker brush of the sparkline.
		///</summary>
		public Sparkline<T> LastMarkerBrush(string lastMarkerBrush)
		{
			this.Model.LastMarkerBrush = lastMarkerBrush;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the last marker brush of the sparkline.
		///</summary>
		public Sparkline<T> LastMarkerBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.LastMarkerBrush = brush.Model.ToJson();
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the high marker brush of the sparkline.
		///</summary>
		public Sparkline<T> HighMarkerBrush(string highMarkerBrush)
		{
			this.Model.HighMarkerBrush = highMarkerBrush;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the high marker brush of the sparkline.
		///</summary>
		public Sparkline<T> HighMarkerBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.HighMarkerBrush = brush.Model.ToJson();
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the low marker brush of the sparkline.
		///</summary>
		public Sparkline<T> LowMarkerBrush(string lowMarkerBrush)
		{
			this.Model.LowMarkerBrush = lowMarkerBrush;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the low marker brush of the sparkline.
		///</summary>
		public Sparkline<T> LowMarkerBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.LowMarkerBrush = brush.Model.ToJson();
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the trendline brush of the sparkline.
		///</summary>
		public Sparkline<T> TrendLineBrush(string trendLineBrush)
		{
			this.Model.TrendLineBrush = trendLineBrush;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the trendline brush of the sparkline.
		///</summary>
		public Sparkline<T> TrendLineBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.TrendLineBrush = brush.Model.ToJson();
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the horizontal axis line brush of the sparkline.
		///</summary>
		public Sparkline<T> HorizontalAxisBrush(string horizontalAxisBrush)
		{
			this.Model.HorizontalAxisBrush = horizontalAxisBrush;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the horizontal axis line brush of the sparkline.
		///</summary>
		public Sparkline<T> HorizontalAxisBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.HorizontalAxisBrush = brush.Model.ToJson();
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the vertical axis line brush of the sparkline.
		///</summary>
		public Sparkline<T> VerticalAxisBrush(string verticalAxisBrush)
		{
			this.Model.VerticalAxisBrush = verticalAxisBrush;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the vertical axis line brush of the sparkline.
		///</summary>
		public Sparkline<T> VerticalAxisBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.VerticalAxisBrush = brush.Model.ToJson();
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the normal range brush of the sparkline.
		///</summary>
		public Sparkline<T> NormalRangeFill(string normalRangeFill)
		{
			this.Model.NormalRangeFill = normalRangeFill;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the normal range brush of the sparkline.
		///</summary>
		public Sparkline<T> NormalRangeFill(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.NormalRangeFill = brush.Model.ToJson();
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the display state of the horizontal axis.
		///</summary>
		public Sparkline<T> HorizontalAxisVisibility(Visibility horizontalAxisVisibility)
		{
			this.Model.HorizontalAxisVisibility = horizontalAxisVisibility;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the display state of the vertical axis.
		///</summary>
		public Sparkline<T> VerticalAxisVisibility(Visibility verticalAxisVisibility)
		{
			this.Model.VerticalAxisVisibility = verticalAxisVisibility;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the marker visibility of the sparkline.
		///</summary>
		public Sparkline<T> MarkerVisibility(Visibility markerVisibility)
		{
			this.Model.MarkerVisibility = markerVisibility;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the negative marker visibility of the sparkline.
		///</summary>
		public Sparkline<T> NegativeMarkerVisibility(Visibility negativeMarkerVisibility)
		{
			this.Model.NegativeMarkerVisibility = negativeMarkerVisibility;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the first marker visibility of the sparkline.
		///</summary>
		public Sparkline<T> FirstMarkerVisibility(Visibility firstMarkerVisibility)
		{
			this.Model.FirstMarkerVisibility = firstMarkerVisibility;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the last marker visibility of the sparkline.
		///</summary>
		public Sparkline<T> LastMarkerVisibility(Visibility lastMarkerVisibility)
		{
			this.Model.LastMarkerVisibility = lastMarkerVisibility;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the low marker visibility of the sparkline.
		///</summary>
		public Sparkline<T> LowMarkerVisibility(Visibility lowMarkerVisibility)
		{
			this.Model.LowMarkerVisibility = lowMarkerVisibility;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the high marker visibility of the sparkline.
		///</summary>
		public Sparkline<T> HighMarkerVisibility(Visibility highMarkerVisibility)
		{
			this.Model.HighMarkerVisibility = highMarkerVisibility;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the normal range visibility of the sparkline.
		///</summary>
		public Sparkline<T> NormalRangeVisibility(Visibility normalRangeVisibility)
		{
			this.Model.NormalRangeVisibility = normalRangeVisibility;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the position of the normal range on the sparkline.
		///</summary>
		public Sparkline<T> DisplayNormalRangeInFront(bool displayNormalRangeInFront)
		{
			this.Model.DisplayNormalRangeInFront = displayNormalRangeInFront;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the marker size of the sparkline.
		///</summary>
		public Sparkline<T> MarkerSize(Double markerSize)
		{
			this.Model.MarkerSize = markerSize;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the first marker size of the sparkline.
		///</summary>
		public Sparkline<T> FirstMarkerSize(Double firstMarkerSize)
		{
			this.Model.FirstMarkerSize = firstMarkerSize;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the last marker size of the sparkline.
		///</summary>
		public Sparkline<T> LastMarkerSize(Double lastMarkerSize)
		{
			this.Model.LastMarkerSize = lastMarkerSize;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the high marker size of the sparkline.
		///</summary>
		public Sparkline<T> HighMarkerSize(Double highMarkerSize)
		{
			this.Model.HighMarkerSize = highMarkerSize;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the low marker size of the sparkline.
		///</summary>
		public Sparkline<T> LowMarkerSize(Double lowMarkerSize)
		{
			this.Model.LowMarkerSize = lowMarkerSize;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the negative marker size of the sparkline.
		///</summary>
		public Sparkline<T> NegativeMarkerSize(Double negativeMarkerSize)
		{
			this.Model.NegativeMarkerSize = negativeMarkerSize;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the line thickness of the sparkline.
		///</summary>
		public Sparkline<T> LineThickness(Double lineThickness)
		{
			this.Model.LineThickness = lineThickness;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the string path to the value column.
		///</summary>
		public Sparkline<T> ValueMemberPath(string valueMemberPath)
		{
			this.Model.ValueMemberPath = valueMemberPath;
			return (Sparkline<T>)this;
		}
		///<summary>
		///String identifier of a column or property name to get labels from on each item in the data source.  These labels will be retrieved from the first and last item, and displayed by the horizontal axis.
		///</summary>
		public Sparkline<T> LabelMemberPath(string labelMemberPath)
		{
			this.Model.LabelMemberPath = labelMemberPath;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the type of trendline used by the sparkline.
		///</summary>
		public Sparkline<T> TrendLineType(TrendLineType trendLineType)
		{
			this.Model.TrendLineType = trendLineType;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the trendline period used by the sparkline.
		///</summary>
		public Sparkline<T> TrendLinePeriod(Int32 trendLinePeriod)
		{
			this.Model.TrendLinePeriod = trendLinePeriod;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the thickness of the sparkline's trendline.
		///</summary>
		public Sparkline<T> TrendLineThickness(Double trendLineThickness)
		{
			this.Model.TrendLineThickness = trendLineThickness;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the minimum value of the normal range.
		///</summary>
		public Sparkline<T> NormalRangeMinimum(Double normalRangeMinimum)
		{
			this.Model.NormalRangeMinimum = normalRangeMinimum;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the maximum value of the normal range.
		///</summary>
		public Sparkline<T> NormalRangeMaximum(Double normalRangeMaximum)
		{
			this.Model.NormalRangeMaximum = normalRangeMaximum;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the display type of the sparkline.
		///</summary>
		public Sparkline<T> DisplayType(SparklineDisplayType displayType)
		{
			this.Model.DisplayType = displayType;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the way null values are interpreted.
		///</summary>
		public Sparkline<T> UnknownValuePlotting(UnknownValuePlotting unknownValuePlotting)
		{
			this.Model.UnknownValuePlotting = unknownValuePlotting;
			return (Sparkline<T>)this;
		}
		///<summary>
		///Sets the scaling value used to affect the pixel density of the control.
		///</summary>
		///<remarks>
		///A higher scaling ratio will produce crisper visuals at the expense of memory.  Lower values will cause the control
		///to appear blurry.
		///</remarks>
		public Sparkline<T> PixelScalingRatio(Double pixelScalingRatio)
		{
			this.Model.PixelScalingRatio = pixelScalingRatio;
			return (Sparkline<T>)this;
		}
	}
}
