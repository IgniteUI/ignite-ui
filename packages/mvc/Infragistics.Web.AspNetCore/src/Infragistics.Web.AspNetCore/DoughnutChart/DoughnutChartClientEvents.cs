namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Names of client events exposed by DoughnutChart (igDoughnutChart widget)
    /// </summary>
    public static class DoughnutChartClientEvents
    {
        /// <summary>
        /// Event which is raised before data binding.<br></br>
        /// Return false in order to cancel data binding.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to chart widget.<br></br>
        /// Use ui.dataSource to obtain reference to instance of $.ig.DataSource.
        /// </summary>
        public const string DataBinding = "dataBinding";
        /// <summary>
        /// Event which is raised after data binding.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to chart widget.<br></br>
        /// Use ui.data to obtain reference to array actual data which is displayed by chart.<br></br>
        /// Use ui.dataSource to obtain reference to instance of $.ig.DataSource.
        /// </summary>
        public const string DataBound = "dataBound";
        /// <summary>
        /// Event fired when the mouse has hovered on a series and the tooltip is about to show. 
        /// Function takes arguments evt and ui.
        /// Use ui.element to get reference to tooltip DOM element.
        /// Use ui.item to get reference to current series item object.
        /// Use ui.chart to get reference to chart object.
        /// Use ui.series to get reference to current series object.
        /// Use ui.actualItemBrush to get item brush.
        /// Use ui.actualSeriesBrush to get series brush.			
        /// </summary>
        public const string TooltipShowing = "tooltipShowing";
        /// <summary>
        /// Event fired after a tooltip is shown.
        /// Function takes arguments evt and ui.
        /// Use ui.element to get reference to tooltip DOM element.
        /// Use ui.item to get reference to current series item object.
        /// Use ui.chart to get reference to chart object.
        /// Use ui.series to get reference to current series object.
        /// Use ui.actualItemBrush to get item brush.
        /// Use ui.actualSeriesBrush to get series brush.
        /// </summary>
        public const string TooltipShown = "tooltipShown";
        /// <summary>
        /// Event fired when the mouse has left a series and the tooltip is about to hide.
        /// Function takes arguments evt and ui.
        /// Use ui.element to get reference to tooltip DOM element.
        /// Use ui.item to get reference to current series item object.
        /// Use ui.chart to get reference to chart object.
        /// Use ui.series to get reference to current series object.
        /// Use ui.actualItemBrush to get item brush.
        /// Use ui.actualSeriesBrush to get series brush.
        /// </summary>
        public const string TooltipHiding = "tooltipHiding";
        /// <summary>
        /// Event fired after a tooltip is hidden. 
        /// Function takes arguments evt and ui.
        /// Use ui.element to get reference to tooltip DOM element.
        /// Use ui.item to get reference to current series item object.
        /// Use ui.chart to get reference to chart object.
        /// Use ui.series to get reference to current series object.
        /// Use ui.actualItemBrush to get item brush.
        /// Use ui.actualSeriesBrush to get series brush.
        /// </summary>
        public const string TooltipHidden = "tooltipHidden";
        /// <summary>
        /// Event fired when the control is displayed on a non HTML5 compliant browser.
        /// </summary>
        public const string BrowserNotSupported = "browserNotSupported";
        /// <summary>
        /// Raised when the slice is clicked.
        /// </summary>
        public const string SliceClick = "sliceClick";
        /// <summary>
        /// Raised when the dimensions (center point or radius) of the doughnut hole change.
        /// </summary>
        public const string HoleDimensionsChanged = "holeDimensionsChanged";
    }
}