using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.AspNetCore.Mvc.Rendering;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Map
{
    [HtmlTargetElement(Constants.MapTagHelper.ElementName)]
    [RestrictChildren(Constants.MapSeriesTagHelper.ElementName,
        Constants.MapCrosshairPointTagHelper.ElementName,
        Constants.BingMapsTagHelper.ElementName,
        Constants.CloudMadeMapsTagHelper.ElementName,
        Constants.OpenStreetMapsTagHelper.ElementName,
        Constants.MapWindowRectTagHelper.ElementName)]
    public class MapTagHelper : MapModel
    {
        public MapTagHelper(IHtmlHelper htmlHelper) : 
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

            context.Items.Add<MapTagHelper>(this);

            await output.GetChildContentAsync();

                        this.HtmlAttributes = this.GetCustomAttributes(output);

            var renderer = new MapRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            this.DataBind();
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
