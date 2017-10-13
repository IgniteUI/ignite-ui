using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.RowSelectors
{
    [HtmlTargetElement(Constants.DeselectAllForPagingTemplateTagHelper.ElementName,
        ParentTag = Constants.GridRowSelectorsTagHelper.ElementName)]
    [HtmlTargetElement(Constants.DeselectAllForPagingTemplateTagHelper.ElementName,
        ParentTag = TreeGrid.Features.RowSelectors.Constants.TreeGridRowSelectorsTagHelper.ElementName)]
    public class DeselectAllForPagingTemplateTagHelper : BaseTagHelper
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
            context.Items.Get<GridRowSelectors>().DeselectAllForPagingTemplate = childContent.GetContent();
            output.SuppressOutput();
        }
    }
}
