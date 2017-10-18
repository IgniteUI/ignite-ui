using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Sorting
{
    [HtmlTargetElement(Constants.SortingColumnSettingsTagHelper.ElementName,
        ParentTag = Constants.SortingTagHelper.ElementName)]
    [HtmlTargetElement(Constants.SortingColumnSettingsTagHelper.ElementName,
        ParentTag = TreeGrid.Features.Sorting.Constants.TreeGridSortingTagHelper.ElementName)]
    [RestrictChildren(Constants.SortingColumnSettingTagHelper.ElemetnName)]
    public class SortingColumnSettingsTagHelper : BaseTagHelper
    {
    }
}
