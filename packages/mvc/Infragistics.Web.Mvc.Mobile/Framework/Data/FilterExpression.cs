#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
	#region FilterExpression
	/// <summary>
	/// class that describes a filtering expression applied on a sepcific column
	/// </summary>
	public class FilterExpression : DataExpression
	{
		#region Public Properties
		/// <summary>
		/// Filtering experssion string. This is what the end user inputs, or what has been preconfigured for the column
		/// </summary>
		public string Expr
		{
			get { return GetString("expr"); }
			set { SetString("expr", value); }
		}
		/// <summary>
		/// Filtering condition (StartsWith, EndsWith, etc.) 
		/// </summary>
		public string Condition
		{
			get { return GetString("condition"); }
			set { SetString("condition", value); }
		}

		#endregion // Public properties
	}
	#endregion // FilterExpression

}