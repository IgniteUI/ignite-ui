using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Filtering
{
    [HtmlTargetElement(Constants.FilteringTooltipTemplateTagHelper.ElementName,
        ParentTag = Constants.FilteringTagHelper.ElementName)]
    [HtmlTargetElement(Constants.FilteringTooltipTemplateTagHelper.ElementName,
        ParentTag = TreeGrid.Features.Filtering.Constants.TreeGridFilteringTagHelper.ElementName)]
    public class FilteringTooltipTemplateTagHelper : BaseTagHelper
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
            context.Items.Get<GridFiltering>().TooltipTemplate = childContent.GetContent();
            output.SuppressOutput();
        }
    }
}
