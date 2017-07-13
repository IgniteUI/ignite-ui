using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.DataChart
{
    [HtmlTargetElement(Constants.DataChartAxesTagHelper.ElementName,
        ParentTag = Constants.DataChartTagHelper.ElementName)]
    [RestrictChildren(Constants.CategoryAngleAxisTagHelper.ElementName,
        Constants.CategoryDateTimeXAxisTagHelper.ElementName,
        Constants.CategoryXAxisTagHelper.ElementName,
        Constants.CategoryYAxisTagHelper.ElementName,
        Constants.NumericAngleAxisTagHelper.Elementname,
        Constants.NumericRadiusAxisTagHelper.ElmentName,
        Constants.NumericXAxisTagHelper.ElementName,
        Constants.NumericYAxisTagHelper.ElementName)]
    public class DataChartAxesTagHelper : BaseTagHelper
    {
    }
}
