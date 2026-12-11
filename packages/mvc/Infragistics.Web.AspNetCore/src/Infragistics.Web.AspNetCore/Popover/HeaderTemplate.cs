using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// 
    /// </summary>
    public class HeaderTemplate : ModelBase
    {
        /// <summary>
        /// Controls whether the popover will have title or not
        /// </summary>
        public string Title
        {
            get { return GetString("title"); }
            set { SetString("title", value); }
        }
        /// <summary>
        /// Controls whether the popover will have close button or not
        /// </summary>
        public bool? CloseButton
        {
            get { return GetBool("closeButton"); }
            set { SetBool("closeButton", value); }
        }
    }
}