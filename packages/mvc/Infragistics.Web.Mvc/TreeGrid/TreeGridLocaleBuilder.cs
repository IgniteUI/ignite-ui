using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.TreeGrid
{
    #region TreeGridLocaleBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the Locale collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class TreeGridLocaleBuilder<T>
    {
        #region Members
        /// <summary>
        /// expandTooltipText locale settings
        /// </summary>
        private TreeGridLocale locale = new TreeGridLocale();
        #endregion
        #region Locale
        /// <summary>
        /// TreeGrid locale object
        /// </summary>
        public TreeGridLocale Locale
        {
            get
            {
                return this.locale;
            }
        }
        #endregion
        #region Chained Methods
        /// <summary>
        /// seeTreeGridLocale.expandTooltipText
        /// </summary>
        /// <param name="expandTooltipText"></param>
        /// <returns></returns>
        public TreeGridLocaleBuilder<T> ExpandTooltipText(string expandTooltipText)
        {
            this.locale.ExpandTooltipText = expandTooltipText;
            return this;
        }
        /// <summary>
        /// see TreeGridLocale.collapseTooltipText
        /// </summary>
        /// <param name="collapseTooltipText"></param>
        /// <returns></returns>
        public TreeGridLocaleBuilder<T> CollapseTooltipText(string collapseTooltipText)
        {
            this.locale.CollapseTooltipText = collapseTooltipText;
            return this;
        }
        #endregion
    }
    #endregion
}