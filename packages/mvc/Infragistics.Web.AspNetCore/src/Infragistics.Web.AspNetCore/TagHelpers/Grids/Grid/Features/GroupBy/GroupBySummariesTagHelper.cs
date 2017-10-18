using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.GroupBy
{
    [HtmlTargetElement(Constants.GroupBySummariesTagHelper.ElementName,
        ParentTag = Constants.GroupByColumnSettingTagHelper.ElementName)]
    [RestrictChildren(Constants.GroupBySummaryTagHelper.ElementName)]
    public class GroupBySummariesTagHelper : BaseTagHelper
    {
    }
}
