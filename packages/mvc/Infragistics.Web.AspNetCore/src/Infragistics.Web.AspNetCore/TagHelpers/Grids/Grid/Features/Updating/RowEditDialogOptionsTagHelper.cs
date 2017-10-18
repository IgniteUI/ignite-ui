using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Updating
{
    [HtmlTargetElement(Constants.RowEditDialogOptionsTagHelper.ElementName,
        ParentTag = Constants.UpdatingTagHelper.ElementName)]
    [HtmlTargetElement(Constants.RowEditDialogOptionsTagHelper.ElementName,
        ParentTag = TreeGrid.Features.Updating.Constants.TreeGridUpdatingTagHelper.ElementName)]
    [RestrictChildren(Constants.DialogTemplateTagHelper.ElementName,
        Constants.EditorsTemplateTagHelper.ElementName)]
    public class RowEditDialogOptionsTagHelper : RowEditDialogOptions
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

            context.Items.Add<RowEditDialogOptions>(this);
            await output.GetChildContentAsync();

            context.Items.Get<GridUpdating>().RowEditDialogOptions = this;
            output.SuppressOutput();
        }
    }
}
