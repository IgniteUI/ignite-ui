using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.VideoPlayer
{
    [HtmlTargetElement(Constants.VideoPlayerBookmarkTagHelper.ElementName,
        ParentTag = Constants.VideoPlayerBookmarksTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class VideoPlayerBookmarkTagHelper : VideoPlayerBookmark
    {
        public override void Process(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

            context.Items.Get<VideoPlayerTagHelper>().Bookmarks.Add(this);
            output.SuppressOutput();
        }
    }
}
