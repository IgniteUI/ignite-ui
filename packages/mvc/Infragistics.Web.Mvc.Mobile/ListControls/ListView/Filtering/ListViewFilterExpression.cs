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
    /// class that describes a filtering expression for a list view binding
    /// </summary>
	public class ListViewFilterExpression : FilterExpression
    {
        #region Public Properties

		/// <summary>
		/// Whether this filter expression should begin or end a grouping of expressions
		/// </summary>
		public Infragistics.Web.Mvc.Mobile.ParenLogic Paren { get; set; }

		/// <summary>
		/// An explicit date to use in place of Expr
		/// </summary>
		public DateTime? DateValue { get; set; }

        #endregion // Public properties
    }
    #endregion // FilterExpression

}