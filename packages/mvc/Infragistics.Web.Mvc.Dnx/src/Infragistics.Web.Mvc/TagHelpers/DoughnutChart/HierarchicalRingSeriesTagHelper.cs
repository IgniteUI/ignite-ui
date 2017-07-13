using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.DoughnutChart
{
    [HtmlTargetElement(Constants.HierarchicalRingSeriesTagHelper.ElementName, 
        ParentTag = Constants.DoughnutChartSeriesTagHelper.ElementName)]
    [RestrictChildren(Constants.RingSeriesLegendTagHelper.ElementName, 
        Constants.RingSeriesSelectedStyleTagHelper.ElementName)]
    public class HierarchicalRingSeriesTagHelper : HierarchicalRingSeriesModel
    {
        /// <summary>
        /// Overriding default property type
        /// </summary>
        public new string Name
        {
            get
            {
                return base.Name.ToString();
            }
            set
            {
                base.Name = value;
            }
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

            context.Items.Add<RingSeriesBaseModel>(this);
            await output.GetChildContentAsync();

            context.Items.Get<DoughnutChartTagHelper>().Series.Add(this);
            output.SuppressOutput();
        }
    }
}
