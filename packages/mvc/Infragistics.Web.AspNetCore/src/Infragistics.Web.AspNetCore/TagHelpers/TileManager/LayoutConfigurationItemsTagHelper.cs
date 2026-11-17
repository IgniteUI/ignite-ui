using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.TileManager
{

    [HtmlTargetElement(Constants.LayoutConfigurationItemsTagHelper.ElementName,
        ParentTag = Constants.TileManagerTagHelper.ElementName)]
    [RestrictChildren(Constants.LayoutConfigurationItemTagHelper.ElementName)]
    public class LayoutConfigurationItemsTagHelper : BaseTagHelper
    {
    }
}
