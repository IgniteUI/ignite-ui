namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Names of client events exposed by Legend
	/// </summary>
	public static class LegendClientEvents
	{
		/// <summary>
		/// Occurs when the left mouse button is pressed while the mouse pointer is over an element of this legend.<br></br>
		/// Function takes arguments evt and ui.<br></br>
		/// Use ui.legend to get reference to current legend object.<br></br>
		/// Use ui.chart to get reference to chart owner object.<br></br>
		/// Use ui.series to get reference to current series owner object.<br></br>
		/// Use ui.actualItemBrush to get legend item brush.Use ui.actualSeriesBrush to get series owner brush.<br></br>
		/// Use ui.item to get reference to chart item related to event.
		/// </summary>
		public const string LegendItemMouseLeftButtonDown = "legendItemMouseLeftButtonDown";
		/// <summary>
		/// Occurs when the left mouse button is released while the mouse pointer is over an element of this legend.<br></br>
		/// Function takes arguments evt and ui.<br></br>
		/// Use ui.legend to get reference to current legend object.<br></br>
		/// Use ui.chart to get reference to chart owner object.<br></br>
		/// Use ui.series to get reference to current series owner object.<br></br>
		/// Use ui.actualItemBrush to get legend item brush.Use ui.actualSeriesBrush to get series owner brush.<br></br>
		/// Use ui.item to get reference to chart item related to event.
		/// </summary>
		public const string LegendItemMouseLeftButtonUp = "legendItemMouseLeftButtonUp";
		/// <summary>
		/// Occurs when the left mouse pointer enters an element of this legend.<br></br>
		/// Function takes arguments evt and ui.<br></br>
		/// Use ui.legend to get reference to current legend object.<br></br>
		/// Use ui.chart to get reference to chart owner object.<br></br>
		/// Use ui.series to get reference to current series owner object.<br></br>
		/// Use ui.actualItemBrush to get legend item brush.Use ui.actualSeriesBrush to get series owner brush.<br></br>
		/// Use ui.item to get reference to chart item related to event.
		/// </summary>
		public const string LegendItemMouseEnter = "legendItemMouseEnter";
		/// <summary>
		/// Occurs when the left mouse pointer leaves an element of this legend.<br></br>
		/// Function takes arguments evt and ui.<br></br>
		/// Use ui.legend to get reference to current legend object.<br></br>
		/// Use ui.chart to get reference to chart owner object.<br></br>
		/// Use ui.series to get reference to current series owner object.<br></br>
		/// Use ui.actualItemBrush to get legend item brush.Use ui.actualSeriesBrush to get series owner brush.<br></br>
		/// Use ui.item to get reference to chart item related to event.
		/// </summary>
		public const string LegendItemMouseLeave = "legendItemMouseLeave";
	}
}