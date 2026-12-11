using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Grid
{
    /// <summary>
    /// Class defining locale related HierarachicalGrid options
    /// </summary>
    public class GridLocale : ModelBase
    {
        /// <summary>
        ///Expand tooltip in igHierarachicalGrid
        /// </summary>
        public string ExpandTooltip
        {
            get { return GetString("expandTooltip"); }
            set { SetString("expandTooltip", value); }
        }
        /// <summary>
        ///Collapse tooltip in igHierarachicalGrid
        /// </summary>
        public string CollapseTooltip
        {
            get { return GetString("collapseTooltip"); }
            set { SetString("collapseTooltip", value); }
        }
    }
}