#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Enum used to determine positioning logic for data items which have been consolidated into a single visual element.
    /// </summary>
    public enum ConsolidatedItemsPosition
    {
        /// <summary>
        /// Consolidated Items should be positioned using their minimum value.
        /// </summary>
        Minimum,
        /// <summary>
        /// Consolidated Items should be positioned using their maximum value.
        /// </summary>
        Maximum,
        /// <summary>
        ///  Consolidated Items should be positioned using their median value.
        /// </summary>
        Median,
        /// <summary>
        /// Consolidated Items should be positioned using the value nearest to the reference value of the corresponding axis.
        /// </summary>
        RelativeMinimum,
        /// <summary>
        /// Consolidated Items should be positioned using the value farthest from the reference value of the corresponding axis.
        /// </summary>
        RelativeMaximum
    }
}