using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.LevelSortDirectionsTagHelper.ElementName,
        ParentTag = Constants.PivotGridTagHelper.ElementName)]
    [HtmlTargetElement(Constants.LevelSortDirectionsTagHelper.ElementName,
        ParentTag = PivotView.Constants.PivotViewTagHelper.ElementName)]
    [RestrictChildren(Constants.LevelSortDirectionTagHelper.ElementName)]
    public class LevelSortDirectionsTagHelper : BaseTagHelper
    {        
    }
}
