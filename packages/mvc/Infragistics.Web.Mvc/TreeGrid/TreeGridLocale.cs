using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.TreeGrid
{
    /// <summary>
    /// Class defining locale related TreeGrid options
    /// </summary>
    public class TreeGridLocale : ModelBase
    {
        /// <summary>
        ///Expand tooltip text
        /// </summary>
        public string ExpandTooltipText
        {
            get { return GetString("expandTooltipText"); }
            set { SetString("expandTooltipText", value); }
        }
        /// <summary>
        ///Collapse tooltip text
        /// </summary>
        public string CollapseTooltipText
        {
            get { return GetString("collapseTooltipText"); }
            set { SetString("collapseTooltipText", value); }
        }
    }
}