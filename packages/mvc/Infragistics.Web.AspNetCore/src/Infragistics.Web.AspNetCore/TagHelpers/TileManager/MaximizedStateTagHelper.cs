using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.TileManager
{
    [HtmlTargetElement(Constants.MaximizedStateTagHelper.ElementName,
        ParentTag = Constants.TileManagerTagHelper.ElementName)]
    public class MaximizedStateTagHelper : BaseTagHelper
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

            var childContent = await output.GetChildContentAsync();
            var content = childContent.GetContent();

            context.Items.Get<TileManagerTagHelper>().MaximizedState = content;

            output.SuppressOutput();
        }
    }
}
