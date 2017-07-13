#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region DefaultFilterExpression
    /// <summary>
    /// class that describes a default filtering expression applied on a specific column
    /// </summary>
    public class DefaultFilterExpression : ModelBase
    {
        #region Public Properties
        /// <summary>
        /// filtering expression string. This is what the end user inputs, or what has been preconfigured for the column
        /// </summary>
        public string Expression
        {
            get { return GetString("expr"); }
            set { SetString("expr", value); }
        }

        /// <summary>
        /// filtering condition (StartsWith, EndsWith, etc.) 
        /// </summary>
        public string Condition
        {
            get { return GetString("cond"); }
            set { SetString("cond", value); }
        }

        /// <summary>
        /// logic could be 'AND' or 'OR' and specify how filtering expressions should be applied
        /// </summary>
        public string Logic
        {
            get { return GetString("logic"); }
            set { SetString("logic", value); }
        }


        #endregion // Public properties
    }
    #endregion // DefaultFilterExpression

}