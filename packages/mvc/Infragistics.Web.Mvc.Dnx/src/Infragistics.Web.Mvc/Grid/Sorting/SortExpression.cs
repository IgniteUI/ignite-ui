#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region SortExpression 
    /// <summary>
    /// definition for a sorting expression
    /// </summary>
    public class SortExpression : GridColumnExpression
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