using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Grid
{
    #region TreeGridFilteringLocaleBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the Locale collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class GridLocaleBuilder<T>
    {
        #region Members
        /// <summary>
        /// expandTooltipText locale settings
        /// </summary>
        private GridLocale locale = new GridLocale();
        #endregion
        #region Locale
        /// <summary>
        /// TreeGrid locale object
        /// </summary>
        public GridLocale Locale
        {
            get
            {
                return this.locale;
            }
        }
        #endregion
        #region Chained Methods
        /// <summary>
        /// see GridLocale.expandTooltip
        /// </summary>
        /// <param name="expandTooltip"></param>
        /// <returns></returns>
        public GridLocaleBuilder<T> ExpandTooltip(string expandTooltip)
        {
            this.locale.ExpandTooltip = expandTooltip;
            return this;
        }
        /// <summary>
        /// see GridLocale.collapseTooltip
        /// </summary>
        /// <param name="collapseTooltip"></param>
        /// <returns></returns>
        public GridLocaleBuilder<T> CollapseTooltip(string collapseTooltip)
        {
            this.locale.CollapseTooltip = collapseTooltip;
            return this;
        }
        #endregion
    }
    #endregion
}