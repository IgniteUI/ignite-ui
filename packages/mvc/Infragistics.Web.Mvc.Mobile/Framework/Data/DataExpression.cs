using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Base class for filtering and sorting expressions
	/// </summary>
	public class DataExpression : ModelBase
	{
		#region Key
		/// <summary>
		/// The key of the expression (column key, binding field name, etc)
		/// </summary>
		public string Key
		{
			get { return GetString("key"); }
			set { SetString("key", value); }
		}
		#endregion

		#region Logic
		/// <summary>
		/// Sorting / filtering / etc.  boolean logic - AND or OR. Default is AND
		/// </summary>
		public string Logic
		{
			get { return GetString("logic"); }
			set { SetString("logic", value); }
		}
		#endregion
	}
}