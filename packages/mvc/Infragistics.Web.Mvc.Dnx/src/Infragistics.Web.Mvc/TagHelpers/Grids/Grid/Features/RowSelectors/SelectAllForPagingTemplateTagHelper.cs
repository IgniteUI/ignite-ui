using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.RowSelectors
{
    [HtmlTargetElement(Constants.SelectAllForPagingTemplateTagHelper.ElementName,
        ParentTag = Constants.GridRowSelectorsTagHelper.ElementName)]
    [HtmlTargetElement(Constants.SelectAllForPagingTemplateTagHelper.ElementName,
        ParentTag = TreeGrid.Features.RowSelectors.Constants.TreeGridRowSelectorsTagHelper.ElementName)]
    public class SelectAllForPagingTemplateTagHelper : BaseTagHelper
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
            context.Items.Get<GridRowSelectors>().SelectAllForPagingTemplate = childContent.GetContent();
            output.SuppressOutput();
        }
    }
}
