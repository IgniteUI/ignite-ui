using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Summaries
{
    [HtmlTargetElement(Constants.SummariesTagHelper.ElementName,
        ParentTag = Constants.SummariesColumnSettingTagHelper.ElemetnName)]
    [RestrictChildren(Constants.SummaryOperandTagHelper.ElementName)]
    public class SummaryOperandsTagHelper : BaseTagHelper
    {
    }
}
