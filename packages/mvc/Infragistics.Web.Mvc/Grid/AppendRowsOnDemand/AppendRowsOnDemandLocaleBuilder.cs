using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Grid.AppendRowsOnDemand
{
    #region AppendRowsOnDemandBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the Locale collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class AppendRowsOnDemandLocaleBuilder <T>
    {
        #region Members
        /// <summary>
        /// AppendRowsOnDemand locale settings
        /// </summary>
        private AppendRowsOnDemandLocale locale = new AppendRowsOnDemandLocale();
        #endregion
        #region Locale
        /// <summary>
        /// Updating locale object
        /// </summary>
        public AppendRowsOnDemandLocale Locale
        {
            get
            {
                return this.locale;
            }
        }
        #endregion
        #region Chained Methods
        /// <summary>
        /// see AppendRowsOnDemandLocale.loadMoreDataButtonText
        /// </summary>
        /// <param name="loadMoreDataButtonText"></param>
        /// <returns></returns>
        public AppendRowsOnDemandLocaleBuilder<T> LoadMoreDataButtonText(string loadMoreDataButtonText)
        {
            this.locale.LoadMoreDataButtonText = loadMoreDataButtonText;
            return this;
        }
        #endregion
    }
    #endregion
}