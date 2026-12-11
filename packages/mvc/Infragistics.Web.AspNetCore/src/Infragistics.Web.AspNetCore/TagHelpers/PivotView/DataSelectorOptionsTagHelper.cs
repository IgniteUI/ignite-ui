using Infragistics.Web.Mvc.TagHelpers.PivotDataSelector;
using Infragistics.Web.Mvc.TagHelpers.PivotGrid;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.PivotView
{
    [HtmlTargetElement(Constants.DataSelectorPanelSettingsTagHelper.ElementName,
        ParentTag = Constants.PivotViewTagHelper.ElementName)]
    [RestrictChildren(PivotGrid.Constants.DragAndDropSettingsTagHelper.ElementName,
       PivotGrid.Constants.DataSourceOptionsTagHelper.ElementName)]
    public class DataSelectorOptionsTagHelper : PivotDataSelectorTagHelper
    {
        public DataSelectorOptionsTagHelper(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {
        }

        public override async Task ProcessAsync(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

            context.Items.Add<IPivotTagHelper>(this);

            await output.GetChildContentAsync();

            this.HtmlAttributes = this.GetCustomAttributes(output);
        }
    }
}
