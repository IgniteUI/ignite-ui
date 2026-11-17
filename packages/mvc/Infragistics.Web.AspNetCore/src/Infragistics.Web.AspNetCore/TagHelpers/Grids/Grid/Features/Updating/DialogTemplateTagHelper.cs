using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Updating
{
    [HtmlTargetElement(Constants.DialogTemplateTagHelper.ElementName,
        ParentTag = Constants.RowEditDialogOptionsTagHelper.ElementName)]
    [HtmlTargetElement(Constants.DialogTemplateTagHelper.ElementName,
        ParentTag = TreeGrid.Features.Updating.Constants.TreeGridUpdatingTagHelper.ElementName)]
    public class DialogTemplateTagHelper : BaseTagHelper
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
            context.Items.Get<RowEditDialogOptionsTagHelper>().DialogTemplate = childContent.GetContent();
            output.SuppressOutput();
        }
    }
}
