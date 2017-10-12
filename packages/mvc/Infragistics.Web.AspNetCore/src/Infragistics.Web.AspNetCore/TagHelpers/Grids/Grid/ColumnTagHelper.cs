using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid
{
    [HtmlTargetElement(Constants.ColumnTagHelper.ElementName,
        ParentTag = Constants.ColumnsTagHelper.ElementName)]
    [HtmlTargetElement(Constants.ColumnTagHelper.ElementName,
        ParentTag = Constants.ColumnsGroupTagHelper.ElementName)]
    [RestrictChildren(Constants.ColumnsGroupTagHelper.ElementName,
        Constants.GroupOptionsTagHelper.ElementName,
        Constants.ColumnTemplateTagHelper.ElementName)]
    public class ColumnTagHelper : GridColumn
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

            var columnTagHelper = context.Items.Get<ColumnTagHelper>();

            if (columnTagHelper != null)
            {
                columnTagHelper.Group.Add(this);
                context.Items[typeof(ColumnTagHelper)] = this;
                await output.GetChildContentAsync();
                return;
            }
            else
            {
                context.Items.Get<GridModel>().Columns.Add(this);
            }

            context.Items.Add<ColumnTagHelper>(this);
            await output.GetChildContentAsync();
        }
    }
}
