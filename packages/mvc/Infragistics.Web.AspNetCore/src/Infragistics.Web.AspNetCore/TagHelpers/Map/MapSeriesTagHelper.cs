using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Map
{
    [HtmlTargetElement(Constants.MapSeriesTagHelper.ElementName, 
        ParentTag = Constants.MapTagHelper.ElementName)]
    [RestrictChildren(Constants.GeographicContourLineSeriesTagHelper.ElementName,
        Constants.GeographicHighDensityScatterTagHelper.ElementName,
        Constants.GeographicPolylineSeriesTagHelper.ElementName,
        Constants.GeographicProportionalSymbolSeriesTagHelper.ElementName,
        Constants.GeographicScatterAreaSeriesTagHelper.ElementName,
        Constants.GeographicShapeSeriesTagHelper.ElementName,
        Constants.GeographicSymbolSeriesTagHelper.ElementName)]
    public class MapSeriesTagHelper : BaseTagHelper
    {
        
    }
}
