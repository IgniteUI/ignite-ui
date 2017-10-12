using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.GroupBy
{
    [HtmlTargetElement(Constants.GroupByColumnSettingsTagHelper.ElementName,
        ParentTag = Constants.GroupByTagHelper.ElementName)]
    [RestrictChildren(Constants.GroupByColumnSettingTagHelper.ElementName)]
    public class GroupByColumnSettingsTagHelper : BaseTagHelper
    {
    }
}
