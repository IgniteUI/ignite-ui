using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Collections;

namespace Infragistics.Web.Mvc.Grid.Sorting
{
    #region SummariesLocaleBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the Locale collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class SortingLocaleBuilder<T>
    {
        #region Members
        /// <summary>
        /// list of paging locale settings
        /// </summary>
        private SortingLocale locale = new SortingLocale();
        #endregion
        #region Locale
        /// <summary>
        /// list of ColumnFilterSetting objects 
        /// </summary>
        public SortingLocale Locale
        {
            get
            {
                return this.locale;
            }
        }
        #endregion
        #region Chained Methods
        /// <summary>
        /// see PagingLocale.dialogButtonOKText
        /// </summary>
        /// <param name="dialogButtonOKText"></param>
        /// <returns></returns>
        public SortingLocaleBuilder<T> ModalDialogSortByButtonText(string modalDialogSortByButtonText)
        {
            this.locale.ModalDialogSortByButtonText = modalDialogSortByButtonText;
            return this;
        }
        /// <summary>
        /// see PagingLocale.modalDialogResetButtonLabel
        /// </summary>
        /// <param name="modalDialogResetButtonLabel"></param>
        /// <returns></returns>
        public SortingLocaleBuilder<T> ModalDialogResetButtonLabel(string modalDialogResetButtonLabel)
        {
            this.locale.ModalDialogResetButtonLabel = modalDialogResetButtonLabel;
            return this;
        }
        /// <summary>
        /// see PagingLocale.modalDialogCaptionButtonDesc
        /// </summary>
        /// <param name="modalDialogCaptionButtonDesc"></param>
        /// <returns></returns>
        public SortingLocaleBuilder<T> ModalDialogCaptionButtonDesc(string modalDialogCaptionButtonDesc)
        {
            this.locale.ModalDialogCaptionButtonDesc = modalDialogCaptionButtonDesc;
            return this;
        }
        /// <summary>
        /// see PagingLocale.modalDialogCaptionButtonAsc
        /// </summary>
        /// <param name="modalDialogCaptionButtonAsc"></param>
        /// <returns></returns>
        public SortingLocaleBuilder<T> ModalDialogCaptionButtonAsc(string modalDialogCaptionButtonAsc)
        {
            this.locale.ModalDialogCaptionButtonAsc = modalDialogCaptionButtonAsc;
            return this;
        }
        /// <summary>
        /// see PagingLocale.featureChooserText
        /// </summary>
        /// <param name="featureChooserText"></param>
        /// <returns></returns>
        public SortingLocaleBuilder<T> FeatureChooserText(string featureChooserText)
        {
            this.locale.FeatureChooserText = featureChooserText;
            return this;
        }
        /// <summary>
        /// see PagingLocale.unsortedColumnTooltip
        /// </summary>
        /// <param name="unsortedColumnTooltip"></param>
        /// <returns></returns>
        public SortingLocaleBuilder<T> UnsortedColumnTooltip(string unsortedColumnTooltip)
        {
            this.locale.UnsortedColumnTooltip = unsortedColumnTooltip;
            return this;
        }
        /// <summary>
        /// see PagingLocale.modalDialogCaptionText
        /// </summary>
        /// <param name="modalDialogCaptionText"></param>
        /// <returns></returns>
        public SortingLocaleBuilder<T> ModalDialogCaptionText(string modalDialogCaptionText)
        {
            this.locale.ModalDialogCaptionText = modalDialogCaptionText;
            return this;
        }
        /// <summary>
        /// see PagingLocale.modalDialogButtonCancelText
        /// </summary>
        /// <param name="modalDialogButtonCancelText"></param>
        /// <returns></returns>
        public SortingLocaleBuilder<T> ModalDialogButtonCancelText(string modalDialogButtonCancelText)
        {
            this.locale.ModalDialogButtonCancelText = modalDialogButtonCancelText;
            return this;
        }
        /// <summary>
        /// see PagingLocale.featureChooserSortAsc
        /// </summary>
        /// <param name="featureChooserSortAsc"></param>
        /// <returns></returns>
        public SortingLocaleBuilder<T> FeatureChooserSortAsc(string featureChooserSortAsc)
        {
            this.locale.FeatureChooserSortAsc = featureChooserSortAsc;
            return this;
        }
        /// <summary>
        /// see PagingLocale.featureChooserSortDesc
        /// </summary>
        /// <param name="featureChooserSortDesc"></param>
        /// <returns></returns>
        public SortingLocaleBuilder<T> FeatureChooserSortDesc(string featureChooserSortDesc)
        {
            this.locale.FeatureChooserSortDesc = featureChooserSortDesc;
            return this;
        }
        #endregion
    }
    #endregion
}