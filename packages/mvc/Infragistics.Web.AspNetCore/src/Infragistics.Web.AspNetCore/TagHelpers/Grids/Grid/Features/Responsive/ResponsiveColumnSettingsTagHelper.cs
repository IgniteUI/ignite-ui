using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Responsive
{
    [HtmlTargetElement(Constants.ResponsiveColumnSettingsTagHelper.ElementName,
        ParentTag = Constants.ResponsiveTagHelper.ElementName)]
    [RestrictChildren(Constants.ResponsiveColumnSettingTagHelper.ElementName)]
    public class ResponsiveColumnSettingsTagHelper : BaseTagHelper
    {
    }
}
