using Infragistics.Web.Mvc.TagHelpers.PivotGrid;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.PivotView
{
    [HtmlTargetElement(Constants.PivotViewTagHelper.ElementName)]
    [RestrictChildren(Constants.PivotGridOptionsTagHelper.ElementName,
        Constants.DataSelectorPanelSettingsTagHelper.ElementName)]
    public class PivotViewTagHelper : PivotViewModel, IPivotTagHelper
    {

        public PivotViewTagHelper(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {
            
        }


        /// <summary>
        /// This is added only to implement interface
        /// </summary>
        [HtmlAttributeNotBound]
        public PivotDragAndDropSettings DragAndDropSettings { get; set; }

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

            context.Items.Add<PivotViewTagHelper>(this);
            context.Items.Add<IPivotTagHelper>(this);

            await output.GetChildContentAsync();

            this.HtmlAttributes = this.GetCustomAttributes(output);

            var renderer = new PivotViewRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
