using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Filtering
{
    [HtmlTargetElement(Constants.FilteringDefaultExpressionsTagHelper.ElementName,
        ParentTag = Constants.FilteringColumnSettingTagHelper.ElementName)]
    [RestrictChildren(Constants.FilteringDefaultExpressionTagHelpr.ElementName)]
    public class FilteringDefaultExpressionsTagHelper : BaseTagHelper
    {
    }
}
