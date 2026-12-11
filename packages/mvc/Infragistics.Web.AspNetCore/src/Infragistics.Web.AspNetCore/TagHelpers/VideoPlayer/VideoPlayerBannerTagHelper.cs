using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.VideoPlayer
{
    [HtmlTargetElement(Constants.VideoPlayerBannerTagHelper.ElementName,
        ParentTag = Constants.VideoPlayerBannersTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class VideoPlayerBannerTagHelper : VideoPlayerBanner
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

            context.Items.Get<VideoPlayerTagHelper>().Banners.Add(this);
            output.SuppressOutput();
        }
    }
}
