using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Summaries
{
    [HtmlTargetElement(Constants.SummaryOperandTagHelper.ElementName,
        ParentTag = Constants.SummaryOperandsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class SummaryOperandTagHelper : SummaryOperand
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

            context.Items.Get<SummariesColumnSettingTagHelper>().Operands.Add(this);
            output.SuppressOutput();
        }
    }
}
