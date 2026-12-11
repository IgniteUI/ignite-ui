using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Responsive
{
    [HtmlTargetElement(Constants.ResponsiveModeTagHelper.ElementName,
        ParentTag = Constants.ResponsiveSettingTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.ResponsiveModeTagHelper.ElementName,
        ParentTag = Constants.ResponsiveModesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.ResponsiveModeTagHelper.ElementName,
        ParentTag = Constants.SingleColumnTemplateTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class ResponsiveModeTagHelper : ResponsiveMode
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

            var parent = context.Items.Get<ResponsiveSettingTagHelper>();

            if (string.IsNullOrEmpty(parent.Key))
            {
                throw new ArgumentNullException(nameof(parent.Key));
            }

            parent.AddExplicitMode(parent.Key, this);
            output.SuppressOutput();
        }
    }
}
