using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Filtering
{
    [HtmlTargetElement(Constants.FilteringColumnSettingsTagHelper.ElementName,
        ParentTag = Constants.FilteringTagHelper.ElementName)]
    [HtmlTargetElement(Constants.FilteringColumnSettingsTagHelper.ElementName,
        ParentTag = TreeGrid.Features.Filtering.Constants.TreeGridFilteringTagHelper.ElementName)]
    [RestrictChildren(Constants.FilteringColumnSettingTagHelper.ElementName)]
    public class FilteringColumnSettingsTagHelper : BaseTagHelper
    {
    }
}
