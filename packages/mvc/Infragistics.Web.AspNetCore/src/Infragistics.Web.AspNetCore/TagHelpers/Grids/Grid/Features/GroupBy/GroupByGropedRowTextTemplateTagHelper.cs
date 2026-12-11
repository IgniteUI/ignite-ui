using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.GroupBy
{
    [HtmlTargetElement(Constants.GroupByGropedRowTextTemplateTagHelper.ElementName,
        ParentTag = Constants.GroupByTagHelper.ElementName)]
    public class GroupByGropedRowTextTemplateTagHelper : BaseTagHelper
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
            context.Items.Get<GroupByTagHelper>().GroupedRowTextTemplate = childContent.GetContent();
            output.SuppressOutput();
        }
    }
}
