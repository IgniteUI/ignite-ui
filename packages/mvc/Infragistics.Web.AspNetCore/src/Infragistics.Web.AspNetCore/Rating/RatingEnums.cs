#region using
using System;
#endregion

namespace Infragistics.Web.Mvc
{
	#region enum RatingPrecision
	/// <summary>
	/// Specifies the precision of the Rating widget.
	/// </summary>
	public enum RatingPrecision
	{
		/// <summary>
		/// Exact value is used
		/// </summary>
		Exact,
		/// <summary>
		/// Half of vote value is used
		/// </summary>
		Half,
		/// <summary>
		/// Whole vote value is used
		/// </summary>
		Whole
	}
	#endregion
}