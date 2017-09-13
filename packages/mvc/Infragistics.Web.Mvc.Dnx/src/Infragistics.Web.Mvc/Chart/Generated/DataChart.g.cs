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
	///wrapper around DataChartModel class
	///</summary>
	public partial class DataChart<T>
		: SeriesViewer<T, DataChartModel, DataChart<T>>
		where T : class
	{
		///<summary>
		///Sets whether to use a square aspect ratio for the chart. This is locked to true for polar and radial charts.
		///</summary>
		public DataChart<T> IsSquare(bool isSquare)
		{
			this.Model.IsSquare = isSquare;
			return (DataChart<T>)this;
		}
		///<summary>
		///Sets how grid lines are rendered in relation to series.
		///<para>This is a dependency property.</para>
		///</summary>
		public DataChart<T> GridMode(GridMode gridMode)
		{
			this.Model.GridMode = gridMode;
			return (DataChart<T>)this;
		}
		///<summary>
		///Sets a value indicating whether grid and tick lines are aligned to device pixels.
		///</summary>
		///<value>
		///<c>true</c> if grid and tick lines are aligned to device pixels; otherwise, <c>false</c>.
		///</value>
		public DataChart<T> AlignsGridLinesToPixels(bool alignsGridLinesToPixels)
		{
			this.Model.AlignsGridLinesToPixels = alignsGridLinesToPixels;
			return (DataChart<T>)this;
		}
		///<summary>
		///Sets the DefaultAxisStroke property.
		///</summary>
		///<remarks>
		///The DefaultAxisStroke property defines the brush which is used by the axes when no <see cref="P:Infragistics.Controls.Charts.Axis.Stroke" /> is set.
		///</remarks>
		public DataChart<T> DefaultAxisStroke(string defaultAxisStroke)
		{
			this.Model.DefaultAxisStroke = defaultAxisStroke;
			return (DataChart<T>)this;
		}
		///<summary>
		///Sets the DefaultAxisStroke property.
		///</summary>
		///<remarks>
		///The DefaultAxisStroke property defines the brush which is used by the axes when no <see cref="P:Infragistics.Controls.Charts.Axis.Stroke" /> is set.
		///</remarks>
		public DataChart<T> DefaultAxisStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.DefaultAxisStroke = brush.Model.ToJson();
			return (DataChart<T>)this;
		}
		///<summary>
		///Sets the DefaultAxisMajorStroke property.
		///</summary>
		///<remarks>
		///The DefaultAxisMajorStroke property defines the brush which is used by the axes when no <see cref="P:Infragistics.Controls.Charts.Axis.MajorStroke" /> is set.
		///</remarks>
		public DataChart<T> DefaultAxisMajorStroke(string defaultAxisMajorStroke)
		{
			this.Model.DefaultAxisMajorStroke = defaultAxisMajorStroke;
			return (DataChart<T>)this;
		}
		///<summary>
		///Sets the DefaultAxisMajorStroke property.
		///</summary>
		///<remarks>
		///The DefaultAxisMajorStroke property defines the brush which is used by the axes when no <see cref="P:Infragistics.Controls.Charts.Axis.MajorStroke" /> is set.
		///</remarks>
		public DataChart<T> DefaultAxisMajorStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.DefaultAxisMajorStroke = brush.Model.ToJson();
			return (DataChart<T>)this;
		}
		///<summary>
		///Sets the DefaultAxisMinorStroke property.
		///</summary>
		///<remarks>
		///The DefaultAxisMinorStroke property defines the brush which is used by the axes when no <see cref="P:Infragistics.Controls.Charts.Axis.MinorStroke" /> is set.
		///</remarks>
		public DataChart<T> DefaultAxisMinorStroke(string defaultAxisMinorStroke)
		{
			this.Model.DefaultAxisMinorStroke = defaultAxisMinorStroke;
			return (DataChart<T>)this;
		}
		///<summary>
		///Sets the DefaultAxisMinorStroke property.
		///</summary>
		///<remarks>
		///The DefaultAxisMinorStroke property defines the brush which is used by the axes when no <see cref="P:Infragistics.Controls.Charts.Axis.MinorStroke" /> is set.
		///</remarks>
		public DataChart<T> DefaultAxisMinorStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.DefaultAxisMinorStroke = brush.Model.ToJson();
			return (DataChart<T>)this;
		}
		///<summary>
		///Margin applied to the left of the plot area.
		///</summary>
		public DataChart<T> PlotAreaMarginLeft(Double plotAreaMarginLeft)
		{
			this.Model.PlotAreaMarginLeft = plotAreaMarginLeft;
			return (DataChart<T>)this;
		}
		///<summary>
		///Margin applied above the plot area.
		///</summary>
		public DataChart<T> PlotAreaMarginTop(Double plotAreaMarginTop)
		{
			this.Model.PlotAreaMarginTop = plotAreaMarginTop;
			return (DataChart<T>)this;
		}
		///<summary>
		///Margin applied to the right of the plot area.
		///</summary>
		public DataChart<T> PlotAreaMarginRight(Double plotAreaMarginRight)
		{
			this.Model.PlotAreaMarginRight = plotAreaMarginRight;
			return (DataChart<T>)this;
		}
		///<summary>
		///Margin applied below the plot area.
		///</summary>
		public DataChart<T> PlotAreaMarginBottom(Double plotAreaMarginBottom)
		{
			this.Model.PlotAreaMarginBottom = plotAreaMarginBottom;
			return (DataChart<T>)this;
		}
	}
}
