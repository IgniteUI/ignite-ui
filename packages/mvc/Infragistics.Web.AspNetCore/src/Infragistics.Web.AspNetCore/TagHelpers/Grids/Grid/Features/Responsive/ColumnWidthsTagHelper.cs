using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Responsive
{
    [HtmlTargetElement(Constants.ColumnWidthsTagHelper.ElementName,
        ParentTag = Constants.ResponsiveTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class ColumnWidthsTagHelper : ColumnWidths
    {
        public override void Process(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

            context.Items.Get<GridResponsive>().AllowedColumnWidthPerType = this;
            output.SuppressOutput();
        }
    }
}
