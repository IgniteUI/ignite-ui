using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Tooltips
{
    [HtmlTargetElement(Constants.TooltipsColumnSettings.ElementName,
        ParentTag = Constants.TooltipsTagHelper.ElementName)]
    [RestrictChildren(Constants.TooltipsColumnSetting.ElementName)]
    public class TooltipsColumnSettings : BaseTagHelper
    {
    }
}
