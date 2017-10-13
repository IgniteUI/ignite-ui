using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Summaries
{
    [HtmlTargetElement(Constants.SummariesColumnSettingsTagHelper.ElemetnName,
        ParentTag = Constants.SummariesTagHelper.ElementName)]
    [RestrictChildren(Constants.SummariesColumnSettingTagHelper.ElemetnName)]
    public class SummariesColumnSettingsTagHelper : BaseTagHelper
    {
    }
}
