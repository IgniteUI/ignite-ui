using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.LayoutManager
{
    [HtmlTargetElement(Constants.LayoutConfigurationItemTagHelper.ElementName,
        ParentTag = Constants.LayoutConfigurationItemsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag )]
    public class LayoutConfigurationItemTagHelper : LayoutConfigurationItem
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

            context.Items.Get<LayoutMangerTagHelper>().Items.Add(this);
            output.SuppressOutput();
        }
    }
}
