using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.VideoPlayer
{
    [HtmlTargetElement(Constants.VideoPlayerCommercialOptionsTagHelper.ElementName,
        ParentTag = Constants.VideoPlayerTagHelper.ElementName)]
    [RestrictChildren(Constants.VideoPlayerLinkedCommercialsTagHelper.ElementName,
        Constants.VideoPlayerEmbeddedCommercialsTagHelper.ElementName,
        Constants.VideoPlayerAdMessageOptionsTagHelper.ElementName)]
    public class VideoPlayerCommercialOptionsTagHelper : VideoPlayerCommercialOptions
    {
        public override async Task ProcessAsync(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

            context.Items.Get<VideoPlayerTagHelper>().CommercialOptions = this;

            context.Items.Add<VideoPlayerCommercialOptionsTagHelper>(this);

            await output.GetChildContentAsync();

            output.SuppressOutput();
        }
    }
}
