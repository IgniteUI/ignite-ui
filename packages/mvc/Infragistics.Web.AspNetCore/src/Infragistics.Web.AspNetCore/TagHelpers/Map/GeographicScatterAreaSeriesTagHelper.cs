using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Map
{
    [HtmlTargetElement(Constants.GeographicScatterAreaSeriesTagHelper.ElementName,
        ParentTag = Constants.MapSeriesTagHelper.ElementName)]
    [RestrictChildren(Constants.MapLegendTagHelper.ElementName, Constants.CustomPaletteTagHelper.ElementName)]
    public class GeographicScatterAreaSeriesTagHelper : GeographicScatterAreaSeriesModel
    {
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

            context.Items.Add<SeriesModel>(this);
            context.Items.Add<GeographicScatterAreaSeriesModel>(this);
            
            await output.GetChildContentAsync();

            context.Items.Get<MapTagHelper>().Series.Add(this);

            output.SuppressOutput();
        }
    }
}
