using System;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.HtmlEditor
{
    [HtmlTargetElement(Constants.ToolbarCustomItemPropertyTagHelper.ElementName,
        ParentTag = Constants.ToolbarCustomItemPropertiesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class ToolbarCustomItemPropertyTagHelper : ToolbarCustomItemPropertyModel
    {
        public string Name { get; set; }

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

            if (Name == null)
            {
                throw new ArgumentNullException(nameof(Name));
            }

            context.Items.Get<CustomToolbarItemTagHelper>().Properties[this.Name] = this;
                output.SuppressOutput();
        }
    }
}
