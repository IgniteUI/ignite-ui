using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Map
{
    [HtmlTargetElement(Constants.GeographicHighDensityScatterTagHelper.ElementName,
        ParentTag = Constants.MapTagHelper.ElementName)]
    [RestrictChildren(Constants.MapLegendTagHelper.ElementName)]
    public class GeographicHighDensityScatterTagHelper : GeographicHighDensityScatterSeriesModel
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

            await output.GetChildContentAsync();

            context.Items.Get<MapTagHelper>().Series.Add(this);
            output.SuppressOutput();
        }
    }
}
