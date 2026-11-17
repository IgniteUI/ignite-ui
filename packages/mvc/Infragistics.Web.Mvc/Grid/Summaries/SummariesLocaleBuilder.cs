using System;
using System.Collections;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Grid.Summaries
{
    #region SummariesLocaleBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the Locale collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class SummariesLocaleBuilder<T>
    {
        #region Members
        /// <summary>
        /// list of  summaries locale settings
        /// </summary>
        private SummariesLocale locale = new SummariesLocale();
        #endregion

        #region Locale
        /// <summary>
        /// list of ColumnFilterSetting objects 
        /// </summary>
        public SummariesLocale Locale
        {
            get
            {
                return this.locale;
            }
        }
        #endregion

    #region Chained Methods
        /// <summary>
        /// see SummariesLocale.dialogButtonOKText
        /// </summary>
        /// <param name="dialogButtonOKText"></param>
        /// <returns></returns>
        public SummariesLocaleBuilder<T> DialogButtonOKText(string dialogButtonOKText)
        {
            this.locale.DialogButtonOKText = dialogButtonOKText;
            return this;
        }
        /// <summary>
        /// see SummariesLocale.dialogButtonCancelText
        /// </summary>
        /// <param name="dialogButtonCancelText"></param>
        /// <returns></returns>
        public SummariesLocaleBuilder<T> DialogButtonCancelText(string dialogButtonCancelText)
        {
            this.locale.DialogButtonCancelText = dialogButtonCancelText;
            return this;
        }
        /// <summary>
        /// see SummariesLocale.featureChooserText
        /// </summary>
        /// <param name="featureChooserText"></param>
        /// <returns></returns>
        public SummariesLocaleBuilder<T> FeatureChooserText(string featureChooserText)
        {
            this.locale.FeatureChooserText = featureChooserText;
            return this;
        }
        /// <summary>
        /// see SummariesLocale.featureChooserTextHide
        /// </summary>
        /// <param name="featureChooserTextHide"></param>
        /// <returns></returns>
        public SummariesLocaleBuilder<T> FeatureChooserTextHide(string featureChooserTextHide)
        {
            this.locale.FeatureChooserTextHide = featureChooserTextHide;
            return this;
        }
        /// <summary>
        /// see SummariesLocale.emptyCellText
        /// </summary>
        /// <param name="emptyCellText"></param>
        /// <returns></returns>
        public SummariesLocaleBuilder<T> EmptyCellText(string emptyCellText)
        {
            this.locale.EmptyCellText = emptyCellText;
            return this;
        }
        /// <summary>
        /// see SummariesLocale.emptyCellText
        /// </summary>
        /// <param name="summariesHeaderButtonTooltip"></param>
        /// <returns></returns>
        public SummariesLocaleBuilder<T> SummariesHeaderButtonTooltip(string summariesHeaderButtonTooltip)
        {
            this.locale.SummariesHeaderButtonTooltip = summariesHeaderButtonTooltip;
            return this;
        }
    #endregion
    }
    #endregion
}