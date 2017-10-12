using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.AspNetCore.Mvc.ViewFeatures;

namespace Infragistics.Web.Mvc.TagHelpers
{
    /// <summary>
    /// Base tag helper class
    /// </summary>
    public class BaseTagHelper : TagHelper
    {
        /// <summary>
        /// Default constructor
        /// </summary>
        public BaseTagHelper()
        {

        }

        /// <summary>
        /// Constructor for injecting HtmlHelper into the TagHelper.
        /// </summary>
        /// <param name="htmlHelper">The helper</param>
        protected BaseTagHelper(IHtmlHelper htmlHelper)
        {
            this.HtmlHelper = htmlHelper;
        }

        /// <summary>
        /// Get not mapped attributes to properties
        /// </summary>
        /// <param name="output"><see cref="TagHelperOutput"/></param>
        /// <returns>
        /// The custom attributes as dictionary
        /// </returns>
        protected IDictionary<string, object> GetCustomAttributes(TagHelperOutput output)
        {
            var htmlAttributes = new Dictionary<string, object>();

            foreach (var attribute in output.Attributes)
            {
                htmlAttributes.Add(attribute.Name, attribute.Value);
            }

            return htmlAttributes;
        }

        /// <summary>
        /// Access view context
        /// </summary>
        [ViewContext]
        [HtmlAttributeNotBound]
        public ViewContext ViewContext { get; set; }

        /// <summary>
        /// HtmlHelpr
        /// </summary>
        [HtmlAttributeNotBound]
	    public IHtmlHelper HtmlHelper { get; set; }

        protected void ContextualizeViewContext()
        {
            (this.HtmlHelper as IViewContextAware)?.Contextualize(ViewContext);
        }
    }
}
