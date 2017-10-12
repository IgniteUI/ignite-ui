using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Tooltips
{
    [HtmlTargetElement(Constants.TooltipsColumnSetting.ElementName,
        ParentTag = Constants.TooltipsColumnSettings.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class TooltipsColumnSetting : ColumnTooltipsSetting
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

            context.Items.Get<TooltipsTagHelper>().ColumnSettings.Add(this);
            output.SuppressOutput();
        }
    }
}
