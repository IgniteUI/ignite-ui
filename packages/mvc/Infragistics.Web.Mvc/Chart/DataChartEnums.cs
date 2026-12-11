#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion //usings

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{

    /// <summary>
    /// Specifies whether or not a component is visible.
    /// </summary>
    public enum Visibility
    {
        /// <summary>
        /// The component should be visible.
        /// </summary>
        Visible = 0,
        /// <summary>
        /// The component should be collapsed.
        /// </summary>
        Collapsed = 1
    }

    /// <summary>
    /// Specifies the type of Spline calculation to be performed.
    /// </summary>
    public enum SplineType
    {
        /// <summary>
        /// Calculates the spline using a natural spline calculation formula.
        /// </summary>
        Natural,
        /// <summary>
        /// Calculated the spline using a clamped spline calculation formula.
        /// </summary>
        Clamped
    }

    /// <summary>
    /// Specifies the position of the Axis Labels in the chart.
    /// </summary>
    public enum AxisLabelsLocation
    {
        /// <summary>
        /// Places the axis labels at the top, outside of the plotting area.
        /// </summary>
        OutsideTop,

        /// <summary>
        /// Places the axis labels at the bottom, outside of the plotting area
        /// </summary>
        OutsideBottom,

        /// <summary>
        /// Places the axis labels to the left, outside of the plotting area.
        /// </summary>
        OutsideLeft,

        /// <summary>
        /// Places the axis labels to the right, outside of the plotting area.
        /// </summary>
        OutsideRight,

        /// <summary>
        /// Places the axis labels inside the plotting area above the axis line.
        /// </summary>
        /// <remarks>
        /// CrossingAxis should be set for this setting to take effect.
        /// </remarks>
        InsideTop,

        /// <summary>
        /// Places the axis labels inside the plotting area below the axis line.
        /// </summary>
        /// <remarks>
        /// CrossingAxis should be set for this setting to take effect.
        /// </remarks>
        InsideBottom,

        /// <summary>
        /// Places the axis labels inside the plotting area and to the left of the axis line.
        /// </summary>
        /// <remarks>
        /// CrossingAxis should be set for this setting to take effect.
        /// </remarks>
        InsideLeft,

        /// <summary>
        /// Places the axis labels inside the plotting area and to the right of the axis line.
        /// </summary>
        /// <remarks>
        /// CrossingAxis should be set for this setting to take effect.
        /// </remarks>
        InsideRight
    }

    /// <summary>
    /// Enum containing modes of displaying elements in the chart grid, such as gridlines.
    /// </summary>
    public enum GridMode
    {
        /// <summary>
        /// No chart grid.
        /// </summary>
        None,
        /// <summary>
        /// Chart grid should be rendered before or in front of the data series.
        /// </summary>
        BeforeSeries,
        /// <summary>
        /// Chart grid should be rendered behind or in back of the data series.
        /// </summary>
        BehindSeries
    }

    /// <summary>
    /// Defines how financial indicators are displayed.
    /// </summary>
    public enum IndicatorDisplayType
    {
        /// <summary>
        /// Display indicator as a line chart.
        /// </summary>
        Line,

        /// <summary>
        /// Display indicator as an area chart.
        /// </summary>
        Area,

        /// <summary>
        /// Display indicator as a column chart.
        /// </summary>
        Column
    }

    /// <summary>
    /// Enumerates the available interaction states of the chart.
    /// </summary>
    public enum InteractionState
    {
        /// <summary>
        /// User gesture will not change the state of the chart.
        /// </summary>
        None,
        /// <summary>
        /// User gesture will start a drag rectangle to zoom the chart.
        /// </summary>
        DragZoom,
        /// <summary>
        /// User gesture will start a pan action to move the chart's window.
        /// </summary>
        DragPan,
#if INK
        Ink,
        Erase
#endif
    }

    /// <summary>
    /// Specifies the location of labels.
    /// </summary>
    public enum LabelsPosition
    {
        /// <summary>
        /// No labels will be displayed.
        /// </summary>
        None,

        /// <summary>
        /// Labels will be displayed in the center.
        /// </summary>
        Center,

        /// <summary>
        /// Labels will be displayed inside and by the edge of the container.
        /// </summary>
        InsideEnd,

        /// <summary>
        /// Labels will be displayed outside the container.
        /// </summary>
        OutsideEnd,

        /// <summary>
        /// Labels will automatically decide their location.
        /// </summary>
        BestFit
    }

    /// <summary>
    /// Defines marker types.
    /// </summary>
    public enum MarkerType
    {
        /// <summary>
        /// Marker hasn't been set.
        /// </summary>
        Unset,

        /// <summary>
        /// No markerItems.
        /// </summary>
        None,

        /// <summary>
        /// Automatic marker shape.
        /// </summary>
        Automatic,

        /// <summary>
        /// Circle marker shape.
        /// </summary>
        Circle,

        /// <summary>
        /// Flat-top triangle marker shape.
        /// </summary>
        Triangle,

        /// <summary>
        /// Flat-base triangle marker shape.
        /// </summary>
        Pyramid,

        /// <summary>
        /// Square marker shape.
        /// </summary>
        Square,

        /// <summary>
        /// Diamond marker shape.
        /// </summary>
        Diamond,

        /// <summary>
        /// Pentagon marker shape. 
        /// </summary>
        Pentagon,

        /// <summary>
        /// Hexagon marker shape. 
        /// </summary>
        Hexagon,

        /// <summary>
        /// Four-pointed star marker shape.
        /// </summary>
        Tetragram,

        /// <summary>
        /// Five-pointed star marker shape.
        /// </summary>
        Pentagram,

        /// <summary>
        /// Six-pointed star marker shape.
        /// </summary>
        Hexagram
    }

    /// <summary>
    /// Specifies how the grouping into the Others slice is calculated.
    /// </summary>
    public enum OthersCategoryType
    {
        /// <summary>
        /// Data value is compared directly to the value of OthersCategoryThreshold.
        /// </summary>
        Number,

        /// <summary>
        /// Data value is compared to OthersCategoryThreshold as a percentage of the total.
        /// </summary>
        Percent
    }

    /// <summary>
    /// Defines how financial chart prices are displayed.
    /// </summary>
    public enum PriceDisplayType
    {
        /// <summary>
        /// Displays prices as a Japanese Candlestick.
        /// </summary>
        Candlestick,

        /// <summary>
        /// Displays prices as an OHLC bar. 
        /// </summary>
        OHLC
    }

    /// <summary>
    /// Enumerates the possible types of trendlines supported by the chart.
    /// </summary>
    public enum TrendLineType
    {
        /// <summary>
        /// No trendline should display.
        /// </summary>
        None,

        /// <summary>
        /// Linear fit.
        /// </summary>
        LinearFit,

        /// <summary>
        /// Quadratic polynomial fit.
        /// </summary>
        QuadraticFit,

        /// <summary>
        /// Cubic polynomial fit.
        /// </summary>
        CubicFit,

        /// <summary>
        /// Quartic polynomial fit.
        /// </summary>
        QuarticFit,

        /// <summary>
        /// Quintic polynomial fit.
        /// </summary>
        QuinticFit,

        /// <summary>
        /// Logarithmic fit.
        /// </summary>
        LogarithmicFit,

        /// <summary>
        /// Exponential fit.
        /// </summary>
        ExponentialFit,

        /// <summary>
        /// Powerlaw fit.
        /// </summary>
        PowerLawFit,

        /// <summary>
        /// Simple moving average.
        /// </summary>
        SimpleAverage,

        /// <summary>
        /// Exponential moving average.
        /// </summary>
        ExponentialAverage,

        /// <summary>
        /// Modified moving average.
        /// </summary>
        ModifiedAverage,

        /// <summary>
        /// Cumulative moving average.
        /// </summary>
        CumulativeAverage,

        /// <summary>
        /// Weighted moving average.
        /// </summary>
        WeightedAverage
    }

    /// <summary>
    /// Defines the type of the collision avoidance
    /// </summary>
    public enum CollisionAvoidanceType
    {
        /// <summary>
        /// 
        /// </summary>
        None,
        /// <summary>
        /// 
        /// </summary>
        Omit, 
        /// <summary>
        /// 
        /// </summary>
        Fade, 
        /// <summary>
        /// 
        /// </summary>
        OmitAndShift, 
        /// <summary>
        /// 
        /// </summary>
        FadeAndShift
    };

    /// <summary>
    /// Defines how gridlines, tickmarks and labels are displayed on a time axis.
    /// </summary>
    public enum TimeAxisDisplayType
    {
        /// <summary>
        /// Points occur at even intervals, even where data is not present at a given point.
        /// </summary>
        Continuous,

        /// <summary>
        /// Points occur when data is present, possibly at uneven intervals.
        /// </summary>
        Discrete
    }

    /// <summary>
    /// Enum for methods of plotting data with unknown values in a series.  Double.NaN and null are examples of unknown values.
    /// </summary>
    public enum UnknownValuePlotting
    {
        /// <summary>
        /// Plot the unknown value as the midpoint between surrounding known values using linear interpolation.
        /// </summary>
        LinearInterpolate,
        /// <summary>
        /// Do not plot the unknown value on the chart.
        /// </summary>
        DontPlot
    }

    /// <summary>
    /// Specifies the type of window response for zooming and panning operations.
    /// </summary>
    public enum WindowResponse
    {
        /// <summary>
        /// Changes are deferred until an interaction has completed.
        /// </summary>
        Deferred,
        /// <summary>
        /// Changes are reflected as an interaction is being made.
        /// </summary>
        Immediate
    }

    /// <summary>
    /// Specifies the type of scale mode to use for an axis.
    /// </summary>
    public enum NumericScaleMode
    {
        /// <summary>
        /// Specifies that a linear scaling mode should be used.
        /// </summary>
        Linear,
        /// <summary>
        /// Specifies that a logarithmic scaling mode should be used.
        /// </summary>
        Logarithmic,
    }

    /// <summary>
    /// Specifies the possible modifier keys to bind to interactions.
    /// </summary>
    public enum ModifierKeys
    {
        /// <summary>
        /// No modifier key should be associated with the interaction.
        /// </summary>
        None = 0,
        /// <summary>
        /// The Alt modifier key should be associated with the interaction.
        /// </summary>
        Alt = 1,
        /// <summary>
        /// The Control modifier key should be associated with the interaction.
        /// </summary>
        Control = 2,
        /// <summary>
        /// The Shift modifier key should be associated with the interaction.
        /// </summary>
        Shift = 4,
        /// <summary>
        /// The Windows modifier key should be associated with the interaction.
        /// </summary>
        Windows = 5,
        /// <summary>
        /// The Apple modifier key should be associated with the interaction.
        /// </summary>
        Apple = 6
    }

    /// <summary>
    /// Specifies the sweep direction to use for radial primitives.
    /// </summary>
    public enum SweepDirection
    {
        /// <summary>
        /// A counter-clockwise sweep should be used.
        /// </summary>
        Counterclockwise = 0,
        /// <summary>
        /// A clockwise sweep should be used.
        /// </summary>
        Clockwise = 1
    }

    /// <summary>
    /// Specifies the legend type to use for a chart.
    /// </summary>
    public enum LegendType
    {
        /// <summary>
        /// A normal legend should be used.
        /// </summary>
        Legend = 0,
        /// <summary>
        /// An item-wise legend should be used.
        /// </summary>
        Item = 1
    }

    /// <summary>
    /// Defines the behavior of selecting a brush from a brush collection.
    /// </summary>
    public enum BrushSelectionMode
    {
        /// <summary>
        /// Uses index-based interpolation.
        /// </summary>
        Select = 0,
        /// <summary>
        /// Alternates between brushes sequentially.
        /// </summary>
        Interpolate = 1
    }

    /// <summary>
    /// Specifies the callout line type for the labels.
    /// </summary>
    public enum LeaderLineType
    {
        /// <summary>
        /// A straight line is drawn between the slice and its label.
        /// </summary>
        StraightLine,
        /// <summary>
        /// A curved line is drawn between the slice and its label. The line follows makes a natural turn from the slice to the label.
        /// </summary>
        SimpleCurve,
        /// <summary>
        /// A curved line is drawn between the slice and its label. The line starts radially from the slice and then turns to the label.
        /// </summary>
        RadialCurve
    }

    /// <summary>
    /// Describes how the transition in effect gets applied for a series
    /// </summary>
    public enum CategoryTransitionInMode
    {
        /// <summary>
        /// Series transitions in an automatically chosen way.
        /// </summary>
        Auto = 0,
        /// <summary>
        /// Series transitions in from the reference value of the value axis.
        /// </summary>
        FromZero = 1,
        /// <summary>
        /// Series sweeps in from the left
        /// </summary>
        SweepFromLeft = 2,
        /// <summary>
        /// Series sweeps in from the right
        /// </summary>
        SweepFromRight = 3,
        /// <summary>
        /// Series sweeps in from the top.
        /// </summary>
        SweepFromTop = 4,
        /// <summary>
        /// Series sweeps in from the bottom.
        /// </summary>
        SweepFromBottom = 5,
        /// <summary>
        /// Series sweeps in from the center.
        /// </summary>
        SweepFromCenter = 6,
        /// <summary>
        /// Series accordions in from the left.
        /// </summary>
        AccordionFromLeft = 7,
        /// <summary>
        /// Series accordions in from the right.
        /// </summary>
        AccordionFromRight = 8,
        /// <summary>
        /// Series accordions in from the top.
        /// </summary>
        AccordionFromTop = 9,
        /// <summary>
        /// Series accordions in from the bottom.
        /// </summary>
        AccordionFromBottom = 10,
        /// <summary>
        /// Series expands from the value midpoints.
        /// </summary>
        Expand = 11,
        /// <summary>
        /// Series sweeps in from the category axis minimum.
        /// </summary>
        SweepFromCategoryAxisMinimum = 12,
        /// <summary>
        /// Series sweeps in from the category axis maximum.
        /// </summary>
        SweepFromCategoryAxisMaximum = 13,
        /// <summary>
        /// Series sweeps in from the value axis minimum.
        /// </summary>
        SweepFromValueAxisMinimum = 14,
        /// <summary>
        /// Series sweeps in from the value axis maximum.
        /// </summary>
        SweepFromValueAxisMaximum = 15,
        /// <summary>
        /// Series accordions in from the category axis minimum.
        /// </summary>
        AccordionFromCategoryAxisMinimum = 16,
        /// <summary>
        /// Series accordions in from the category axis maximum.
        /// </summary>
        AccordionFromCategoryAxisMaximum = 17,
        /// <summary>
        /// Series accordions in from the value axis minimum.
        /// </summary>
        AccordionFromValueAxisMinimum = 18,
        /// <summary>
        /// Series accordions in from the value axis maximum.
        /// </summary>
        AccordionFromValueAxisMaximum = 19
    }

    /// <summary>
    /// Represent the available shapes for a category item highlight.
    /// </summary>
    public enum CategoryItemHighlightType
    {
        /// <summary>
        /// The default depends on the series being highlighted.
        /// </summary>
        Auto,
        /// <summary>
        /// The highlight should use a marker shape.
        /// </summary>
        Marker,
        /// <summary>
        /// The hightlight should use a filled band shape.
        /// </summary>
        Shape
    }

    /// <summary>
    /// Represents the available vertical alignment
    /// </summary>
    public enum VerticalAlignment
    {
        /// <summary>
        /// Vertical align top
        /// </summary>
        Top = 0,
        /// <summary>
        /// Vertical align center
        /// </summary>
        Center = 1,
        /// <summary>
        /// Vertical align bottom
        /// </summary>
        Bottom = 2
    }

    /// <summary>
    /// Represents the available horizontal alignment
    /// </summary>
    public enum HorizontalAlignment
    {
        /// <summary>
        /// Horizontal align left
        /// </summary>
        Left = 0,
        /// <summary>
        /// Horizontal align center
        /// </summary>
        Center = 1,
        /// <summary>
        /// Horizontal align right
        /// </summary>
        Right = 2
    }

    /// <summary>
    /// The speed to use when transitioning in a series.
    /// </summary>
    public enum TransitionInSpeedType
    {
        /// <summary>
        /// A speed type is automatically selected.
        /// </summary>
        Auto,
        /// <summary>
        /// All speeds are normal, data points will arrive at the same time.
        /// </summary>
        Normal,
        /// <summary>
        /// Data points will arrive later if their value is further from the start point.
        /// </summary>
        ValueScaled,
        /// <summary>
        /// Data points will arrive later if their index is further from the axis origin.
        /// </summary>
        IndexScaled,
        /// <summary>
        /// Data points will arrive at random times.
        /// </summary>
        Random
    }

    /// <summary>
    /// 
    /// </summary>
    public enum PenLineCap
    {
        /// <summary>
        /// Flat
        /// </summary>
        Flat = 0,
        /// <summary>
        /// Square
        /// </summary>
        Square = 1,
        /// <summary>
        /// Round
        /// </summary>
        Round = 2,
        /// <summary>
        /// Triangle
        /// </summary>
        Triangle = 3,
    }
}