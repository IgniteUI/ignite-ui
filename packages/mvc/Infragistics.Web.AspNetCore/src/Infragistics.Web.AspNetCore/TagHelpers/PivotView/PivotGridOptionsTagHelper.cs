using Infragistics.Web.Mvc.TagHelpers.PivotGrid;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.PivotView
{
    [HtmlTargetElement(Constants.PivotGridOptionsTagHelper.ElementName,
        ParentTag = Constants.PivotViewTagHelper.ElementName)]
    [RestrictChildren(PivotGrid.Constants.DataSourceOptionsTagHelper.ElementName,
        PivotGrid.Constants.GridOptionsTagHelper.ElementName,
        PivotGrid.Constants.DragAndDropSettingsTagHelper.ElementName,
        PivotGrid.Constants.LevelSortDirectionsTagHelper.ElementName)]
    public class PivotGridOptionsTagHelper : PivotGridTagHelper
    {
        public PivotGridOptionsTagHelper(IHtmlHelper htmlHelper) : 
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

            context.Items.Add<PivotGridTagHelper>(this);
            context.Items.Add<IPivotTagHelper>(this);

            await output.GetChildContentAsync();

            this.HtmlAttributes = this.GetCustomAttributes(output);
            output.SuppressOutput();
        }
    }
}
