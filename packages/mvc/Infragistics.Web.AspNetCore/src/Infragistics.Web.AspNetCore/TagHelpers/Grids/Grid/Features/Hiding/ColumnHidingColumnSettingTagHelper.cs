using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Hiding
{
    [HtmlTargetElement(Constants.ColumnHidingColumnSettingTagHelper.ElementName,
        ParentTag = Constants.ColumnHidingColumnSettingsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class ColumnHidingColumnSettingTagHelper : ColumnHidingSetting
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

            context.Items.Get<HidingTagHelper>().ColumnSettings.Add(this);
            output.SuppressOutput();
        }
    }
}
