using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Collections;

namespace Infragistics.Web.Mvc.Grid.Paging
{
    #region SummariesLocaleBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the Locale collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class PagingLocaleBuilder<T>
    {
        #region Members
        /// <summary>
        /// list of paging locale settings
        /// </summary>
        private PagingLocale locale = new PagingLocale();
        #endregion
        #region Locale
        /// <summary>
        /// list of ColumnFilterSetting objects 
        /// </summary>
        public PagingLocale Locale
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
        public PagingLocaleBuilder<T> PageSizeDropDownLabel(string pageSizeDropDownLabel)
        {
            this.locale.PageSizeDropDownLabel = pageSizeDropDownLabel;
            return this;
        }
        /// <summary>
        /// see PagingLocale.pageSizeDropDownTrailingLabel
        /// </summary>
        /// <param name="pageSizeDropDownTrailingLabel"></param>
        /// <returns></returns>
        public PagingLocaleBuilder<T> PageSizeDropDownTrailingLabel(string pageSizeDropDownTrailingLabel)
        {
            this.locale.PageSizeDropDownTrailingLabel = pageSizeDropDownTrailingLabel;
            return this;
        }
        /// <summary>
        /// see PagingLocale.pagerRecordsLabelTemplate
        /// </summary>
        /// <param name="pagerRecordsLabelTemplate"></param>
        /// <returns></returns>
        public PagingLocaleBuilder<T> PagerRecordsLabelTemplate(string pagerRecordsLabelTemplate)
        {
            this.locale.PagerRecordsLabelTemplate = pagerRecordsLabelTemplate;
            return this;
        }
        /// <summary>
        /// see PagingLocale.prevPageLabelText
        /// </summary>
        /// <param name="prevPageLabelText"></param>
        /// <returns></returns>
        public PagingLocaleBuilder<T> PrevPageLabelText(string prevPageLabelText)
        {
            this.locale.PrevPageLabelText = prevPageLabelText;
            return this;
        }
        /// <summary>
        /// see PagingLocale.nextPageLabelText
        /// </summary>
        /// <param name="nextPageLabelText"></param>
        /// <returns></returns>
        public PagingLocaleBuilder<T> NextPageLabelText(string nextPageLabelText)
        {
            this.locale.NextPageLabelText = nextPageLabelText;
            return this;
        }
        /// <summary>
        /// see PagingLocale.firstPageLabelText
        /// </summary>
        /// <param name="firstPageLabelText"></param>
        /// <returns></returns>
        public PagingLocaleBuilder<T> FirstPageLabelText(string firstPageLabelText)
        {
            this.locale.FirstPageLabelText = firstPageLabelText;
            return this;
        }
        /// <summary>
        /// see PagingLocale.lastPageLabelText
        /// </summary>
        /// <param name="lastPageLabelText"></param>
        /// <returns></returns>
        public PagingLocaleBuilder<T> LastPageLabelText(string lastPageLabelText)
        {
            this.locale.LastPageLabelText = lastPageLabelText;
            return this;
        }
        /// <summary>
        /// see PagingLocale.currentPageDropDownLeadingLabel
        /// </summary>
        /// <param name="currentPageDropDownLeadingLabel"></param>
        /// <returns></returns>
        public PagingLocaleBuilder<T> CurrentPageDropDownLeadingLabel(string currentPageDropDownLeadingLabel)
        {
            this.locale.CurrentPageDropDownLeadingLabel = currentPageDropDownLeadingLabel;
            return this;
        }
        /// <summary>
        /// see PagingLocale.currentPageDropDownTrailingLabel
        /// </summary>
        /// <param name="currentPageDropDownTrailingLabel"></param>
        /// <returns></returns>
        public PagingLocaleBuilder<T> CurrentPageDropDownTrailingLabel(string currentPageDropDownTrailingLabel)
        {
            this.locale.CurrentPageDropDownTrailingLabel = currentPageDropDownTrailingLabel;
            return this;
        }
        /// <summary>
        /// see PagingLocale.currentPageDropDownTooltip
        /// </summary>
        /// <param name="currentPageDropDownTooltip"></param>
        /// <returns></returns>
        public PagingLocaleBuilder<T> CurrentPageDropDownTooltip(string currentPageDropDownTooltip)
        {
            this.locale.CurrentPageDropDownTooltip = currentPageDropDownTooltip;
            return this;
        }
        /// <summary>
        /// see PagingLocale.pageSizeDropDownTooltip
        /// </summary>
        /// <param name="pageSizeDropDownTooltip"></param>
        /// <returns></returns>
        public PagingLocaleBuilder<T> PageSizeDropDownTooltip(string pageSizeDropDownTooltip)
        {
            this.locale.PageSizeDropDownTooltip = pageSizeDropDownTooltip;
            return this;
        }
        /// <summary>
        /// see PagingLocale.pagerRecordsLabelTooltip
        /// </summary>
        /// <param name="pagerRecordsLabelTooltip"></param>
        /// <returns></returns>
        public PagingLocaleBuilder<T> PagerRecordsLabelTooltip(string pagerRecordsLabelTooltip)
        {
            this.locale.PagerRecordsLabelTooltip = pagerRecordsLabelTooltip;
            return this;
        }
        /// <summary>
        /// see PagingLocale.prevPageTooltip
        /// </summary>
        /// <param name="prevPageTooltip"></param>
        /// <returns></returns>
        public PagingLocaleBuilder<T> PrevPageTooltip(string prevPageTooltip)
        {
            this.locale.PrevPageTooltip = prevPageTooltip;
            return this;
        }
        /// <summary>
        /// see PagingLocale.nextPageTooltip
        /// </summary>
        /// <param name="nextPageTooltip"></param>
        /// <returns></returns>
        public PagingLocaleBuilder<T> NextPageTooltip(string nextPageTooltip)
        {
            this.locale.NextPageTooltip = nextPageTooltip;
            return this;
        }
        /// <summary>
        /// see PagingLocale.firstPageTooltip
        /// </summary>
        /// <param name="firstPageTooltip"></param>
        /// <returns></returns>
        public PagingLocaleBuilder<T> FirstPageTooltip(string firstPageTooltip)
        {
            this.locale.FirstPageTooltip = firstPageTooltip;
            return this;
        }
        /// <summary>
        /// see PagingLocale.lastPageTooltip
        /// </summary>
        /// <param name="lastPageTooltip"></param>
        /// <returns></returns>
        public PagingLocaleBuilder<T> LastPageTooltip(string lastPageTooltip)
        {
            this.locale.LastPageTooltip = lastPageTooltip;
            return this;
        }
        /// <summary>
        /// see PagingLocale.pageTooltipFormat
        /// </summary>
        /// <param name="pageTooltipFormat"></param>
        /// <returns></returns>
        public PagingLocaleBuilder<T> PageTooltipFormat(string pageTooltipFormat)
        {
            this.locale.PageTooltipFormat = pageTooltipFormat;
            return this;
        }
        #endregion
    }
    #endregion
}