#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// 
    /// </summary>
	public enum RadialGaugeBackingShape
	{
        /// <summary>
        /// Circular
        /// </summary>
		Circular,
        /// <summary>
        /// Fitted
        /// </summary>
		Fitted
	}

    /// <summary>
    /// 
    /// </summary>
	public enum RadialGaugeNeedleShape
	{
        /// <summary>
        /// None
        /// </summary>
		None,
        /// <summary>
        /// Rectangle
        /// </summary>
		Rectangle,
        /// <summary>
        /// Triangle
        /// </summary>
		Triangle,
        /// <summary>
        /// Needle
        /// </summary>
		Needle,
        /// <summary>
        /// Trapezoid
        /// </summary>
		Trapezoid,
        /// <summary>
        /// Rectangle with bulb
        /// </summary>
		RectangleWithBulb,
        /// <summary>
        /// Triangle with bulb
        /// </summary>
		TriangleWithBulb,
        /// <summary>
        /// Needle with bulb
        /// </summary>
		NeedleWithBulb,
        /// <summary>
        /// Trapezoid with bulb
        /// </summary>
		TrapezoidWithBulb
	}

    /// <summary>
    /// 
    /// </summary>
	public enum RadialGaugePivotShape
	{
        /// <summary>
        /// None
        /// </summary>
		None,
        /// <summary>
        /// Circle
        /// </summary>
		Circle,
        /// <summary>
        /// Circle with hole
        /// </summary>
		CircleWithHole,
        /// <summary>
        /// Circle overlay
        /// </summary>
		CircleOverlay,
        /// <summary>
        /// Circle overlay with hole
        /// </summary>
		CircleOverlayWithHole,
        /// <summary>
        /// Circle underlay
        /// </summary>
		CircleUnderlay,
        /// <summary>
        /// Circle underlay with hole
        /// </summary>
		CircleUnderlayWithHole
	}

    /// <summary>
    /// 
    /// </summary>
    public enum RadialGaugeScaleOversweepShape
    {
        /// <summary>
        /// Automatic
        /// </summary>
        Auto,
        /// <summary>
        /// Circular
        /// </summary>
        Circular,
        /// <summary>
        /// Fitted
        /// </summary>
        Fitted
    }

    /// <summary>
    /// 
    /// </summary>
    public enum RadialGaugeDuplicateLabelOmissionStrategy
    {
        /// <summary>
        /// Omit last
        /// </summary>
        OmitLast,
        /// <summary>
        /// Omit first
        /// </summary>
        OmitFirst,
        /// <summary>
        /// Omit neither
        /// </summary>
        OmitNeither,
        /// <summary>
        /// Omit both
        /// </summary>
        OmitBoth
    }
}