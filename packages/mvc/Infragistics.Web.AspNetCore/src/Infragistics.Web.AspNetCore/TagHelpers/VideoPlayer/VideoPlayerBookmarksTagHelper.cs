using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.VideoPlayer
{
    [HtmlTargetElement(Constants.VideoPlayerBookmarksTagHelper.ElementName,
        ParentTag = Constants.VideoPlayerTagHelper.ElementName)]
    [RestrictChildren(Constants.VideoPlayerBookmarkTagHelper.ElementName)]
    public class VideoPlayerBookmarksTagHelper : BaseTagHelper
    { 
    }
}
