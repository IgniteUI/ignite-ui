using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.HtmlEditor
{
    [HtmlTargetElement(Constants.CustomToolbarItemsTagHelper.ElementName,
         ParentTag = Constants.CustomToolbarTagHelper.ElementName)]
    [RestrictChildren(Constants.CustomToolbarItemTagHelper.ElementName)]
    public class CustomToolbarItemsTagHelper : BaseTagHelper
    {
    }
}
