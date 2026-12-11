#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	#region OuterLabelAlignment
	/// <summary>
	/// Specifies the positioning of the outer labels for the funnel chart.
	/// </summary>
	public enum OuterLabelAlignment
	{
		/// <summary>
		/// The labels will be displayed to the left of the chart.
		/// </summary>
		Left = 0,

		/// <summary>
		/// The labels will be displayed to the right of the chart.
		/// </summary>
		Right = 1
	}
	#endregion

	#region FunnelSliceDisplay
	/// <summary>
	/// Defines how the heights of the funnel slices should be determined.
	/// </summary>
	public enum FunnelSliceDisplay
	{
		/// <summary>
		/// The slice heights should be uniform.
		/// </summary>
		Uniform = 0,
		/// <summary>
		/// The slice heights should be weighted by value.
		/// </summary>
		Weighted = 1
	}
	#endregion
}