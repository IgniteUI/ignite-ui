#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Describes available modes for selecting slices.
    /// </summary>
    public enum SliceSelectionMode
    {
        /// <summary>
        /// Slices can be programmatically selected but cannot be selected through the UI.
        /// </summary>
        Manual,

        /// <summary>
        /// Single slice can be selected through the UI.
        /// </summary>
        Single,

        /// <summary>
        /// Multiple slices can be selected through the UI.
        /// </summary>
        Multiple
    }
}