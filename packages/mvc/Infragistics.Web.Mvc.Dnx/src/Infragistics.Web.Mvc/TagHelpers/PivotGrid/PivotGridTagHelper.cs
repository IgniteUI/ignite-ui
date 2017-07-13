using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.PivotGridTagHelper.ElementName)]
    [RestrictChildren(Constants.DataSourceOptionsTagHelper.ElementName,
        Constants.GridOptionsTagHelper.ElementName,
        Constants.DragAndDropSettingsTagHelper.ElementName,
        Constants.LevelSortDirectionsTagHelper.ElementName)]
    public class PivotGridTagHelper : PivotGridModel, IPivotTagHelper
    {
        public PivotGridTagHelper(IHtmlHelper htmlHelper) :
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

            this.ContextualizeViewContext();

            context.Items.Add<PivotGridTagHelper>(this);
            context.Items.Add<IPivotTagHelper>(this);

            await output.GetChildContentAsync();

            this.HtmlAttributes = this.GetCustomAttributes(output);

            var renderer = new PivotGridRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
