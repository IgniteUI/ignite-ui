using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Responsive
{
    [HtmlTargetElement(Constants.ResponsiveSettingTagHelper.ElementName,
        ParentTag = Constants.ResponsiveColumnSettingTagHelper.ElementName)]
    [HtmlTargetElement(Constants.ResponsiveModesTagHelper.ElementName,
        ParentTag = Constants.ResponsiveTagHelper.ElementName)]
    [HtmlTargetElement(Constants.SingleColumnTemplateTagHelper.ElementName,
        ParentTag = Constants.ResponsiveTagHelper.ElementName)]
    [RestrictChildren(Constants.ResponsiveSingleColumnTemplateTagHelper.ElementName,
        Constants.ResponsiveModeTagHelper.ElementName,
        Constants.ResponsiveColumnConfigurationTagHelper.ElementName)]
    public class ResponsiveSettingTagHelper : ResponsiveSetting
    {
        /// <summary>
        /// Setting key
        /// </summary>
        public string Key { get; set; }

        /// <summary>
        /// Predifined mode
        /// </summary>
        public string Mode { get; set; }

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

            context.Items.Add<ResponsiveSettingTagHelper>(this);
            await output.GetChildContentAsync();

            if (output.TagName == Constants.ResponsiveSettingTagHelper.ElementName)
            {
                context.Items.Get<ResponsiveColumnSettingTagHelper>().Configuration = this;
            }

            if (output.TagName == Constants.ResponsiveModesTagHelper.ElementName)
            {
                context.Items.Get<ResponsiveTagHelper>().ResponsiveModes = this;
            }

            if (output.TagName == Constants.SingleColumnTemplateTagHelper.ElementName)
            {
                context.Items.Get<ResponsiveTagHelper>().SingleColumnTemplate = this;
            }

            if (!string.IsNullOrWhiteSpace(this.Mode))
            {
                this.AddPredefinedMode(this.Key, this.Mode);
            }

            output.SuppressOutput();
        }
    }
}
