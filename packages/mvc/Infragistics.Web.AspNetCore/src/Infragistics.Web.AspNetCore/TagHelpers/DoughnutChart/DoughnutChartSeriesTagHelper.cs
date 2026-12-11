using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.DoughnutChart
{
    [HtmlTargetElement(Constants.DoughnutChartSeriesTagHelper.ElementName,
        ParentTag = Constants.DoughnutChartTagHelper.ElementName)]
    [RestrictChildren(Constants.RingSeriesTagHelper.ElementName, 
        Constants.HierarchicalRingSeriesTagHelper.ElementName)]
    public class DoughnutChartSeriesTagHelper : BaseTagHelper
    {
        
    }
}
