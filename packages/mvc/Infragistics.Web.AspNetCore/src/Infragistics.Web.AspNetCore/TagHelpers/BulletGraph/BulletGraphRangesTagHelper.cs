using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.BulletGraph
{
    [HtmlTargetElement(Constants.BulletGraphRangesTagHelper.ElementName, 
        ParentTag = Constants.BulletGraphTagHelper.ElementName)]
    [RestrictChildren(Constants.BulletGraphRangeTagHelper.ElementName)]
    public class BulletGraphRangesTagHelper : BaseTagHelper
    {
    }
}
