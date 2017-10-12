using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Paging
{
    [HtmlTargetElement(Constants.PagerRecordsLabelTemplateTagHelper.ElementName,
        ParentTag = Constants.PagingTagHelper.ElementName)]
    [HtmlTargetElement(Constants.PagerRecordsLabelTemplateTagHelper.ElementName,
        ParentTag = TreeGrid.Features.Paging.Constants.TreeGridPagingTagHelper.ElementName)]
    public class PagerRecordsLabelTemplateTagHelper : BaseTagHelper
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
            context.Items.Get<GridPaging>().PagerRecordsLabelTemplate = childContent.GetContent();
            output.SuppressOutput();
        }
    }
}