using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.LevelsMetadataTagHelper.ElementName,
        ParentTag = Constants.HierarchyMetadataTagHelper.ElementName)]
    [RestrictChildren(Constants.LevelMetadataTagHelper.ElementName)]
    public class LevelsMetadataTagHelper : BaseTagHelper
    {
    }
}
