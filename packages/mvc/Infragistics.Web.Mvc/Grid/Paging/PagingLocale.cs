using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Grid.Paging
{
    /// <summary>
    /// Class paging locale options
    /// </summary>
	public class PagingLocale : ModelBase
	{
        /// <summary>
        /// Page size drop down label
        /// </summary>
        public string PageSizeDropDownLabel
        {
            get { return GetString("pageSizeDropDownLabel"); }
            set { SetString("pageSizeDropDownLabel", value); }
        }
        /// <summary>
        /// Page size drop down trailing label
        /// </summary>
        public string PageSizeDropDownTrailingLabel
        {
            get { return GetString("pageSizeDropDownTrailingLabel"); }
            set { SetString("pageSizeDropDownTrailingLabel", value); }
        }
        /// <summary>
        /// Pager records label template
        /// </summary>
        public string PagerRecordsLabelTemplate
        {
            get { return GetString("pagerRecordsLabelTemplate"); }
            set { SetString("pagerRecordsLabelTemplate", value); }
        }
        /// <summary>
        /// Previous page label text
        /// </summary>
        public string PrevPageLabelText
        {
            get { return GetString("prevPageLabelText"); }
            set { SetString("prevPageLabelText", value); }
        }
        /// <summary>
        /// Next page label text
        /// </summary>
        public string NextPageLabelText
        {
            get { return GetString("nextPageLabelText"); }
            set { SetString("nextPageLabelText", value); }
        }
        /// <summary>
        /// First page label text
        /// </summary>
        public string FirstPageLabelText
        {
            get { return GetString("firstPageLabelText"); }
            set { SetString("firstPageLabelText", value); }
        }
        /// <summary>
        /// Last page label text
        /// </summary>
        public string LastPageLabelText
        {
            get { return GetString("lastPageLabelText"); }
            set { SetString("lastPageLabelText", value); }
        }
        /// <summary>
        /// Current page drop down leading label
        /// </summary>
        public string CurrentPageDropDownLeadingLabel
        {
            get { return GetString("currentPageDropDownLeadingLabel"); }
            set { SetString("currentPageDropDownLeadingLabel", value); }
        }
        /// <summary>
        /// Current page drop down trailing label
        /// </summary>
        public string CurrentPageDropDownTrailingLabel
        {
            get { return GetString("currentPageDropDownTrailingLabel"); }
            set { SetString("currentPageDropDownTrailingLabel", value); }
        }
        /// <summary>
        /// Current page drop down tooltip
        /// </summary>
        public string CurrentPageDropDownTooltip
        {
            get { return GetString("currentPageDropDownTooltip"); }
            set { SetString("currentPageDropDownTooltip", value); }
        }
        /// <summary>
        /// Current page size drop down tooltip
        /// </summary>
        public string PageSizeDropDownTooltip
        {
            get { return GetString("pageSizeDropDownTooltip"); }
            set { SetString("pageSizeDropDownTooltip", value); }
        }
        /// <summary>
        /// Pager records label tooltip
        /// </summary>
        public string PagerRecordsLabelTooltip
        {
            get { return GetString("pagerRecordsLabelTooltip"); }
            set { SetString("pagerRecordsLabelTooltip", value); }
        }
        /// <summary>
        /// Previous page tooltip
        /// </summary>
        public string PrevPageTooltip
        {
            get { return GetString("prevPageTooltip"); }
            set { SetString("prevPageTooltip", value); }
        }
        /// <summary>
        /// Next page tooltip
        /// </summary>
        public string NextPageTooltip
        {
            get { return GetString("nextPageTooltip"); }
            set { SetString("nextPageTooltip", value); }
        }
        /// <summary>
        /// First page tooltip
        /// </summary>
        public string FirstPageTooltip
        {
            get { return GetString("firstPageTooltip"); }
            set { SetString("firstPageTooltip", value); }
        }
        /// <summary>
        /// Last page tooltip
        /// </summary>
        public string LastPageTooltip
        {
            get { return GetString("lastPageTooltip"); }
            set { SetString("lastPageTooltip", value); }
        }
        /// <summary>
        /// Page tooltip format
        /// </summary>
        public string PageTooltipFormat
        {
            get { return GetString("pageTooltipFormat"); }
            set { SetString("pageTooltipFormat", value); }
        }
	}
}