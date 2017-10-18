using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.PivotView
{
    [HtmlTargetElement(Constants.DataSelectorPanelSettingsTagHelper.ElementName,
        ParentTag = Constants.PivotViewTagHelper.ElementName)]
    public class DataSelectorPanelSettingsTagHelper : DataSelectorPanelSettings
    {
        public override void Process(TagHelperContext context, TagHelperOutput output)
        {
            context.Items.Get<PivotViewTagHelper>().DataSelectorPanel = this;
            output.SuppressOutput();
        }
    }
}
