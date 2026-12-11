#region usings
using System;
#endregion //usings

namespace Infragistics.Web.Mvc.Mobile
{
	#region SortExpression
	/// <summary>
	/// definition for a sorting expression
	/// </summary>
	public class SortExpression : DataExpression
	{
		#region Public Properties
		/// <summary>
		/// sorting mode - ascending/descending/none
		/// </summary>
		public SortMode Mode { get; set; }

		#endregion
	}
	#endregion //SortExpression
}