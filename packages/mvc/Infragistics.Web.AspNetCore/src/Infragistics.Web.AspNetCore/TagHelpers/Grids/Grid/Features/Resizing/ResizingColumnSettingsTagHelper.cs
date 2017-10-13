using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Resizing
{
    [HtmlTargetElement(Constants.ResizingColumnSettingsTagHelper.ElementName,
        ParentTag = Constants.ResizingTagHelper.ElementName)]
    [RestrictChildren(Constants.ResizingColumnSettingTagHelper.ElementName)]
    public class ResizingColumnSettingsTagHelper : BaseTagHelper
    {
    }
}
