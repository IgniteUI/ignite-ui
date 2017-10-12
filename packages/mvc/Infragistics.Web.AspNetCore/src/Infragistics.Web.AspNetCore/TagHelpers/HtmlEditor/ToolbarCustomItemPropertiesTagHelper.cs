using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.HtmlEditor
{
    [HtmlTargetElement(Constants.ToolbarCustomItemPropertiesTagHelper.ElementName,
        ParentTag = Constants.CustomToolbarItemTagHelper.ElementName)]
    [RestrictChildren(Constants.ToolbarCustomItemPropertyTagHelper.ElementName)]
    public class ToolbarCustomItemPropertiesTagHelper : BaseTagHelper
    {
    }
}
