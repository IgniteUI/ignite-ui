using System;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.ColumnFixing
{
    [HtmlTargetElement(Constants.ColumnFixingColumnSettingTagHelper.ElementName,
        ParentTag = Constants.ColumnFixingColumnSettingsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class ColumnFixingColumnSettingTagHelper : ColumnFixingSetting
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

            context.Items.Get<ColumnFixingTagHelper>().ColumnSettings.Add(this);
            output.SuppressOutput();
        }
    }
}
