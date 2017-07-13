using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Responsive
{
    [HtmlTargetElement(Constants.ResponsiveColumnSettingTagHelper.ElementName,
        ParentTag = Constants.ResponsiveColumnSettingsTagHelper.ElementName)]
    [HtmlTargetElement(Constants.ResponsiveColumnSettingTagHelper.ElementName,
        ParentTag = Constants.ResponsiveColumnSettingsTagHelper.ElementName)]
    [RestrictChildren(Constants.ResponsiveSettingTagHelper.ElementName)]
    public class ResponsiveColumnSettingTagHelper : ResponsiveColumnSetting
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

            context.Items.Add<ResponsiveColumnSettingTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<GridResponsive>().ColumnSettings.Add(this);
            output.SuppressOutput();
        }
    }
}
