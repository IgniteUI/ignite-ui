using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.VideoPlayer
{
    [HtmlTargetElement(Constants.VideoPlayerLinkedCommercialsTagHelper.ElementName,
        ParentTag = Constants.VideoPlayerCommercialOptionsTagHelper.ElementName)]
    [RestrictChildren(Constants.VideoPlayerLinkedCommercialTagHelper.ElementName)]
    public class VideoPlayerLinkedCommercialsTagHelper : BaseTagHelper
    {
    }
}
