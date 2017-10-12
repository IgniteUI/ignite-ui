using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.GroupBy
{
    [HtmlTargetElement(Constants.GroupBySummarySettingsTagHelper.ElementName,
        ParentTag = Constants.GroupByTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class GroupBySummarySettingsTagHelper : GroupBySummarySettings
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

            context.Items.Get<GroupByTagHelper>().SummarySettings = this;
            output.SuppressOutput();
        }
    }
}
