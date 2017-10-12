using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Summaries
{
    [HtmlTargetElement(Constants.SummariesColumnSettingTagHelper.ElemetnName,
        ParentTag = Constants.SummariesColumnSettingsTagHelper.ElemetnName)]
    [RestrictChildren(Constants.SummaryOperandsTagHelper.ElementName)]
    public class SummariesColumnSettingTagHelper : ColumnSummariesSetting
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

            context.Items.Get<SummariesTagHelper>().ColumnSettings.Add(this);
            output.SuppressOutput();
        }
    }
}
