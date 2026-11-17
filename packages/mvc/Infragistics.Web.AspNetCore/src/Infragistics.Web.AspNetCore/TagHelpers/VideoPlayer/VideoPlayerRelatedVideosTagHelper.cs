using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.VideoPlayer
{
    [HtmlTargetElement(Constants.VideoPlayerRelatedVideosTagHelper.ElementName,
        ParentTag = Constants.VideoPlayerTagHelper.ElementName)]
    [RestrictChildren(Constants.VideoPlayerRelatedVideoTagHelper.ElementName)]
    public class VideoPlayerRelatedVideosTagHelper : BaseTagHelper
    {
    }
}
