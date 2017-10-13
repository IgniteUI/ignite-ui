using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.PivotView
{
    [HtmlTargetElement(Constants.PivotGridPanelSettingsTagHelper.ElementName,
        ParentTag = Constants.PivotViewTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class PivotGridPanelSettingsTagHelper : PivotGridPanelSettings
    {
        public override void Process(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            context.Items.Get<PivotViewTagHelper>().PivotGridPanel = this;
            output.SuppressOutput();
        }
    }
}
