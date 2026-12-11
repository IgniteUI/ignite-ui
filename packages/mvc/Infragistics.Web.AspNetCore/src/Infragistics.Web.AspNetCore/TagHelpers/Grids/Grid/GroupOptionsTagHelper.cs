using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid
{
    [HtmlTargetElement(Constants.GroupOptionsTagHelper.ElementName,
        ParentTag = Constants.ColumnTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class GroupOptionsTagHelper : GroupOptionsModel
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


            context.Items.Get<ColumnTagHelper>().GroupOptions = this;
            output.SuppressOutput();
        }
    }
}
