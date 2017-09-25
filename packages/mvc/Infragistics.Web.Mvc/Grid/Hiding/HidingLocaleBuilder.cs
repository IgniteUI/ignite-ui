using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Grid.Hiding
{
    #region HidingLocaleBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the Locale collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class HidingLocaleBuilder<T>
    {
        #region Members
        /// <summary>
        /// list of paging locale settings
        /// </summary>
        private HidingLocale locale = new HidingLocale();
        #endregion
        #region Locale
        /// <summary>
        /// list of ColumnFilterSetting objects 
        /// </summary>
        public HidingLocale Locale
        {
            get
            {
                return this.locale;
            }
        }
        #endregion
        #region Chained Methods
        /// <summary>
        /// see HidingLocale.columnChooserCaptionText
        /// </summary>
        /// <param name="columnChooserCaptionText"></param>
        /// <returns></returns>
        public HidingLocaleBuilder<T> ColumnChooserCaptionText(string columnChooserCaptionText)
        {
            this.locale.ColumnChooserCaptionText = columnChooserCaptionText;
            return this;
        }
        /// <summary>
        /// see HidingLocale.columnChooserDisplayText
        /// </summary>
        /// <param name="columnChooserDisplayText"></param>
        /// <returns></returns>
        public HidingLocaleBuilder<T> ColumnChooserDisplayText(string columnChooserDisplayText)
        {
            this.locale.ColumnChooserDisplayText = columnChooserDisplayText;
            return this;
        }
        /// <summary>
        /// see HidingLocale.hiddenColumnIndicatorTooltipText
        /// </summary>
        /// <param name="hiddenColumnIndicatorTooltipText"></param>
        /// <returns></returns>
        public HidingLocaleBuilder<T> HiddenColumnIndicatorTooltipText(string hiddenColumnIndicatorTooltipText)
        {
            this.locale.HiddenColumnIndicatorTooltipText = hiddenColumnIndicatorTooltipText;
            return this;
        }
        /// <summary>
        /// see HidingLocale.columnHideText
        /// </summary>
        /// <param name="columnHideText"></param>
        /// <returns></returns>
        public HidingLocaleBuilder<T> ColumnHideText(string columnHideText)
        {
            this.locale.ColumnHideText = columnHideText;
            return this;
        }
        /// <summary>
        /// see HidingLocale.columnChooserShowText
        /// </summary>
        /// <param name="columnChooserShowText"></param>
        /// <returns></returns>
        public HidingLocaleBuilder<T> ColumnChooserShowText(string columnChooserShowText)
        {
            this.locale.ColumnChooserShowText = columnChooserShowText;
            return this;
        }
        /// <summary>
        /// see HidingLocale.columnChooserHideText
        /// </summary>
        /// <param name="columnChooserHideText"></param>
        /// <returns></returns>
        public HidingLocaleBuilder<T> ColumnChooserHideText(string columnChooserHideText)
        {
            this.locale.ColumnChooserHideText = columnChooserHideText;
            return this;
        }
        /// <summary>
        /// see HidingLocale.columnChooserResetButtonLabel
        /// </summary>
        /// <param name="columnChooserResetButtonLabel"></param>
        /// <returns></returns>
        public HidingLocaleBuilder<T> ColumnChooserResetButtonLabel(string columnChooserResetButtonLabel)
        {
            this.locale.ColumnChooserResetButtonLabel = columnChooserResetButtonLabel;
            return this;
        }
        /// <summary>
        /// see HidingLocale.columnChooserButtonApplyText
        /// </summary>
        /// <param name="columnChooserButtonApplyText"></param>
        /// <returns></returns>
        public HidingLocaleBuilder<T> ColumnChooserButtonApplyText(string columnChooserButtonApplyText)
        {
            this.locale.ColumnChooserButtonApplyText = columnChooserButtonApplyText;
            return this;
        }
        /// <summary>
        /// see HidingLocale.columnChooserButtonCancelText
        /// </summary>
        /// <param name="columnChooserButtonCancelText"></param>
        /// <returns></returns>
        public HidingLocaleBuilder<T> columnChooserButtonCancelText(string columnChooserButtonCancelText)
        {
            this.locale.ColumnChooserButtonCancelText = columnChooserButtonCancelText;
            return this;
        }
        #endregion
    }
    #endregion
}