using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Filtering
{
    [HtmlTargetElement(Constants.FilterDialogAddConditionDropDownTemplateTagHelper.ElementName,
      ParentTag = Constants.FilteringTagHelper.ElementName)]
    [HtmlTargetElement(Constants.FilterDialogAddConditionDropDownTemplateTagHelper.ElementName,
      ParentTag = TreeGrid.Features.Filtering.Constants.TreeGridFilteringTagHelper.ElementName)]
    public class FilterDialogAddConditionDropDownTemplateTagHelper : BaseTagHelper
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
            context.Items.Get<GridFiltering>().FilterDialogAddConditionDropDownTemplate = childContent.GetContent();
            output.SuppressOutput();
        }
    }
}
