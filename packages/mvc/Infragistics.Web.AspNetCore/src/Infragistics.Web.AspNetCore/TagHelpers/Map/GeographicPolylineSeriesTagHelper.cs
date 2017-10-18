using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Map
{
    [HtmlTargetElement(Constants.GeographicPolylineSeriesTagHelper.ElementName,
        ParentTag = Constants.MapSeriesTagHelper.ElementName)]
    [RestrictChildren(Constants.MapLegendTagHelper.ElementName, 
        Constants.MapShapeStyleTagHelper.ElementName)]
    public class GeographicPolylineSeriesTagHelper : GeographicPolylineSeriesModel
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
            context.Items.Add<GeographicShapeSeriesBaseModel>(this);

            await output.GetChildContentAsync();

            context.Items.Get<MapTagHelper>().Series.Add(this);

            output.SuppressOutput();
        }
    }
}
