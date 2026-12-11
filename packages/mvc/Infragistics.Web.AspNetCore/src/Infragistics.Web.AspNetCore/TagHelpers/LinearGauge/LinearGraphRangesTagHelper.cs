using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.LinearGauge
{
    [HtmlTargetElement(Constants.LinearGraphRangesTagHelper.ElementName,
        ParentTag = Constants.LinearGuageTagHelper.ElementName)]
    [RestrictChildren(Constants.LinearGraphRangeTagHelper.ElementName)]
    public class LinearGraphRangesTagHelper : BaseTagHelper
    {
    }
}
