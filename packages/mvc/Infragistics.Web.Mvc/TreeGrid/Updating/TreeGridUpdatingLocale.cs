using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.TreeGrid.Updating
{
    /// <summary>
    /// Class defining locale related TreeGrid Updating options
    /// </summary>
    public class TreeGridUpdatingLocale : ModelBase
    {
        /// <summary>
        ///Add child tooltip
        /// </summary>
        public string AddChildTooltip
        {
            get { return GetString("addChildTooltip"); }
            set { SetString("addChildTooltip", value); }
        }
        /// <summary>
        ///Add child button label
        /// </summary>
        public string AddChildButtonLabel
        {
            get { return GetString("addChildButtonLabel"); }
            set { SetString("addChildButtonLabel", value); }
        }
    }
}