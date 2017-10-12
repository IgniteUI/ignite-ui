#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region FilterExpression
    /// <summary>
    /// class that describes a filtering expression applied on a sepcific column
    /// </summary>
    public class FilterExpression : GridColumnExpression
    {
        #region Public Properties
        /// <summary>
        /// filtering experssion string. This is what the end user inputs, or what has been preconfigured for the column
        /// </summary>
        public string Expr
        {
            get { return GetString("expr"); }
            set { SetString("expr", value); }
        }

        /// <summary>
        /// filtering condition (StartsWith, EndsWith, etc.) 
        /// </summary>
        public string Condition
        {
            get { return GetString("condition"); }
            set { SetString("condition", value); }
        }

        /// <summary>
        /// reference to the grid column
        /// </summary>
        public GridColumn Column { get; set; }

        #endregion // Public properties
    }
    #endregion // FilterExpression

}