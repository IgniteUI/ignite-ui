using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.VideoPlayer
{
    [HtmlTargetElement(Constants.VideoPlayerEmbeddedCommercialTagHelper.ElementName,
        ParentTag = Constants.VideoPlayerEmbeddedCommercialsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class VideoPlayerEmbeddedCommercialTagHelper : VideoPlayerEmbeddedCommercial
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

            context.Items.Get<VideoPlayerCommercialOptionsTagHelper>().EmbeddedCommercials.Add(this);
            output.SuppressOutput();
        }
    }
}
