using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.DataChart
{
    [HtmlTargetElement(Constants.WaterfallSeriesTagHelper.ElementName,
        ParentTag = Constants.SeriesTagHelper.ElementName)]
    [RestrictChildren(Constants.SeriesLegendTagHelper.ElementName)]
    public class WaterfallSeriesTagHelper : WaterfallSeriesModel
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

            context.Items.Get<DataChartTagHelper>().Series.Add(this);
            output.SuppressOutput();
        }
    }
}
