#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// 
    /// </summary>
    public enum LinearScaleOrientation
    {
        /// <summary>
        /// Horizontal
        /// </summary>
        Horizontal,
        /// <summary>
        /// Vertical
        /// </summary>
        Vertical
    }

    /// <summary>
    /// 
    /// </summary>
    public enum LinearGraphNeedleShape
    {
        /// <summary>
        /// Custom
        /// </summary>
        Custom,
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
        Trapezoid
    }
}