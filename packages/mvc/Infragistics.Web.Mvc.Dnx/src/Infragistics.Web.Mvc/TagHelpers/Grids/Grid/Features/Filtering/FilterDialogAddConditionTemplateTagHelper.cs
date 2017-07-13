using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Filtering
{
    [HtmlTargetElement(Constants.FilterDialogAddConditionTemplateTagHelper.ElementName,
     ParentTag = Constants.FilteringTagHelper.ElementName)]
    [HtmlTargetElement(Constants.FilterDialogAddConditionTemplateTagHelper.ElementName,
     ParentTag = TreeGrid.Features.Filtering.Constants.TreeGridFilteringTagHelper.ElementName)]
    public class FilterDialogAddConditionTemplateTagHelper : BaseTagHelper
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
            context.Items.Get<GridFiltering>().FilterDialogAddConditionTemplate = childContent.GetContent();
            output.SuppressOutput();
        }
    }
}
