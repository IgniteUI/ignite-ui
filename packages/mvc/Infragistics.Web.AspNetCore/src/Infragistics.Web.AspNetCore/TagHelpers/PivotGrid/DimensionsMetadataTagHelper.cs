using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.DimensionsMetadataTagHelper.ElementName,
        ParentTag = Constants.CubeMetadataTagHelper.ElementName)]
    [RestrictChildren(Constants.DimensionMetadataTagHelper.ElementName)]
    public class DimensionsMetadataTagHelper : BaseTagHelper
    {
    }
}
