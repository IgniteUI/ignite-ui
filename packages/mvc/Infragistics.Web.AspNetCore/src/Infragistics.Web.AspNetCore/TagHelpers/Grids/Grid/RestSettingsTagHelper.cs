using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid
{
    [HtmlTargetElement(Constants.RestSettingsTagHelper.ElementName,
        ParentTag = Constants.GridTagHelper.ElementName)]
    [HtmlTargetElement(Constants.RestSettingsTagHelper.ElementName,
        ParentTag = Constants.ColumnLayoutTagHelper.ElementName)]
    [RestrictChildren(Constants.RestVerbSettingTagHelper.CreateElementName,
        Constants.RestVerbSettingTagHelper.UpdateElementName,
        Constants.RestVerbSettingTagHelper.RemoveElementName)]
    public class RestSettingsTagHelper : RestSetting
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


            context.Items.Add<RestSettingsTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<GridModel>().RestSettings = this;
            output.SuppressOutput();
        }
    }
}
