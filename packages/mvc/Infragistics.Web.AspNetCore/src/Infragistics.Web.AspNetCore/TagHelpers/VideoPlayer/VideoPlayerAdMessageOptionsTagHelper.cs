using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.VideoPlayer
{
    [HtmlTargetElement(Constants.VideoPlayerAdMessageOptionsTagHelper.ElementName,
        ParentTag = Constants.VideoPlayerCommercialOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class VideoPlayerAdMessageOptionsTagHelper : VideoPlayerAdMessageOptions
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

            context.Items.Get<VideoPlayerCommercialOptionsTagHelper>().AdMessageOptions = this;
            output.SuppressOutput();
        }
    }
}
