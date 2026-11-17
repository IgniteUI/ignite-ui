using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Base class for filtering and sorting expressions
    /// </summary>
    public class GridColumnExpression : ModelBase
    {
        /// <summary>
        /// Column key
        /// </summary>
        public string Key 
        {
            get { return GetString("key"); }
            set { SetString("key", value); }
        }
        /// <summary>
        /// Sorting / filtering / etc.  boolean logic - AND or OR. Default is AND
        /// </summary>
        public string Logic 
        {
            get { return GetString("logic"); }
            set { SetString("logic", value); }
        }
    }
}