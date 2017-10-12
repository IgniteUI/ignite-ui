using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Popover
{
    [HtmlTargetElement(Constants.HeaderTemplateTagHelper.ElementName, 
        ParentTag = Constants.PopoverTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class HeaderTemplateTagHelper : HeaderTemplate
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

            context.Items.Get<PopoverTagHelper>().HeaderTemplate = this;
            output.SuppressOutput();
        }
    }
}
