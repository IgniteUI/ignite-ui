using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.VideoPlayer
{
    [HtmlTargetElement(Constants.VideoPlayerEmbeddedCommercialsTagHelper.ElementName,
        ParentTag = Constants.VideoPlayerCommercialOptionsTagHelper.ElementName)]
    [RestrictChildren(Constants.VideoPlayerEmbeddedCommercialTagHelper.ElementName)]
    public class VideoPlayerEmbeddedCommercialsTagHelper : BaseTagHelper
    {
    }
}
