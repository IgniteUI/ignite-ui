using System;
namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Names of client events exposed by ColorPicker (igColorPicker widget)
    /// </summary>
    public static class ColorPickerClientEvents
    {
        /// <summary>
        /// The event is fired when a color is selected.
        /// Function takes arguments evt and ui.
        /// <param>Use ui.color to get a reference to the color object.</param>
        /// </summary>
        public const string ColorSelected = "colorSelected";
    }
}