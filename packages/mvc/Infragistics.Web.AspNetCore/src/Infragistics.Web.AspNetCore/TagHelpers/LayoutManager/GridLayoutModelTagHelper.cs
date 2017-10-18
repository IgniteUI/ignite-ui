using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.LayoutManager
{
    [HtmlTargetElement(Constants.GridLayoutModelTagHelper.ElementName,
        ParentTag = Constants.LayoutMangerTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class GridLayoutModelTagHelper : GridLayoutModel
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

            context.Items.Get<LayoutMangerTagHelper>().GridLayout = this;
            output.SuppressOutput();
        }
    }
}
