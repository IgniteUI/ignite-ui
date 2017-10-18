using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.TreeGrid.Updating
{
    #region TreeGridUpdatingLocaleBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the Locale collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class TreeGridUpdatingLocaleBuilder <T>
    {
        #region Members
        /// <summary>
        /// expandTooltipText locale settings
        /// </summary>
        private TreeGridUpdatingLocale locale = new TreeGridUpdatingLocale();
        #endregion
        #region Locale
        /// <summary>
        /// TreeGrid locale object
        /// </summary>
        public TreeGridUpdatingLocale Locale
        {
            get
            {
                return this.locale;
            }
        }
        #endregion
        #region Chained Methods
        /// <summary>
        /// see TreeGridUpdatingLocale.addChildTooltip
        /// </summary>
        /// <param name="addChildTooltip"></param>
        /// <returns></returns>
        public TreeGridUpdatingLocaleBuilder<T> AddChildTooltip(string addChildTooltip)
        {
            this.locale.AddChildTooltip = addChildTooltip;
            return this;
        }
        /// <summary>
        /// see TreeGridUpdatingLocale.addChildButtonLabel
        /// </summary>
        /// <param name="addChildButtonLabel"></param>
        /// <returns></returns>
        public TreeGridUpdatingLocaleBuilder<T> AddChildButtonLabel(string addChildButtonLabel)
        {
            this.locale.AddChildButtonLabel = addChildButtonLabel;
            return this;
        }
        #endregion
    }
    #endregion
}