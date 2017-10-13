using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.RadialGuage
{
    [HtmlTargetElement(Constants.RadialGuageRangesTagHelper.ElementName,
        ParentTag = Constants.RadialGuageTagHelper.ElementName)]
    [RestrictChildren(Constants.RadialGuageRangeTagHelper.ElementName)]
    public class RadialGuageRangesTagHelper : BaseTagHelper
    {
    }
}
