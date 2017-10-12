using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Responsive
{
    [HtmlTargetElement(Constants.ResponsiveSingleColumnTemplateTagHelper.ElementName,
        ParentTag = Constants.ResponsiveSettingTagHelper.ElementName)]
    [HtmlTargetElement(Constants.ResponsiveSingleColumnTemplateTagHelper.ElementName,
        ParentTag = Constants.ResponsiveModesTagHelper.ElementName)]
    [HtmlTargetElement(Constants.ResponsiveSingleColumnTemplateTagHelper.ElementName,
        ParentTag = Constants.SingleColumnTemplateTagHelper.ElementName)]
    public class ResponsiveSingleColumnTemplateTagHelper : BaseTagHelper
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

            var parent = context.Items.Get<ResponsiveSettingTagHelper>();

            if (string.IsNullOrEmpty(parent.Key))
            {
                throw new ArgumentNullException(nameof(parent.Key));
            }

            var childContent = await output.GetChildContentAsync();
            parent.AddSingleColumnTemplate(parent.Key, childContent.GetContent());
            output.SuppressOutput();
        }
    }
}
