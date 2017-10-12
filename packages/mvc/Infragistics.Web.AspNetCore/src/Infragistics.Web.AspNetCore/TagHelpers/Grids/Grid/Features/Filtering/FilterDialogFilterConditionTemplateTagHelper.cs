using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Filtering
{
    [HtmlTargetElement(Constants.FilterDialogFilterConditionTemplateTagHelper.ElementName,
        ParentTag = Constants.FilteringTagHelper.ElementName)]
    [HtmlTargetElement(Constants.FilterDialogFilterConditionTemplateTagHelper.ElementName,
        ParentTag = Constants.FilteringTagHelper.ElementName)]
    public class FilterDialogFilterConditionTemplateTagHelper : BaseTagHelper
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
            context.Items.Get<GridFiltering>().FilterDialogFilterConditionTemplate = childContent.GetContent();
            output.SuppressOutput();
        }
    }
}
