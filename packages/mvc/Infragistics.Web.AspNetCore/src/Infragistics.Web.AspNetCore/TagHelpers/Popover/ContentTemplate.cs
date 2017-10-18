using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Popover
{
    [HtmlTargetElement(Constants.ContentTemplate.ElementName,
        ParentTag = Constants.PopoverTagHelper.ElementName)]
    public class ContentTemplate : BaseTagHelper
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

            var content = await output.GetChildContentAsync();
            context.Items.Get<PopoverTagHelper>().ContentTemplate = content.GetContent();
            output.SuppressOutput();
        }
    }
}
