using System;
using System.Collections.Generic;
using System.Linq;

namespace Infragistics.Web.Mvc.TreeGrid.Filtering
{
    /// <summary>
    /// Class defining locale related TreeGrid options
    /// </summary>
    public class TreeGridFilteringLocale : ModelBase
    {
		/// <summary>
        ///FilterSummary in pager template
        /// </summary>
        public string FilterSummaryInPagerTemplate
        {
            get { return GetString("filterSummaryInPagerTemplate"); }
            set { SetString("filterSummaryInPagerTemplate", value); }
        }
    }
}