using System;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.VideoPlayer
{
    [HtmlTargetElement(Constants.VideoPlayerRelatedVideoTagHelper.ElementName, 
        ParentTag = Constants.VideoPlayerRelatedVideosTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class VideoPlayerRelatedVideoTagHelper : VideoPlayerRelatedVideo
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

            context.Items.Get<VideoPlayerTagHelper>().RelatedVideos.Add(this);
            output.SuppressOutput();
        }
    }
}
