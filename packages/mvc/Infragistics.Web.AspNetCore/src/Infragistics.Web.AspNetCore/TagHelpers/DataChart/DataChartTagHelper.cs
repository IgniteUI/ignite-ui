using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.AspNetCore.Mvc.Rendering;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.DataChart
{
    [HtmlTargetElement(Constants.DataChartTagHelper.ElementName)]
    [RestrictChildren(Constants.DataChartLegendTagHelper.ElementName,
        Constants.DataChartAxesTagHelper.ElementName,
        Constants.SeriesTagHelper.ElementName,
        Constants.CrosshairPointTagHelper.ElementName,
        Constants.PreviewRectTagHelper.ElementName,
        Constants.WindowRectTagHelper.ElementName)]
    public class DataChartTagHelper : DataChartModel
    {
        public DataChartTagHelper(IHtmlHelper htmlHelper) :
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

            context.Items.Add<DataChartTagHelper>(this);
            await output.GetChildContentAsync();
            

                        this.HtmlAttributes = this.GetCustomAttributes(output);

            this.DataBind();
            var renderer = new DataChartRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
