using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Grid.AppendRowsOnDemand
{    /// <summary>
    /// Class defining Append Rows on Demand locale related options
    /// </summary>
    public class AppendRowsOnDemandLocale : ModelBase
    {
        /// <summary>
        ///LoadMoreData button text
        /// </summary>
        public string LoadMoreDataButtonText
        {
            get { return GetString("loadMoreDataButtonText"); }
            set { SetString("loadMoreDataButtonText", value); }
        }
    }
}