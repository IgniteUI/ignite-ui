#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Determines the item returned in hit-testing when mousing over an object which represents several consolidated items.
    /// </summary>
    public enum ConsolidatedItemHitTestBehavior
    {
        /// <summary>
        /// Returns the item based on the X-location only.  Will return one of the consolidated items.
        /// </summary>
        Basic,
        /// <summary>
        /// Returns the item with the nearest Y-location out of all the items with a matching X-location.
        /// </summary>
        NearestY
    }
}