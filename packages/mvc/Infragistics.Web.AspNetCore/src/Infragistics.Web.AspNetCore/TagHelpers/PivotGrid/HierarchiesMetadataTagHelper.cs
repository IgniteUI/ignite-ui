using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.HierarchiesMetadataTagHelper.ElementName,
        ParentTag = Constants.DimensionMetadataTagHelper.ElementName)]
    [RestrictChildren(Constants.HierarchyMetadataTagHelper.ElementName)]
    public class HierarchiesMetadataTagHelper : BaseTagHelper
    {
    }
}
