using System;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.ColumnMoving
{
    [HtmlTargetElement(Constants.ColumnMovingColumnSettingTagHelper.ElementName,
        ParentTag = Constants.ColumnMovingColumnSettingsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class ColumnMovingColumnSettingTagHelper : ColumnMovingSetting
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

            context.Items.Get<ColumnMovingTagHelper>().ColumnSettings.Add(this);
            output.SuppressOutput();
        }
    }
}
