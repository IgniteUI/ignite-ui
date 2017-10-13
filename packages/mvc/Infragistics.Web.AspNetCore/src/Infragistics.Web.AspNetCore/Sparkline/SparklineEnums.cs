#region usings
using System;
using System.Collections.Generic;
using System.Linq;

#endregion //usings

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{

	/// <summary>
	/// Represents the Type of sparkline
	/// </summary>
	public enum SparklineDisplayType
	{
		/// <summary>
		/// Display the sparkline as a line.
		/// </summary>
		Line,

		/// <summary>
		/// Display the sparkline as a filled polygon.
		/// </summary>
		Area,

		/// <summary>
		/// Display the sparkline as a set of columns.
		/// </summary>
		Column,

		/// <summary>
		/// Display the sparkline as a set of columns on a boolean scale.
		/// </summary>
		WinLoss
	}
}