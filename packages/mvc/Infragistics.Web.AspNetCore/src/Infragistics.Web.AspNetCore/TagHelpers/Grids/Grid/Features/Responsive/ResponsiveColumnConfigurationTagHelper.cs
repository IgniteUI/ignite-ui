using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Responsive
{
    [HtmlTargetElement(Constants.ResponsiveColumnConfigurationTagHelper.ElementName,
        ParentTag = Constants.ResponsiveSettingTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.ResponsiveColumnConfigurationTagHelper.ElementName,
        ParentTag = Constants.ResponsiveModesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.ResponsiveColumnConfigurationTagHelper.ElementName,
        ParentTag = Constants.SingleColumnTemplateTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class ResponsiveColumnConfigurationTagHelper : ResponsiveColumnConfiguration
    {
        public override void Process(TagHelperContext context, TagHelperOutput output)
        {
            var parent = context.Items.Get<ResponsiveSettingTagHelper>();

            if (string.IsNullOrEmpty(parent.Key))
            {
                throw new ArgumentNullException(nameof(parent.Key));
            }

            parent.AddColumnModeConfiguration(parent.Key, this);

            output.SuppressOutput();
        }
    }
}
