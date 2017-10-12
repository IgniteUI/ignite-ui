using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Filtering
{
    [HtmlTargetElement(Constants.FilteringCustomConditionsTagHelper.ElementName,
        ParentTag = Constants.FilteringColumnSettingTagHelper.ElementName)]
    [RestrictChildren(Constants.FilteringCustomConditionTagHelper.ElementName)]
    public class FilteringCustomConditionsTagHelper : BaseTagHelper
    {
    }
}
