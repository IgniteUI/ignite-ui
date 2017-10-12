using System.Collections.Generic;
using System.Linq;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	 /// <summary>
    /// Provides a fluent interface for adding various color stops to a gradient brush.
    /// </summary>
	public class ColorStopsBuilder
	{
		private List<ColorStopModel> _colorStops = new List<ColorStopModel>();

		/// <summary>
		/// Gets the color stops that have been collected to add to gradient color.
		/// </summary>
        public List<ColorStopModel> ColorStops
		{
			get
			{
				return _colorStops;
			}
		}

		/// <summary>
		/// Creates a color stop to add to the gradient brush.
		/// </summary>
		/// <returns>A wrapper to fluently build the color stop.</returns>
        public ColorStop ColorStop()
		{
            var ColorStop = new ColorStop();
            _colorStops.Add(ColorStop.Model);
            return ColorStop;
		}
	}
}