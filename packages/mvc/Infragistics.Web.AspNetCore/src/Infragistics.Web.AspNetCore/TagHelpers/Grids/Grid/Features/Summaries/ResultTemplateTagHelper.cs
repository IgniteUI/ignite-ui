using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Summaries
{
    [HtmlTargetElement(Constants.ResultTemplateTagHelper.ElementName,
        ParentTag = Constants.SummariesTagHelper.ElementName)]
    public class ResultTemplateTagHelper : BaseTagHelper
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
            context.Items.Get<SummariesTagHelper>().ResultTemplate = childContent.GetContent();
            output.SuppressOutput();
        }
    }
}
