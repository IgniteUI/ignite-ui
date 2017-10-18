using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Map
{
    [HtmlTargetElement(Constants.GeographicContourLineSeriesTagHelper.ElementName,
        ParentTag = Constants.MapSeriesTagHelper.ElementName)]
    [RestrictChildren(Constants.MapCustomPaletteBrushScaleTagHelper.ElementName,
        Constants.MapValueBrushScaleTagHelper.ElementName,
        Constants.MapLegendTagHelper.ElementName)]
    public class GeographicContourLineSeriesTagHelper : GeographicContourLineSeriesModel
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
            context.Items.Add<GeographicContourLineSeriesTagHelper>(this);

            await output.GetChildContentAsync();

            context.Items.Get<MapTagHelper>().Series.Add(this);

            output.SuppressOutput();
        }
    }
}
