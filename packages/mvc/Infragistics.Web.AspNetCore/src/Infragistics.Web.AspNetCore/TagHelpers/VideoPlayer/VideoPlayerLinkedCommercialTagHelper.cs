using System;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.VideoPlayer
{
    [HtmlTargetElement(Constants.VideoPlayerLinkedCommercialTagHelper.ElementName,
        ParentTag = Constants.VideoPlayerLinkedCommercialsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class VideoPlayerLinkedCommercialTagHelper : VideoPlayerLinkedCommercial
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

            context.Items.Get<VideoPlayerCommercialOptionsTagHelper>().LinkedCommercials.Add(this);
            output.SuppressOutput();
        }
    }
}
