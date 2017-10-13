using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Updating
{
    [HtmlTargetElement(Constants.DialogTemplateTagHelper.ElementName,
        ParentTag = Constants.RowEditDialogOptionsTagHelper.ElementName)]
    [HtmlTargetElement(Constants.DialogTemplateTagHelper.ElementName,
        ParentTag = TreeGrid.Features.Updating.Constants.TreeGridUpdatingTagHelper.ElementName)]
    public class EditorsTemplateTagHelper : BaseTagHelper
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
            context.Items.Get<RowEditDialogOptionsTagHelper>().EditorsTemplate = childContent.GetContent();
            output.SuppressOutput();
        }
    }
}
