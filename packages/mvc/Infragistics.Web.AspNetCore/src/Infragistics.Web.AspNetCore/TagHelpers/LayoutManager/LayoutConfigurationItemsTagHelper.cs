using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.LayoutManager
{
    /// <summary>
    /// Empty class for visual studio intellisence
    /// </summary>
    [HtmlTargetElement(Constants.LayoutConfigurationItemsTagHelper.ElementName,
        ParentTag = Constants.LayoutMangerTagHelper.ElementName)]
    [RestrictChildren(Constants.LayoutConfigurationItemTagHelper.ElementName)]
    public class LayoutConfigurationItemsTagHelper : BaseTagHelper
    {
    }
}
