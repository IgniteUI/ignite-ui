using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.VideoPlayer
{
    [HtmlTargetElement(Constants.VideoPlayerBannersTagHelper.ElementName,
        ParentTag = Constants.VideoPlayerTagHelper.ElementName)]
    [RestrictChildren(Constants.VideoPlayerBannerTagHelper.ElementName)]
    public class VideoPlayerBannersTagHelper : BaseTagHelper
    {
    }
}
