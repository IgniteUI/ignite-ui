using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Grid.Updating
{
    #region UpdatingLocaleBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the Locale collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class UpdatingLocaleBuilder<T>
    {
        #region Members
        /// <summary>
        /// Updating locale settings
        /// </summary>
        private UpdatingLocale locale = new UpdatingLocale();
        #endregion
        #region Locale
        /// <summary>
        /// Updating locale object
        /// </summary>
        public UpdatingLocale Locale
        {
            get
            {
                return this.locale;
            }
        }
        #endregion
        #region Chained Methods
        /// <summary>
        /// see UpdatingLocale.doneLabel
        /// </summary>
        /// <param name="doneLabel"></param>
        /// <returns></returns>
        public UpdatingLocaleBuilder<T> DoneLabel(string doneLabel)
        {
            this.locale.DoneLabel = doneLabel;
            return this;
        }
        /// <summary>
        /// see UpdatingLocale.doneTooltip
        /// </summary>
        /// <param name="doneTooltip"></param>
        /// <returns></returns>
        public UpdatingLocaleBuilder<T> DoneTooltip(string doneTooltip)
        {
            this.locale.DoneTooltip = doneTooltip;
            return this;
        }
        /// <summary>
        /// see UpdatingLocale.cancelLabel
        /// </summary>
        /// <param name="cancelLabel"></param>
        /// <returns></returns>
        public UpdatingLocaleBuilder<T> CancelLabel(string cancelLabel)
        {
            this.locale.CancelLabel = cancelLabel;
            return this;
        }
        /// <summary>
        /// see UpdatingLocale.cancelTooltip
        /// </summary>
        /// <param name="cancelTooltip"></param>
        /// <returns></returns>
        public UpdatingLocaleBuilder<T> CancelTooltip(string cancelTooltip)
        {
            this.locale.CancelTooltip = cancelTooltip;
            return this;
        }
        /// <summary>
        /// see UpdatingLocale.addRowLabel
        /// </summary>
        /// <param name="addRowLabel"></param>
        /// <returns></returns>
        public UpdatingLocaleBuilder<T> AddRowLabel(string addRowLabel)
        {
            this.locale.AddRowLabel = addRowLabel;
            return this;
        }
        /// <summary>
        /// see UpdatingLocale.addRowTooltip
        /// </summary>
        /// <param name="addRowTooltip"></param>
        /// <returns></returns>
        public UpdatingLocaleBuilder<T> AddRowTooltip(string addRowTooltip)
        {
            this.locale.AddRowTooltip = addRowTooltip;
            return this;
        }
        /// <summary>
        /// see UpdatingLocale.deleteRowLabel
        /// </summary>
        /// <param name="deleteRowLabel"></param>
        /// <returns></returns>
        public UpdatingLocaleBuilder<T> DeleteRowLabel(string deleteRowLabel)
        {
            this.locale.DeleteRowLabel = deleteRowLabel;
            return this;
        }
        /// <summary>
        /// see UpdatingLocale.deleteRowTooltip
        /// </summary>
        /// <param name="deleteRowTooltip"></param>
        /// <returns></returns>
        public UpdatingLocaleBuilder<T> DeleteRowTooltip(string deleteRowTooltip)
        {
            this.locale.DeleteRowTooltip = deleteRowTooltip;
            return this;
        }
        #endregion
    }
    #endregion
}