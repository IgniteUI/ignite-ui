using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.TreeGrid.Filtering
{    
    #region TreeGridFilteringLocaleBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the Locale collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class TreeGridFilteringLocaleBuilder <T>
    {
        #region Members
        /// <summary>
        /// expandTooltipText locale settings
        /// </summary>
        private TreeGridFilteringLocale locale = new TreeGridFilteringLocale();
        #endregion
        #region Locale
        /// <summary>
        /// TreeGrid locale object
        /// </summary>
        public TreeGridFilteringLocale Locale
        {
            get
            {
                return this.locale;
            }
        }
        #endregion
        #region Chained Methods
        /// <summary>
        /// see TreeGridLocale.filterSummaryInPagerTemplate
        /// </summary>
        /// <param name="filterSummaryInPagerTemplate"></param>
        /// <returns></returns>
        public TreeGridFilteringLocaleBuilder<T> FilterSummaryInPagerTemplate(string filterSummaryInPagerTemplate)
        {
            this.locale.FilterSummaryInPagerTemplate = filterSummaryInPagerTemplate;
            return this;
        }
        #endregion
    }
    #endregion
}