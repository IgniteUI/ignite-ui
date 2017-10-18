using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Resizing
{
    [HtmlTargetElement(Constants.ResizingColumnSettingTagHelper.ElementName,
        ParentTag = Constants.ResizingColumnSettingsTagHelper.ElementName)]
    public class ResizingColumnSettingTagHelper : ColumnResizingSetting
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

            context.Items.Get<ResizingTagHelper>().ColumnSettings.Add(this);
            output.SuppressOutput();
        }
    }
}
